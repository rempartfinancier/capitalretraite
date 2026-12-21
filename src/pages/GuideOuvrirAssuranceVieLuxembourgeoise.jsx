import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  AV_RACHAT,
  AV_RACHAT_EXEMPLES,
  CONSEIL,
  FISCALITE,
  FRAIS_TYPES,
  GARANTIES,
  TRANSMISSION,
  V3_AVA_OUVRIR,
  V4_AVLUX,
  euros,
  pct,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const H = V4_AVLUX;
const maj = H.maj;
const capital = H.capital;
const duree = H.dureeAnnees;
const fgap = GARANTIES.fgapPlafondParAssureParAssureur;
const renonciation = V3_AVA_OUVRIR.delaiRenonciationJours;
const dureeAv = AV_RACHAT.dureeTauxReduitAnnees;
const abattDeces = TRANSMISSION.abattementSuccessionAvParBeneficiaire;

const r2 = (n) => Math.round(n * 100) / 100;
const de = (base, taux) => r2((base * taux) / 100);

// Frais : grille fictive luxembourgeoise vs contrat en ligne français (haut de fourchette)
const net = FRAIS_TYPES.contratInternet;
const fraisEntreeLux = de(capital, H.grilleFictive.entreePct);
const gestionLux = de(capital, H.grilleFictive.gestionPct);
const totalLux = r2(fraisEntreeLux + gestionLux * duree);
const entreeFr = de(capital, net.entree.max);
const gestionFr = de(capital, net.gestionAnnuelle.max);
const totalFr = r2(entreeFr + gestionFr * duree);
const ecartFrais = r2(totalLux - totalFr);

// Couverture du fonds de garantie français sur le même capital (à titre de comparaison)
const partFgap = r2((fgap / capital) * 100);

// Fiscalité d'un rachat : même calcul pour un contrat français ou luxembourgeois
const C = AV_RACHAT_EXEMPLES.cas2;
const partGainsRachat = r2((C.rachat * (C.valeurContrat - C.primesNonRemboursees)) / C.valeurContrat);
const baseIr = Math.max(partGainsRachat - FISCALITE.avAbattementAnnuelSeul, 0);
const ir = de(baseIr, FISCALITE.avTauxReduitApres8Ans);
const ps = de(partGainsRachat, FISCALITE.prelevementsSociaux.assuranceVie);
const totalImpot = r2(ir + ps);

const sources = [
  {
    label:
      "impots.gouv.fr, « Comment déclarer mes comptes et mes contrats d'assurance vie détenus à l'étranger ? » (imprimé n° 3916-3916 bis, mise à jour du 10 mars 2026)",
    url: "https://www.impots.gouv.fr/international-particulier/questions/je-viens-ou-je-reviens-en-france-et-je-ne-conserve-pas-dinterets",
  },
  {
    label: "impots.gouv.fr, formulaire n° 3916-3916 bis : comptes et contrats d'assurance-vie détenus à l'étranger (volet 3916), comptes d'actifs numériques (volet 3916-bis)",
    url: "https://impots.gouv.fr/formulaire/3916/declaration-par-un-resident-dun-compte-letranger-ou-dun-contrat-de-capitalisation-o",
  },
  {
    label: "Service-Public.gouv.fr, fiche F22414 : fiscalité des revenus d'un contrat d'assurance-vie",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22414",
  },
  {
    label: "impots.gouv.fr, « Les revenus mobiliers » : prélèvements sociaux, assurance-vie",
    url: "https://www.impots.gouv.fr/particulier/les-revenus-mobiliers",
  },
  {
    label: "BOFiP-Impôts, base documentaire fiscale (BOI-RPPM-RCM-20-10-20-50 : rachats d'assurance-vie) : accès par la racine du site",
    url: "https://bofip.impots.gouv.fr",
  },
  {
    label: "AMF, espace épargnants : risques, frais et documents d'information des placements",
    url: "https://www.amf-france.org/fr/espace-epargnants",
  },
  {
    label: "Légifrance, Code général des impôts (art. 125-0 A, 990 I) et Code des assurances : accès par la racine du site",
    url: "https://www.legifrance.gouv.fr",
  },
];

