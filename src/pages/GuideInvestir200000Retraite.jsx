import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  AV_RACHAT,
  ENVELOPPES_NOV2026,
  FISCALITE,
  FRAIS_TYPES,
  GARANTIES,
  PEA_LIGNE_NOV2026,
  PER_PLAFOND,
  TRANSMISSION,
  V3_AVA_GARANTIE_DEPOTS,
  V4_INV200,
  V4_INV200_REPARTITION,
  euros,
  pct,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const H = V4_INV200;
const capital = H.capital;
const depense = H.depenseMensuelle;
const rep = V4_INV200_REPARTITION;
const maj = H.maj;
const dureeAv = AV_RACHAT.dureeTauxReduitAnnees;
const dureePea = FISCALITE.peaExonerationIRApres;
const plafondPea = ENVELOPPES_NOV2026.peaPlafondVersements;
const fgap = GARANTIES.fgapPlafondParAssureParAssureur;
const fgdr = V3_AVA_GARANTIE_DEPOTS.plafondDepotsParDeposantParEtablissement;
const pass = PER_PLAFOND.pass2025;

const r2 = (n) => Math.round(n * 100) / 100;
const fmt = (n) => String(r2(n)).replace(".", ",");
const part = (base, taux) => r2((base * taux) / 100);
const poids = (n) => pct(r2((n / capital) * 100));

// Répartition illustrative : le reliquat est la réserve
const investi = rep.per + rep.av + rep.pea + rep.immo;
const reserve = capital - investi;
const moisReserve = r2(reserve / depense);

// Plafond PER
const abattementFrais = PER_PLAFOND.tauxAbattementFraisProfessionnels;
const plancherPer = Math.round((pass * PER_PLAFOND.tauxPlancherPass) / 100);
const plafondPer = Math.round(
  Math.max(
    (Math.min(H.revenuNetImposable * (1 - abattementFrais / 100), pass * PER_PLAFOND.multiplePassMaximum) *
      PER_PLAFOND.tauxRevenusActivite) / 100,
    plancherPer
  )
);
const anneesPer = Math.ceil(rep.per / plafondPer);
const economiePer = part(rep.per, H.tmi);

// Garanties
const partFgapUnSeulContrat = r2((fgap / capital) * 100);
const partFgdrUnSeulCompte = r2((fgdr / capital) * 100);
const parAssureur = r2(rep.av / H.nombreAssureursAv);
const assureursNecessaires = Math.ceil(rep.av / fgap);
const resteAvant = r2(Math.max(rep.av - fgap, 0));

// PEA
const pcPlafondPea = r2((rep.pea / plafondPea) * 100);
const resteEnveloppePea = plafondPea - rep.pea;

// Immobilier / financier sur la même somme
const m = H.montantImmoComparaison;
const scpiE = FRAIS_TYPES.scpiEntree;
const notaire = FRAIS_TYPES.immobilierLocatif.fraisNotaireAncien;
const gH = PEA_LIGNE_NOV2026.grilleHaute;
const gB = PEA_LIGNE_NOV2026.grilleBasse;
const etf = FRAIS_TYPES.etf.fraisCourants;
const pcImmoUnBien = r2((m / capital) * 100);

// Fiscalité de sortie sur un retrait de même montant
const R = H.retraitIllustratif;
const gains = r2((R * H.partGainsRetraitPct) / 100);
const versementsPart = r2(R - gains);
const psAv = part(gains, FISCALITE.prelevementsSociaux.assuranceVie);
const irAv = part(Math.max(gains - FISCALITE.avAbattementAnnuelSeul, 0), FISCALITE.avTauxReduitApres8Ans);
const totAv = r2(psAv + irAv);
const totPea = part(gains, FISCALITE.prelevementsSociaux.pea);
const totCto = part(gains, FISCALITE.pfuIR + FISCALITE.prelevementsSociaux.cto);
const perBareme = part(versementsPart, H.tmiSortieHypothese);
const perGains = part(gains, FISCALITE.pfuIR + FISCALITE.prelevementsSociaux.per);
const totPer = r2(perBareme + perGains);

