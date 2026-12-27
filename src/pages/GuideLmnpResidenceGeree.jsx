import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  IMMO,
  IMMO_EXEMPLES,
  FISCALITE,
  RENDEMENTS,
  FRAIS_TYPES,
  V3_REG_LOCATIFS,
  euros,
  pct,
} from "../components/hypotheses.js";

// ---- Paramètres : tout vient de hypotheses.js ----
const L = IMMO.lmnp;
const E = IMMO_EXEMPLES.lmnpGere;

const pct1 = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + " %";

// ---- Scénario illustratif : loyer = prix × rendement ; baisse imposée à la renégociation ----
const loyerInitial = (E.prixAcquisitionHT * E.rendementBrutSuppose) / 100;
const loyerApresBaisse = (loyerInitial * (100 - E.baisseLoyer)) / 100;
const perteAnnuelle = loyerInitial - loyerApresBaisse;
const rendementApresBaisse = (loyerApresBaisse / E.prixAcquisitionHT) * 100;

// ---- Fiscalité courante au micro-BIC (loyer sous le plafond) ----
const microBicApplicable = loyerInitial <= L.microBicLongueDuree;
const baseImposableMicroBic = (loyerInitial * (100 - L.microBicLongueDureeAbattement)) / 100;
const psMicroBic = (baseImposableMicroBic * L.psMeuble) / 100;

// ---- Frais de notaire dans le neuf, sur le prix (ordre de grandeur) ----
const notaireNeufMinEuros = (E.prixAcquisitionHT * L.notaireNeufMin) / 100;
const notaireNeufMaxEuros = (E.prixAcquisitionHT * L.notaireNeufMax) / 100;

const sources = [
  {
    label: "Service-Public.gouv.fr — Location meublée : régime fiscal, fiche F32744",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F32744",
  },
  {
    label:
      "Service-Public.gouv.fr — Prélèvements sociaux sur les revenus du patrimoine, fiche F2329",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329",
  },
  {
    label:
      "impots.gouv.fr — FAQ sur le régime fiscal des locations meublées (mars 2026)",
    url: "https://www.impots.gouv.fr/sites/default/files/media/1_metier/5_international/actualite/faq-lmnp-03_2026.pdf",
  },
  {
    label: "impots.gouv.fr — Les régimes d'imposition",
    url: "https://www.impots.gouv.fr/particulier/les-regimes-dimposition",
  },
  {
    label:
      "impots.gouv.fr — Je donne un bien en location, dois-je payer des prélèvements sociaux ?",
    url: "https://www.impots.gouv.fr/particulier/questions/je-donne-un-bien-en-location-dois-je-payer-des-prelevements-sociaux",
  },
  {
    label: "impots.gouv.fr — Achat dans le neuf",
    url: "https://www.impots.gouv.fr/particulier/achat-dans-le-neuf",
  },
  {
    label:
      "BOFiP — Bénéfices industriels et commerciaux : champ d'application, location meublée (BOI-BIC-CHAMP-40-20, version du 19 août 2026)",
    url: "https://bofip.impots.gouv.fr/bofip/3610-PGP.html/identifiant=BOI-BIC-CHAMP-40-20-20260819",
  },
];

