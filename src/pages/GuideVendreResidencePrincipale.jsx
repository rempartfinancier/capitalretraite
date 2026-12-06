import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  FISCALITE,
  RETRAIT_CAPITAL,
  TRANSMISSION,
  V4_VENTE_RP,
  euros,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const V = V4_VENTE_RP;
const maj = V.maj;
const pctFr = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + " %";
const tauxRepere = RETRAIT_CAPITAL.tauxRegle4Pct;
const abatt990 = TRANSMISSION.abattementSuccessionAvParBeneficiaire;
const psAv = FISCALITE.prelevementsSociaux.assuranceVie;

// Scénario A : vendre et racheter plus petit
const fraisAgence = (V.prixVente * V.fraisAgenceVentePct) / 100;
const fraisNotaire = (V.prixRachat * V.fraisNotaireAnciennePct) / 100;
const fraisTotauxA = fraisAgence + fraisNotaire + V.diagnosticsDemenagement;
const capitalA = V.prixVente - V.prixRachat - fraisTotauxA;
const fraisPctPrixVente = (fraisTotauxA / V.prixVente) * 100;
const retraitAnnuelA = (capitalA * tauxRepere) / 100;

// Scénario B : vendre et louer
const capitalB = V.prixVente - fraisAgence - V.diagnosticsDemenagement;
const loyerAnnuel = V.loyerMensuel * 12;
const retraitAnnuelB = (capitalB * tauxRepere) / 100;
const ecartB = retraitAnnuelB - loyerAnnuel;
const loyerSurCapital = (loyerAnnuel / capitalB) * 100;

const sources = [
  {
    label: "BOFiP — Exonération de la plus-value de cession de la résidence principale (BOI-RFPI-PVI-10-40-10)",
    url: "https://bofip.impots.gouv.fr/bofip/4307-PGP",
  },
  {
    label: "Service-Public.gouv.fr — Impôt sur le revenu : plus-value immobilière (fiche F10864)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F10864",
  },
  {
    label: "Service-Public.gouv.fr — Impôt sur le revenu : revenus d'un contrat d'assurance-vie (fiche F22414)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22414",
  },
  {
    label: "Service-Public.gouv.fr — Prélèvements sociaux sur les revenus du patrimoine (fiche F2329)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329",
  },
  {
    label: "notaires.fr — Le démembrement de propriété",
    url: "https://www.notaires.fr/fr/donation-succession/succession/le-demembrement-de-propriete",
  },
  {
    label: "impots.gouv.fr — Portail des particuliers",
    url: "https://www.impots.gouv.fr",
  },
];

