import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  AV_RACHAT,
  ENVELOPPES_NOV2026,
  FISCALITE,
  FRAIS_TYPES,
  IMMO,
  PER_PLAFOND,
  V3_AVB_100K,
  DECUMULATION,
  euros,
  pct,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const capital = V3_AVB_100K.capital; // 100 000 €
const depense = V3_AVB_100K.depenseMensuelleReference; // 2 500 €
const moisSecurite = V3_AVB_100K.moisFondsSecurite; // 6
const ageDepart = V3_AVB_100K.ageDepart; // 64
const dureeAv = AV_RACHAT.dureeTauxReduitAnnees; // 8
const dureePea = FISCALITE.peaExonerationIRApres; // 5
const pass = PER_PLAFOND.pass2025;
const fraisScpi = FRAIS_TYPES.scpiEntree;
const plafondPeaVersements = ENVELOPPES_NOV2026.peaPlafondVersements;
const maj = V3_AVB_100K.maj;

const r2 = (n) => Math.round(n * 100) / 100;
const part = (n, total) => r2((n / total) * 100);

// Plafond annuel de déduction PER d'un salarié : 10 % des revenus d'activité nets de frais
// (salaire net imposable après l'abattement forfaitaire de 10 %, comme dans le guide du plafond PER),
// limités à 8 PASS, plancher 10 % du PASS.
const abattementFrais = PER_PLAFOND.tauxAbattementFraisProfessionnels;
const plafondPer = (revenu) => {
  const plancher = (pass * PER_PLAFOND.tauxPlancherPass) / 100;
  const maxRevenus = pass * PER_PLAFOND.multiplePassMaximum;
  const revenuNetDeFrais = revenu * (1 - abattementFrais / 100);
  const plafond = (Math.min(revenuNetDeFrais, maxRevenus) * PER_PLAFOND.tauxRevenusActivite) / 100;
  return Math.round(Math.max(plafond, plancher));
};

const profils = V3_AVB_100K.profils.map((p) => {
  const investi = p.per + p.av + p.pea + p.immo;
  const securite = capital - investi;
  const horizon = Math.max(ageDepart - p.age, 0);
  const plafond = plafondPer(p.revenuNetImposable);
  const anneesPer = p.per > 0 ? Math.ceil(p.per / plafond) : 0;
  return {
    ...p,
    securite,
    moisSecurite: r2(securite / depense),
    horizon,
    plafond,
    anneesPer,
    economiePer: r2((p.per * p.tmi) / 100),
    ageAv8Ans: p.age + dureeAv,
    ageAvPea: p.age + dureePea,
    av8AvantDepart: p.age + dureeAv <= ageDepart,
  };
});
const [pA, pB, pC] = profils;
const noms = {
  construction: "Profil 1 · phase de constitution",
  approche: "Profil 2 · approche de la retraite",
  decaissement: "Profil 3 · entrée en retraite",
};

const fondsSecuriteBase = moisSecurite * depense; // 15 000 €
const montantSCPI = pA.immo;
const fraisScpiMinP = r2((montantSCPI * fraisScpi.min) / 100);
const fraisScpiMaxP = r2((montantSCPI * fraisScpi.max) / 100);
const variationPrixPart = IMMO.scpiMarche.variationPrixPart2025;

const sources = [
  {
    label:
      "Service-Public.gouv.fr, fiche F34982 : plan d'épargne retraite (PER), versements, déduction, sortie",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982",
  },
  {
    label:
      "Service-Public.gouv.fr, fiche F14709 : cotisations d'épargne retraite (déduction), vérifiée le 15 avril 2026",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14709",
  },
  {
    label:
      "Service-Public.gouv.fr, fiche F22414 : fiscalité des revenus d'un contrat d'assurance-vie",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22414",
  },
  {
    label:
      "impots.gouv.fr, « Les revenus mobiliers » (mise à jour du 8 avril 2026) : prélèvements sociaux, PEA, assurance-vie",
    url: "https://www.impots.gouv.fr/particulier/les-revenus-mobiliers",
  },
  {
    label:
      "AMF, espace épargnants : risques, frais et documents d'information des placements (assurance-vie, PEA, SCPI)",
    url: "https://www.amf-france.org/fr/espace-epargnants",
  },
  {
    label:
      "info-retraite.fr : estimer ses droits à la retraite avant de dimensionner son épargne",
    url: "https://www.info-retraite.fr",
  },
  {
    label: "Légifrance, Code monétaire et financier et Code général des impôts : accès par la racine du site",
    url: "https://www.legifrance.gouv.fr",
  },
];

