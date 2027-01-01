import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  AV_RACHAT,
  ENVELOPPES_NOV2026,
  FISCALITE,
  FRAIS_TYPES,
  PEA_LIGNE_NOV2026,
  PER_PLAFOND,
  V4_INV50,
  euros,
  pct,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const H = V4_INV50;
const capital = H.capital;
const depense = H.depenseMensuelle;
const ageDepart = H.ageDepart;
const dureeAv = AV_RACHAT.dureeTauxReduitAnnees;
const dureePea = FISCALITE.peaExonerationIRApres;
const pass = PER_PLAFOND.pass2025;
const plafondPea = ENVELOPPES_NOV2026.peaPlafondVersements;
const maj = H.maj;

const r2 = (n) => Math.round(n * 100) / 100;
const fmt = (n) => String(r2(n)).replace(".", ",");
const part = (base, taux) => r2((base * taux) / 100);

// Plafond annuel de déduction PER d'un salarié (même règle que le guide du plafond PER)
const abattementFrais = PER_PLAFOND.tauxAbattementFraisProfessionnels;
const plafondPer = (revenu) => {
  const plancher = (pass * PER_PLAFOND.tauxPlancherPass) / 100;
  const maxRevenus = pass * PER_PLAFOND.multiplePassMaximum;
  const net = revenu * (1 - abattementFrais / 100);
  const plafond = (Math.min(net, maxRevenus) * PER_PLAFOND.tauxRevenusActivite) / 100;
  return Math.round(Math.max(plafond, plancher));
};
const plancherPer = Math.round((pass * PER_PLAFOND.tauxPlancherPass) / 100);

const profils = H.profils.map((p) => {
  const investi = p.per + p.av + p.pea + p.scpi;
  const reserve = capital - investi;
  const plafond = plafondPer(p.revenuNetImposable);
  return {
    ...p,
    reserve,
    moisReserve: r2(reserve / depense),
    plafond,
    anneesPer: p.per > 0 ? Math.ceil(p.per / plafond) : 0,
    economiePer: part(p.per, p.tmi),
    impotSortieSiBasse: part(p.per, H.tmiSortieHypothese),
    impotSortieSiIdentique: part(p.per, p.tmi),
    horizon: Math.max(ageDepart - p.age, 0),
    ageAv: p.age + dureeAv,
    agePea: p.age + dureePea,
  };
});
const [pA, pB, pC] = profils;
const noms = {
  jeune: "Profil 1 · constitution",
  milieu: "Profil 2 · milieu de carrière",
  proche: "Profil 3 · approche du départ",
};

// Réserve de précaution : fourchette de 3 à 6 mois (repère usuel, non une règle)
const reserve3 = 3 * depense;
const reserve6 = 6 * depense;

// Fiscalité de sortie comparée sur une même part de gains
const gains = H.gainsRetraitIllustratif;
const irAv = part(Math.max(gains - FISCALITE.avAbattementAnnuelSeul, 0), FISCALITE.avTauxReduitApres8Ans);
const psAv = part(gains, FISCALITE.prelevementsSociaux.assuranceVie);
const totalAv = r2(irAv + psAv);
const psPea = part(gains, FISCALITE.prelevementsSociaux.pea);
const totalCto = part(gains, FISCALITE.pfuIR + FISCALITE.prelevementsSociaux.cto);

// Frais sur le profil 2
const gH = PEA_LIGNE_NOV2026.grilleHaute;
const gB = PEA_LIGNE_NOV2026.grilleBasse;
const peaCourtageHaut = part(pB.pea, gH.courtagePct);
const peaCourtageBas = part(pB.pea, gB.courtagePct);
const peaGardeHaut = part(pB.pea, gH.droitsGardePct);
const peaGardeBas = part(pB.pea, gB.droitsGardePct);
const mensualitePea = r2(pB.pea / H.echelonnementMois);
const bq = FRAIS_TYPES.contratBancaireTraditionnel;
const net = FRAIS_TYPES.contratInternet;
const scpiE = FRAIS_TYPES.scpiEntree;

