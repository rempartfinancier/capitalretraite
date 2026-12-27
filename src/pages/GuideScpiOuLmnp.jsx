import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  FISCALITE,
  IMMO,
  IMMO_EXEMPLES,
  V3_IMM_COMPARATIF,
  V3_REG_LOCATIFS,
  euros,
  pct,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const C = V3_IMM_COMPARATIF;
const M = IMMO.scpiMarche;
const SF = IMMO.scpiFiscalite;
const L = IMMO.lmnp;
const psFoncier = FISCALITE.prelevementsSociaux.immobilier; // 17,2 %
const psMeuble = L.psMeuble; // 18,6 % (LFSS 2026 ; service-public F2329)
const microBic2026 = V3_REG_LOCATIFS.microBicLongueDureeRevenus2026; // 83 600 €

const r2 = (n) => Math.round(n * 100) / 100;
const pct1 = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + " %";
const eur = (n) =>
  Number.isInteger(r2(n))
    ? euros(n)
    : new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: "EUR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(r2(n));

// ---- Exemple composite : même capital engagé, deux solutions ----
const K = C.capitalEngage;

// SCPI en direct, détention au comptant : revenus fonciers, sans abattement (hypothèse prudente).
const scpiBrut = r2((K * C.scpi.tauxDistribution) / 100);
const scpiTauxImpo = r2(C.tmi + psFoncier);
const scpiImpot = r2((scpiBrut * scpiTauxImpo) / 100);
const scpiNet = r2(scpiBrut - scpiImpot);
const scpiNetMois = r2(scpiNet / 12);
const scpiValeurRevente = r2(K * (1 - C.scpi.baissePrixPartPct / 100));
const scpiMoinsValue = r2(K - scpiValeurRevente);

// LMNP en résidence gérée, micro-BIC supposé : base imposable = loyers après abattement forfaitaire.
const lmnpLoyers = r2((K * C.lmnp.rendementBrut) / 100);
const lmnpCharges = r2((lmnpLoyers * C.lmnp.chargesNonRecuperablesPct) / 100);
const lmnpBase = r2(lmnpLoyers * (1 - L.microBicLongueDureeAbattement / 100));
const lmnpTauxImpo = r2(C.tmi + psMeuble);
const lmnpImpot = r2((lmnpBase * lmnpTauxImpo) / 100);
const lmnpNet = r2(lmnpLoyers - lmnpCharges - lmnpImpot);
const lmnpNetMois = r2(lmnpNet / 12);

// Scénario défavorable LMNP : loyer renégocié à la baisse, charges inchangées.
const lmnpLoyersBaisse = r2(lmnpLoyers * (1 - C.lmnp.baisseLoyerPct / 100));
const lmnpBaseBaisse = r2(lmnpLoyersBaisse * (1 - L.microBicLongueDureeAbattement / 100));
const lmnpImpotBaisse = r2((lmnpBaseBaisse * lmnpTauxImpo) / 100);
const lmnpNetBaisse = r2(lmnpLoyersBaisse - lmnpCharges - lmnpImpotBaisse);
const lmnpNetBaisseMois = r2(lmnpNetBaisse / 12);

const sources = [
  {
    label:
      "AMF — Guide « Investir dans une SCPI » (décembre 2023) : fonctionnement, frais, risques, liquidité, document d'informations clés",
    url: "https://www.amf-france.org/sites/institutionnel/files/private/2023-12/2023_investir_dans_une_scpi.pdf",
  },
  {
    label:
      "ASPIM — Communiqué du 1er semestre 2026 (5 août 2026) : taux de distribution, prix de part, capitalisation, parts en attente de retrait",
    url: "https://www.aspim.fr/content/uploads/2026/08/ASPIM_CP-1S-2026_V7-def.pdf",
  },
  {
    label:
      "Service-Public.gouv.fr — Impôt sur le revenu : revenus d'une location meublée, fiche F32744",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F32744",
  },
  {
    label:
      "Service-Public.gouv.fr — Prélèvements sociaux (CSG, CRDS) sur les revenus du patrimoine et de placements, fiche F2329",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329",
  },
  {
    label:
      "Service-Public.gouv.fr — Plus-values immobilières des particuliers, fiche F10864",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F10864",
  },
  {
    label:
      "impots.gouv.fr — Les régimes d'imposition : micro-foncier, micro-BIC et régime réel",
    url: "https://www.impots.gouv.fr/particulier/les-regimes-dimposition",
  },
];