export default function GuideLmnpResidenceGeree() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Location meublée</span>
          <h1>LMNP en résidence gérée : senior, EHPAD, étudiante, que vaut ce revenu pour la retraite ?</h1>
          <p className="sub">
            Vous achetez un logement, un exploitant s'occupe de tout et vous verse un loyer, tant qu'il
            en a les moyens. Ce qu'il faut vérifier avant de signer. Mis à jour le {IMMO.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> vous achetez un logement dans une résidence et le louez, par
              un bail commercial, à un exploitant qui vous verse un loyer. Vous n'avez rien à gérer,
              mais vous dépendez de lui : le loyer n'est ni garanti à vie ni forcément maintenu au
              renouvellement du bail. Avec les hypothèses de cet article, un loyer annuel de {euros(loyerInitial)} sur un
              logement acheté {euros(E.prixAcquisitionHT)} hors taxes tomberait à{" "}
              {euros(loyerApresBaisse)} après une baisse de {E.baisseLoyer} %, soit un rendement
              brut de {pct1(rendementApresBaisse)} au lieu de {pct1(E.rendementBrutSuppose)}.
              Il faudra encore en retirer les charges et l'impôt.
            </p>
          </div>

          <p>
            À l'approche de la retraite, un loyer « sans souci » a de quoi séduire : pas de locataire à
            trouver, pas de travaux à superviser, un revenu qui arrive chaque trimestre. C'est ainsi
            que la résidence gérée est présentée par ceux qui la vendent. Il faut encore savoir ce que
            l'on achète, et ce que pèse ce revenu à côté des pensions et de l'épargne.
          </p>
          <p>
            Prenons un exemple fictif. Hélène, 58 ans, cadre, a reçu une proposition pour un studio dans
            une résidence services pour seniors. On lui parle d'un loyer régulier et d'un « statut
            fiscal avantageux ». Elle voudrait comprendre le montage avant de rencontrer un
            commercial : cet article suit ce qu'elle devrait vérifier.
          </p>
          <p>
            Pour une vue plus large, lisez aussi nos guides{" "}
            <a href="/guide/lmnp-risques">LMNP : les risques à connaître avant d'acheter</a> et{" "}
            <a href="/guide/lmnp-ou-locatif-nu">LMNP ou locatif nu</a>. Ici, nous parlons seulement de
            la résidence gérée : son fonctionnement, ses variantes, le revenu net qu'on peut en
            attendre et les questions à poser avant de signer.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#fonctionnement">Comment fonctionne une résidence gérée ?</a></li>
              <li><a href="#types">Senior, EHPAD, étudiante, tourisme : en quoi les résidences diffèrent-elles ?</a></li>
              <li><a href="#fiscalite">Quelle fiscalité courante sur les loyers ?</a></li>
              <li><a href="#questions">Que demander avant d'acheter ?</a></li>
              <li><a href="#scenario">Que devient le rendement si le loyer baisse ?</a></li>
              <li><a href="#place">Quelle place dans un revenu de retraite ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Avant de vous décider</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <h2 id="fonctionnement">Comment fonctionne une résidence gérée ?</h2>
          <p>
            Vous achetez un lot (un logement, parfois avec une cave ou un parking) dans une
            résidence qui comprend d'autres lots appartenant à d'autres investisseurs.
            Vous signez ensuite un bail commercial, en général de longue durée, avec une société
            exploitante. Elle loue les logements aux occupants (étudiants, seniors, vacanciers…), gère
            l'accueil et les services, et vous verse un loyer. Vous n'avez aucun contact avec
            l'occupant.
          </p>
          <p>
            Le loyer est en principe dû même si le logement est vide. L'exploitant porte le risque
            d'occupation, tant qu'il reste solvable. S'il connaît des difficultés, vous n'avez pas de
            locataire final à qui vous adresser.
          </p>
          <p>
            Avant l'achat, vérifiez trois points :
          </p>
          <ul>
            <li>
              <strong>Le prix et la TVA.</strong> Dans une résidence neuve, le prix est souvent
              présenté hors taxes. La TVA est en général récupérable par le bailleur, sous
              conditions ; un reversement est possible si le bien est revendu ou quitte le dispositif
              avant un certain délai. Lisez les modalités dans le contrat, avec un professionnel si
              besoin (voir la page impots.gouv.fr sur l'achat dans le neuf).
            </li>
            <li>
              <strong>Les frais de notaire.</strong> Dans le neuf, ils représentent de l'ordre de{" "}
              {L.notaireNeufMin} % à {L.notaireNeufMax} % du prix, contre {FRAIS_TYPES.immobilierLocatif.fraisNotaireAncien.min} % à{" "}
              {FRAIS_TYPES.immobilierLocatif.fraisNotaireAncien.max} % dans l'ancien (ordres de grandeur). Sur{" "}
              {euros(E.prixAcquisitionHT)}, cela donne environ {euros(notaireNeufMinEuros)} à{" "}
              {euros(notaireNeufMaxEuros)}.
            </li>
            <li>
              <strong>Les charges propriétaire.</strong> La taxe foncière reste à votre charge ;
              une cotisation foncière des entreprises (CFE) peut aussi être due dans certains cas. Les charges de copropriété sont souvent refacturées à l'exploitant,
              mais cela dépend du bail.
            </li>
          </ul>
          <p>
            La réduction d'impôt Censi-Bouvard, souvent citée dans les anciennes brochures, ne concerne plus les acquisitions réalisées après le{" "}
            {L.censiBouvardFin}.
          </p>

          <h2 id="types">Senior, EHPAD, étudiante, tourisme : en quoi les résidences diffèrent-elles ?</h2>
          <p>
            Le montage juridique est à peu près le même partout. Le public, le niveau de services et la
            sensibilité à la conjoncture changent, ainsi que certaines règles fiscales selon les
            sources consultées. Ce tableau donne les grandes lignes ; il faut ensuite lire le contrat
            et les textes propres à la résidence qui vous intéresse.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Type de résidence</th>
                  <th>Fonctionnement</th>
                  <th>Point de vigilance</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Résidence services pour seniors (non médicalisée)</td>
                  <td>Logements autonomes, services collectifs payés par les résidents</td>
                  <td>Niveau des charges de services supportées par les occupants ; conditions fiscales particulières à vérifier au cas par cas dans les textes</td>
                </tr>
                <tr>
                  <td>Résidence médicalisée (EHPAD)</td>
                  <td>Établissement autorisé et encadré, tarifs en partie réglementés</td>
                  <td>Dépendance à l'autorisation et à l'équilibre économique de l'établissement ; règles sectorielles propres</td>
                </tr>
                <tr>
                  <td>Résidence étudiante</td>
                  <td>Occupation liée au calendrier universitaire, localisation près des campus</td>
                  <td>Attractivité de la ville et de l'établissement dans la durée ; vétusté des petites surfaces</td>
                </tr>
                <tr>
                  <td>Résidence de tourisme ou d'affaires</td>
                  <td>Séjours courts, saisonnalité, clientèle touristique ou professionnelle</td>
                  <td>Sensibilité à la conjoncture et à la fréquentation ; traitement fiscal à la revente détaillé dans notre article sur la réforme</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Pour un futur retraité, ces différences comptent à deux titres. La solidité du revenu dépend
            de la demande pour ce type de logement dans cette ville. Et l'impôt à la revente n'est
            pas le même pour toutes les résidences : la loi mentionne certaines catégories comme
            exceptions, d'autres semblent a priori concernées. Le détail figure dans notre article{" "}
            <a href="/guide/lmnp-reforme-amortissement-plus-value">
              LMNP : amortissement et plus-value, ce que change la réintégration à la revente
            </a>
            .
          </p>

          <h2 id="fiscalite">Quelle fiscalité courante sur les loyers ?</h2>
          <p>
            Les loyers de location meublée sont imposés dans la catégorie des bénéfices
            industriels et commerciaux (BIC), et non en revenus fonciers. Vous êtes loueur non
            professionnel (LMNP) tant que vos recettes annuelles ne dépassent pas{" "}
            {euros(L.seuilRecettesLmp)}, ou ne dépassent pas les autres revenus d'activité de votre
            foyer. Pour devenir loueur professionnel, il faut dépasser ce seuil{" "}
            <em>et</em> ces autres revenus.
          </p>
          <p>Vous avez le choix entre deux régimes :</p>
          <ul>
            <li>
              <strong>Le micro-BIC</strong> : un abattement forfaitaire de{" "}
              {L.microBicLongueDureeAbattement} % sur les recettes, avec un plafond de{" "}
              {euros(L.microBicLongueDuree)} de recettes pour les revenus 2025 (location
              longue durée, tourisme classé). Un abattement minimum de{" "}
              {euros(L.abattementMinimumMicroBic)} s'applique. Pour le tourisme non classé, le
              plafond est de {euros(L.microBicTourismeNonClasse)} avec un abattement de{" "}
              {L.microBicTourismeNonClasseAbattement} %. Pour les revenus 2026, le
              plafond en longue durée est relevé à {euros(V3_REG_LOCATIFS.microBicLongueDureeRevenus2026)}
              (service-public.gouv.fr, fiche F32744).
            </li>
            <li>
              <strong>Le régime réel</strong> : vous déduisez les charges réelles et
              l'amortissement du logement (hors terrain) et du mobilier. L'amortissement ne peut
              ni créer ni augmenter un déficit : l'éventuel surplus est reportable. Un déficit
              proprement dit ne s'impute que sur les revenus meublés, avec un report possible sur{" "}
              {L.deficitReportAnnees} ans.
            </li>
          </ul>
          <p>
            Les prélèvements sociaux sur les revenus meublés sont de {pct(L.psMeuble)} selon
            impots.gouv.fr, à la différence des revenus fonciers ({pct(FISCALITE.prelevementsSociaux.immobilier)}). L'impôt sur le revenu
            s'y ajoute au barème, selon votre tranche d'imposition.
          </p>
          <div className="note">
            <p>
              <strong>Ce que cela donne avec nos hypothèses.</strong> Un loyer annuel de{" "}
              {euros(loyerInitial)}
              {microBicApplicable
                ? " reste sous le plafond du micro-BIC cité ci-dessus"
                : " dépasse le plafond du micro-BIC cité ci-dessus"}
              . Au micro-BIC, l'abattement de {L.microBicLongueDureeAbattement} % laisse une base
              imposable de {euros(baseImposableMicroBic)} ; les prélèvements sociaux à{" "}
              {pct(L.psMeuble)} représentent alors environ {euros(psMicroBic)}, auxquels
              s'ajoute l'impôt sur le revenu à votre tranche. Ce calcul est simplifié : il ignore
              la taxe foncière, la CFE, les frais de comptabilité éventuels et le choix du
              régime réel.
            </p>
          </div>
          <p>
            Notre guide <a href="/guide/lmnp-ou-locatif-nu">LMNP ou locatif nu</a> compare cette
            fiscalité à celle de la location vide. Et si vous hésitez avec un PER ou une
            assurance-vie, commencez par la page{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a>.
          </p>

          <h2 id="questions">Que demander avant d'acheter ?</h2>
          <p>
            Posez ces questions par écrit, et faites relire les réponses par un professionnel qui n'a
            aucun intérêt dans la vente.
          </p>
          <ul>
            <li>
              <strong>Le bail commercial.</strong> Quelle durée ? Quelles conditions de
              renouvellement ? Que dit-il d'une résiliation par l'exploitant ou par vous ?
              Selon le principe du statut des baux commerciaux, si c'est vous, bailleur, qui
              refusez le renouvellement, une indemnité d'éviction peut être due à l'exploitant ;
              son montant et ses conditions dépendent de la loi et du contrat : demandez-les par écrit.
            </li>
            <li>
              <strong>Le loyer et son indexation.</strong> Le montant est-il fixe ou indexé ?
              Sur quel indice ? Existe-t-il une clause de révision à la baisse ?
            </li>
            <li>
              <strong>Les comptes de l'exploitant.</strong> Demandez ses derniers comptes
              publiés, son ancienneté, le nombre de résidences gérées. Des procédures
              collectives d'exploitants de résidences gérées ont été rendues publiques ces dernières
              années : le risque existe bel et bien.
            </li>
            <li>
              <strong>Le taux d'occupation de la résidence.</strong> Demandez-le sur plusieurs années.
              S'il est faible, l'exploitant aura plus de mal à payer ses loyers.
            </li>
            <li>
              <strong>Les charges refacturées.</strong> Qu'est-ce qui reste à votre charge :
              taxe foncière, assurance, gros travaux, renouvellement du mobilier ? Qu'est-ce qui
              est refacturé à l'exploitant ?
            </li>
            <li>
              <strong>La revente.</strong> Combien de lots de la résidence sont-ils en vente
              aujourd'hui ? À quel prix ? Vous revendrez à un autre investisseur, et non à quelqu'un
              qui cherche à se loger.
            </li>
            <li>
              <strong>Le coût total.</strong> Prix, frais de notaire, honoraires éventuels de
              commercialisation, frais d'un expert-comptable : voir notre guide sur{" "}
              <a href="/guide/combien-coute-un-investissement-locatif">
                le coût d'un investissement locatif
              </a>
              .
            </li>
          </ul>
          <p>
            Seuls le bail et les comptes font foi. Une brochure commerciale n'engage pas l'exploitant.
          </p>

          <h2 id="scenario">Que devient le rendement si le loyer baisse ?</h2>
          <p>
            Le rendement brut d'un logement meublé se situe typiquement entre{" "}
            {pct(RENDEMENTS.lmnp.min)} et {pct(RENDEMENTS.lmnp.max)} selon les villes
            (constats {RENDEMENTS.lmnp.periode}, ordre de grandeur). C'est un rapport entre le loyer
            annuel et le prix d'achat. Il ne tient compte ni des frais, ni des charges, ni de l'impôt,
            ni de la vacance, ni de la revente : vous toucherez donc moins.
          </p>
          <p>
            Prenons un scénario défavorable, à titre d'illustration : un logement acheté{" "}
            {euros(E.prixAcquisitionHT)} hors taxes avec un rendement brut de{" "}
            {pct1(E.rendementBrutSuppose)}, puis une renégociation du bail qui fait baisser le loyer de{" "}
            {E.baisseLoyer} %.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Situation</th>
                  <th>Loyer annuel</th>
                  <th>Rendement brut</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Au départ</td>
                  <td>{euros(loyerInitial)}</td>
                  <td>{pct1(E.rendementBrutSuppose)}</td>
                </tr>
                <tr>
                  <td>Après une baisse de {E.baisseLoyer} %</td>
                  <td>{euros(loyerApresBaisse)}</td>
                  <td>{pct1(rendementApresBaisse)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            La baisse représente {euros(perteAnnuelle)} par an, et elle porterait sur toute la
            durée du nouveau bail. À cela s'ajoutent les charges propriétaire et l'impôt, qui
            ne baissent pas en proportion. Rien ne dit que cela arrivera, mais votre revenu dépend
            directement de cette négociation.
          </p>
          <div className="note">
            <p>
              <strong>Un loyer n'est pas un « revenu viager ».</strong> Un bail long peut donner
              l'impression d'une rente à vie, mais les deux engagements sont différents. Une rente
              viagère est un engagement d'un assureur qui verse un revenu jusqu'au décès. Un
              loyer de résidence gérée dure tant que l'exploitant est solvable et que le bail est
              maintenu ou renouvelé aux mêmes conditions, ce que rien ne garantit. À l'inverse
              d'une rente, le bail ne s'éteint pas à votre décès : le logement fait partie de
              votre patrimoine et se transmet avec le bail en cours.
            </p>
          </div>

          <h2 id="place">Quelle place dans un revenu de retraite ?</h2>
          <p>
            Vos pensions de base et complémentaires sont versées à vie. Le loyer d'une résidence gérée,
            lui, n'est pas garanti : il peut être renégocié à la baisse, retardé ou interrompu. Il a
            en revanche un vrai avantage sur la location directe. Vous n'avez pas à gérer le
            logement, ce qui compte à l'âge où l'on veut avoir moins de choses à surveiller.
          </p>
          <p>
            Le risque change de nature : vous dépendez d'un seul exploitant, dans un seul immeuble.
            Demandez-vous quelle part de votre revenu vous pouvez lui confier. Pour vous en faire une
            idée, rapportez le loyer net à l'ensemble de vos revenus de retraite, puis imaginez qu'il
            baisse de moitié ou s'arrête pendant un an. Si votre budget ne tient plus, cette part est
            trop élevée.
          </p>
          <p>
            Pour aller plus loin, nos pages sur{" "}
            <a href="/strategies/immobilier-retraite">l'immobilier dans la stratégie retraite</a>{" "}
            et sur{" "}
            <a href="/guide/cinq-erreurs-investissement-locatif-retraite">
              les cinq erreurs de l'investissement locatif
            </a>{" "}
            replacent ce type d'achat parmi les autres investissements dans la pierre. Nous comparons
            aussi l'immobilier à d'autres placements dans{" "}
            <a href="/guide/per-ou-immobilier-locatif">PER ou immobilier locatif</a> et{" "}
            <a href="/guide/immobilier-locatif-ou-assurance-vie">
              immobilier locatif ou assurance-vie
            </a>
            .
          </p>
          <p>
            Si vous voulez de l'immobilier sans bail commercial ni exploitant unique, regardez du côté
            des SCPI. Elles ont leurs propres risques (revenus et capital non garantis, revente
            parfois lente), expliqués dans notre guide sur{" "}
            <a href="/guide/scpi-preparer-sa-retraite">les SCPI pour préparer sa retraite</a>. Pour
            une souscription accompagnée ou une comparaison, vous pouvez consulter{" "}
            <a href="https://scpirentable.fr" target="_blank" rel="noopener noreferrer">
              scpirentable.fr
            </a>{" "}
            ou{" "}
            <a href="https://immobilierpassif.com" target="_blank" rel="noopener noreferrer">
              immobilierpassif.com
            </a>
            .
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Le loyer est-il vraiment garanti dans une résidence gérée ?</h3>
          <p>
            L'exploitant vous le doit par contrat, y compris si le logement est vide, tant qu'il est
            solvable. Mais ce mot « garanti » ne vous protège ni contre sa défaillance, ni contre une
            renégociation à la baisse.
          </p>
          <h3>Peut-on investir en résidence gérée au régime micro-BIC ?</h3>
          <p>
            Oui, si les recettes restent sous les plafonds ({euros(L.microBicLongueDuree)} pour
            les revenus 2025 en longue durée ou tourisme classé). Parlez-en avec un expert-comptable
            avant de choisir : l'amortissement ne se déduit qu'au régime réel, et il a des
            conséquences à la revente. Voir{" "}
            <a href="/guide/lmnp-reforme-amortissement-plus-value">notre article sur la réforme</a>.
          </p>
          <h3>Une résidence pour seniors ou un EHPAD est-il plus sûr qu'une résidence étudiante ?</h3>
          <p>
            Rien ne permet de l'affirmer. Chaque type de résidence a sa demande, ses règles et son
            exploitant. Regardez plutôt si l'exploitant est solide et si cette résidence-là gagne de
            l'argent.
          </p>
          <h3>Que se passe-t-il si l'exploitant fait défaut ?</h3>
          <p>
            Selon les cas, les loyers peuvent être suspendus ou réduits, le temps de trouver
            un repreneur ou de renégocier avec d'autres exploitants. La situation dépend du bail
            et de la procédure éventuellement ouverte. Nous y revenons dans{" "}
            <a href="/guide/lmnp-risques">LMNP : les risques à connaître avant d'acheter</a>.
          </p>
          <h3>Ce revenu est-il adapté à une transmission ?</h3>
          <p>
            Le logement se transmet comme un bien immobilier, avec le bail en cours. Pour comparer les
            façons de transmettre, lisez{" "}
            <a href="/guide/donation-ou-assurance-vie-transmission">
              donation ou assurance-vie pour transmettre
            </a>
            .
          </p>

          <h2 id="synthese">Avant de vous décider</h2>
          <p>
            Une résidence gérée peut convenir à celui qui ne veut plus gérer de locataire et qui a
            d'autres revenus sur lesquels compter. Elle ne convient pas si ce loyer doit payer une
            dépense incompressible. Dans notre exemple, une baisse de loyer de {E.baisseLoyer} % fait
            passer le rendement brut de {pct1(E.rendementBrutSuppose)} à{" "}
            {pct1(rendementApresBaisse)}, et c'est votre revenu de retraite qui diminue d'autant.
          </p>
          <p>
            Lisez donc le bail et les comptes de l'exploitant avant tout le reste, et ne dépendez pas
            d'une seule résidence pour une part importante de votre revenu. Regardez aussi l'effet de
            la revente, détaillé dans notre article sur la réforme.
          </p>
          <p>
            Ce loyer s'ajoutera à d'autres revenus et placements : notre guide sur{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement à la retraite</a>{" "}
            explique dans quel ordre y puiser. Pour estimer vos pensions, utilisez le{" "}
            <a href="/simulateur-retraite">simulateur retraite</a>. Et si vous voulez en parler, le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> est fait pour cela.
          </p>

          <h2 id="sources">Sources officielles</h2>
          <p>Sources consultées le {IMMO.maj} :</p>
          <ul>
            {sources.map((src) => (
              <li key={src.url}>
                <a href={src.url} target="_blank" rel="noopener noreferrer">
                  {src.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé. Investir en
              résidence gérée comporte un risque de perte en capital et de baisse des loyers. Les
              règles citées sont celles publiées au {IMMO.maj} et peuvent évoluer. Les exemples
              chiffrés sont fictifs et reposent sur les hypothèses affichées ; les rendements cités
              sont passés et non garantis.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Une question sur vos futurs revenus de retraite ?" />
    </>
  );
}