export default function GuideInvestir100000Retraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Épargne retraite</span>
          <h1>Investir {euros(capital)} pour la retraite : la démarche, selon l'âge</h1>
          <p className="sub">
            Combien garder de côté, puis comment répartir le reste entre PER, assurance-vie, PEA et
            immobilier. Sept étapes et trois exemples chiffrés, à {pA.age}, {pB.age} et {pC.age} ans.
            Mis à jour en {maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> mettez d'abord de côté un fonds de sécurité, par exemple{" "}
              {moisSecurite} mois de dépenses, soit {euros(fondsSecuriteBase)} pour{" "}
              {euros(depense)} par mois. Décidez ensuite à quelle date chaque somme servira. Le choix
              entre PER, assurance-vie, PEA et immobilier vient après, et il dépend de votre âge, de
              la date des retraits et de votre tranche d'imposition. Avec une tranche à{" "}
              {pct(pA.tmi)} et {pA.horizon} ans devant soi, le PER a sa place ; à {pC.age} ans et{" "}
              {pct(pC.tmi)}, nous l'écartons.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#avant">Que faut-il décider avant de choisir un placement ?</a></li>
              <li><a href="#etapes">Les sept étapes, dans l'ordre</a></li>
              <li><a href="#enveloppes">À quoi sert chaque placement ?</a></li>
              <li><a href="#calendrier">Quel calendrier selon votre âge ? Les seuils de 5 et {dureeAv} ans</a></li>
              <li><a href="#profils">Trois exemples chiffrés</a></li>
              <li><a href="#per">Peut-on vraiment verser {euros(pA.per)} sur un PER ?</a></li>
              <li><a href="#immo">Quelle place pour l'immobilier ?</a></li>
              <li><a href="#documents">Documents, délais et frais</a></li>
              <li><a href="#checklist">Check-list</a></li>
              <li><a href="#tableau">Quand ça vaut le coup, quand éviter</a></li>
              <li><a href="#pieges">Pièges fréquents</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Ce que nous en retenons</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Imaginons un couple qui vient de percevoir {euros(capital)} (héritage, vente, prime de
            départ) et veut les garder pour sa retraite. On lui dira de tout mettre sur un PER pour
            payer moins d'impôt, ou sur une assurance-vie parce que c'est souple, ou dans la pierre
            parce que c'est du concret. Chaque réponse convient à certaines personnes et en
            pénaliserait d'autres. Si la somme vient d'une succession, réglez d'abord les droits et les dettes :
            c'est l'objet de notre article <a href="/guide/heriter-a-55-60-ans-retraite">hériter à 55 ou 60 ans</a>.
          </p>
          <p>
            Nous expliquons ici comment décider, dans quel ordre et avec quels chiffres. Si vous
            voulez d'abord comparer les produits un à un, lisez{" "}
            <a href="/guide/meilleure-enveloppe-retraite">
              notre comparatif des enveloppes retraite
            </a>
            . Si vous hésitez seulement entre deux d'entre eux, voyez{" "}
            <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">
              PER ou assurance-vie selon l'âge et la tranche d'imposition
            </a>
            .
          </p>

          <h2 id="avant">Que faut-il décider avant de choisir un placement ?</h2>
          <p>
            Trois choses, qui pèsent davantage sur le résultat que le choix d'un fonds.
          </p>
          <ul>
            <li>
              <strong>La réserve de précaution.</strong> Elle couvre les imprévus sans vous
              obliger à vendre à un mauvais moment. On retient souvent quelques mois de dépenses,
              davantage si vos revenus sont irréguliers.
            </li>
            <li>
              <strong>La date à laquelle chaque somme servira.</strong> L'argent qui servira dans moins de cinq
              ans ne se place pas comme celui destiné à vos quinze ou vingt dernières années de
              retraite.
            </li>
            <li>
              <strong>Votre tranche marginale d'imposition (TMI).</strong> Elle détermine ce que la
              déduction d'un PER vous fait gagner à l'entrée et ce que l'impôt vous coûtera à la
              sortie.
            </li>
          </ul>

          <h2 id="etapes">Les sept étapes, dans l'ordre</h2>
          <ol>
            <li>
              <strong>Constituer le fonds de sécurité.</strong> {moisSecurite} mois de dépenses,
              soit {euros(fondsSecuriteBase)} avec {euros(depense)} de dépenses mensuelles, sur des
              supports disponibles et sans risque de perte en capital. Cette somme ne fait pas
              partie de l'investissement retraite.
            </li>
            <li>
              <strong>Estimer le besoin.</strong> Consultez votre relevé de carrière sur
              info-retraite.fr pour connaître la pension attendue, puis le{" "}
              <a href="/simulateur-retraite">simulateur de retraite</a> pour situer l'écart avec
              vos dépenses.
            </li>
            <li>
              <strong>Dater chaque somme.</strong> Partagez le reste en sommes qui serviront
              à court terme (moins de {dureePea} ans), à moyen terme, et beaucoup plus tard. Ajoutez,
              si vous le souhaitez, ce que vous voulez transmettre.
            </li>
            <li>
              <strong>Identifier votre TMI</strong> sur l'avis d'imposition, et estimer celle de la
              retraite (souvent plus basse, sans que ce soit une règle).
            </li>
            <li>
              <strong>Choisir entre PER, assurance-vie, PEA et immobilier</strong> en fonction de
              ces dates, de l'impôt et du besoin de pouvoir récupérer l'argent (voir ci-dessous).
            </li>
            <li>
              <strong>Investir progressivement.</strong> En étalant sur plusieurs mois ou plusieurs
              années, vous limitez le risque d'entrer au pire moment, sans l'annuler.
            </li>
            <li>
              <strong>Relire l'ensemble chaque année.</strong> Trente minutes suffisent pour revoir
              la répartition, les frais, les plafonds disponibles et la clause bénéficiaire.
            </li>
          </ol>

          <h2 id="enveloppes">À quoi sert chaque placement ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Placement</th>
                  <th>Points forts</th>
                  <th>Limites</th>
                  <th>Plutôt adapté quand…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>PER</td>
                  <td>Déduction des versements du revenu imposable, dans la limite d'un plafond</td>
                  <td>Épargne bloquée jusqu'à la retraite (sauf cas de déblocage), impôt à la sortie</td>
                  <td>la TMI est élevée aujourd'hui et plus basse à la retraite, l'horizon est long</td>
                </tr>
                <tr>
                  <td>Assurance-vie</td>
                  <td>Disponibilité, fiscalité allégée après {dureeAv} ans, transmission</td>
                  <td>Frais de contrat, perte en capital sur les unités de compte</td>
                  <td>vous voulez pouvoir retirer l'argent, ou préparer la transmission</td>
                </tr>
                <tr>
                  <td>PEA</td>
                  <td>Exonération d'impôt sur le revenu des gains après {dureePea} ans, prélèvements sociaux dus</td>
                  <td>Plafond de versements de {euros(plafondPeaVersements)}, actions uniquement, risque de perte</td>
                  <td>l'horizon dépasse {dureePea} ans et vous acceptez les variations</td>
                </tr>
                <tr>
                  <td>Immobilier (SCPI, locatif)</td>
                  <td>Revenus potentiels, diversification</td>
                  <td>Frais d'entrée élevés, faible liquidité, loyers et prix non garantis</td>
                  <td>l'horizon est long et le reste de votre argent est facile à récupérer</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ces placements se complètent plus souvent qu'ils ne s'excluent. Si vous hésitez entre
            deux d'entre eux, voyez le détail dans{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a> et{" "}
            <a href="/guide/pea-ou-assurance-vie">PEA ou assurance-vie</a>.
          </p>

          <h2 id="calendrier">Quel calendrier selon votre âge ? Les seuils de {dureePea} et {dureeAv} ans</h2>
          <p>
            La fiscalité s'améliore avec l'ancienneté du contrat : {dureePea} ans pour
            l'exonération d'impôt sur le revenu des gains du PEA, {dureeAv} ans pour le taux réduit et
            l'abattement de l'assurance-vie. Si vous ouvrez aujourd'hui, regardez si ces dates
            tombent avant ou après votre départ.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Profil</th>
                  <th>Horizon avant {ageDepart} ans</th>
                  <th>PEA ouvert aujourd'hui : {dureePea} ans à</th>
                  <th>Assurance-vie ouverte aujourd'hui : {dureeAv} ans à</th>
                </tr>
              </thead>
              <tbody>
                {profils.map((p) => (
                  <tr key={p.id}>
                    <td>{noms[p.id]} ({p.age} ans)</td>
                    <td>{p.horizon} ans</td>
                    <td>{p.ageAvPea} ans</td>
                    <td>
                      {p.ageAv8Ans} ans, {p.av8AvantDepart ? "avant" : "après"} le départ
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Ouverte à {pA.age} ans, l'assurance-vie atteint ses {dureeAv} ans bien avant la retraite.
            Ouverte à {pC.age} ans, elle y arrive à {pC.ageAv8Ans} ans, bien après le départ. Elle
            garde un intérêt pour le profil 3, qui a peut-être déjà des contrats anciens et peut
            vouloir préparer la transmission.
          </p>

          <h2 id="profils">Trois exemples chiffrés</h2>
          <div className="note">
            <p>
              Ces trois profils sont inventés. Ils montrent l'effet de l'âge et de l'horizon, sans
              supposer aucun rendement, et ne sont pas des recommandations. Tous ces placements
              peuvent perdre de la valeur, et les sommes versées sur le PER sont bloquées. Le fonds
              de sécurité correspond à ce qui reste des {euros(capital)}.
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
                  <td>Fonds de sécurité</td>
                  {profils.map((p) => (
                    <td key={p.id}>
                      {euros(p.securite)} ({pct(part(p.securite, capital))}), soit {p.moisSecurite} mois
                    </td>
                  ))}
                </tr>
                <tr>
                  <td>PER</td>
                  {profils.map((p) => (
                    <td key={p.id}>
                      {p.per > 0 ? `${euros(p.per)} (${pct(part(p.per, capital))})` : "aucun"}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td>Assurance-vie</td>
                  {profils.map((p) => (
                    <td key={p.id}>
                      {euros(p.av)} ({pct(part(p.av, capital))})
                    </td>
                  ))}
                </tr>
                <tr>
                  <td>PEA</td>
                  {profils.map((p) => (
                    <td key={p.id}>
                      {euros(p.pea)} ({pct(part(p.pea, capital))})
                    </td>
                  ))}
                </tr>
                <tr>
                  <td>Immobilier (SCPI)</td>
                  {profils.map((p) => (
                    <td key={p.id}>
                      {euros(p.immo)} ({pct(part(p.immo, capital))})
                    </td>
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
              </tbody>
            </table>
          </div>
          <h3>Profil 1, {pA.age} ans : l'horizon est long</h3>
          <p>
            Avec {pA.horizon} ans avant le départ, on peut mettre davantage sur les marchés (PEA,
            unités de compte), à condition de supporter les baisses. Le PER peut se justifier à cette
            TMI de {pct(pA.tmi)} : {euros(pA.per)}{" "}
            déduits économisent {euros(pA.economiePer)} d'impôt à l'entrée, mais seront imposés à
            la sortie. L'assurance-vie atteindra les {dureeAv} ans à {pA.ageAv8Ans} ans, avant le
            départ.
          </p>
          <h3>Profil 2, {pB.age} ans : l'horizon se raccourcit</h3>
          <p>
            Avec {pB.horizon} ans avant le départ, on réduit la part des placements les plus
            volatils et on garde plus d'argent disponible. Il ne faut pas tarder pour
            l'assurance-vie : ouverte maintenant, elle atteint {dureeAv} ans à{" "}
            {pB.ageAv8Ans} ans, juste {pB.av8AvantDepart ? "avant" : "après"} le départ. Le PER
            reste utile à cette TMI de {pct(pB.tmi)}, avec une économie de {euros(pB.economiePer)} à
            l'entrée.
          </p>
          <h3>Profil 3, {pC.age} ans : l'entrée en retraite</h3>
          <p>
            Avec {pC.horizon} ans avant le départ et une TMI de {pct(pC.tmi)}, la déduction d'un PER
            ne rapporterait que {euros(r2((pA.per * pC.tmi) / 100))} sur {euros(pA.per)} (contre{" "}
            {euros(pA.economiePer)} à {pct(pA.tmi)}). Nous ne le retenons pas. Mieux vaut garder
            l'argent accessible, avec un fonds de sécurité plus large ({euros(pC.securite)},{" "}
            {pC.moisSecurite} mois) et une assurance-vie, qui sert aussi à organiser la
            transmission.
          </p>

          <h2 id="per">Peut-on vraiment verser {euros(pA.per)} sur un PER ?</h2>
          <p>
            Pas forcément en une seule année. La déduction est limitée à {PER_PLAFOND.tauxRevenusActivite} % des revenus
            d'activité nets de frais de l'année précédente (dans la limite de {PER_PLAFOND.multiplePassMaximum} fois le plafond de la
            sécurité sociale), avec un plancher de {PER_PLAFOND.tauxPlancherPass} % de ce plafond.
          </p>
          <p>
            Prenons le profil 1. Avec{" "}
            {euros(pA.revenuNetImposable)} de salaire net imposable, soit{" "}
            {euros(pA.revenuNetImposable * (1 - abattementFrais / 100))} après l'abattement de{" "}
            {abattementFrais} % pour frais professionnels, le plafond annuel est de{" "}
            {euros(pA.plafond)}. Il faudrait {pA.anneesPer} ans pour déduire {euros(pA.per)}, sauf
            plafonds non utilisés des années précédentes, reportables. Pour le profil 2 (
            {euros(pB.revenuNetImposable)}), le plafond est de {euros(pB.plafond)} : {pB.anneesPer}{" "}
            ans pour {euros(pB.per)}. Voir{" "}
            <a href="/guide/plafond-per-versement-avant-31-decembre-2026">
              le guide du plafond PER
            </a>{" "}
            et{" "}
            <a href="/guide/ouvrir-un-per-etapes-documents-delais">
              les étapes pour ouvrir un PER
            </a>
            .
          </p>

          <h2 id="immo">Quelle place pour l'immobilier ?</h2>
          <p>
            Une petite place, et seulement pour longtemps. Les parts de SCPI supportent des frais de
            souscription de {fraisScpi.min} % à {fraisScpi.max} % :{" "}
            {euros(montantSCPI)} placés coûtent donc de {euros(fraisScpiMinP)} à{" "}
            {euros(fraisScpiMaxP)} dès l'entrée. La revente peut prendre du temps, et le prix de part
            moyen a évolué de {pct(variationPrixPart)} en 2025 selon l'ASPIM. L'immobilier diversifie
            votre épargne, mais ni les revenus ni le capital ne sont garantis. Voir{" "}
            <a href="/guide/comment-choisir-une-scpi-checklist">
              la check-list pour choisir une SCPI
            </a>{" "}
            et{" "}
            <a href="/guide/immobilier-et-retraite-guide-complet">
              le guide complet immobilier et retraite
            </a>
            . Le site partenaire du réseau{" "}
            <a href="https://scpirentable.fr" target="_blank" rel="noopener">
              scpirentable.fr
            </a>{" "}
            propose une analyse dédiée aux SCPI.
          </p>

          <h2 id="documents">Documents, délais et frais</h2>
          <p>
            Pour chaque ouverture, préparez une pièce d'identité, un justificatif de domicile, un
            RIB, et un justificatif d'origine des fonds pour les montants importants (acte de
            vente, attestation notariale). Un PER, un PEA ou une assurance-vie en ligne se met en
            place en quelques jours à quelques semaines. L'immobilier demande plus de temps.
          </p>
          <p>
            Comparez ensuite les frais d'entrée, les frais de gestion et ceux des fonds, contrat par
            contrat. Sur {euros(capital)} et vingt ans, quelques dixièmes de point par an pèsent plus
            qu'on ne le croit.
          </p>

          <h2 id="checklist">Check-list</h2>
          <ul>
            <li>Le fonds de sécurité est constitué avant d'investir quoi que ce soit.</li>
            <li>Vous savez à quelle date chaque somme doit servir.</li>
            <li>La TMI actuelle et celle de la retraite ont été estimées.</li>
            <li>Les plafonds du PER ont été vérifiés avant de décider d'un montant.</li>
            <li>Les frais de chaque contrat ont été chiffrés pour {euros(capital)}.</li>
            <li>Les versements sont échelonnés, si le montant est important.</li>
            <li>Vous savez ce que vous pouvez perdre sur chaque placement.</li>
          </ul>

          <h2 id="tableau">Quand ça vaut le coup, quand éviter</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Investir vaut le coup si…</th>
                  <th>Mieux vaut éviter ou différer si…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>vous avez un fonds de sécurité et pas de dette coûteuse</td>
                  <td>vous avez des crédits à taux élevé à rembourser en priorité</td>
                </tr>
                <tr>
                  <td>vous n'aurez pas besoin de cet argent avant plusieurs années</td>
                  <td>vous aurez besoin de l'argent dans moins de deux ou trois ans</td>
                </tr>
                <tr>
                  <td>vous pouvez accepter des variations de valeur</td>
                  <td>une forte baisse temporaire vous ferait vendre dans la panique</td>
                </tr>
                <tr>
                  <td>vous comparez au moins deux offres par placement</td>
                  <td>une offre vous promet un rendement ou une défiscalisation garantis</td>
                </tr>
                <tr>
                  <td>vous répartissez entre plusieurs placements selon l'horizon</td>
                  <td>tout le capital irait sur un seul contrat, ou un seul bien</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="pieges">Pièges fréquents</h2>
          <ul>
            <li>
              <strong>Investir le fonds de sécurité.</strong> Au premier imprévu, il faut vendre,
              même au pire moment.
            </li>
            <li>
              <strong>Choisir un placement pour son seul avantage fiscal.</strong> Le PER reporte
              l'impôt à la sortie : l'économie de départ n'est pas un gain garanti.
            </li>
            <li>
              <strong>Ignorer les plafonds.</strong> Un gros versement sur le PER en une fois peut
              dépasser ce que vous avez le droit de déduire.
            </li>
            <li>
              <strong>Tout placer dans l'immobilier.</strong> Vous payez des frais d'entrée, la
              revente peut être lente et tout dépend d'un seul marché.
            </li>
            <li>
              <strong>Se fier à un rendement passé.</strong> Il ne dit rien des performances
              futures.
            </li>
            <li>
              <strong>Signer sous la pression d'un démarchage.</strong> Prenez le temps de
              comparer.
            </li>
          </ul>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Où placer 100 000 euros pour la retraite ?</h3>
          <p>
            Commencez par un fonds de sécurité, puis répartissez le reste entre PER, assurance-vie,
            PEA et, le cas échéant, immobilier. Les proportions dépendent de votre âge, de la date
            des retraits, de votre TMI et des baisses que vous pouvez supporter.
          </p>

          <h3>Quel est le meilleur placement pour 100 000 euros ?</h3>
          <p>
            Aucun ne l'est pour tout le monde. Une TMI de {pct(pA.tmi)} et {pA.horizon} ans devant soi
            plaident pour une part de PER ; un départ proche et une TMI de {pct(pC.tmi)}, pour une
            assurance-vie. Méfiez-vous des classements qui ne tiennent compte ni de l'horizon, ni de
            l'impôt, ni du risque.
          </p>

          <h3>Faut-il tout mettre sur un PER ?</h3>
          <p>
            Rarement. La déduction est plafonnée, l'épargne est bloquée jusqu'à la retraite (sauf
            cas de déblocage anticipé) et la sortie est imposée. Voir{" "}
            <a href="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</a>
          </p>

          <h3>Comment investir 100 000 euros à 50 ans, à 55 ans ou à 60 ans ?</h3>
          <p>
            Plus le départ approche, plus il faut garder d'argent disponible et réduire la part
            exposée aux marchés. Le tableau des trois profils donne un exemple à {pA.age},{" "}
            {pB.age} et {pC.age} ans.
          </p>

          <h3>Vaut-il mieux investir 100 000 euros en une seule fois ou progressivement ?</h3>
          <p>
            Investir progressivement limite le risque d'entrer sur les marchés au plus haut, sans
            l'éliminer ni garantir un meilleur résultat. C'est surtout plus facile à vivre quand le
            montant est important.
          </p>

          <h3>Peut-on investir 100 000 euros dans l'immobilier pour la retraite ?</h3>
          <p>
            Oui, mais vous payez des frais d'entrée, la revente peut être lente et tout dépend d'un
            seul marché. Mieux vaut souvent n'y placer qu'une partie de la somme et garder le reste
            facile à récupérer. Voir{" "}
            <a href="/guide/scpi-preparer-sa-retraite">SCPI et retraite</a>.
          </p>

          <h3>Combien de rente peut-on espérer de 100 000 euros ?</h3>
          <p>
            Avec les taux de conversion en rente à 65 ans de l'ordre
            de {pct(DECUMULATION.tauxConversionRente65.min)} à{" "}
            {pct(DECUMULATION.tauxConversionRente65.max)} retenus sur ce site (hypothèse,{" "}
            {maj}), {euros(capital)} convertis donneraient environ{" "}
            {euros((capital * DECUMULATION.tauxConversionRente65.min) / 100)} à{" "}
            {euros((capital * DECUMULATION.tauxConversionRente65.max) / 100)} par an avant impôt,
            sans option, à vie et sans capital récupérable. Avec des retraits, le montant dépend des
            rendements futurs et de la durée : voir{" "}
            <a href="/guide/combien-retirer-par-mois-capital-retraite">
              combien retirer par mois d'un capital
            </a>
            .
          </p>

          <h2 id="synthese">Ce que nous en retenons</h2>
          <p>
            Le PER perd de l'intérêt quand la TMI baisse et que le départ approche. L'assurance-vie
            prend alors plus de place, surtout si vous voulez transmettre. Quant au PEA, il faut
            pouvoir y laisser l'argent plus de {dureePea} ans.
          </p>
          <p>
            Pour aller plus loin, lisez{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">
              le guide complet pour préparer sa retraite
            </a>{" "}
            ou <a href="/strategies/per">notre page sur le PER</a>. Vous avez une somme à placer et
            vous hésitez sur la répartition ? Le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> permet d'en parler
            avant de décider.
          </p>

          <h2 id="aller-plus-loin">À lire aussi</h2>
          <ul>
            <li>
              <a href="/guide/meilleure-enveloppe-retraite">
                Quelle enveloppe pour sa retraite : comparatif
              </a>
            </li>
            <li>
              <a href="/guide/comment-ouvrir-une-assurance-vie-etapes">
                Comment ouvrir une assurance-vie, étape par étape
              </a>
            </li>
            <li>
              <a href="/guide/ouvrir-un-per-etapes-documents-delais">
                Ouvrir un PER : étapes, documents et délais
              </a>
            </li>
            <li>
              <a href="/guide/capital-retraite-objectif-et-construction">
                Capital retraite : objectif et construction
              </a>
            </li>
            <li>
              <a href="/guide/assurance-vie-a-60-ans-ou-a-la-retraite">
                Assurance-vie à 60 ans ou à la retraite
              </a>
            </li>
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
              connaissons ni vos revenus, ni vos contrats, ni vos projets. Les règles et plafonds
              cités sont ceux en vigueur en novembre 2026 et peuvent évoluer. Tout investissement
              comporte un risque de perte en capital ; les performances passées ne préjugent pas des
              performances futures.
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
      <CtaBanner title="100 000 € à placer pour la retraite ? Parlons de la répartition." />
    </>
  );
}