// Transmission
const abattAv = TRANSMISSION.abattementSuccessionAvParBeneficiaire;
const capaciteAv = abattAv * H.nombreEnfants;
const capaciteDonation = TRANSMISSION.abattementDonationParEnfant * H.nombreEnfants;

const sources = [
  {
    label: "Service-Public.gouv.fr, fiche F22414 : fiscalité des revenus d'un contrat d'assurance-vie",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22414",
  },
  {
    label: "Service-Public.gouv.fr, fiche F34982 : plan d'épargne retraite (PER), versements, déduction, sortie",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982",
  },
  {
    label: "Service-Public.gouv.fr, fiche F14709 : cotisations d'épargne retraite (déduction)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14709",
  },
  {
    label: "Service-Public.gouv.fr, fiche F2385 : plan d'épargne en actions (PEA)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2385",
  },
  {
    label: "impots.gouv.fr, « Les revenus mobiliers » : prélèvements sociaux, PEA, assurance-vie",
    url: "https://www.impots.gouv.fr/particulier/les-revenus-mobiliers",
  },
  {
    label: "FGAP (Fonds de garantie des assurances de personnes), questions fréquentes : plafond d'indemnisation par assuré",
    url: "https://www.fgap.fr/?page_id=69",
  },
  {
    label: "FGDR (Fonds de garantie des dépôts et de résolution) : garantie des dépôts bancaires",
    url: "https://www.garantiedesdepots.fr",
  },
  {
    label: "AMF, espace épargnants : risques, frais et documents d'information des placements",
    url: "https://www.amf-france.org/fr/espace-epargnants",
  },
  {
    label: "Légifrance, Code des assurances, Code monétaire et financier et Code général des impôts : accès par la racine du site",
    url: "https://www.legifrance.gouv.fr",
  },
];