export default function GuideOuvrirAssuranceVieLuxembourgeoise() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide pratique · Assurance-vie</span>
          <h1>Ouvrir une assurance-vie luxembourgeoise : les étapes</h1>
          <p className="sub">
            Intermédiaire, dossier, signature, déclaration du contrat à l'étranger (formulaire{" "}
            {H.formulaireDeclaration}), frais et fiscalité française : la démarche pas à pas. Mis à
            jour en {maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> un résident fiscal français ouvre une assurance-vie
              luxembourgeoise en passant par un intermédiaire, avec un dossier d'identification
              plus complet qu'en France, puis doit déclarer le contrat chaque année à l'administration
              fiscale (formulaire {H.formulaireDeclaration}, avec la déclaration de revenus). La
              fiscalité des rachats et du décès reste celle d'un contrat français (articles 125-0 A et
              990 I du Code général des impôts) : le Luxembourg n'apporte pas d'avantage d'impôt. Sur{" "}
              {euros(capital)}, une grille de frais fictive montre qu'un contrat luxembourgeois peut
              coûter {euros(ecartFrais)} de plus en {duree} ans qu'un contrat en ligne français : la
              démarche se justifie par le cadre de protection ou les supports, pas par le coût.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#avant">Faut-il vraiment ouvrir un contrat luxembourgeois ?</a></li>
              <li><a href="#etapes">Comment ouvrir une assurance-vie luxembourgeoise, étape par étape ?</a></li>
              <li><a href="#intermediaire">Par qui passer, et que vérifier ?</a></li>
              <li><a href="#securite">Triangle de sécurité, super-privilège, LPS : que contrôler à la souscription ?</a></li>
              <li><a href="#kyc">Quel dossier fournir ?</a></li>
              <li><a href="#declaration">Comment déclarer le contrat à l'administration fiscale ?</a></li>
              <li><a href="#minimums">Quels minimums d'entrée, quels frais ?</a></li>
              <li><a href="#fiscalite">La fiscalité est-elle la même qu'en France ? Un exemple calculé</a></li>
              <li><a href="#checklist">Check-list et délais</a></li>
              <li><a href="#tableau">Pour qui, quand ça vaut le coup, quand éviter</a></li>
              <li><a href="#pieges">Pièges fréquents</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Prenons un cas composite, sans lien avec une personne réelle : un couple de
            cinquante-huit ans qui vend une entreprise familiale et dispose de {euros(capital)} à
            placer. Leur conseiller leur parle d'un contrat « au Luxembourg ». Ils veulent savoir ce
            que cela implique concrètement : à qui s'adresser, quels papiers, que déclarer à
            l'administration, et ce que cela change pour les impôts.
          </p>
          <p>
            Ce guide traite de la démarche. Pour comprendre ce qu'est ce type de contrat, ses
            avantages réels et ses limites, lisez d'abord{" "}
            <a href="/guide/assurance-vie-luxembourgeoise">
              notre présentation de l'assurance-vie luxembourgeoise
            </a>
            . Pour ouvrir un contrat français, voir{" "}
            <a href="/guide/comment-ouvrir-une-assurance-vie-etapes">la démarche d'ouverture</a>.
          </p>

          <h2 id="avant">Faut-il vraiment ouvrir un contrat luxembourgeois ?</h2>
          <p>
            Avant la démarche, une question : qu'attendez-vous du contrat ? Si la réponse est « payer
            moins d'impôt », elle est mauvaise : pour un résident fiscal français, l'impôt est le
            même. Si c'est un cadre de protection plus étendu ou l'accès à des supports particuliers
            sur un patrimoine important, la démarche a un sens. Elle suppose aussi d'accepter une
            formalité fiscale annuelle de plus, d'où la check-list de ce guide.
          </p>

          <h2 id="etapes">Comment ouvrir une assurance-vie luxembourgeoise, étape par étape ?</h2>
          <ol>
            <li>
              <strong>Clarifier l'objectif et le montant</strong> : protection, supports,
              projet d'expatriation ; ne pas confondre avec une économie d'impôt.
            </li>
            <li>
              <strong>Choisir un intermédiaire</strong> (courtier, conseiller en gestion de
              patrimoine, banque privée) ; la souscription directe est rare.
            </li>
            <li>
              <strong>Comparer deux ou trois assureurs</strong> sur les frais, les supports, le
              dépositaire et le niveau d'information fourni en français.
            </li>
            <li>
              <strong>Constituer le dossier d'identification</strong> (voir plus bas) et le
              questionnaire de profil d'investisseur.
            </li>
            <li>
              <strong>Signer le contrat</strong>, le plus souvent à distance, et effectuer le
              versement initial par virement depuis un compte à votre nom.
            </li>
            <li>
              <strong>Désigner les bénéficiaires</strong> avec une clause rédigée avec soin
              (voir <a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">notre guide</a>).
            </li>
            <li>
              <strong>Déclarer le contrat à l'administration fiscale française</strong> avec la
              déclaration de revenus de l'année de souscription, puis chaque année tant qu'il est
              ouvert.
            </li>
          </ol>

          <h2 id="intermediaire">Par qui passer, et que vérifier ?</h2>
          <p>
            Un intermédiaire exerçant en France doit être immatriculé auprès de l'Orias, le registre
            des intermédiaires en assurance, banque et finance : vérifiez-le avant de signer. Demandez
            par écrit comment il est rémunéré (commissions de l'assureur, honoraires, ou les deux) :
            cela fait partie du coût réel. Un bilan patrimonial indépendant peut être facturé de{" "}
            {euros(CONSEIL.honorairesBilanPatrimonial.min)} à {euros(CONSEIL.honorairesBilanPatrimonial.max)} environ, selon le périmètre. Méfiez-vous des
            démarchages promettant un avantage fiscal propre au Luxembourg ou un rendement garanti
            sur des unités de compte : ni l'un ni l'autre n'existe.
          </p>

          <h2 id="securite">Triangle de sécurité, super-privilège, LPS : que contrôler à la souscription ?</h2>
          <p>
            Ces trois notions sont présentées en détail dans{" "}
            <a href="/guide/assurance-vie-luxembourgeoise">notre guide de présentation</a>. Au moment
            d'ouvrir, il s'agit de les vérifier concrètement :
          </p>
          <ul>
            <li>
              <strong>Triangle de sécurité</strong> : l'assureur, un dépositaire bancaire distinct
              et l'autorité de contrôle luxembourgeoise (le Commissariat aux assurances). Demandez le
              nom du dépositaire et lisez la clause qui prévoit la conservation des actifs en
              dehors du bilan de l'assureur.
            </li>
            <li>
              <strong>Super-privilège</strong> : en cas de défaillance de l'assureur, les
              souscripteurs sont payés en priorité sur les actifs affectés à leur contrat. Il
              protège contre la défaillance de l'assureur, pas contre la baisse des marchés.
            </li>
            <li>
              <strong>LPS (libre prestation de services)</strong> : l'assureur luxembourgeois vend en
              France sans y avoir de succursale, en s'appuyant sur le droit européen. Le contrat doit
              vous être présenté avec une documentation d'information claire en français ; ne signez
              pas un document que vous ne comprenez pas.
            </li>
          </ul>
          <p>
            À titre de comparaison, le fonds de garantie français couvre {euros(fgap)} par assuré et
            par assureur : pour {euros(capital)} sur un seul contrat français, cela représente{" "}
            {pct(partFgap)} du capital. Cette comparaison ne dit pas qu'un cadre vaut mieux que
            l'autre, mais pourquoi la question se pose pour un capital important. Voir aussi{" "}
            <a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">
              la garantie et la répartition entre plusieurs contrats
            </a>
            .
          </p>

          <h2 id="kyc">Quel dossier fournir ?</h2>
          <p>
            Les assureurs luxembourgeois appliquent des règles d'identification strictes, souvent
            plus détaillées qu'à l'ouverture d'un contrat français.
          </p>
          <ul>
            <li>Pièce d'identité en cours de validité et justificatif de domicile récent.</li>
            <li>Questionnaire de connaissance du client : situation familiale, patrimoniale, professionnelle.</li>
            <li>Justificatif d'origine des fonds (acte de cession, attestation notariale, relevé de compte).</li>
            <li>Auto-certification de résidence fiscale (échange automatique d'informations entre États).</li>
            <li>RIB du compte à votre nom depuis lequel part le virement.</li>
            <li>Profil d'investisseur et choix des supports, avec les documents d'informations clés.</li>
          </ul>
          <p>
            Un dossier complet évite des allers-retours ; l'assureur peut demander des pièces
            supplémentaires selon le montant. Le délai de renonciation prévu par le Code des
            assurances (art. L132-5-1) est de {renonciation} jours calendaires à compter du moment
            où vous êtes informé de la conclusion du contrat : vérifiez qu'il figure, avec son
            modèle de lettre, dans la documentation remise.
          </p>

          <h2 id="declaration">Comment déclarer le contrat à l'administration fiscale ?</h2>
          <p>
            Le contrat d'assurance-vie souscrit hors de France doit être déclaré chaque année avec
            la déclaration de revenus, sur l'imprimé unique {H.formulaireUnique} : le contrat relève
            du volet {H.formulaireDeclaration} (cadre réservé aux contrats de capitalisation et
            d'assurance-vie), le volet 3916-bis visant, lui, les comptes d'actifs numériques. Une
            déclaration est établie pour chaque contrat ; en ligne, elle se fait dans un parcours
            dédié de la déclaration de revenus. Précisions pratiques :
          </p>
          <ol>
            <li>
              <strong>Réunir les références</strong> du contrat : nom de l'assureur, adresse, numéro
              de contrat, date de souscription.
            </li>
            <li>
              <strong>Remplir le formulaire {H.formulaireDeclaration}</strong> avec la déclaration de revenus, y compris
              si aucun rachat n'a eu lieu dans l'année.
            </li>
            <li>
              <strong>Déclarer aussi les gains</strong> lors d'un rachat : l'assureur étant établi hors
              de France, l'acompte d'impôt et les prélèvements sociaux ne sont pas toujours retenus à
              la source. S'il ne s'en charge pas, c'est à vous de les verser (formulaire
              n° 2778-SD, dans les quinze premiers jours du mois suivant le rachat), puis de
              déclarer le rachat avec vos revenus : demandez par écrit à l'assureur ce qu'il prend
              en charge.
              {/* À VÉRIFIER : prise en charge de l'acompte de 12,8 %/7,5 % et des PS par les assureurs luxembourgeois (mandat, CGI art. 125 D) ; délai 2778-SD lu sur la notice 2026 */}
            </li>
          </ol>
          <p>
            Les sanctions en cas d'omission peuvent être lourdes (amende par contrat non déclaré)
            et l'administration peut remonter plusieurs années en arrière : voir la page officielle
            citée en source et la notice du formulaire. Les exceptions publiées par
            l'administration visent certains comptes de paiement en ligne, pas les contrats
            d'assurance-vie. Voir aussi{" "}
            <a href="/guide/declarer-rachat-assurance-vie-sortie-per">
              déclarer un rachat d'assurance-vie
            </a>
            .
          </p>

          <h2 id="minimums">Quels minimums d'entrée, quels frais ?</h2>
          <p>
            Les minimums d'entrée ne sont pas fixés par la loi : ils varient selon l'assureur, le
            distributeur et la formule, de quelques dizaines de milliers d'euros à plusieurs
            centaines de milliers d'euros, et davantage pour des fonds internes dédiés. Demandez-les
            par écrit. Côté frais, voici un exemple avec une grille <strong>fictive</strong> (jamais
            celle d'un assureur) comparée à un contrat en ligne français, pour {euros(capital)} à
            encours constant sur {duree} ans, hors frais des supports et honoraires de
            l'intermédiaire.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Poste</th>
                  <th>Contrat luxembourgeois (grille fictive)</th>
                  <th>Contrat en ligne français (haut de fourchette)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Frais sur versement</td>
                  <td>{euros(capital)} × {pct(H.grilleFictive.entreePct)} = {euros(fraisEntreeLux)}</td>
                  <td>{euros(capital)} × {pct(net.entree.max)} = {euros(entreeFr)}</td>
                </tr>
                <tr>
                  <td>Gestion annuelle</td>
                  <td>{euros(capital)} × {pct(H.grilleFictive.gestionPct)} = {euros(gestionLux)} par an</td>
                  <td>{euros(capital)} × {pct(net.gestionAnnuelle.max)} = {euros(gestionFr)} par an</td>
                </tr>
                <tr>
                  <td>Total sur {duree} ans</td>
                  <td>{euros(fraisEntreeLux)} + {duree} × {euros(gestionLux)} = {euros(totalLux)}</td>
                  <td>{euros(entreeFr)} + {duree} × {euros(gestionFr)} = {euros(totalFr)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            L'écart est de {euros(ecartFrais)} dans cet exemple. Il n'est ni une règle ni une
            comparaison d'offres réelles : il montre qu'un surcoût de frais, même de quelques
            dixièmes de point, pèse sur {duree} ans. Comparez la grille complète (frais des supports et
            des fonds dédiés inclus) avant de signer. Pour ce que coûte une assurance-vie en
            général, voir{" "}
            <a href="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</a>.
          </p>

          <h2 id="fiscalite">La fiscalité est-elle la même qu'en France ? Un exemple calculé</h2>
          <p>
            Oui, pour un résident fiscal français : les rachats relèvent de l'article 125-0 A du
            Code général des impôts, et les capitaux décès des articles 990 I et 757 B, comme pour un
            contrat français. C'est la résidence fiscale qui compte, pas le pays de l'assureur. Un
            exemple, pour une personne seule, avec un contrat de plus de {dureeAv} ans valant{" "}
            {euros(C.valeurContrat)}, {euros(C.primesNonRemboursees)} de primes non remboursées et un
            rachat de {euros(C.rachat)} (prélèvements sociaux supposés non encore prélevés) :
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Étape</th>
                  <th>Calcul</th>
                  <th>Résultat</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Part de gains du rachat</td>
                  <td>
                    {euros(C.rachat)} − {euros(C.primesNonRemboursees)} × ({euros(C.rachat)} ÷ {euros(C.valeurContrat)})
                  </td>
                  <td>{euros(partGainsRachat)}</td>
                </tr>
                <tr>
                  <td>Impôt sur le revenu</td>
                  <td>
                    ({euros(partGainsRachat)} − {euros(FISCALITE.avAbattementAnnuelSeul)} d'abattement) × {pct(FISCALITE.avTauxReduitApres8Ans)}
                  </td>
                  <td>{euros(ir)}</td>
                </tr>
                <tr>
                  <td>Prélèvements sociaux</td>
                  <td>{euros(partGainsRachat)} × {pct(FISCALITE.prelevementsSociaux.assuranceVie)}</td>
                  <td>{euros(ps)}</td>
                </tr>
                <tr>
                  <td>Total</td>
                  <td>{euros(ir)} + {euros(ps)}</td>
                  <td>{euros(totalImpot)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Le taux de {pct(FISCALITE.avTauxReduitApres8Ans)} suppose que les primes non remboursées
            restent sous {euros(AV_RACHAT.seuilPrimesTauxReduit)} (au-delà, une part est imposée à un
            autre taux). Pour le décès, l'abattement de {euros(abattDeces)} par bénéficiaire sur les
            primes versées avant 70 ans est le même. Les détails du rachat sont dans{" "}
            <a href="/guide/rachat-partiel-assurance-vie-imposition">notre guide sur l'imposition du
            rachat partiel</a>. Les taux sont ceux de {maj}, à vérifier au moment du rachat. Si
            vous quittez la France, la résidence fiscale à la date du rachat détermine ensuite les
            règles applicables, à faire confirmer par un professionnel.
          </p>

          <h2 id="checklist">Check-list et délais</h2>
          <p>
            Comptez en général plusieurs semaines entre le premier contact et l'investissement
            effectif, selon la complétude du dossier et le montant ; la déclaration {H.formulaireDeclaration}
            suit à la déclaration de revenus suivante.
          </p>
          <ul>
            <li>L'objectif du contrat est clair, et ce n'est pas l'économie d'impôt.</li>
            <li>L'intermédiaire est immatriculé à l'Orias et sa rémunération est connue par écrit.</li>
            <li>Le dépositaire, l'assureur et le régulateur sont identifiés.</li>
            <li>Les frais complets (versement, gestion, supports) sont chiffrés sur la durée de détention ({duree} ans dans l'exemple).</li>
            <li>Le dossier d'identification est complet, l'origine des fonds est justifiée.</li>
            <li>La clause bénéficiaire est rédigée.</li>
            <li>Le formulaire {H.formulaireDeclaration} est prévu à chaque déclaration de revenus.</li>
          </ul>

          <h2 id="tableau">Pour qui, quand ça vaut le coup, quand éviter</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>La démarche vaut le coup si…</th>
                  <th>Mieux vaut éviter ou différer si…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>le patrimoine financier est important et la protection par établissement est un critère</td>
                  <td>le montant est modeste : frais, minimums et formalités pèsent plus</td>
                </tr>
                <tr>
                  <td>vous avez besoin de supports ou d'une structuration absents des contrats français</td>
                  <td>un bon contrat français couvre déjà vos besoins</td>
                </tr>
                <tr>
                  <td>une expatriation est envisagée et la continuité du contrat compte</td>
                  <td>l'argument principal avancé est un gain d'impôt</td>
                </tr>
                <tr>
                  <td>vous acceptez la déclaration annuelle {H.formulaireDeclaration}</td>
                  <td>vous ne pourrez pas suivre cette formalité chaque année</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="pieges">Pièges fréquents</h2>
          <ul>
            <li>
              <strong>Oublier la déclaration {H.formulaireDeclaration}</strong> : l'omission est
              sanctionnée et peut remonter loin.
            </li>
            <li>
              <strong>Croire à un avantage fiscal</strong> : pour un résident français, l'impôt est
              le même.
            </li>
            <li>
              <strong>Ne pas lire la grille complète</strong> : frais de supports et de fonds dédiés
              inclus.
            </li>
            <li>
              <strong>Confondre protection et rendement :</strong> le triangle de sécurité ne couvre
              pas la baisse des marchés.
            </li>
            <li>
              <strong>Signer sans comprendre la documentation</strong> : exigez les documents en
              français.
            </li>
            <li>
              <strong>Négliger la clause bénéficiaire</strong> et l'origine des fonds.
            </li>
          </ul>

          <p>
            Pour savoir par qui passer et comment l'intermédiaire est rémunéré, lisez notre guide{" "}
            <a href="/guide/choisir-intermediaire-assurance-vie-luxembourgeoise">assurance-vie luxembourgeoise : par qui passer, quel coût ?</a>
          </p>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Comment ouvrir une assurance-vie luxembourgeoise depuis la France ?</h3>
          <p>
            Par un intermédiaire, avec un dossier d'identification complet, une signature le plus
            souvent à distance, un virement depuis un compte à votre nom, puis une déclaration du
            contrat à l'administration fiscale française chaque année.
          </p>

          <h3>Faut-il déclarer une assurance-vie luxembourgeoise aux impôts ?</h3>
          <p>
            Oui : un contrat souscrit hors de France se déclare chaque année avec la déclaration de
            revenus (imprimé {H.formulaireUnique}, volet {H.formulaireDeclaration}), même sans
            rachat dans l'année.
          </p>

          <h3>Formulaire 3916 ou 3916-bis : lequel remplir ?</h3>
          <p>
            Les deux figurent sur un même imprimé, {H.formulaireUnique}. Un contrat d'assurance-vie
            ou de capitalisation souscrit hors de France se déclare dans le volet{" "}
            {H.formulaireDeclaration}, comme les comptes bancaires à l'étranger ; le volet 3916-bis
            concerne les comptes d'actifs numériques (cryptoactifs).
          </p>

          <h3>L'assurance-vie luxembourgeoise est-elle imposée comme une assurance-vie française ?</h3>
          <p>
            Oui, pour un résident fiscal français : mêmes règles sur les rachats (article 125-0 A) et
            sur le décès (articles 990 I et 757 B). L'exemple de ce guide le montre.
          </p>

          <h3>Quel montant minimum pour ouvrir une assurance-vie luxembourgeoise ?</h3>
          <p>
            Il n'est pas fixé par la loi et varie selon l'assureur, le distributeur et la formule,
            avec des seuils plus élevés pour les fonds dédiés. Demandez-le par écrit avant de
            constituer le dossier.
          </p>

          <h3>Peut-on souscrire sans se déplacer au Luxembourg ?</h3>
          <p>
            Dans la plupart des cas, oui : la souscription se fait à distance par l'intermédiaire,
            avec signature électronique ou papier, selon l'assureur.
          </p>

          <h3>Une assurance-vie luxembourgeoise est-elle plus sûre ?</h3>
          <p>
            Son cadre de protection (triangle de sécurité, super-privilège) est plus étendu contre la
            défaillance de l'assureur, mais ne protège pas contre la baisse des marchés. Voir{" "}
            <a href="/guide/assurance-vie-luxembourgeoise">notre présentation</a>.
          </p>

          <h3>Quels risques présente une assurance-vie luxembourgeoise ?</h3>
          <p>
            Les mêmes que tout contrat en unités de compte : perte en capital possible, frais
            parfois plus élevés, absence de rendement garanti. S'y ajoutent la formalité
            déclarative annuelle et le risque de sanction en cas d'oubli. Aucun avantage fiscal
            n'est à attendre pour un résident français.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Ouvrir une assurance-vie luxembourgeoise est une démarche plus lourde qu'un contrat
            français : intermédiaire à vérifier, dossier d'identification plus détaillé, déclaration
            annuelle {H.formulaireDeclaration}, frais à chiffrer sur la durée. Elle peut se justifier
            pour un patrimoine important ou un projet d'expatriation ; elle ne se justifie pas par la
            fiscalité, identique à celle d'un contrat français. Dans l'exemple, une grille fictive
            coûte {euros(ecartFrais)} de plus en {duree} ans qu'un contrat en ligne.
          </p>
          <p>
            Pour la vue d'ensemble, voir{" "}
            <a href="/strategies/assurance-vie-retraite">la stratégie assurance-vie et retraite</a>,{" "}
            <a href="/guide/meilleure-enveloppe-retraite">le comparatif des enveloppes</a> et{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a>. Le site{" "}
            <a href="https://assurancevie.lu" target="_blank" rel="noopener noreferrer">
              assurancevie.lu
            </a>
            , partenaire du réseau, est cité à titre d'information. Pour confronter ces pistes à votre situation, le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> sert à poser le
            cadre avant de décider.
          </p>

          <h2 id="aller-plus-loin">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/assurance-vie-luxembourgeoise">Assurance-vie luxembourgeoise : pour qui, quels avantages</a></li>
            <li><a href="/guide/comment-ouvrir-une-assurance-vie-etapes">Comment ouvrir une assurance-vie, étape par étape</a></li>
            <li><a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">Garantie et répartition entre contrats</a></li>
            <li><a href="/guide/transferer-assurance-vie-sans-perdre-anteriorite">Transférer une assurance-vie sans perdre l'antériorité</a></li>
            <li><a href="/guide/meilleure-assurance-vie-retraite">Critères d'une bonne assurance-vie pour la retraite</a></li>
            <li><a href="/retraite-par-capitalisation">Retraite par capitalisation : le cadre général</a></li>
            <li><a href="/simulateur-retraite">Simulateur retraite : estimer son écart de revenu</a></li>
          </ul>
          <p>
            Selon votre statut, les espaces <a href="/salaries">salariés</a>,{" "}
            <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a> précisent comment
            intégrer ce type de contrat à une préparation de retraite.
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
              limite à une piste de réflexion à examiner cas par cas. Les règles, taux et obligations
              déclaratives cités sont ceux en vigueur en {maj} et peuvent évoluer ; les exceptions et
              sanctions sont à confirmer auprès de l'administration fiscale. Les exemples chiffrés
              sont des illustrations composites, avec une grille de frais fictive, sans promesse de
              rendement. Les supports en unités de compte présentent un risque de perte en capital ;
              les performances passées ne préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Un contrat luxembourgeois se justifie par votre situation, pas par la fiscalité. Faisons le point." />
    </>
  );
}