export default function GuideVendreResidencePrincipale() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide de décision · Immobilier et décumulation</span>
          <h1>Vendre sa résidence principale pour compléter sa retraite : le guide</h1>
          <p className="sub">
            Plus-value exonérée, vendre et louer ou racheter plus petit, frais, que faire du
            capital, succession et dimension humaine. Mis à jour en {maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> la plus-value sur la vente de votre résidence principale
              est en principe exonérée d'impôt sur le revenu et de prélèvements sociaux (CGI,
              art. 150 U, II-1°), si le logement est bien votre résidence principale au jour de la
              vente. Ce qui coûte, ce sont les frais, pas
              l'impôt. Dans l'exemple de cette page, vendre {euros(V.prixVente)} et racheter{" "}
              {euros(V.prixRachat)} libère {euros(capitalA)} après {euros(fraisTotauxA)} de frais
              ({pctFr(fraisPctPrixVente)} du prix de vente) ; vendre et louer libère {euros(capitalB)}, mais le
              loyer ({euros(loyerAnnuel)} par an) absorbe à peu près tout ce qu'un retrait de{" "}
              {tauxRepere} % du capital apporterait. Ce guide ne constitue pas un conseil personnalisé.
            </p>
          </div>

          <p>
            Prenons Claudine et Michel, 67 et 69 ans, dans leur maison de famille de {euros(V.prixVente)}
            dont les enfants sont partis. Retraités, ils trouvent la maison grande, coûteuse à
            chauffer, et se demandent si elle ne pourrait pas financer leur retraite. Ce couple
            composite, sans lien avec un cas réel, pose la bonne question : la vente complète-t-elle
            réellement la pension, et à quel prix, financier et personnel ?
          </p>
          <p>
            Ce guide traite la <strong>décision de vendre sa résidence principale</strong>. Pour la
            gestion d'un bien locatif (CSG, loyers, plus-value) voir{" "}
            <a href="/guide/immobilier-a-la-retraite-revenus-transmission">
              immobilier à la retraite : revenus et transmission
            </a>
            ; pour le viager, voir le{" "}
            <a href="/guide/pret-viager-hypothecaire-ou-viager-retraite">
              prêt viager hypothécaire ou viager
            </a>
            .
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#plusvalue">La plus-value est-elle vraiment exonérée ?</a></li>
              <li><a href="#options">Vendre et louer, racheter plus petit ou rester : que comparer ?</a></li>
              <li><a href="#etapes">Comment vendre : les étapes</a></li>
              <li><a href="#frais">Quels frais et quels délais ?</a></li>
              <li><a href="#exemple">Exemple chiffré : deux scénarios</a></li>
              <li><a href="#capital">Que faire du capital libéré ?</a></li>
              <li><a href="#succession">Quels effets sur la succession ?</a></li>
              <li><a href="#psy">Quelle dimension personnelle ?</a></li>
              <li><a href="#checklist">Check-list avant de mettre en vente</a></li>
              <li><a href="#pieges">Quels pièges éviter ?</a></li>
              <li><a href="#tableau">Quand ça vaut le coup, quand éviter</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
              <li><a href="#lire-aussi">Pour aller plus loin</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <h2 id="plusvalue">La plus-value est-elle vraiment exonérée ?</h2>
          <p>
            Oui, en principe, pour la vente de votre résidence principale : l'exonération de
            l'article 150 U, II-1° du CGI ne dépend ni du motif de la vente, ni du prix, ni du
            type de logement, ni de la durée de détention. Elle s'applique aux dépendances
            immédiates et nécessaires vendues avec le logement. Les conditions à vérifier avant de signer :
          </p>
          <ul>
            <li>
              <strong>Le bien doit être votre résidence principale</strong> au jour de la cession : une
              occupation temporaire ne suffit pas, et vous devez pouvoir prouver, par tout moyen,
              l'occupation effective.
            </li>
            <li>
              <strong>Si vous avez déjà déménagé</strong> avant la vente, l'exonération reste possible
              si vous avez occupé le logement jusqu'à sa mise en vente, que la vente intervient dans
              un délai « normal » et que le logement n'a été ni loué ni prêté entre-temps. Ce délai
              s'apprécie au cas par cas (marché local, prix demandé, démarches de vente) ; dans un
              contexte normal, le BOFiP retient en principe {V.delaiNormalVenteRepereAns} an au
              maximum (BOI-RFPI-PVI-10-40-10, § 190).
            </li>
            <li>
              <strong>Si vous êtes entré en établissement pour personnes âgées</strong> (Ehpad par
              exemple), la vente de l'ancienne résidence principale peut être exonérée si elle
              intervient dans les {V.delaiVenteEhpadAns} ans suivant l'entrée, sous conditions de
              revenus et à condition de ne pas être redevable de l'IFI (CGI, art. 150 U, II-1° ter ;
              fiche F10864).
            </li>
            <li>
              <strong>Un bien loué n'est pas concerné</strong>, même s'il constitue la résidence
              principale du locataire.
            </li>
            <li>
              <strong>Un logement démembré</strong> n'est exonéré que pour les locaux effectivement
              occupés comme résidence principale par leurs titulaires.
            </li>
          </ul>
          <p>
            Hors résidence principale, le régime est tout autre (taux, abattements selon la durée de
            détention, surtaxe) : voir la fiche F10864 de Service-Public. Ces règles se vérifient
            avant toute vente auprès de l'administration fiscale ou du notaire, qui calcule
            l'éventuelle imposition à la signature.
          </p>

          <h2 id="options">Vendre et louer, racheter plus petit ou rester : que comparer ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Vendre et louer</th>
                  <th>Vendre et racheter plus petit</th>
                  <th>Rester</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Capital libéré</td>
                  <td>Élevé (tout le prix, net des frais de vente)</td>
                  <td>Plus modeste (prix de vente moins prix d'achat)</td>
                  <td>Aucun</td>
                </tr>
                <tr>
                  <td>Frais</td>
                  <td>Frais de vente, déménagement</td>
                  <td>Frais de vente et d'acquisition (cumulés)</td>
                  <td>Entretien, taxe foncière, charges</td>
                </tr>
                <tr>
                  <td>Dépenses de logement</td>
                  <td>Loyer à vie, variable</td>
                  <td>Charges et taxe foncière du nouveau bien</td>
                  <td>Charges et taxe foncière actuelles</td>
                </tr>
                <tr>
                  <td>Sécurité du logement</td>
                  <td>Dépend du bail et du bailleur</td>
                  <td>Propriétaire</td>
                  <td>Propriétaire</td>
                </tr>
                <tr>
                  <td>Transmission</td>
                  <td>Le capital remplace le bien</td>
                  <td>Capital plus un bien</td>
                  <td>Le bien</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="etapes">Comment vendre : les étapes</h2>
          <ol>
            <li>
              <strong>Fixez votre besoin de revenu.</strong> Partez de votre budget de retraite : quel
              écart entre pension et dépenses ? Notre{" "}
              <a href="/simulateur-retraite">simulateur de retraite</a> donne un premier ordre de
              grandeur.
            </li>
            <li>
              <strong>Comparez les trois options</strong> (louer, racheter plus petit, rester) en
              chiffrant le net libéré, les frais et les dépenses de logement à venir.
            </li>
            <li>
              <strong>Faites estimer le bien</strong> par plusieurs professionnels, et demandez au
              notaire une simulation des frais et de la fiscalité.
            </li>
            <li>
              <strong>Décidez en couple et en famille</strong> : un logement vendu ne se rachète
              pas aux mêmes conditions.
            </li>
            <li>
              <strong>Préparez le dossier</strong> : titre de propriété, diagnostics, règlement de
              copropriété le cas échéant, taxe foncière, justificatifs de travaux.
            </li>
            <li>
              <strong>Signez le compromis, puis l'acte</strong> chez le notaire ; le prix est versé à
              l'acte, et le notaire solde les éventuels crédits ou hypothèques.
            </li>
            <li>
              <strong>Affectez le capital</strong> avant de le recevoir : enveloppes, répartition,
              clause bénéficiaire (voir plus bas).
            </li>
          </ol>

          <h2 id="frais">Quels frais et quels délais ?</h2>
          <ul>
            <li>
              <strong>Honoraires d'agence</strong>, à la charge du vendeur ou de l'acquéreur selon
              le mandat : très variables ; l'exemple suppose {pctFr(V.fraisAgenceVentePct)} à la charge du
              vendeur.
            </li>
            <li>
              <strong>Diagnostics immobiliers</strong> obligatoires, à la charge du vendeur.
            </li>
            <li>
              {/* À VÉRIFIER : taux de frais d'acquisition dans l'ancien (droits départementaux relevés dans de nombreux départements depuis 2025) */}
              <strong>Frais d'acquisition du nouveau bien</strong> : environ {pctFr(V.fraisNotaireAnciennePct)} du
              prix dans l'ancien (ordre de grandeur, variable selon le département et le bien).
            </li>
            <li>
              <strong>Déménagement, remise en état, double charge</strong> pendant la transition.
            </li>
            <li>
              <strong>Délais</strong> : plusieurs mois en pratique entre la mise en vente, le compromis
              et l'acte ; ils varient selon le marché local. Anticipez notamment la date de
              libération du logement.
            </li>
          </ul>

          <h2 id="exemple">Exemple chiffré : deux scénarios</h2>
          <div className="note">
            <p>
              Exemple purement illustratif, sans lien avec un cas réel. Hypothèses : résidence principale
              vendue {euros(V.prixVente)}, {pctFr(V.fraisAgenceVentePct)} d'honoraires d'agence à la charge
              du vendeur, {euros(V.diagnosticsDemenagement)} de diagnostics et de déménagement, plus
              petit logement ancien acheté {euros(V.prixRachat)} avec {pctFr(V.fraisNotaireAnciennePct)} de frais
              d'acquisition, loyer de {euros(V.loyerMensuel)} par mois dans l'alternative locative,
              plus-value exonérée. Le « repère de {tauxRepere} % » est une règle de discussion, pas un
              rendement ni une promesse.
            </p>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Poste</th>
                  <th>Vendre et racheter plus petit</th>
                  <th>Vendre et louer</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Prix de vente</td>
                  <td>{euros(V.prixVente)}</td>
                  <td>{euros(V.prixVente)}</td>
                </tr>
                <tr>
                  <td>Honoraires d'agence ({pctFr(V.fraisAgenceVentePct)})</td>
                  <td>− {euros(fraisAgence)}</td>
                  <td>− {euros(fraisAgence)}</td>
                </tr>
                <tr>
                  <td>Prix d'achat du nouveau logement</td>
                  <td>− {euros(V.prixRachat)}</td>
                  <td>Aucun</td>
                </tr>
                <tr>
                  <td>Frais d'acquisition ({pctFr(V.fraisNotaireAnciennePct)})</td>
                  <td>− {euros(fraisNotaire)}</td>
                  <td>Aucun</td>
                </tr>
                <tr>
                  <td>Diagnostics et déménagement</td>
                  <td>− {euros(V.diagnosticsDemenagement)}</td>
                  <td>− {euros(V.diagnosticsDemenagement)}</td>
                </tr>
                <tr>
                  <td><strong>Capital libéré</strong></td>
                  <td><strong>{euros(capitalA)}</strong></td>
                  <td><strong>{euros(capitalB)}</strong></td>
                </tr>
                <tr>
                  <td>Repère de retrait à {tauxRepere} % par an</td>
                  <td>{euros(retraitAnnuelA)} par an, soit {euros(retraitAnnuelA / 12)} par mois</td>
                  <td>{euros(retraitAnnuelB)} par an</td>
                </tr>
                <tr>
                  <td>Loyer annuel</td>
                  <td>Aucun (charges du nouveau bien)</td>
                  <td>− {euros(loyerAnnuel)}</td>
                </tr>
                <tr>
                  <td>Reste après loyer</td>
                  <td>{euros(retraitAnnuelA)} par an</td>
                  <td>{euros(ecartB)} par an</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Lecture : les frais cumulés du premier scénario ({euros(fraisAgence)} +{" "}
            {euros(fraisNotaire)} + {euros(V.diagnosticsDemenagement)} = {euros(fraisTotauxA)}) représentent{" "}
            {pctFr(fraisPctPrixVente)} du prix de vente : changer de logement coûte cher, quelle que
            soit la fiscalité. Dans le second, le loyer annuel de {euros(loyerAnnuel)} équivaut à{" "}
            {pctFr(loyerSurCapital)} du capital libéré, contre {tauxRepere} % pour le repère de retrait : le
            capital finance essentiellement le logement, et peu le complément de pension. Le loyer
            n'est pas figé (il peut être revalorisé), alors que la charge d'un logement acheté
            est plus stable. Ce tableau ne donne pas de vainqueur : il montre quel arbitrage
            chacun finance.
          </p>

          <h2 id="capital">Que faire du capital libéré ?</h2>
          <p>
            Le capital n'est pas un revenu : il se place, puis se consomme ou se transmet. Les
            pistes habituelles, à comparer sur votre situation :
          </p>
          <ul>
            <li>
              <strong>Assurance-vie</strong> : souple, avec rachats programmés et un cadre de
              transmission (abattement de {euros(abatt990)} par bénéficiaire pour les primes versées
              avant 70 ans, hors clause particulière ; régime fiscal de l'article 990 I du CGI). Les gains sont soumis à {pctFr(psAv)} de prélèvements
              sociaux, plus l'impôt selon l'ancienneté. Voir{" "}
              <a href="/guide/assurance-vie-a-60-ans-ou-a-la-retraite">assurance-vie à 60 ans ou à la retraite</a>{" "}
              et <a href="/guide/rachats-programmes-assurance-vie-retraite">les rachats programmés</a>.
            </li>
            <li>
              <strong>Compte de dépôt et livrets</strong> pour une réserve de précaution, avec le
              plafond de garantie des dépôts à garder en tête (100 000 € par déposant et par
              établissement, en l'état de la réglementation européenne et française).
            </li>
            <li>
              <strong>PEA ou compte-titres</strong> pour la part investie sur les marchés, avec risque
              de perte en capital : voir{" "}
              <a href="/guide/sortir-du-pea-a-la-retraite-retrait-rente">sortir du PEA à la retraite</a>.
            </li>
            <li>
              <strong>Rente viagère</strong> en échange d'un capital : voir{" "}
              <a href="/guide/rente-viagere-ou-retraits-programmes">rente viagère ou retraits programmés</a>.
            </li>
            <li>
              <strong>Immobilier de rendement</strong> (SCPI, par exemple) : ce n'est pas un
              revenu garanti, et il suppose d'accepter risque et liquidité limitée ; voir{" "}
              <a href="/guide/scpi-preparer-sa-retraite">SCPI et retraite</a>.
            </li>
          </ul>
          <p>
            L'ordre d'utilisation des enveloppes pendant la retraite est traité dans{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a> ; la
            vue d'ensemble dans la <a href="/strategies/decumulation">stratégie de décumulation</a>.
          </p>

          <h2 id="succession">Quels effets sur la succession ?</h2>
          <ul>
            <li>
              <strong>Le bien devient du capital</strong> : plus simple à partager entre héritiers,
              mais soumis à votre gestion et aux règles de chaque enveloppe.
            </li>
            <li>
              <strong>L'assurance-vie ouvre une transmission hors succession</strong> dans les
              limites vues plus haut, à condition d'une clause bénéficiaire à jour : voir{" "}
              <a href="/guide/modifier-clause-beneficiaire-assurance-vie-demarche">modifier la clause bénéficiaire</a>.
            </li>
            <li>
              <strong>Certains avantages attachés à la résidence principale disparaissent</strong>,
              comme l'abattement de succession de l'article 764 bis du CGI, réservé à la résidence
              principale occupée au décès par le conjoint, le partenaire de Pacs ou un enfant
              mineur ou majeur protégé.
            </li>
            <li>
              <strong>Le logement peut aussi se donner</strong> avec réserve d'usufruit : voir{" "}
              <a href="/guide/donation-ou-assurance-vie-transmission">donation ou assurance-vie</a> et{" "}
              <a href="/guide/demembrement-nue-propriete-retraite">le démembrement</a>.
            </li>
          </ul>

          <h2 id="psy">Quelle dimension personnelle ?</h2>
          <p>
            Une maison de famille n'est pas qu'un actif : vendre, c'est aussi quitter un quartier,
            des voisins, parfois un jardin et des souvenirs. Les arbitrages qui se discutent à plusieurs :
          </p>
          <ul>
            <li>Rester proche de la famille, des soins et des services (commerces, transports).</li>
            <li>Adapter le logement au vieillissement (plain-pied, ascenseur) plutôt que le quitter.</li>
            <li>Avoir un « plan B » si le nouveau logement ne convient pas : un déménagement
              ne se défait pas.</li>
            <li>Associer les enfants pour éviter des incompréhensions ultérieures.</li>
          </ul>
          <p>
            Il n'y a pas de bonne réponse générale : le but est d'éviter une décision prise
            sous la pression financière, et de la prendre en connaissance du coût réel.
          </p>

          <h2 id="checklist">Check-list avant de mettre en vente</h2>
          <ul>
            <li>Mon besoin de revenu est chiffré, et la vente répond à ce besoin.</li>
            <li>J'ai comparé louer, racheter plus petit, rester (avec travaux d'adaptation).</li>
            <li>Les frais cumulés (agence, notaire, déménagement) sont calculés, pas estimés « à vue ».</li>
            <li>L'exonération de plus-value est vérifiée avec le notaire (résidence principale à la date de vente).</li>
            <li>Le capital a une destination (enveloppes, clause bénéficiaire) avant d'être reçu.</li>
            <li>Mes proches sont informés et ma décision est prise sans urgence.</li>
          </ul>

          <h2 id="pieges">Quels pièges éviter ?</h2>
          <ul>
            <li>
              <strong>Oublier les frais d'un nouvel achat</strong> : la plus-value est exonérée,
              mais ces frais, eux, sont bien réels.
            </li>
            <li>
              <strong>Vendre sans solution de logement durable</strong> : un loyer qui monte ou un
              bail non renouvelé fragilise le budget.
            </li>
            <li>
              <strong>Placer tout le capital en actifs risqués</strong> : un capital qui doit financer
              des dépenses courantes supporte mal une baisse de marché.
            </li>
            <li>
              <strong>Laisser le capital sur un compte courant</strong> sans plan : il s'érode par
              l'inflation et les dépenses.
            </li>
            <li>
              <strong>Attendre trop longtemps après le déménagement</strong> pour vendre : un délai
              anormal peut remettre en cause l'exonération.
            </li>
            <li>
              <strong>Négliger la clause bénéficiaire</strong> après avoir placé le capital en
              assurance-vie.
            </li>
          </ul>

          <h2 id="tableau">Quand ça vaut le coup, quand éviter</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Piste de réflexion</th>
                  <th>Peut avoir du sens si…</th>
                  <th>À éviter si…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Vendre et racheter plus petit</td>
                  <td>Le logement est trop grand, et vous voulez rester propriétaire.</td>
                  <td>L'écart de prix est faible : les frais absorbent le gain.</td>
                </tr>
                <tr>
                  <td>Vendre et louer</td>
                  <td>Vous acceptez un loyer à vie, avec un capital important à gérer.</td>
                  <td>Le loyer dépasse déjà ce que le capital peut raisonnablement financer.</td>
                </tr>
                <tr>
                  <td>Rester</td>
                  <td>Le logement est adapté, l'entretien supportable, et la transmission compte.</td>
                  <td>Les charges et les travaux excèdent vos ressources.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Vendre sa résidence principale pour compléter sa retraite : est-ce une bonne idée ?</h3>
          <p>
            Cela dépend de ce que vous faites ensuite du logement et du capital. La vente libère
            de l'épargne, mais coûte en frais et déplace la question du logement. Comparez toujours
            les trois options avant de décider.
          </p>
          <h3>Y a-t-il un impôt sur la vente de la résidence principale ?</h3>
          <p>
            La plus-value est en principe exonérée (CGI, art. 150 U, II-1°) si le logement est votre
            résidence principale au jour de la vente. Si vous l'avez déjà quitté, la vente doit
            intervenir dans un délai normal, en principe {V.delaiNormalVenteRepereAns} an au maximum
            selon le BOFiP, sans location entre-temps.
          </p>
          <h3>Vaut-il mieux vendre et louer ou racheter plus petit ?</h3>
          <p>
            Dans l'exemple de cette page, la première option libère {euros(capitalB)} mais le loyer absorbe le
            repère de retrait ; la seconde libère {euros(capitalA)} avec {euros(fraisTotauxA)} de frais.
            Aucune n'est meilleure par principe.
          </p>
          <h3>Quels frais prévoir pour vendre sa maison ?</h3>
          <p>
            Honoraires d'agence (variables), diagnostics, déménagement et, si vous rachetez, les
            frais d'acquisition. Le notaire peut en faire une simulation avant que vous décidiez.
          </p>
          <h3>Que faire de l'argent de la vente de sa résidence principale ?</h3>
          <p>
            Réserve de précaution, assurance-vie, PEA, éventuellement rente : en fonction de votre
            horizon et de votre tolérance au risque. Voir la section dédiée et l'ordre de
            décaissement.
          </p>
          <h3>Peut-on vendre sa résidence principale et rester dedans ?</h3>
          <p>
            Oui, dans le cadre d'un viager occupé : la propriété est transférée à l'acheteur, mais
            le vendeur conserve un droit d'usage et d'habitation ou l'usufruit. La cession de la
            seule nue-propriété de la résidence principale reste exonérée de plus-value (BOFiP,
            BOI-RFPI-PVI-10-40-10, § 90). Voir notre{" "}
            <a href="/guide/pret-viager-hypothecaire-ou-viager-retraite">guide sur le viager</a>.
          </p>
          <h3>Que devient la succession si j'ai vendu mon logement ?</h3>
          <p>
            Elle porte sur le capital et ses placements. Une assurance-vie avec une clause à jour
            permet de transmettre dans un cadre fiscal spécifique ; l'abattement lié à la
            résidence principale ne s'applique plus au bien vendu.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Vendre sa résidence principale ne pose pas un problème d'impôt, puisque la plus-value
            est en principe exonérée, mais un problème d'arbitrage : le logement coûte, et changer de logement coûte aussi.
            Dans l'exemple, {pctFr(fraisPctPrixVente)} du prix de vente partent en frais dans le
            scénario du rachat, et le loyer annuel équivaut à {pctFr(loyerSurCapital)} du capital libéré dans le scénario
            locatif. La décision se juge donc sur le net libéré, les dépenses de logement qui
            suivent, et ce que vous voulez transmettre. Elle se prend aussi sur des critères qui
            ne se chiffrent pas.
          </p>
          <p>
            Pour replacer cette décision dans votre budget et votre patrimoine, le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> sert à poser le
            cadre général ; la <a href="/strategies/immobilier-retraite">page stratégie immobilier</a>{" "}
            en donne la vue d'ensemble. La page sur la{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> replace le
            capital libéré dans une logique de revenus complémentaires, et les espaces{" "}
            <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a> détaillent les besoins
            propres à chaque statut. Tout capital placé reste exposé à un risque de perte, selon
            les supports choisis.
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/immobilier-a-la-retraite-revenus-transmission">Immobilier à la retraite : revenus et transmission</a></li>
            <li><a href="/guide/immobilier-locatif-ou-assurance-vie">Immobilier locatif ou assurance-vie</a></li>
            <li><a href="/guide/pret-viager-hypothecaire-ou-viager-retraite">Prêt viager hypothécaire ou viager</a></li>
            <li><a href="/guide/donation-ou-assurance-vie-transmission">Donation ou assurance-vie</a></li>
            <li><a href="/guide/immobilier-et-retraite-guide-complet">Immobilier et retraite : le guide complet</a></li>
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
              limite à une piste de réflexion à examiner cas par cas, avec un notaire. Les règles
              citées sont celles publiées en {maj} et peuvent évoluer. Les exemples chiffrés sont
              des illustrations composites, sans lien avec un cas réel ; le repère de retrait n'est
              ni un rendement ni une promesse. Les placements en unités de compte ou sur les marchés
              présentent un risque de perte en capital, et les performances passées ne préjugent pas
              des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Vendre le logement familial se décide avec un budget de retraite chiffré." />
    </>
  );
}