export default function GuideInvestir200000Retraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Épargne retraite</span>
          <h1>Investir {euros(capital)} pour la retraite : diversifier et protéger</h1>
          <p className="sub">
            Entre combien d'établissements répartir la somme, quel placement remplir en premier,
            combien d'impôt à la sortie et ce que recevront vos enfants. Mis à jour en {maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> ne placez pas {euros(capital)} au même endroit. Les
              garanties légales sont plafonnées par établissement : {euros(fgdr)} pour les dépôts
              bancaires, {euros(fgap)} par assureur pour l'assurance-vie. Sur un seul
              contrat, {euros(capital)} ne seraient couverts qu'à hauteur de {pct(partFgapUnSeulContrat)} par
              le fonds de garantie des assurances (sous réserve de son champ d'application). L'ordre
              qui nous paraît logique : une réserve, le PER dans la limite du plafond
              et si votre tranche d'imposition est élevée, le PEA, une assurance-vie répartie entre
              assureurs, puis un peu d'immobilier.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#garanties">Que couvrent les garanties légales ?</a></li>
              <li><a href="#etapes">Comment investir {euros(capital)}, étape par étape ?</a></li>
              <li><a href="#ordre">Par quel placement commencer ?</a></li>
              <li><a href="#repartition">Un exemple de répartition sur {euros(capital)}</a></li>
              <li><a href="#immo">Immobilier ou financier : que comparer ?</a></li>
              <li><a href="#sortie">Quelle fiscalité à la sortie ? Un exemple calculé</a></li>
              <li><a href="#transmission">Et la transmission ?</a></li>
              <li><a href="#documents">Documents, délais et check-list</a></li>
              <li><a href="#tableau">Quand ça vaut le coup, quand éviter</a></li>
              <li><a href="#pieges">Pièges fréquents</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Avant de décider</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Notre exemple est inventé. Un couple de {H.age} ans, deux enfants, imposé dans la tranche
            de {pct(H.tmi)}, vient de vendre un bien locatif et a {euros(capital)} sur un
            compte courant. La banque propose de tout mettre sur son assurance-vie maison, un ami
            parle de SCPI, un article vante le PER. Personne ne leur a parlé des plafonds de
            garantie, de l'impôt à la sortie ni de ce que recevront les enfants.
          </p>
          <p>
            C'est de cela que nous parlons ici. Pour une somme plus modeste, lisez plutôt{" "}
            <a href="/guide/investir-100000-euros-pour-la-retraite">le guide sur 100 000 €</a>, qui
            compare trois âges, ou{" "}
            <a href="/guide/investir-50000-euros-pour-la-retraite">le guide sur 50 000 €</a>.
          </p>

          <h2 id="garanties">Que couvrent les garanties légales ?</h2>
          <p>
            La garantie des dépôts bancaires protège les comptes et livrets dans la limite
            de {euros(fgdr)} par déposant et par établissement. Pour l'assurance-vie, c'est le fonds
            de garantie des assurances de personnes qui intervient, dans la limite
            de {euros(fgap)} par assuré et par assureur, tous contrats confondus chez cet assureur
            (plafonds publiés par les deux fonds, cités en sources). Les deux jouent quand
            l'établissement fait défaut. Ils ne couvrent pas la baisse des marchés.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Situation</th>
                  <th>Calcul</th>
                  <th>Part couverte</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{euros(capital)} sur un seul contrat d'assurance-vie</td>
                  <td>{euros(fgap)} ÷ {euros(capital)}</td>
                  <td>{pct(partFgapUnSeulContrat)}</td>
                </tr>
                <tr>
                  <td>{euros(capital)} sur un seul compte bancaire</td>
                  <td>{euros(fgdr)} ÷ {euros(capital)}</td>
                  <td>{pct(partFgdrUnSeulCompte)}</td>
                </tr>
                <tr>
                  <td>{euros(rep.av)} en assurance-vie, répartis sur {H.nombreAssureursAv} assureurs</td>
                  <td>{euros(parAssureur)} par assureur, sous le plafond de {euros(fgap)}</td>
                  <td>intégralement dans le plafond</td>
                </tr>
                <tr>
                  <td>Réserve de {euros(reserve)}</td>
                  <td>sous le plafond de {euros(fgdr)} par établissement</td>
                  <td>intégralement dans le plafond</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Le risque de défaillance reste faible en pratique, et suivre plusieurs contrats prend du
            temps, parfois des frais. Pour les {euros(rep.av)} de notre
            exemple, {H.nombreAssureursAv} assureurs suffisent. Pour les modalités, voir{" "}
            <a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">
              notre guide sur la garantie et la répartition entre contrats
            </a>
            . Certains contrats étrangers reposent sur un autre mécanisme de protection : voir{" "}
            <a href="/guide/assurance-vie-luxembourgeoise">l'assurance-vie luxembourgeoise</a>.
          </p>

          <h2 id="etapes">Comment investir {euros(capital)}, étape par étape ?</h2>
          <ol>
            <li>
              <strong>Mettre de côté la réserve et l'argent des projets proches.</strong> Quelques
              mois de dépenses, un achat prévu, une aide à des enfants : ce qui servira à court terme
              n'est pas de l'épargne retraite.
            </li>
            <li>
              <strong>Estimer le besoin à la retraite</strong> avec{" "}
              <a href="/simulateur-retraite">le simulateur de retraite</a>, pour savoir quel
              complément vous cherchez.
            </li>
            <li>
              <strong>Lire les plafonds disponibles</strong> : PER (avis d'impôt) et PEA.
            </li>
            <li>
              <strong>Répartir par horizon et par établissement</strong> pour rester sous les
              plafonds de garantie.
            </li>
            <li>
              <strong>Ouvrir les contrats et verser</strong>, en échelonnant les versements exposés
              aux marchés.
            </li>
            <li>
              <strong>Désigner les bénéficiaires</strong> de chaque assurance-vie.
            </li>
            <li>
              <strong>Réviser chaque année</strong>, sans réagir à chaque variation de marché.
            </li>
          </ol>

          <h2 id="ordre">Par quel placement commencer ?</h2>
          <p>
            Après la réserve, commencez par les placements qui ont un plafond ou un avantage lié au
            calendrier. Ceux qui n'ont pas de plafond peuvent attendre.
          </p>
          <ol>
            <li>
              <strong>La réserve</strong>, disponible à tout moment et sans exposition aux marchés
              financiers (livrets réglementés, par exemple, dans la limite de leurs plafonds).
            </li>
            <li>
              <strong>Le PER, si la TMI est élevée et le plafond disponible.</strong> Le plafond
              est annuel et propre à chaque conjoint : mieux vaut s'y prendre tôt. Pour le conjoint
              qui verse,
              avec {euros(H.revenuNetImposable)} de salaire net imposable, le plafond est de{" "}
              {euros(plafondPer)} (minimum {euros(plancherPer)}) : {euros(rep.per)} se déduisent sur {anneesPer} ans.
            </li>
            <li>
              <strong>Le PEA</strong>, qui a un plafond de versements de {euros(plafondPea)} et
              dont l'avantage fiscal demande {dureePea} ans d'ancienneté. Mieux vaut l'ouvrir tôt.
            </li>
            <li>
              <strong>L'assurance-vie</strong>, sans plafond, avec un argent qui reste accessible et
              des avantages pour la transmission. Son seuil de {dureeAv} ans se compte à partir de
              l'ouverture.
            </li>
            <li>
              <strong>L'immobilier</strong>, pour une part limitée, si vous pouvez récupérer le reste
              facilement.
            </li>
          </ol>
          <p>
            Pour le choix entre PER et assurance-vie selon l'âge et la tranche d'imposition, voir{" "}
            <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">notre guide dédié</a>.
          </p>

          <h2 id="repartition">Un exemple de répartition sur {euros(capital)}</h2>
          <div className="note">
            <p>
              Cet exemple n'est pas une recommandation. Aucun rendement n'est supposé, et chacun de
              ces placements peut perdre de la valeur. La réserve est ce qui reste de la somme.
            </p>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Placement</th>
                  <th>Montant</th>
                  <th>Part</th>
                  <th>Commentaire</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Réserve de précaution</td>
                  <td>{euros(reserve)}</td>
                  <td>{poids(reserve)}</td>
                  <td>{fmt(moisReserve)} mois de dépenses de {euros(depense)}, sous le plafond de garantie des dépôts</td>
                </tr>
                <tr>
                  <td>PER</td>
                  <td>{euros(rep.per)}</td>
                  <td>{poids(rep.per)}</td>
                  <td>
                    déductible sur {anneesPer} ans ; économie d'impôt de {euros(economiePer)} si la
                    TMI reste de {pct(H.tmi)} (simplification : le barème est progressif)
                  </td>
                </tr>
                <tr>
                  <td>PEA</td>
                  <td>{euros(rep.pea)}</td>
                  <td>{poids(rep.pea)}</td>
                  <td>{pct(pcPlafondPea)} du plafond de {euros(plafondPea)}, reste {euros(resteEnveloppePea)} de capacité</td>
                </tr>
                <tr>
                  <td>Assurance-vie</td>
                  <td>{euros(rep.av)}</td>
                  <td>{poids(rep.av)}</td>
                  <td>répartie sur {H.nombreAssureursAv} assureurs : {euros(parAssureur)} chacun</td>
                </tr>
                <tr>
                  <td>Immobilier (SCPI)</td>
                  <td>{euros(rep.immo)}</td>
                  <td>{poids(rep.immo)}</td>
                  <td>part limitée, horizon long, frais d'entrée élevés</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Les {euros(rep.per)} destinés au PER ne se versent pas en une fois. Une partie attend donc
            sur un support disponible, ce qui retarde son investissement. À {H.age} ans, un PER ouvert
            maintenant sert surtout si la TMI de sortie est inférieure à celle d'entrée. Si elle est
            la même, l'avantage tend vers zéro.
          </p>

          <h2 id="immo">Immobilier ou financier : que comparer ?</h2>
          <p>
            Vous pouvez avoir les deux. L'immobilier diversifie et peut rapporter des loyers ; les
            placements financiers se revendent plus vite. La première différence se voit à l'achat,
            ici pour {euros(m)} placés.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Placement de {euros(m)}</th>
                  <th>Calcul</th>
                  <th>Coût d'entrée</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Parts de SCPI</td>
                  <td>{euros(m)} × {pct(scpiE.min)} à {pct(scpiE.max)}</td>
                  <td>de {euros(part(m, scpiE.min))} à {euros(part(m, scpiE.max))}</td>
                </tr>
                <tr>
                  <td>Bien locatif ancien (frais de notaire)</td>
                  <td>{euros(m)} × {pct(notaire.min)} à {pct(notaire.max)}</td>
                  <td>de {euros(part(m, notaire.min))} à {euros(part(m, notaire.max))}</td>
                </tr>
                <tr>
                  <td>ETF en PEA (courtage, un ordre)</td>
                  <td>{euros(m)} × {pct(gB.courtagePct)} à {pct(gH.courtagePct)}</td>
                  <td>de {euros(part(m, gB.courtagePct))} à {euros(part(m, gH.courtagePct))}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            L'immobilier coûte nettement plus cher à l'entrée qu'un ETF en PEA. Cela ne dit rien des
            rendements ni des risques, qui diffèrent. Il faut aussi compter, chaque année, des frais
            courants de {pct(etf.min)} à {pct(etf.max)} pour l'ETF, et pour l'immobilier la gestion,
            la vacance et les travaux. Surtout, un seul bien de {euros(m)} représenterait déjà{" "}
            {pct(pcImmoUnBien)} du capital. Voir{" "}
            <a href="/guide/immobilier-et-retraite-guide-complet">le guide complet immobilier et retraite</a>,{" "}
            <a href="/guide/scpi-assurance-vie-ou-per">SCPI en assurance-vie ou en PER</a> et
            l'analyse dédiée aux SCPI du site partenaire du réseau{" "}
            <a href="https://scpirentable.fr" target="_blank" rel="noopener">
              scpirentable.fr
            </a>
            .
          </p>

          <h2 id="sortie">Quelle fiscalité à la sortie ? Un exemple calculé</h2>
          <p>
            Pour un retrait de {euros(R)} comprenant {pct(H.partGainsRetraitPct)} de gains, soit{" "}
            {euros(gains)} (hypothèse de calcul, pas un rendement), pour une personne seule :
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Placement</th>
                  <th>Calcul</th>
                  <th>Impôt et prélèvements</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Assurance-vie de plus de {dureeAv} ans</td>
                  <td>
                    impôt sur le revenu : {euros(gains)} − {euros(FISCALITE.avAbattementAnnuelSeul)} d'abattement
                    = {euros(Math.max(gains - FISCALITE.avAbattementAnnuelSeul, 0))}, soit {euros(irAv)} ;
                    prélèvements sociaux : {euros(gains)} × {pct(FISCALITE.prelevementsSociaux.assuranceVie)}
                  </td>
                  <td>{euros(totAv)}</td>
                </tr>
                <tr>
                  <td>PEA de plus de {dureePea} ans</td>
                  <td>prélèvements sociaux : {euros(gains)} × {pct(FISCALITE.prelevementsSociaux.pea)}</td>
                  <td>{euros(totPea)}</td>
                </tr>
                {/* À VÉRIFIER : PS de 18,6 % sur les gains d'un PER assurantiel — position DGFiP rapportée par la presse (13/01/2026), sans instruction BOFiP publiée */}
                <tr>
                  <td>PER, sortie en capital</td>
                  <td>
                    {euros(versementsPart)} × {pct(H.tmiSortieHypothese)} (barème) = {euros(perBareme)} ;{" "}
                    {euros(gains)} × {pct(FISCALITE.pfuIR + FISCALITE.prelevementsSociaux.per)} = {euros(perGains)}
                  </td>
                  <td>{euros(totPer)}</td>
                </tr>
                <tr>
                  <td>Compte-titres ordinaire</td>
                  <td>{euros(gains)} × {pct(FISCALITE.pfuIR + FISCALITE.prelevementsSociaux.cto)}</td>
                  <td>{euros(totCto)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Le PER est le plus taxé à la sortie parce que ses versements ont été déduits à l'entrée.
            Pour le comparer aux autres, tenez compte de l'économie d'impôt obtenue au moment de
            verser.
          </p>
          <p>
            L'immobilier locatif est imposé autrement : les revenus fonciers passent au barème,
            avec {pct(FISCALITE.prelevementsSociaux.immobilier)} de prélèvements sociaux en plus, et
            la plus-value suit ses propres règles à la revente. Les modalités du PER sont détaillées dans{" "}
            <a href="/guide/fiscalite-sortie-per">la fiscalité de sortie du PER</a>, et l'ordre
            de retrait dans{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a>. Les taux
            sont ceux de {maj}, à vérifier au moment du retrait.
          </p>

          <h2 id="transmission">Et la transmission ?</h2>
          <p>
            L'assurance-vie est le placement le plus utilisé pour transmettre. Pour les primes
            versées avant 70 ans, un abattement de {euros(abattAv)} s'applique par bénéficiaire. Avec{" "}
            {H.nombreEnfants} enfants, cela représente {euros(capaciteAv)}, bien plus que
            les {euros(rep.av)} de notre exemple.
          </p>
          <p>
            Vous pouvez aussi donner de votre vivant : l'abattement est
            de {euros(TRANSMISSION.abattementDonationParEnfant)} par parent et par enfant, renouvelable
            tous les {TRANSMISSION.renouvellementDonationAnnees} ans, soit {euros(capaciteDonation)} pour{" "}
            {H.nombreEnfants} enfants et un parent. Le PEA, lui, est clôturé au décès et réintégré
            à la succession. Voir{" "}
            <a href="/guide/donation-ou-assurance-vie-transmission">donation ou assurance-vie</a> et{" "}
            <a href="/guide/epargne-retraite-en-couple-et-transmission">l'épargne retraite en couple</a>.
            Le résultat dépend de votre situation familiale, à commencer par le nombre d'enfants.
          </p>

          <h2 id="documents">Documents, délais et check-list</h2>
          <p>
            Pour {euros(capital)}, l'organisme demande un justificatif d'origine des fonds (acte de
            vente, attestation notariale). Chaque ouverture prend de quelques jours à quelques
            semaines, et plus si un bien immobilier est concerné.
          </p>
          <p>
            Avant de signer, vérifiez que :
          </p>
          <ul>
            <li>la réserve et l'argent des projets proches sont à part de l'épargne retraite ;</li>
            <li>aucun établissement ne détient plus que son plafond de garantie, ou alors vous l'avez décidé en connaissance de cause ;</li>
            <li>vous connaissez votre plafond PER et votre plafond PEA ;</li>
            <li>les frais de chaque contrat sont chiffrés pour la somme réellement placée ;</li>
            <li>la clause bénéficiaire est rédigée pour chaque contrat ;</li>
            <li>l'immobilier ne dépasse pas la part que vous accepteriez de voir bloquée.</li>
          </ul>

          <h2 id="tableau">Quand ça vaut le coup, quand éviter</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Investir ainsi vaut le coup si…</th>
                  <th>Mieux vaut éviter ou différer si…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>vous répartissez entre établissements au-delà des plafonds de garantie</td>
                  <td>vous multipliez les contrats au point de ne plus les suivre</td>
                </tr>
                <tr>
                  <td>la TMI est élevée et le plafond PER est disponible</td>
                  <td>la TMI sera aussi élevée à la retraite</td>
                </tr>
                <tr>
                  <td>l'horizon dépasse {dureePea} à {dureeAv} ans pour PEA et assurance-vie</td>
                  <td>vous aurez besoin de la somme à court terme, pour un achat par exemple</td>
                </tr>
                <tr>
                  <td>l'immobilier reste un placement parmi d'autres</td>
                  <td>un seul bien ou une seule SCPI concentrerait le capital</td>
                </tr>
                <tr>
                  <td>la transmission est préparée avec une clause bénéficiaire à jour</td>
                  <td>une offre promet un rendement ou une fiscalité garantis</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="pieges">Pièges fréquents</h2>
          <ul>
            <li>
              <strong>Tout placer chez un seul établissement</strong> par commodité, alors que les
              garanties sont plafonnées.
            </li>
            <li>
              <strong>Se croire protégé d'une baisse.</strong> La garantie légale ne couvre pas les
              baisses de marché.
            </li>
            <li>
              <strong>Verser le PER en une fois</strong> sans regarder le plafond annuel.
            </li>
            <li>
              <strong>Remettre trop d'argent dans l'immobilier</strong> après une vente. Le capital
              devient difficile à récupérer.
            </li>
            <li>
              <strong>Négliger la clause bénéficiaire.</strong> C'est elle qui désigne qui recevra
              l'argent.
            </li>
            <li>
              <strong>Payer des frais élevés sans les chiffrer.</strong> Plus le capital reste
              investi longtemps, plus ils pèsent.
            </li>
          </ul>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Comment investir 200 000 euros pour sa retraite ?</h3>
          <p>
            Mettez d'abord à part la réserve et l'argent des projets proches. Vérifiez vos plafonds
            PER et PEA, puis répartissez le reste entre plusieurs placements et plusieurs
            établissements. Ajoutez un peu d'immobilier si le reste de votre argent est facile à
            récupérer.
          </p>

          <h3>Dans quoi investir 200 000 euros ?</h3>
          <p>
            Dans plusieurs placements : le PER si votre TMI est élevée, le PEA pour le long terme,
            l'assurance-vie pour garder l'argent accessible et transmettre, l'immobilier pour une
            part limitée. Le dosage dépend de votre âge et des baisses que vous pouvez supporter.
          </p>

          <h3>Que faire de 200 000 euros pour la retraite à 60 ans ?</h3>
          <p>
            À l'approche du départ, gardez une plus grande part disponible. Si vous avez déjà une
            assurance-vie, regardez sa date d'ouverture : elle atteindra ses {dureeAv} ans avant un
            contrat ouvert aujourd'hui. Consultez aussi{" "}
            <a href="/guide/assurance-vie-a-60-ans-ou-a-la-retraite">l'assurance-vie à 60 ans</a>.
          </p>

          <h3>Investir 200 000 euros en bourse : est-ce raisonnable ?</h3>
          <p>
            Une part en actions peut se justifier sur un horizon long, mais tout y placer expose à
            des baisses importantes. Le PEA est limité à {euros(plafondPea)} de versements. Au-delà,
            il reste l'assurance-vie ou le compte-titres.
          </p>

          <h3>Investir 200 000 euros dans l'immobilier : bonne idée pour la retraite ?</h3>
          <p>
            Pour une partie, pourquoi pas : l'immobilier peut compléter les revenus. Mettre la
            totalité dans un seul bien concentre le risque, avec des frais d'entrée et une revente
            lente. Voir{" "}
            <a href="/strategies/immobilier-retraite">notre page sur l'immobilier et la retraite</a>.
          </p>

          <h3>Les 200 000 euros sont-ils garantis ?</h3>
          <p>
            Pas intégralement : les dépôts sont garantis jusqu'à {euros(fgdr)} par établissement et
            les contrats d'assurance-vie jusqu'à {euros(fgap)} par assureur, selon le champ de la
            garantie. Aucune garantie ne couvre la baisse des marchés.
          </p>

          <h3>Faut-il répartir sur plusieurs assurances-vie ?</h3>
          <p>
            Oui, si vous voulez rester sous le plafond de garantie par assureur et acceptez de suivre
            plusieurs contrats, avec des frais éventuels. Pour {euros(rep.av)}, {assureursNecessaires}{" "}
            assureurs suffisent à rester sous {euros(fgap)} chacun. Avec un seul,{" "}
            {euros(resteAvant)} dépasseraient le plafond.
          </p>

          <h3>Peut-on transmettre 200 000 euros à ses enfants sans impôt ?</h3>
          <p>
            C'est possible dans la limite des abattements. En donation en ligne directe, l'abattement
            est de {euros(TRANSMISSION.abattementDonationParEnfant)} par parent et par
            enfant, renouvelable tous les {TRANSMISSION.renouvellementDonationAnnees} ans ; en
            assurance-vie, un abattement de {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)}{" "}
            par bénéficiaire s'applique aux primes versées avant 70 ans (barèmes en vigueur en {maj}).
            Au-delà, des droits peuvent être dus : faites faire la simulation par un notaire ou un
            conseiller.
          </p>

          <h3>Faut-il verser une partie des 200 000 euros sur un PER ?</h3>
          <p>
            Seulement si la déduction est utile à votre tranche d'imposition et si votre plafond le
            permet. L'impôt est reporté : les sommes déduites sont imposées à la sortie. Elles sont
            aussi bloquées jusqu'à la retraite, sauf cas de déblocage anticipé.
            Voir <a href="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</a>
          </p>

          <h2 id="synthese">Avant de décider</h2>
          <p>
            Pensez à la sortie et à la transmission dès l'ouverture des contrats : un PER, un PEA et
            une assurance-vie ne sont pas imposés de la même façon et n'ont pas le même sort au décès.
          </p>
          <p>
            Si vous n'avez pas encore estimé votre future pension, commencez par{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">le guide complet pour préparer sa
            retraite</a>. Si la somme est déjà sur votre compte, nous pouvons regarder ensemble la
            répartition pendant un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>.
          </p>

          <h2 id="aller-plus-loin">À lire aussi</h2>
          <ul>
            <li><a href="/guide/investir-100000-euros-pour-la-retraite">Investir 100 000 € pour la retraite</a></li>
            <li><a href="/guide/meilleure-enveloppe-retraite">Quelle enveloppe pour sa retraite : comparatif</a></li>
            <li><a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">Assurance-vie : garantie et répartition entre contrats</a></li>
            <li><a href="/guide/ordre-de-decaissement-retraite">Ordre de décaissement à la retraite</a></li>
            <li><a href="/guide/donation-ou-assurance-vie-transmission">Donation ou assurance-vie pour transmettre</a></li>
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : nous ne
              connaissons ni vos revenus, ni vos contrats, ni vos projets. Les plafonds de garantie,
              taux et règles cités sont ceux en vigueur en {maj} et peuvent évoluer. Tout
              investissement comporte un risque de perte en capital ; les performances passées ne
              préjugent pas des performances futures.
            </p>
          </div>
          <p>
            La page <a href="/retraite-par-capitalisation">retraite par capitalisation</a> présente
            l'ensemble du sujet, et le <a href="/simulateur-retraite">simulateur retraite</a> estime
            votre besoin. Les règles et plafonds changent avec le statut : voir nos espaces{" "}
            <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="200 000 € à placer pour la retraite ? Parlons de la répartition." />
    </>
  );
}