export default function GuideScpiOuLmnp() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Immobilier</span>
          <h1>SCPI ou LMNP pour compléter sa retraite : comment choisir ?</h1>
          <p className="sub">
            La gestion, la mise de départ, la revente, l'impôt et les risques de chacun, avec un
            exemple chiffré. Mis à jour en novembre 2026.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> la SCPI se gère toute seule et s'achète avec une petite
              somme, mais elle est peu liquide et le prix de la part peut baisser. Le LMNP en
              résidence gérée demande un gros capital, et son revenu dépend d'un exploitant. Aucun des deux ne garantit de revenu ni de capital.
              Dans l'exemple chiffré de ce guide, pour {euros(C.capitalEngage)} engagés, le revenu
              net d'impôt s'établit autour de {eur(scpiNetMois)} par mois pour la SCPI et de{" "}
              {eur(lmnpNetMois)} par mois pour le LMNP. Ces hypothèses sont fragiles : comparez surtout
              ce que vous risquez de perdre de chaque côté.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#fond">SCPI et LMNP : quelle différence ?</a></li>
              <li><a href="#gestion">Quelle gestion, et combien de temps faut-il y consacrer ?</a></li>
              <li><a href="#ticket">Combien faut-il pour commencer ?</a></li>
              <li><a href="#liquidite">Peut-on revendre facilement ?</a></li>
              <li><a href="#fiscalite">Comment sont imposés les revenus de chacun ?</a></li>
              <li><a href="#risques">Quels sont les risques de chacun ?</a></li>
              <li><a href="#exemple">Un exemple chiffré</a></li>
              <li><a href="#tableau">SCPI ou LMNP selon votre cas</a></li>
              <li><a href="#demarche">Comment décider, étape par étape ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre avis</a></li>
              <li><a href="#aller-plus-loin">Pour aller plus loin</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Quand on cherche un revenu complémentaire pour la retraite, l'immobilier vient vite à
            l'esprit. Vous pouvez souscrire des parts de SCPI en quelques clics, ou acheter devant
            notaire un appartement meublé en résidence gérée. Les deux se vendent comme un revenu
            « sans gestion », alors que ce sont des placements très différents.
          </p>
          <p>
            Prenons un exemple fictif : un couple de 58 et 60 ans,
            propriétaire de sa résidence principale, qui dispose de {euros(K)} à placer et veut
            préparer un complément de revenus pour dans cinq à sept ans. Nous comparons les deux
            solutions avec ses chiffres, sans recommander de produit. Si vous n'êtes pas encore sûr
            de vouloir de l'immobilier, commencez par notre{" "}
            <a href="/guide/immobilier-et-retraite-guide-complet">guide complet sur l'immobilier et la retraite</a>.
          </p>

          <h2 id="fond">SCPI et LMNP : quelle différence ?</h2>
          <p>
            Une SCPI est une société qui possède de nombreux immeubles. Vous en achetez des parts : vous
            êtes associé, sans être propriétaire d'un bien précis. Le LMNP est un statut fiscal. Vous
            achetez un logement meublé, souvent en résidence gérée avec un exploitant, et vous en
            percevez les loyers.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>SCPI</th>
                  <th>LMNP en résidence gérée</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Nature</td>
                  <td>Parts d'une société, parc diversifié</td>
                  <td>Un lot meublé, loué à un exploitant</td>
                </tr>
                <tr>
                  <td>Gestion</td>
                  <td>Déléguée à la société de gestion</td>
                  <td>Déléguée à l'exploitant, mais vous restez propriétaire</td>
                </tr>
                <tr>
                  <td>Mise de départ</td>
                  <td>Quelques centaines d'euros pour une part, selon la SCPI</td>
                  <td>Plusieurs dizaines à plusieurs centaines de milliers d'euros</td>
                </tr>
                <tr>
                  <td>Diversification</td>
                  <td>Nombreux locataires et immeubles</td>
                  <td>Un seul bien, un seul exploitant</td>
                </tr>
                <tr>
                  <td>Liquidité</td>
                  <td>Variable : retrait ou marché secondaire, sans garantie</td>
                  <td>Revente d'un bien, délai long et décote possible</td>
                </tr>
                <tr>
                  <td>Fiscalité des revenus</td>
                  <td>Revenus fonciers : barème + {pct(psFoncier)} de prélèvements sociaux</td>
                  <td>Micro-BIC ou réel ; prélèvements sociaux à {pct(psMeuble)}</td>
                </tr>
                <tr>
                  <td>Risque principal</td>
                  <td>Baisse du prix de part, parts difficiles à vendre</td>
                  <td>Défaillance ou renégociation du loyer par l'exploitant, revente difficile</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="gestion">Quelle gestion, et combien de temps faut-il y consacrer ?</h2>
          <p>
            Dans les deux cas, quelqu'un d'autre s'occupe du quotidien. Avec une SCPI, il vous reste à
            lire les comptes rendus et à suivre l'assemblée générale. En LMNP en résidence gérée,
            l'exploitation revient à un gestionnaire lié par un bail commercial.
          </p>
          <p>
            La SCPI prend moins de temps. Vous ne gérez ni locataires ni travaux, mais vous ne choisissez
            pas non plus les immeubles : c'est le rôle de la société de gestion. En LMNP, vous êtes
            propriétaire d'un logement. La taxe foncière, les charges de copropriété non
            récupérables, les gros travaux et les déclarations annuelles (liasse fiscale au réel, ou
            case dédiée en micro-BIC) restent pour vous.
          </p>

          <h2 id="ticket">Combien faut-il pour commencer ?</h2>
          <p>
            Avec une SCPI, vous pouvez commencer par quelques parts et en racheter quand vous avez de
            l'argent disponible. Le LMNP demande tout le capital d'un coup, ou un crédit. Dans nos
            guides, nous prenons l'exemple d'un logement neuf en résidence gérée
            à {euros(IMMO_EXEMPLES.lmnpGere.prixAcquisitionHT)} hors taxes, avec {L.notaireNeufMin} à {L.notaireNeufMax} % de frais de notaire dans le neuf
            (à confirmer auprès du notaire pour un programme donné).
          </p>
          <p>
            Si vous empruntez, la mensualité reste due même quand le revenu baisse, avec l'une comme avec
            l'autre. Voir{" "}
            <a href="/guide/scpi-a-credit-ou-comptant">notre guide sur la SCPI à crédit ou comptant</a>{" "}
            et <a href="/guide/combien-coute-un-investissement-locatif">celui sur le coût d'un investissement locatif</a>.
          </p>

          <h2 id="liquidite">Peut-on revendre facilement ?</h2>
          <p>
            Non, dans les deux cas. Pour les SCPI, l'ASPIM relève, pour le 1<sup>er</sup> semestre 2026, un prix de part moyen pondéré en
            baisse de {pct1(Math.abs(M.variationPrixPartS12026))} et {pct1(M.partsEnAttenteS12026Pct)}{" "}
            de la capitalisation en attente de retrait ({M.partsEnAttenteS12026Md.toLocaleString("fr-FR")} milliards d'euros) ; en
            2025, le prix de part moyen avait déjà reculé de {pct1(Math.abs(M.variationPrixPart2025))}.
            Pour sortir, il faut qu'il y ait des acheteurs, et rien ne le garantit.
          </p>
          <p>
            Sortir d'un LMNP en résidence gérée, c'est vendre un logement. Il faut compter plusieurs mois
            et des frais, sur un marché de seconde main où les acquéreurs paient moins cher que le
            neuf. N'y mettez donc que de l'argent dont vous n'aurez pas besoin avant longtemps, et
            gardez de côté de quoi faire face à un imprévu, surtout à la retraite.
          </p>

          <h2 id="fiscalite">Comment sont imposés les revenus de chacun ?</h2>
          <p>
            Les revenus d'une SCPI détenue en direct sont des revenus fonciers. Ils s'ajoutent à vos
            autres revenus et sont imposés à votre tranche marginale, avec {pct(psFoncier)} de
            prélèvements sociaux. Un abattement de {SF.microFoncierAbattement} % existe en micro-foncier sous{" "}
            {euros(SF.microFoncierPlafond)} de recettes, mais il n'est ouvert au porteur de parts que
            s'il loue aussi un bien nu en direct (CGI, art. 32) ; à défaut, c'est le régime réel. À la revente, la plus-value suit le régime des plus-values
            immobilières (impôt de {SF.pvIR} % avant abattements pour durée de détention, plus
            prélèvements sociaux).
          </p>
          <p>
            Les loyers du LMNP relèvent des bénéfices industriels et commerciaux. Au micro-BIC, un
            abattement forfaitaire de {L.microBicLongueDureeAbattement} % s'applique sous{" "}
            {euros(L.microBicLongueDuree)} de recettes pour les revenus 2025 ({euros(microBic2026)}{" "}
            pour les revenus 2026) ; au réel, l'amortissement du bien peut
            réduire fortement le résultat imposable. Depuis la loi de finances pour 2025, les
            amortissements déduits sont réintégrés dans le calcul de la plus-value à la revente (
            {L.texteReintegration}). Le projet de loi de finances pour 2027 (article 7) prévoyait
            en outre de plafonner l'amortissement en LMNP. Il était toujours en discussion au Parlement
            et non adopté au 23 novembre 2026 : vérifiez où il en est avant de décider.
          </p>
          <p>
            Dans les deux cas, ces revenus augmentent votre revenu fiscal de référence, dont dépend notamment le taux de CSG sur les pensions : voir{" "}
            <a href="/guide/revenus-locatifs-et-retraite-cumul-impots-cotisations">revenus locatifs et retraite : cumul, impôts, cotisations</a>.
            Pour les SCPI, tout est détaillé dans{" "}
            <a href="/guide/scpi-fiscalite-revenus-plus-values">notre guide sur la fiscalité des SCPI</a>.
          </p>

          <h2 id="risques">Quels sont les risques de chacun ?</h2>
          <h3>Les risques de la SCPI</h3>
          <ul>
            <li>
              <strong>Baisse de la valeur de la part.</strong> Le prix de part n'est pas garanti et
              les frais de souscription pèsent dès l'entrée.
            </li>
            <li>
              <strong>Revenu variable.</strong> Les distributions dépendent des loyers encaissés
              et du taux d'occupation ; elles peuvent baisser.
            </li>
            <li>
              <strong>Revente lente.</strong> Des parts attendent aujourd'hui un acheteur : la sortie peut
              prendre du temps.
            </li>
            <li>
              <strong>Dépendance à la société de gestion.</strong> C'est elle qui décide de la
              stratégie, de l'endettement et des frais.
            </li>
          </ul>
          <h3>Les risques du LMNP en résidence gérée</h3>
          <ul>
            <li>
              <strong>Dépendance à un exploitant unique.</strong> Si l'exploitant est défaillant ou
              obtient une renégociation du bail, le loyer baisse ou s'interrompt.
            </li>
            <li>
              <strong>Concentration.</strong> Un seul lot, un seul emplacement, un seul secteur
              (étudiant, senior, tourisme, santé).
            </li>
            <li>
              <strong>Décote à la revente.</strong> Dans le prix du neuf, vous payez aussi des services et
              du mobilier, qui perdent de la valeur.
            </li>
            <li>
              <strong>Réforme fiscale.</strong> L'avantage de l'amortissement a déjà été réduit
              pour les cessions ; les règles peuvent encore évoluer.
            </li>
            <li>
              <strong>Charges et vacance.</strong> Taxe foncière et charges non récupérables
              restent dues, loyer ou non.
            </li>
          </ul>
          <p>
            Pour approfondir : <a href="/guide/lmnp-residence-geree-retraite">LMNP en résidence gérée</a>,{" "}
            <a href="/guide/lmnp-risques">les risques du LMNP</a> et{" "}
            <a href="/guide/lmnp-reforme-amortissement-plus-value">la réforme de l'amortissement</a>.
          </p>

          <h2 id="exemple">Un exemple chiffré</h2>
          <div className="note">
            <p>
              Cet exemple est fictif. Les taux de distribution et de rendement sont des hypothèses de
              calcul, ni observées ni garanties. Le calcul suppose un foyer à {pct(C.tmi)} de tranche marginale, aucun
              crédit, des revenus constants, un micro-BIC pour le LMNP et l'absence d'abattement en
              SCPI. Vacance locative, frais de revente, frais de notaire et mobilier ne sont pas
              pris en compte.
            </p>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Pour {euros(K)} engagés</th>
                  <th>SCPI</th>
                  <th>LMNP en résidence gérée</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Revenu brut annuel</td>
                  <td>{euros(K)} × {pct1(C.scpi.tauxDistribution)} = {eur(scpiBrut)}</td>
                  <td>{euros(K)} × {pct1(C.lmnp.rendementBrut)} = {eur(lmnpLoyers)}</td>
                </tr>
                <tr>
                  <td>Charges non récupérables</td>
                  <td>Déjà déduites de la distribution</td>
                  <td>{pct1(C.lmnp.chargesNonRecuperablesPct)} des loyers : {eur(lmnpCharges)}</td>
                </tr>
                <tr>
                  <td>Base imposable</td>
                  <td>{eur(scpiBrut)} (sans abattement)</td>
                  <td>{eur(lmnpLoyers)} − {pct1(L.microBicLongueDureeAbattement)} = {eur(lmnpBase)}</td>
                </tr>
                <tr>
                  <td>Impôt et prélèvements sociaux</td>
                  <td>{pct1(scpiTauxImpo)} : {eur(scpiImpot)}</td>
                  <td>{pct1(lmnpTauxImpo)} : {eur(lmnpImpot)}</td>
                </tr>
                <tr>
                  <td>Revenu net annuel</td>
                  <td>{eur(scpiNet)} ({eur(scpiNetMois)} par mois)</td>
                  <td>{eur(lmnpNet)} ({eur(lmnpNetMois)} par mois)</td>
                </tr>
                <tr>
                  <td>Scénario défavorable</td>
                  <td>
                    Prix de part en baisse de {pct1(C.scpi.baissePrixPartPct)} : le capital vaut{" "}
                    {eur(scpiValeurRevente)}, soit {eur(scpiMoinsValue)} de moins
                  </td>
                  <td>
                    Loyer renégocié à la baisse de {pct1(C.lmnp.baisseLoyerPct)} : revenu net de{" "}
                    {eur(lmnpNetBaisse)} par an ({eur(lmnpNetBaisseMois)} par mois)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            N'en concluez pas que le LMNP « rapporte plus ». L'écart de revenu net vient presque
            entièrement de l'abattement micro-BIC, et de ce que nous avons laissé de côté : la vacance
            et les frais d'acquisition. Le risque n'est pas le même non plus. Le LMNP place ces{" "}
            {euros(K)} chez un seul exploitant ; la SCPI les répartit sur de nombreux immeubles, mais
            votre capital baisse si le prix de la part baisse. La ligne à regarder est celle du
            scénario défavorable, dans les <em>deux</em> colonnes : demandez-vous laquelle de ces
            pertes vous supporteriez le mieux.
          </p>

          <h2 id="tableau">SCPI ou LMNP selon votre cas</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Votre situation</th>
                  <th>Ce qui convient plutôt</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Capital qui se libère par étapes, besoin de souplesse</td>
                  <td>La SCPI, car vous pouvez souscrire petit à petit. Le LMNP ne le permet pas.</td>
                </tr>
                <tr>
                  <td>Capital important disponible d'un seul tenant, horizon long, goût pour la détention directe</td>
                  <td>Le LMNP est envisageable, en acceptant la concentration sur un exploitant.</td>
                </tr>
                <tr>
                  <td>Crainte de l'exploitant unique</td>
                  <td>La SCPI, qui répartit le risque entre de nombreux locataires.</td>
                </tr>
                <tr>
                  <td>Imposition élevée aujourd'hui, revenus futurs moins taxés</td>
                  <td>Le LMNP au réel peut atténuer l'impôt, avec la réintégration des amortissements à la revente.</td>
                </tr>
                <tr>
                  <td>Besoin possible de capital à court terme</td>
                  <td>Ni l'un ni l'autre : conserver une réserve liquide hors immobilier.</td>
                </tr>
                <tr>
                  <td>Aucun goût pour le suivi d'un bien</td>
                  <td>La SCPI, qui demande moins de démarches administratives que le LMNP.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="demarche">Comment décider, étape par étape ?</h2>
          <ol>
            <li>
              <strong>Fixer le rôle de l'immobilier.</strong> Quelle part de vos revenus futurs
              voulez-vous lui confier, et que se passe-t-il si elle baisse de {pct1(C.lmnp.baisseLoyerPct)} ?
            </li>
            <li>
              <strong>Constituer d'abord une réserve et regarder les autres placements.</strong>{" "}
              Comparez avec <a href="/guide/immobilier-locatif-ou-assurance-vie">l'assurance-vie</a>{" "}
              et <a href="/guide/per-ou-immobilier-locatif">le PER</a> avant de choisir l'immobilier.
            </li>
            <li>
              <strong>Choisir le mode de détention.</strong> Direct, assurance-vie ou PER pour
              les SCPI : voir <a href="/guide/scpi-assurance-vie-ou-per">notre comparatif</a>.
            </li>
            <li>
              <strong>Lire les documents.</strong> Pour une SCPI, le document d'informations clés et
              le bulletin trimestriel ; pour un LMNP, le bail commercial, les comptes de
              l'exploitant et la notice du programme.
            </li>
            <li>
              <strong>Chiffrer deux scénarios.</strong> Un central, un défavorable, avec votre
              tranche marginale, comme dans l'exemple ci-dessus.
            </li>
            <li>
              <strong>Faire valider par un professionnel indépendant.</strong> Fiscalité,
              succession, financement : demandez un avis sur votre dossier avant de vous engager.
            </li>
          </ol>
          <p>
            Avant de signer, vous devez savoir combien de temps vous pouvez bloquer cet argent, quelle
            part de votre patrimoine il représente et quelle baisse de revenu vous supporteriez.
            Vérifiez aussi que vous avez lu les frais d'entrée et de sortie, chiffré l'impôt, et prévu
            une solution de repli si l'exploitant ou la société de gestion change de stratégie.
          </p>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Vaut-il mieux investir en SCPI ou en LMNP ?</h3>
          <p>
            La SCPI répartit le risque et demande peu de capital : elle convient mieux si vous investissez
            petit à petit ou si vous ne voulez pas suivre un bien. Le LMNP s'adresse à ceux qui ont un
            capital important, du temps devant eux et qui acceptent de dépendre d'un seul exploitant.
          </p>

          <h3>Quels sont les inconvénients du LMNP ?</h3>
          <p>
            Vous dépendez d'un exploitant, il faut un gros capital, une partie des charges reste pour
            vous, la revente peut se faire avec une décote et la fiscalité des amortissements a
            changé. Le détail est dans{" "}
            <a href="/guide/lmnp-risques">notre guide des risques du LMNP</a>.
          </p>

          <h3>Le LMNP est-il vraiment rentable ?</h3>
          <p>
            Le rendement dépend du prix d'achat, du loyer et de l'exploitant. Un rendement brut
            affiché ne dit rien de la vacance, des charges ni de la fiscalité. Ne vous fiez pas à la
            brochure : calculez le net avec un scénario central et un scénario défavorable.
          </p>

          <h3>Une SCPI est-elle un placement sûr ?</h3>
          <p>
            Non : ni le capital ni le revenu ne sont garantis. Le prix de part peut baisser, les
            distributions varier et la sortie prendre du temps. L'AMF encadre ces sociétés, mais elle
            ne vous protège pas contre une baisse du marché immobilier.
          </p>

          <h3>Peut-on cumuler SCPI et LMNP ?</h3>
          <p>
            Oui, rien ne l'interdit. Mais une part importante de votre patrimoine se retrouve alors dans
            l'immobilier, surtout si vous êtes déjà propriétaire de votre logement. Pensez d'abord à
            d'autres types de placements.
          </p>

          <h3>Quelle fiscalité à la revente ?</h3>
          <p>
            Dans les deux cas, la plus-value suit le régime des plus-values immobilières, avec des
            abattements selon la durée de détention. En LMNP au réel, les amortissements déduits
            sont réintégrés pour les cessions concernées par la loi de finances pour 2025 : la
            plus-value imposable peut donc être plus élevée.
          </p>

          <h3>LMNP ou location nue pour la retraite ?</h3>
          <p>
            La location nue relève des revenus fonciers, le LMNP des bénéfices industriels et
            commerciaux. Le comparatif est dans{" "}
            <a href="/guide/lmnp-ou-locatif-nu">notre guide LMNP ou location nue</a>.
          </p>

          <h2 id="synthese">Notre avis</h2>
          <p>
            Choisissez d'abord selon ce que vous acceptez de risquer et de bloquer, ensuite selon le
            rendement. Pour qui cherche un complément de retraite sans rien gérer, la SCPI est plus
            simple et mieux répartie. Le LMNP en résidence gérée demande de croire en un exploitant
            précis, dans un immeuble précis, après avoir lu son bail et ses comptes.
          </p>
          <p>
            Dans les deux cas, limitez la somme. Une baisse de loyer ou de prix de part ne doit pas vous
            mettre en difficulté, et vous ne devez pas bloquer un capital dont vous pourriez avoir
            besoin.
          </p>
          <p>
            Vous penchez pour la SCPI ? Passez à{" "}
            <a href="/guide/comment-choisir-une-scpi-checklist">notre check-list avant de souscrire</a>.
            Pour savoir de quel complément vous aurez besoin, utilisez le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> ou réservez un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>. L'immobilier n'est
            qu'une partie d'une{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> ; nous détaillons
            les autres selon votre métier dans les espaces{" "}
            <a href="/professions-liberales">professions libérales</a>,{" "}
            <a href="/independants">indépendants</a> et <a href="/salaries">salariés</a>.
          </p>

          <h2 id="aller-plus-loin">Pour aller plus loin</h2>
          <ul>
            <li>
              <a href="/guide/comment-choisir-une-scpi-checklist">Comment choisir une SCPI : la check-list</a>
            </li>
            <li>
              <a href="/guide/scpi-preparer-sa-retraite">SCPI pour préparer sa retraite</a>
            </li>
            <li>
              <a href="/guide/lmnp-residence-geree-retraite">LMNP en résidence gérée et retraite</a>
            </li>
            <li>
              <a href="/guide/revenus-locatifs-et-retraite-cumul-impots-cotisations">Revenus locatifs et retraite : cumul, impôts, cotisations</a>
            </li>
            <li>
              <a href="/guide/investir-100000-euros-pour-la-retraite">Investir 100 000 € pour la retraite</a>
            </li>
            <li>
              <a href="/strategies/immobilier-retraite">Notre page stratégie : immobilier et retraite</a>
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé. Les règles et
              taux cités sont ceux en vigueur en novembre 2026 ; le projet de loi de finances pour
              2027 n'étant pas adopté à cette date, la fiscalité du LMNP peut évoluer. Les exemples
              chiffrés sont fictifs. Un investissement immobilier, en direct ou via une SCPI, présente un risque de perte en
              capital, une liquidité limitée, et les performances passées ne préjugent pas des
              performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Quelle place pour l'immobilier dans votre retraite ?" />
    </>
  );
}
