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
          <span className="eyebrow">Guide pratique · Construire son capital retraite</span>
          <h1>Investir {euros(capital)} pour la retraite : diversifier et protéger</h1>
          <p className="sub">
            Garanties par établissement, plusieurs enveloppes, ordre de remplissage, immobilier ou
            financier, fiscalité de sortie et transmission, sans promesse de rendement. Mis à jour
            en {maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> à {euros(capital)}, la question change de nature : il
              ne s'agit plus seulement de choisir un produit, mais de ne pas tout concentrer. Les
              garanties légales sont plafonnées par établissement : {euros(fgdr)} pour les dépôts
              bancaires, {euros(fgap)} par assureur pour l'assurance-vie. Placés sur un seul
              contrat, {euros(capital)} ne seraient couverts qu'à hauteur de {pct(partFgapUnSeulContrat)} par
              le fonds de garantie des assurances (sous réserve de son champ d'application). Une
              démarche en cinq temps tient la route : réserve, plafond PER, PEA, assurance-vie
              répartie, puis immobilier en poche limitée, avec un regard sur la sortie et la
              transmission. Aucune répartition n'est une recommandation.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#garanties">Que couvrent les garanties, et pourquoi diversifier les établissements ?</a></li>
              <li><a href="#etapes">Comment investir {euros(capital)}, étape par étape ?</a></li>
              <li><a href="#ordre">Dans quel ordre remplir les enveloppes ?</a></li>
              <li><a href="#repartition">Une répartition illustrative sur {euros(capital)}</a></li>
              <li><a href="#immo">Immobilier ou financier : que comparer ?</a></li>
              <li><a href="#sortie">Quelle fiscalité à la sortie ? Un exemple calculé</a></li>
              <li><a href="#transmission">Et la transmission ?</a></li>
              <li><a href="#documents">Documents, délais et check-list</a></li>
              <li><a href="#tableau">Quand ça vaut le coup, quand éviter</a></li>
              <li><a href="#pieges">Pièges fréquents</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Prenons un cas composite, sans lien avec une personne réelle : un couple de{" "}
            {H.age} ans, deux enfants, dont les revenus cumulés placent le foyer dans la tranche
            de {pct(H.tmi)} (hypothèse), vend un bien locatif et dispose de {euros(capital)} sur un
            compte courant. La banque propose un contrat d'assurance-vie maison pour la totalité,
            un ami évoque la SCPI, un article vante le PER. Aucune de ces propositions ne
            regarde l'ensemble : plafonds de garantie, calendrier fiscal, sortie, transmission.
          </p>
          <p>
            Ce guide est complémentaire de celui sur{" "}
            <a href="/guide/investir-100000-euros-pour-la-retraite">100 000 €</a> : ici, l'accent
            est mis sur la diversification des établissements, l'ordre de remplissage des
            enveloppes et la sortie. Pour une somme plus modeste, voir{" "}
            <a href="/guide/investir-50000-euros-pour-la-retraite">le guide sur 50 000 €</a>.
          </p>

          <h2 id="garanties">Que couvrent les garanties, et pourquoi diversifier les établissements ?</h2>
          <p>
            Deux mécanismes distincts existent. La garantie des dépôts bancaires protège les
            comptes et livrets dans la limite de {euros(fgdr)} par déposant et par établissement.
            Le fonds de garantie des assurances de personnes protège les contrats d'assurance-vie
            dans la limite de {euros(fgap)} par assuré et par assureur, tous contrats confondus
            chez cet assureur (plafonds publiés par les deux fonds, cités en sources). Ils ne
            couvrent pas la baisse des marchés, seulement la défaillance de l'établissement.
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
                  <td>Poche assurance-vie de {euros(rep.av)}, répartie sur {H.nombreAssureursAv} assureurs</td>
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
            La répartition entre plusieurs assureurs a un coût en temps et parfois en frais
            (plusieurs contrats à suivre), et le risque de défaillance reste faible en pratique :
            la décision se pèse. Pour les modalités, voir{" "}
            <a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">
              notre guide sur la garantie et la répartition entre contrats
            </a>
            . Certains contrats étrangers reposent sur un autre mécanisme de protection, voir{" "}
            <a href="/guide/assurance-vie-luxembourgeoise">l'assurance-vie luxembourgeoise</a>.
          </p>

          <h2 id="etapes">Comment investir {euros(capital)}, étape par étape ?</h2>
          <ol>
            <li>
              <strong>Constituer la réserve et fixer le projet</strong> : mois de dépenses, achat
              prévu, aide à des enfants ; ce qui servira à court terme n'est pas de l'épargne
              retraite.
            </li>
            <li>
              <strong>Estimer le besoin à la retraite</strong> avec{" "}
              <a href="/simulateur-retraite">le simulateur de retraite</a>, pour savoir quel
              complément est visé.
            </li>
            <li>
              <strong>Lire les plafonds disponibles</strong> : PER (avis d'impôt) et PEA.
            </li>
            <li>
              <strong>Répartir par horizon et par établissement</strong> pour rester sous les
              plafonds de garantie.
            </li>
            <li>
              <strong>Ouvrir et alimenter</strong> les enveloppes, en échelonnant les versements
              exposés aux marchés.
            </li>
            <li>
              <strong>Désigner les bénéficiaires</strong> de chaque assurance-vie.
            </li>
            <li>
              <strong>Réviser chaque année</strong>, sans réagir à chaque variation de marché.
            </li>
          </ol>

          <h2 id="ordre">Dans quel ordre remplir les enveloppes ?</h2>
          <p>
            Il n'existe pas d'ordre universel, mais une logique de priorité se dégage : on remplit
            d'abord ce qui a un plafond ou un avantage lié au calendrier, puis ce qui est sans
            plafond.
          </p>
          <ol>
            <li>
              <strong>La réserve</strong> : disponible, placée sur des supports sans exposition aux marchés financiers (livrets réglementés, par exemple, dans la limite de leurs plafonds).
            </li>
            <li>
              <strong>Le PER, si la TMI est élevée et le plafond disponible</strong> : le plafond
              est annuel et propre à chaque conjoint, donc le temps joue. Pour le conjoint qui verse,
              avec {euros(H.revenuNetImposable)} de salaire net imposable, le plafond est de{" "}
              {euros(plafondPer)} (minimum {euros(plancherPer)}) : {euros(rep.per)} se déduisent sur {anneesPer} ans.
            </li>
            <li>
              <strong>Le PEA</strong>, qui a un plafond de versements de {euros(plafondPea)} et
              dont l'avantage dépend de l'ancienneté de {dureePea} ans : l'ouvrir tôt compte.
            </li>
            <li>
              <strong>L'assurance-vie</strong>, sans plafond, souple et utile à la transmission ;
              son seuil de {dureeAv} ans compte à partir de l'ouverture.
            </li>
            <li>
              <strong>L'immobilier</strong>, en poche limitée si le reste du patrimoine est
              liquide.
            </li>
          </ol>
          <p>
            Pour le choix entre PER et assurance-vie selon l'âge et la tranche d'imposition, voir{" "}
            <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">notre guide dédié</a>.
          </p>

          <h2 id="repartition">Une répartition illustrative sur {euros(capital)}</h2>
          <div className="note">
            <p>
              Illustration composite, ni recommandation ni projection : aucun rendement n'est
              supposé, et chaque enveloppe peut perdre de la valeur. La réserve est le reliquat de la
              somme.
            </p>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Poche</th>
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
                  <td>poche limitée, horizon long, frais d'entrée élevés</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Cette répartition place {euros(rep.per)} sur le PER, qui ne se versent pas en une
            fois : l'année du versement, une partie de la somme attend sur un support disponible, ce
            qui retarde l'investissement du solde. À {H.age} ans, un PER ouvert maintenant sert
            surtout si la TMI de sortie est inférieure à celle d'entrée ; sinon, l'avantage tend vers
            zéro.
          </p>

          <h2 id="immo">Immobilier ou financier : que comparer ?</h2>
          <p>
            Les deux ne s'opposent pas, mais ne jouent pas le même rôle : l'immobilier ajoute de
            la diversification et des revenus potentiels, le financier de la liquidité. Voici le
            coût d'entrée pour {euros(m)} placés.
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
            Lecture : le coût d'entrée de l'immobilier est nettement supérieur à celui d'un
            ETF en PEA, mais il ne dit rien des rendements ou des risques, qui diffèrent. L'ETF
            ajoute des frais courants annuels de {pct(etf.min)} à {pct(etf.max)} ; l'immobilier de
            gestion, de vacance et de travaux. Un seul bien de {euros(m)} représenterait déjà{" "}
            {pct(pcImmoUnBien)} du capital : la concentration est le vrai sujet. Voir{" "}
            <a href="/guide/immobilier-et-retraite-guide-complet">le guide complet immobilier et retraite</a>,{" "}
            <a href="/guide/scpi-assurance-vie-ou-per">SCPI en assurance-vie ou en PER</a> et, à titre
            d'information, l'analyse dédiée aux SCPI du site partenaire du réseau{" "}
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
                  <th>Enveloppe</th>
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
            Le PER paraît le plus lourd à la sortie parce que ses versements ont été déduits à
            l'entrée : la comparaison se fait sur l'ensemble de la vie du plan, pas sur la seule
            sortie. L'immobilier locatif relève d'une autre logique : revenus fonciers au barème,
            majorés de prélèvements sociaux de {pct(FISCALITE.prelevementsSociaux.immobilier)}, et
            plus-value à la revente. Les modalités du PER sont détaillées dans{" "}
            <a href="/guide/fiscalite-sortie-per">la fiscalité de sortie du PER</a>, et l'ordre
            de retrait dans{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a>. Les taux
            sont ceux de {maj}, à vérifier au moment du retrait.
          </p>

          <h2 id="transmission">Et la transmission ?</h2>
          <p>
            L'assurance-vie est l'enveloppe la plus utilisée pour transmettre : pour les primes
            versées avant 70 ans, un abattement de {euros(abattAv)} s'applique par bénéficiaire. Pour{" "}
            {H.nombreEnfants} enfants, cela représente {euros(capaciteAv)}, bien au-delà de la poche
            de {euros(rep.av)} de l'illustration. La donation offre un autre levier : un abattement
            de {euros(TRANSMISSION.abattementDonationParEnfant)} par parent et par enfant, renouvelable
            tous les {TRANSMISSION.renouvellementDonationAnnees} ans, soit {euros(capaciteDonation)} pour{" "}
            {H.nombreEnfants} enfants et un parent. Le PEA, lui, est clôturé au décès et réintégré
            à la succession. Voir{" "}
            <a href="/guide/donation-ou-assurance-vie-transmission">donation ou assurance-vie</a> et{" "}
            <a href="/guide/epargne-retraite-en-couple-et-transmission">l'épargne retraite en couple</a>.
            Les règles dépendent de la situation familiale : à examiner cas par cas.
          </p>

          <h2 id="documents">Documents, délais et check-list</h2>
          <p>
            Pour {euros(capital)}, l'organisme demande un justificatif d'origine des fonds (acte de
            vente, attestation notariale). Comptez de quelques jours à quelques semaines par
            enveloppe, et plus si un bien immobilier est concerné.
          </p>
          <ul>
            <li>La réserve et le projet de court terme sont isolés de l'épargne retraite.</li>
            <li>Aucun établissement ne détient plus que son plafond de garantie sans que ce soit un choix assumé.</li>
            <li>Le plafond PER et le plafond PEA ont été lus avant de décider.</li>
            <li>Les frais de chaque enveloppe sont chiffrés pour la somme réellement placée.</li>
            <li>Les clauses bénéficiaires sont rédigées pour chaque contrat.</li>
            <li>L'immobilier ne dépasse pas la part qu'on accepterait de voir immobilisée.</li>
          </ul>

          <h2 id="tableau">Quand ça vaut le coup, quand éviter</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Cette démarche vaut le coup si…</th>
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
                  <td>un projet, comme un achat, mobilisera la somme à court terme</td>
                </tr>
                <tr>
                  <td>l'immobilier reste une poche parmi d'autres</td>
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
              <strong>Tout placer chez un seul établissement</strong> par commodité : les garanties
              sont plafonnées.
            </li>
            <li>
              <strong>Confondre garantie et rendement :</strong> la garantie ne couvre pas les
              baisses de marché.
            </li>
            <li>
              <strong>Verser le PER en une fois</strong> sans regarder le plafond annuel.
            </li>
            <li>
              <strong>Surpondérer l'immobilier</strong> après une vente : le capital devient
              illiquide.
            </li>
            <li>
              <strong>Négliger la clause bénéficiaire :</strong> elle conditionne la transmission.
            </li>
            <li>
              <strong>Payer des frais élevés sans les chiffrer</strong> : ils pèsent davantage sur
              un capital qui reste investi longtemps.
            </li>
          </ul>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Comment investir 200 000 euros pour sa retraite ?</h3>
          <p>
            Isolez d'abord la réserve et les projets de court terme, lisez vos plafonds PER et
            PEA, répartissez le reste entre plusieurs enveloppes et plusieurs établissements, puis
            ajoutez une poche immobilière limitée si votre patrimoine reste liquide. Il n'existe
            pas de répartition type.
          </p>

          <h3>Dans quoi investir 200 000 euros ?</h3>
          <p>
            Dans plusieurs enveloppes plutôt qu'une seule : PER selon la TMI, PEA pour
            l'horizon long, assurance-vie pour la souplesse et la transmission, immobilier en poche
            limitée. Le bon dosage dépend de votre âge et de votre tolérance au risque.
          </p>

          <h3>Que faire de 200 000 euros pour la retraite à 60 ans ?</h3>
          <p>
            À l'approche du départ, la liquidité prend du poids et l'horizon des enveloppes
            compte : une assurance-vie ouverte maintenant atteint {dureeAv} ans plus tard qu'un
            contrat ancien. Consultez aussi{" "}
            <a href="/guide/assurance-vie-a-60-ans-ou-a-la-retraite">l'assurance-vie à 60 ans</a>.
          </p>

          <h3>Investir 200 000 euros en bourse : est-ce raisonnable ?</h3>
          <p>
            Une part en actions peut se justifier sur un horizon long, mais en placer la totalité
            expose à des baisses importantes. Le PEA est limité à {euros(plafondPea)} de versements :
            au-delà, assurance-vie ou compte-titres.
          </p>

          <h3>Investir 200 000 euros dans l'immobilier : bonne idée pour la retraite ?</h3>
          <p>
            L'immobilier peut compléter les revenus, mais la totalité sur un seul bien concentre le
            risque, avec des frais d'entrée et une liquidité faible. Voir{" "}
            <a href="/strategies/immobilier-retraite">la stratégie immobilier et retraite</a>.
          </p>

          <h3>Les 200 000 euros sont-ils garantis ?</h3>
          <p>
            Pas intégralement : les dépôts sont garantis jusqu'à {euros(fgdr)} par établissement et
            les contrats d'assurance-vie jusqu'à {euros(fgap)} par assureur, selon le champ de la
            garantie. Aucune garantie ne couvre la baisse des marchés.
          </p>

          <h3>Faut-il répartir sur plusieurs assurances-vie ?</h3>
          <p>
            C'est une piste pour rester sous le plafond de garantie par assureur, au prix d'un suivi
            accru et de frais éventuels. À {euros(rep.av)} de poche, {assureursNecessaires} assureurs
            suffisent pour rester sous {euros(fgap)} chacun (reste hors plafond avec un seul :{" "}
            {euros(resteAvant)}).
          </p>

          <h3>Peut-on transmettre 200 000 euros à ses enfants sans impôt ?</h3>
          <p>
            Cela dépend de l'enveloppe et du mode de transmission. En donation en ligne directe,
            l'abattement est de {euros(TRANSMISSION.abattementDonationParEnfant)} par parent et par
            enfant, renouvelable tous les {TRANSMISSION.renouvellementDonationAnnees} ans ; en
            assurance-vie, un abattement de {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)}{" "}
            par bénéficiaire s'applique aux primes versées avant 70 ans (barèmes en vigueur en {maj}).
            Au-delà, des droits peuvent être dus : la simulation relève d'un notaire ou d'un
            conseiller.
          </p>

          <h3>Faut-il verser une partie des 200 000 euros sur un PER ?</h3>
          <p>
            Seulement si la déduction est utile à votre tranche d'imposition et si le plafond
            disponible la permet : l'avantage est un report d'impôt, car les sommes déduites sont
            imposées à la sortie et bloquées jusqu'à la retraite, sauf cas de déblocage anticipé.
            Voir <a href="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</a>
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Avec {euros(capital)}, la diversification est d'abord une affaire d'établissements et
            d'enveloppes : la réserve isolée, le PER dans la limite du plafond, le PEA tôt, l'assurance-vie
            répartie, l'immobilier en poche limitée. La sortie et la transmission se préparent dès
            l'entrée, parce que les enveloppes n'ont ni la même fiscalité ni le même sort au décès.
          </p>
          <p>
            Pour la vue d'ensemble, voir{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">le guide complet pour préparer sa
            retraite</a>. Pour confronter ces pistes à votre situation, le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> sert à poser le
            cadre avant de décider.
          </p>

          <h2 id="aller-plus-loin">Pour aller plus loin</h2>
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle se
              limite à une piste de réflexion à examiner cas par cas. Les plafonds de garantie,
              taux et règles cités sont ceux en vigueur en {maj} et peuvent évoluer. Le cas est un
              composite pédagogique, sans lien avec une situation réelle, et aucun rendement n'est
              promis. Tout investissement comporte un risque de perte en capital ; les performances
              passées ne préjugent pas des performances futures.
            </p>
          </div>
          <p>
            Pour situer ces choix dans une démarche globale, consultez la page{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a>, puis estimez
            votre besoin avec le <a href="/simulateur-retraite">simulateur retraite</a>. Selon votre
            statut, les règles et plafonds diffèrent : voir nos espaces{" "}
            <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="À 200 000 €, la répartition se décide selon vos plafonds, votre horizon et votre transmission." />
    </>
  );
}