const sources = [
  {
    label: "Service-Public.gouv.fr, fiche F34982 : plan d'épargne retraite (PER), versements, déduction, sortie",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982",
  },
  {
    label: "Service-Public.gouv.fr, fiche F14709 : cotisations d'épargne retraite (déduction)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14709",
  },
  {
    label: "Service-Public.gouv.fr, fiche F22414 : fiscalité des revenus d'un contrat d'assurance-vie",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22414",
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
    label: "AMF, espace épargnants : risques, frais et documents d'information des placements",
    url: "https://www.amf-france.org/fr/espace-epargnants",
  },
  {
    label: "info-retraite.fr : estimer ses droits à la retraite avant de dimensionner son épargne",
    url: "https://www.info-retraite.fr",
  },
];

export default function GuideInvestir50000Retraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide pratique</span>
          <h1>Investir {euros(capital)} pour la retraite : par où commencer ?</h1>
          <p className="sub">
            Combien garder de côté, combien verser sur un PER, un PEA, une assurance-vie ou en SCPI :
            la marche à suivre et trois profils fictifs chiffrés. Mis à jour en {maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> avant de choisir un produit pour vos {euros(capital)},
              fixez une réserve de précaution (de {euros(reserve3)} à {euros(reserve6)} pour{" "}
              {euros(depense)} de dépenses mensuelles, à titre de repère). Répartissez ensuite le
              reste selon la date à laquelle vous en aurez besoin et votre tranche d'imposition. Le
              PER n'a de sens que si la déduction vaut la peine et reste dans le plafond annuel
              ({euros(plancherPer)} au minimum pour un salarié). Le PEA suppose de ne pas toucher à
              l'argent avant {dureePea} ans. L'assurance-vie est la plus souple. Les trois profils
              de ce guide montrent ce que l'âge change à la répartition.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#reserve">Faut-il d'abord garder une réserve sur ces {euros(capital)} ?</a></li>
              <li><a href="#etapes">Comment investir {euros(capital)} pour la retraite, étape par étape ?</a></li>
              <li><a href="#arbitrage">PER, assurance-vie, PEA ou SCPI : lequel pour quel besoin ?</a></li>
              <li><a href="#profils">Trois profils fictifs chiffrés</a></li>
              <li><a href="#per">Peut-on verser tout sur un PER ? Les plafonds</a></li>
              <li><a href="#echelonner">Faut-il investir en une fois ou par versements échelonnés ?</a></li>
              <li><a href="#frais">Combien coûtent les frais ?</a></li>
              <li><a href="#fiscalite">Quelle fiscalité à la sortie ? Un exemple calculé</a></li>
              <li><a href="#documents">Documents, délais et check-list</a></li>
              <li><a href="#tableau">Dans quels cas investir, dans quels cas attendre</a></li>
              <li><a href="#pieges">Pièges fréquents</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Ce qui change selon l'âge</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Prenons un cas fictif : une salariée de {pB.age} ans reçoit {euros(capital)} (solde d'un
            héritage, prime de départ d'un ancien employeur) et veut en faire un complément de
            retraite. Les conseils qu'elle reçoit se contredisent : « mets tout sur un PER, tu
            paieras moins d'impôt », « garde tout en assurance-vie, c'est disponible », « prends de
            la pierre papier ». Chacun a en partie raison, mais personne ne lui a demandé combien
            elle garde de côté, quel est son plafond PER, ni quand elle aura besoin de l'argent. Pour un héritage,
            la première question est celle des droits et des dettes : voir{" "}
            <a href="/guide/heriter-a-55-60-ans-retraite">hériter à 55 ou 60 ans</a>.
          </p>
          <p>
            Avec {euros(capital)}, vous avez accès à tous ces placements, mais vous ne pouvez pas
            tout faire à la fois. Les frais fixes et les plafonds pèsent plus lourd que sur un gros
            capital, et devoir revendre au mauvais moment coûte cher. Pour un montant double, voir
            plutôt <a href="/guide/investir-100000-euros-pour-la-retraite">notre guide sur 100 000
            €</a>. Pour comparer les placements entre eux, voir <a href="/guide/meilleure-enveloppe-retraite">le
            comparatif des enveloppes retraite</a>.
          </p>

          <h2 id="reserve">Faut-il d'abord garder une réserve sur ces {euros(capital)} ?</h2>
          <p>
            Oui, et c'est la décision qui compte le plus. Une réserve de précaution évite de devoir
            vendre un PEA après une baisse ou de racheter une assurance-vie au mauvais moment. Un
            repère courant va de trois à six mois de dépenses : avec {euros(depense)} par mois, cela
            représente de {euros(reserve3)} à {euros(reserve6)}, soit{" "}
            {pct(r2((reserve3 / capital) * 100))} à {pct(r2((reserve6 / capital) * 100))} des{" "}
            {euros(capital)}. Des revenus stables ou un conjoint qui travaille permettent de rester
            en bas de cette fourchette ; dans le cas contraire, visez le haut. Cette somme reste sur
            des supports disponibles et sans exposition aux marchés financiers (livrets réglementés,
            par exemple, dans la limite de leurs plafonds) et ne fait pas partie de l'investissement
            retraite. Si vous avez un crédit à taux élevé, comparez son remboursement avec tout
            placement avant d'investir.
          </p>

          <h2 id="etapes">Comment investir {euros(capital)} pour la retraite, étape par étape ?</h2>
          <ol>
            <li>
              <strong>Chiffrer la réserve</strong> : nombre de mois de dépenses × dépenses
              mensuelles, et la placer sur des supports disponibles.
            </li>
            <li>
              <strong>Estimer l'écart à combler</strong> : relevé de carrière sur{" "}
              <a href="https://www.info-retraite.fr" target="_blank" rel="noopener noreferrer">info-retraite.fr</a>
              , puis <a href="/simulateur-retraite">le simulateur de retraite</a>.
            </li>
            <li>
              <strong>Lire sa tranche d'imposition</strong> sur l'avis d'impôt, et estimer celle de
              la retraite.
            </li>
            <li>
              <strong>Vérifier le plafond PER disponible</strong> (avis d'impôt, rubrique des
              plafonds d'épargne retraite), avant de décider d'un montant.
            </li>
            <li>
              <strong>Répartir le solde par horizon</strong> : ce qui servira avant {dureePea} ans,
              avant {dureeAv} ans, ou à la retraite.
            </li>
            <li>
              <strong>Ouvrir les comptes et contrats retenus</strong> (voir{" "}
              <a href="/guide/ouvrir-un-per-etapes-documents-delais">l'ouverture d'un PER</a> et{" "}
              <a href="/guide/comment-ouvrir-une-assurance-vie-etapes">celle d'une assurance-vie</a>
              ), puis échelonner les versements exposés aux marchés.
            </li>
            <li>
              <strong>Réviser une fois par an</strong> : répartition, frais, plafonds, clause
              bénéficiaire.
            </li>
          </ol>

          <h2 id="arbitrage">PER, assurance-vie, PEA ou SCPI : lequel pour quel besoin ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Placement</th> <th>Intérêt principal</th>
                  <th>Contrainte</th>
                  <th>Plutôt adapté si…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>PER</td>
                  <td>Déduction des versements du revenu imposable, dans la limite du plafond</td>
                  <td>Bloqué jusqu'à la retraite (sauf cas de déblocage), imposé à la sortie</td>
                  <td>votre TMI est élevée aujourd'hui et le sera moins à la retraite</td>
                </tr>
                <tr>
                  <td>Assurance-vie</td>
                  <td>Souplesse, fiscalité allégée après {dureeAv} ans, transmission</td>
                  <td>Frais de contrat, perte en capital sur les unités de compte</td>
                  <td>vous voulez garder la main sur le moment des retraits</td>
                </tr>
                <tr>
                  <td>PEA</td>
                  <td>Pas d'impôt sur le revenu sur les gains après {dureePea} ans</td>
                  <td>Plafond de {euros(plafondPea)}, actions seulement, risque de perte</td>
                  <td>l'horizon dépasse {dureePea} ans et vous acceptez les variations</td>
                </tr>
                <tr>
                  <td>SCPI</td>
                  <td>Revenus potentiels, diversification immobilière</td>
                  <td>Frais d'entrée élevés, liquidité réduite, revenus non garantis</td>
                  <td>une petite part, après la réserve, sur un horizon long</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Entre PER et assurance-vie, la tranche d'imposition et l'âge font l'essentiel de la
            différence : voir <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">notre guide PER
            ou assurance-vie selon l'âge et la TMI</a>. L'ordre dans lequel vous retirerez ces
            sommes une fois à la retraite compte aussi, et nous l'expliquons dans le guide sur <a href="/guide/ordre-de-decaissement-retraite">l'ordre
            de décaissement</a>.
          </p>

          <h2 id="profils">Trois profils fictifs chiffrés</h2>
          <div className="note">
            <p>
              Ces trois profils sont fictifs et les répartitions ne sont pas des recommandations.
              Nous ne supposons aucun rendement. Chaque placement peut perdre de la valeur ou, pour
              le PER, bloquer les sommes. La réserve correspond à ce qui reste des {euros(capital)}.
            </p>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>{euros(capital)} répartis</th>
                  {profils.map((p) => (
                    <th key={p.id}>
                      {noms[p.id]}
                      <br />
                      {p.age} ans, TMI {pct(p.tmi)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Réserve de précaution</td>
                  {profils.map((p) => (
                    <td key={p.id}>
                      {euros(p.reserve)}, soit {fmt(p.moisReserve)} mois
                    </td>
                  ))}
                </tr>
                <tr>
                  <td>PER</td>
                  {profils.map((p) => (
                    <td key={p.id}>{p.per > 0 ? euros(p.per) : "aucun"}</td>
                  ))}
                </tr>
                <tr>
                  <td>Assurance-vie</td>
                  {profils.map((p) => (
                    <td key={p.id}>{euros(p.av)}</td>
                  ))}
                </tr>
                <tr>
                  <td>PEA</td>
                  {profils.map((p) => (
                    <td key={p.id}>{euros(p.pea)}</td>
                  ))}
                </tr>
                <tr>
                  <td>SCPI</td>
                  {profils.map((p) => (
                    <td key={p.id}>{p.scpi > 0 ? euros(p.scpi) : "aucune"}</td>
                  ))}
                </tr>
                <tr>
                  <td>Économie d'impôt PER à l'entrée</td>
                  {profils.map((p) => (
                    <td key={p.id}>
                      {p.per > 0 ? `${euros(p.per)} × ${pct(p.tmi)} = ${euros(p.economiePer)}` : "sans objet"}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td>Seuil de {dureeAv} ans de l'assurance-vie ouverte aujourd'hui</td>
                  {profils.map((p) => (
                    <td key={p.id}>
                      à {p.ageAv} ans ({p.ageAv <= ageDepart ? "avant" : "après"} un départ à {ageDepart} ans)
                    </td>
                  ))}
                </tr>
                <tr>
                  <td>Seuil de {dureePea} ans du PEA ouvert aujourd'hui</td>
                  {profils.map((p) => (
                    <td key={p.id}>à {p.agePea} ans</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <h3>Profil 1, {pA.age} ans, TMI {pct(pA.tmi)} : pas de PER, priorité au long terme</h3>
          <p>
            À {pct(pA.tmi)}, une déduction de PER rapporterait peu, et ce profil s'en passe. Avec{" "}
            {pA.horizon} ans avant le départ, il peut placer la plus grosse part sur un PEA
            ({euros(pA.pea)}), en acceptant ses variations, et le reste sur une assurance-vie qui
            atteindra {dureeAv} ans à {pA.ageAv} ans.
          </p>
          <h3>Profil 2, {pB.age} ans, TMI {pct(pB.tmi)} : PER mesuré, un peu d'immobilier</h3>
          <p>
            Avec {pB.horizon} ans d'horizon et une TMI de {pct(pB.tmi)}, {euros(pB.per)} sur un
            PER économisent {euros(pB.economiePer)} d'impôt à l'entrée. Si la TMI à la sortie est de{" "}
            {pct(H.tmiSortieHypothese)}, l'impôt sur ces versements sera de{" "}
            {euros(pB.impotSortieSiBasse)} ; si elle reste à {pct(pB.tmi)}, de{" "}
            {euros(pB.impotSortieSiIdentique)}, soit autant que l'économie de départ. L'impôt est
            donc surtout reporté, et le gain dépend de la baisse de la TMI. Une petite part de SCPI
            ({euros(pB.scpi)}) ajoute de l'immobilier sans y concentrer l'épargne.
          </p>
          <h3>Profil 3, {pC.age} ans, TMI {pct(pC.tmi)} : réserve plus large, PER rapide</h3>
          <p>
            À {pC.horizon} ans du départ, la réserve monte à {fmt(pC.moisReserve)} mois de
            dépenses. L'assurance-vie ouverte aujourd'hui n'atteindra {dureeAv} ans qu'à{" "}
            {pC.ageAv} ans, après le départ : elle sert surtout à préparer la transmission et à
            garder de l'argent accessible. Le versement sur le PER ({euros(pC.per)}) s'étale sur{" "}
            {pC.anneesPer} ans de plafond.
          </p>

          <h2 id="per">Peut-on verser tout sur un PER ? Les plafonds</h2>
          <p>
            Non, pas en une fois si vous voulez tout déduire. La déduction annuelle est limitée à {PER_PLAFOND.tauxRevenusActivite} %
            des revenus d'activité nets de frais de l'année précédente, dans la limite de{" "}
            {PER_PLAFOND.multiplePassMaximum} fois le plafond de la sécurité sociale, avec un
            plancher de {PER_PLAFOND.tauxPlancherPass} % de ce plafond, soit {euros(plancherPer)}. Avec{" "}
            {euros(pB.revenuNetImposable)} de salaire net imposable, le plafond du profil 2 est de{" "}
            {euros(pB.plafond)} : {euros(pB.per)} se déduisent donc sur {pB.anneesPer} ans, sauf
            plafonds non utilisés des années précédentes, reportables ({PER_PLAFOND.reportAnneesPlafondsDepuis2026} ans
            pour les plafonds à partir de 2026). Pour le profil 3 ({euros(pC.revenuNetImposable)}),
            le plafond est de {euros(pC.plafond)}. Les détails sont dans{" "}
            <a href="/guide/plafond-per-versement-avant-31-decembre-2026">le guide du plafond PER</a>
            .
          </p>

          <h2 id="echelonner">Faut-il investir en une fois ou par versements échelonnés ?</h2>
          <p>
            L'échelonnement concerne surtout les sommes exposées aux marchés. Le profil 2 peut ainsi
            verser {euros(pB.pea)} sur son PEA en {H.echelonnementMois} mensualités de{" "}
            {euros(mensualitePea)}. Il limite le risque d'entrer d'un coup au plus haut, sans
            l'éliminer ni garantir un meilleur résultat : si les marchés montent entre-temps, la
            part encore en attente en profite moins. En attendant, l'argent reste avec la réserve ou
            sur un support disponible. Pour le PER, c'est le plafond qui oblige à étaler les
            versements.
          </p>

          <h2 id="frais">Combien coûtent les frais ?</h2>
          <p>
            Sur un capital de cette taille, les frais fixes et les frais d'entrée pèsent plus lourd.
            Les montants ci-dessous sont calculés à partir des fourchettes de frais utilisées sur ce
            site et ne correspondent pas à l'offre d'un établissement précis.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Placement du profil 2</th>
                  <th>Calcul</th>
                  <th>Coût</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>PEA {euros(pB.pea)} : courtage</td>
                  <td>{euros(pB.pea)} × {pct(gB.courtagePct)} à {pct(gH.courtagePct)}</td>
                  <td>de {euros(peaCourtageBas)} à {euros(peaCourtageHaut)} au total</td>
                </tr>
                <tr>
                  <td>PEA : droits de garde</td>
                  <td>{euros(pB.pea)} × {pct(gB.droitsGardePct)} à {pct(gH.droitsGardePct)}</td>
                  <td>de {euros(peaGardeBas)} à {euros(peaGardeHaut)} par an</td>
                </tr>
                <tr>
                  <td>Assurance-vie {euros(pB.av)} : entrée</td>
                  <td>{euros(pB.av)} × {pct(net.entree.min)} à {pct(bq.entree.max)}</td>
                  <td>de {euros(part(pB.av, net.entree.min))} à {euros(part(pB.av, bq.entree.max))}</td>
                </tr>
                <tr>
                  <td>Assurance-vie : gestion annuelle</td>
                  <td>{euros(pB.av)} × {pct(net.gestionAnnuelle.min)} à {pct(bq.gestionAnnuelle.max)}</td>
                  <td>de {euros(part(pB.av, net.gestionAnnuelle.min))} à {euros(part(pB.av, bq.gestionAnnuelle.max))} par an</td>
                </tr>
                <tr>
                  <td>SCPI {euros(pB.scpi)} : souscription</td>
                  <td>{euros(pB.scpi)} × {pct(scpiE.min)} à {pct(scpiE.max)}</td>
                  <td>de {euros(part(pB.scpi, scpiE.min))} à {euros(part(pB.scpi, scpiE.max))} dès l'entrée</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            La même somme en assurance-vie peut coûter {euros(part(pB.av, net.gestionAnnuelle.min))}{" "}
            ou {euros(part(pB.av, bq.gestionAnnuelle.max))} par an selon l'offre, hors frais des
            supports. Lisez la grille tarifaire avant de signer. Pour une SCPI, la plus grande
            partie du coût est payée dès l'entrée, d'où l'intérêt d'un horizon long. À titre
            d'information, le site partenaire du réseau <a href="https://scpirentable.fr" target="_blank" rel="noopener">scpirentable.fr</a>{" "}
            propose une analyse dédiée aux SCPI.
          </p>

          <h2 id="fiscalite">Quelle fiscalité à la sortie ? Un exemple calculé</h2>
          <p>
            Prenons un retrait qui comprend {euros(gains)} de gains, pour une personne seule. Ce
            montant est une hypothèse de calcul et ne préjuge d'aucun rendement.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Placement</th> <th>Calcul sur {euros(gains)} de gains</th>
                  <th>Impôt et prélèvements</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Assurance-vie de plus de {dureeAv} ans</td>
                  <td>
                    IR : {euros(gains)} − abattement de {euros(FISCALITE.avAbattementAnnuelSeul)} = {euros(Math.max(gains - FISCALITE.avAbattementAnnuelSeul, 0))}, soit {euros(irAv)} ;
                    prélèvements sociaux : {euros(gains)} × {pct(FISCALITE.prelevementsSociaux.assuranceVie)}
                  </td>
                  <td>{euros(totalAv)}</td>
                </tr>
                <tr>
                  <td>PEA de plus de {dureePea} ans</td>
                  <td>IR : 0 ; prélèvements sociaux : {euros(gains)} × {pct(FISCALITE.prelevementsSociaux.pea)}</td>
                  <td>{euros(psPea)}</td>
                </tr>
                <tr>
                  <td>Compte-titres ordinaire</td>
                  <td>{euros(gains)} × ({pct(FISCALITE.pfuIR)} + {pct(FISCALITE.prelevementsSociaux.cto)})</td>
                  <td>{euros(totalCto)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            L'assurance-vie s'en sort bien ici parce que les gains sont faibles : l'abattement de{" "}
            {euros(FISCALITE.avAbattementAnnuelSeul)} joue à plein. Avec des gains plus élevés,
            l'écart se réduirait, et la part des primes versées au-delà de{" "}
            {euros(AV_RACHAT.seuilPrimesTauxReduit)} est traitée à part. Le PER suit une autre
            logique, puisque les versements déduits sont imposés à la sortie (voir <a href="/guide/fiscalite-sortie-per">la
            fiscalité de sortie du PER</a>). Les taux sont ceux en vigueur en {maj} : vérifiez-les
            au moment de la sortie.
          </p>

          <h2 id="documents">Documents, délais et check-list</h2>
          <p>
            Pour chaque ouverture, on vous demandera une pièce d'identité, un justificatif de
            domicile, un RIB et, pour une somme de cette taille, un justificatif d'origine des fonds
            (acte notarié, attestation de prime). Un PER, une assurance-vie ou un PEA en ligne
            s'ouvrent en quelques jours à quelques semaines. Le versement sur le PER se déduit sur
            l'avis d'impôt de l'année suivante. Avant de signer, vérifiez que :
          </p>
          <ul>
            <li>la réserve est chiffrée et placée sur un support disponible ;</li>
            <li>vous avez lu votre plafond PER disponible avant de décider du versement ;</li>
            <li>chaque somme a un horizon et une date d'usage ;</li>
            <li>les frais de chaque offre ont été chiffrés pour la somme réellement placée ;</li>
            <li>les versements exposés aux marchés sont échelonnés ;</li>
            <li>vous avez compris le risque de perte en capital de chaque placement.</li>
          </ul>

          <h2 id="tableau">Dans quels cas investir, dans quels cas attendre</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Vous pouvez investir si…</th>
                  <th>Mieux vaut éviter ou différer si…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>la réserve est constituée et aucune dette coûteuse ne pèse</td>
                  <td>vous n'avez pas de réserve ou un crédit à taux élevé à solder</td>
                </tr>
                <tr>
                  <td>la TMI est de {pct(FISCALITE.tmiOptions[2])} ou plus et le plafond PER est disponible</td>
                  <td>la TMI est faible, ou le plafond est déjà consommé</td>
                </tr>
                <tr>
                  <td>l'horizon dépasse {dureePea} ans pour la part en PEA</td>
                  <td>vous aurez besoin de l'argent dans moins de deux ou trois ans</td>
                </tr>
                <tr>
                  <td>vous comparez au moins deux offres par placement</td>
                  <td>une offre promet un rendement ou une défiscalisation garantis</td>
                </tr>
                <tr>
                  <td>la part immobilière reste petite, après la réserve</td>
                  <td>tout le capital irait sur une seule SCPI ou un seul bien</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="pieges">Pièges fréquents</h2>
          <ul>
            <li>
              <strong>Investir la réserve :</strong> au premier imprévu, il faut vendre, parfois au
              pire moment.
            </li>
            <li>
              <strong>Verser sur un PER pour la seule déduction :</strong> l'impôt est reporté à la
              sortie, et les sommes sont bloquées d'ici là.
            </li>
            <li>
              <strong>Ignorer le plafond :</strong> une partie du versement peut ne pas être
              déductible l'année même.
            </li>
            <li>
              <strong>Oublier les frais d'entrée d'une SCPI</strong> et sa faible liquidité.
            </li>
            <li>
              <strong>Choisir sur un rendement passé :</strong> les performances passées ne
              préjugent pas des performances futures.
            </li>
            <li>
              <strong>Signer sous la pression d'un démarchage :</strong> laissez-vous le temps de
              comparer.
            </li>
          </ul>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Comment investir 50 000 euros pour sa retraite ?</h3>
          <p>
            Commencez par la réserve de précaution, lisez votre tranche d'imposition et votre
            plafond PER, puis répartissez le reste selon l'horizon entre PER, assurance-vie, PEA et,
            éventuellement, une petite part d'immobilier. La bonne répartition n'est pas la même à{" "}
            {pA.age} et à {pC.age} ans, et elle change aussi avec votre TMI et les baisses que vous
            êtes prêt à supporter.
          </p>

          <h3>Où placer 50 000 euros sans risque ?</h3>
          <p>
            Aucun placement n'est sans risque à tous égards. Les livrets et les fonds en euros
            n'exposent pas le capital aux marchés (sous réserve des garanties de chaque
            établissement), mais leur rendement peut ne pas compenser l'inflation. Plus la retraite
            est loin, plus ce point pèse : voir <a href="/guide/pourquoi-votre-assurance-vie-rapporte-peu">pourquoi
            une assurance-vie rapporte peu</a>.
          </p>

          <h3>Investir 50 000 euros en bourse : PEA ou compte-titres ?</h3>
          <p>
            Pour des actions européennes gardées plus de {dureePea} ans, regardez d'abord le PEA :
            passé ce délai, les gains ne supportent pas d'impôt sur le revenu. Le compte-titres
            ordinaire n'a ni plafond ni blocage, mais il est taxé à chaque cession. Voir{" "}
            <a href="/guide/pea-en-ligne-comment-choisir-pour-la-retraite">le guide du PEA en ligne</a>.
          </p>

          <h3>Investir 50 000 euros en SCPI : est-ce une bonne idée ?</h3>
          <p>
            Pas pour la totalité. Placer toute la somme sur des parts de SCPI concentre le risque et
            immobilise le capital. Une part limitée peut diversifier, surtout si vous n'avez pas
            déjà beaucoup d'immobilier. Voir{" "}
            <a href="/guide/comment-choisir-une-scpi-checklist">la check-list pour choisir une SCPI</a>.
          </p>

          <h3>Investir 50 000 euros en assurance-vie : quels avantages ?</h3>
          <p>
            Vous retirez quand vous voulez, la fiscalité s'allège après {dureeAv} ans et la clause
            bénéficiaire organise la transmission. Les frais et la qualité des supports varient beaucoup : voir{" "}
            <a href="/guide/meilleure-assurance-vie-retraite">notre comparatif des critères</a>.
          </p>

          <h3>Que faire de 50 000 euros à 55 ou 60 ans pour la retraite ?</h3>
          <p>
            L'horizon se raccourcit : on augmente la réserve, on regarde à quel âge tomberont les
            seuils de {dureePea} et {dureeAv} ans, et on utilise le PER si la TMI le justifie
            encore. Le profil 3 de ce guide en donne un exemple chiffré.
          </p>

          <h3>Faut-il investir ses 50 000 euros d'un seul coup ?</h3>
          <p>
            Pas nécessairement. Étaler les versements limite le risque d'un mauvais point d'entrée
            sur les marchés, sans le supprimer. La réserve, elle, se place tout de suite.
          </p>

          <h2 id="synthese">Ce qui change selon l'âge</h2>
          <p>
            La même somme ne se répartit pas de la même façon à {pA.age}, {pB.age} et {pC.age} ans.
            Le plus jeune se passe du PER et compte sur la durée, le deuxième l'utilise en visant
            une TMI plus basse à la retraite, le troisième garde davantage d'argent disponible. Dans
            les trois cas, la réserve passe avant le reste et le plafond PER se vérifie avant de
            verser.
          </p>
          <p>
            Pour la vue d'ensemble, voir{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">le guide complet pour préparer sa
            retraite</a> et <a href="/strategies/per">la stratégie PER</a>. Et si vous hésitez sur
            la répartition, le <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>{" "}
            permet d'en parler avec nous avant de décider.
          </p>

          <h2 id="aller-plus-loin">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/investir-100000-euros-pour-la-retraite">Investir 100 000 € pour la retraite</a></li>
            <li><a href="/guide/meilleure-enveloppe-retraite">Quelle enveloppe pour sa retraite : comparatif</a></li>
            <li><a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge et la TMI</a></li>
            <li><a href="/guide/ordre-de-decaissement-retraite">Ordre de décaissement à la retraite</a></li>
            <li><a href="/guide/capital-retraite-objectif-et-construction">Capital retraite : objectif et construction</a></li>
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé. Les règles,
              plafonds et taux cités sont ceux en vigueur en {maj} et peuvent évoluer. Tout
              investissement comporte un risque de perte en capital ; les performances passées ne
              préjugent pas des performances futures.
            </p>
          </div>
          <p>
            Pour replacer ces choix dans l'ensemble de votre préparation, consultez la page{" "}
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
      <CtaBanner title="Avant de placer 50 000 €, vérifiez réserve, plafonds et horizon avec votre situation." />
    </>
  );
}
