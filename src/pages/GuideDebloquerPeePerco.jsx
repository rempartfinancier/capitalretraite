import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  FISCALITE,
  V3_PER_TRANSFERT,
  V4_EPARGNE_SALARIALE,
  V4_EPARGNE_SALARIALE_TRANSFERT,
  euros,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const E = V4_EPARGNE_SALARIALE;
const T = V4_EPARGNE_SALARIALE_TRANSFERT;
const nb = (n) => n.toLocaleString("fr-FR", { maximumFractionDigits: 2 });
const r2 = (n) => Math.round(n * 100) / 100;

// Exemple 1 : sortie d'un PEE de plus de 5 ans
const encours = E.encoursPeeExemple;
const gains = E.gainsPeeExemple;
const versements = encours - gains;
const ps = r2((gains * E.psGainsPct) / 100);
const netPee = r2(encours - ps);

// Exemple 2 : coût maximal d'un transfert PER collectif vers PER individuel (moins de 5 ans)
const encoursTransfert = V3_PER_TRANSFERT.encoursExemple;
const fraisTransfert = r2((encoursTransfert * V3_PER_TRANSFERT.fraisMaxPctAvantAnnees) / 100);

const sources = [
  {
    label:
      "Service-Public.gouv.fr — Dans quels cas peut-on demander le déblocage anticipé de l'épargne salariale ? Fiche F31622 (vérifiée le 27 novembre 2026)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31622",
  },
  {
    label:
      "Service-Public.gouv.fr — Épargne salariale, participation et intéressement, fiche F36526 (page d'ensemble)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F36526",
  },
  {
    label: "Service-Public.gouv.fr — Plan d'épargne entreprise (PEE), fiche F2885 (vérifiée le 27 novembre 2026)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2885",
  },
  {
    label: "Service-Public.gouv.fr — Plan d'épargne pour la retraite collectif (Perco), fiche F10260 (sortie et fiscalité)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F10260",
  },
  {
    label:
      "Service-Public.gouv.fr — Plan d'épargne retraite (PER), fiche F34982 (PER d'entreprise collectif : sortie, fiscalité, transfert ; vérifiée le 12 octobre 2026)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982",
  },
  {
    label:
      "AMF — Épargne salariale : débloquer les fonds",
    url: "https://www.amf-france.org/fr/espace-epargnants/comprendre-les-produits-financiers/supports-dinvestissement/epargne-salariale-pee-etc/epargne-salariale-debloquer-les-fonds",
  },
  {
    label: "Impots.gouv.fr — Particuliers : déclaration de revenus et épargne salariale",
    url: "https://www.impots.gouv.fr/particulier",
  },
];

export default function GuideDebloquerPeePerco() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide pratique · Épargne salariale</span>
          <h1>Débloquer son PEE et son PERCO au départ en retraite</h1>
          <p className="sub">
            PEE, PERCO, PER collectif : ce qui est disponible, ce qui reste bloqué, la fiscalité
            de la sortie, la démarche auprès du teneur de compte et la question du transfert. Mis à
            jour le {E.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> au départ à la retraite, trois situations se
              distinguent. Le PEE est bloqué {E.delaiBlocagePeeAnnees} ans à compter de chaque
              versement : les sommes de plus de {E.delaiBlocagePeeAnnees} ans sont disponibles, et
              les plus récentes peuvent aussi être débloquées, car le départ à la retraite met fin
              au contrat de travail, et la rupture du contrat figure parmi les cas de déblocage
              anticipé, sans délai de demande (service-public.gouv.fr, fiches F31622 et F2885). Le PERCO et le
              PER d'entreprise collectif, eux, sont bloqués jusqu'à la retraite : au départ,
              l'épargne devient accessible en capital, en rente ou en combinant les deux, sur
              demande. Dans tous les cas, rien n'est automatique : il faut demander la sortie au
              teneur de compte.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#quoi">PEE, PERCO, PER collectif : qu'est-ce qui se débloque à la retraite ?</a></li>
              <li><a href="#etapes">Comment débloquer son épargne salariale, étape par étape ?</a></li>
              <li><a href="#documents">Quels documents fournir ?</a></li>
              <li><a href="#delais">Quels délais et quels frais ?</a></li>
              <li><a href="#fiscalite">Quelle fiscalité à la sortie ?</a></li>
              <li><a href="#sortie">Capital ou rente sur le PERCO et le PER collectif ?</a></li>
              <li><a href="#transfert">Faut-il transférer vers un PER individuel ?</a></li>
              <li><a href="#exemple">Exemples chiffrés : sortie de PEE et coût de transfert</a></li>
              <li><a href="#pieges">Quels pièges éviter ?</a></li>
              <li><a href="#quand">Sortir, laisser en place ou transférer : comment choisir ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Prenons Jacqueline, 62 ans, qui quitte son entreprise à la fin de l'année (cas composite,
            sans lien avec une situation réelle). Pendant vingt ans, la participation, l'intéressement
            et l'abondement de l'employeur ont alimenté un PEE puis un PERCO. Elle n'a jamais
            regardé le détail des plans : elle sait seulement qu'« il y a de l'argent » sur une
            plateforme dont elle a perdu l'identifiant, et se demande quoi demander, à qui, et ce
            que ça lui coûtera en impôt.
          </p>
          <p>
            Ce guide traite le versant épargne salariale du départ. Il ne détaille pas la mécanique
            d'un PER individuel, vue dans notre guide sur{" "}
            <a href="/guide/liquider-son-per-a-la-retraite-demarche">la liquidation du PER</a>, ni
            les frais de transfert entre PER, qui font l'objet de notre guide sur{" "}
            <a href="/guide/transferer-son-per-frais-demarche">le transfert de PER</a>. Il pose la
            question qui précède : de quels plans disposez-vous, et que peut-on en sortir à la
            retraite ?
          </p>

          <h2 id="quoi">PEE, PERCO, PER collectif : qu'est-ce qui se débloque à la retraite ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Dispositif</th>
                  <th>Blocage</th>
                  <th>À la retraite</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>PEE (plan d'épargne entreprise)</td>
                  <td>{E.delaiBlocagePeeAnnees} ans à compter de chaque versement</td>
                  <td>
                    Sommes de plus de {E.delaiBlocagePeeAnnees} ans disponibles à tout moment ; les
                    autres déblocables au titre de la rupture du contrat de travail, sur demande
                  </td>
                </tr>
                <tr>
                  <td>PERCO (ancien plan collectif retraite)</td>
                  <td>Jusqu'au départ à la retraite</td>
                  <td>Sortie en capital ou en rente, sur demande, selon le règlement du plan</td>
                </tr>
                <tr>
                  <td>PER d'entreprise collectif (PERCOL), successeur du PERCO</td>
                  <td>Jusqu'à la retraite (pension ou âge légal)</td>
                  <td>Capital, rente ou combinaison, selon l'origine des sommes</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Précision importante sur le PEE : selon la fiche F31622 de service-public.gouv.fr
            (vérifiée le 27 novembre 2026), les cas de déblocage anticipé du PEE sont une liste
            précise (mariage, naissance du troisième enfant, achat de la résidence principale,
            rupture du contrat de travail, invalidité, décès et d'autres). Le départ à la retraite
            n'y figure pas sous ce nom, mais il met fin au contrat de travail : la fiche F2885 cite
            la retraite parmi les ruptures du contrat, et la fiche F31622 retient l'admission à la
            retraite comme justificatif. La demande peut alors être faite à tout moment, sans le
            délai de {E.delaiDemandeMois} mois. Faites confirmer les pièces demandées par le
            teneur de compte ; les sommes de plus de {E.delaiBlocagePeeAnnees} ans, elles, sont
            disponibles sans condition.
          </p>

          <h2 id="etapes">Comment débloquer son épargne salariale, étape par étape ?</h2>
          <ol>
            <li>
              <strong>Retrouver ses plans.</strong> Dernier relevé annuel, espace en ligne du
              teneur de compte, service des ressources humaines de l'entreprise : listez chaque
              plan (PEE, PERCO, PERCOL, compte courant bloqué de participation) et son gestionnaire.
            </li>
            <li>
              <strong>Faire le point sur la disponibilité.</strong> Pour chaque plan : sommes
              disponibles, sommes bloquées, date de déblocage.
            </li>
            <li>
              <strong>Choisir la sortie :</strong> capital, rente, retrait fractionné si le
              règlement le permet. Pour les plans retraite, le choix peut concerner une partie
              seulement.
            </li>
            <li>
              <strong>Estimer l'impôt</strong> de l'année de sortie (voir plus bas), en regardant la
              tranche d'imposition et le revenu fiscal de référence.
            </li>
            <li>
              <strong>Déposer la demande</strong> auprès du teneur de compte, en ligne ou par
              courrier, avec les justificatifs et le RIB.
            </li>
            <li>
              <strong>Suivre le dossier</strong> et conserver l'accusé de réception et les relevés
              de sortie.
            </li>
            <li>
              <strong>Déclarer ce qui doit l'être</strong> l'année suivante, en vous aidant de
              l'état fiscal fourni par le teneur de compte.
            </li>
          </ol>

          <h2 id="documents">Quels documents fournir ?</h2>
          <ul>
            <li>Pièce d'identité en cours de validité.</li>
            <li>Relevé d'identité bancaire (RIB) à votre nom.</li>
            <li>
              Formulaire de demande de sortie ou de déblocage du teneur de compte (souvent
              disponible en ligne).
            </li>
            <li>
              Pour un plan retraite : justificatif de départ à la retraite (notification de
              pension ou attestation), tel que le règlement le demande.
            </li>
            <li>
              Pour débloquer les sommes récentes du PEE au départ : un justificatif de fin de
              contrat (par exemple l'attestation d'admission à la retraite), sans condition de
              délai.
            </li>
            <li>
              Pour un autre cas de déblocage anticipé : le justificatif propre au cas invoqué, à
              produire dans le délai de {E.delaiDemandeMois} mois suivant l'événement pour la
              plupart des cas.
            </li>
            <li>Attestations de départ de l'entreprise, si vos coordonnées de contact ont changé.</li>
          </ul>

          <h2 id="delais">Quels délais et quels frais ?</h2>
          <p>
            Le délai de traitement dépend du teneur de compte et de la nature de la demande : il se
            compte généralement en jours ou en quelques semaines, mais il n'est pas fixé de la même
            façon partout. Demandez-le lors du dépôt.
          </p>
          <ul>
            <li>
              <strong>Délai de demande de déblocage anticipé :</strong> pour la plupart des cas du
              PEE et du PERCO, la demande se fait dans les {E.delaiDemandeMois} mois suivant
              l'événement ; certains cas (rupture du contrat de travail, dont le départ à la
              retraite, invalidité, décès, surendettement, violences conjugales, activité de proche
              aidant) ne sont pas soumis à ce délai, selon la fiche F31622.
            </li>
            <li>
              <strong>Frais de tenue de compte :</strong> après le départ de l'entreprise, ils
              peuvent être mis à la charge du salarié selon le règlement du plan. C'est un argument
              pour ne pas laisser dormir des petits encours.
            </li>
            <li>
              <strong>Frais de gestion des supports :</strong> ils pèsent sur chaque fonds ; comparez
              avant de laisser l'épargne en place plusieurs années.
            </li>
          </ul>

          <h2 id="fiscalite">Quelle fiscalité à la sortie ?</h2>
          <p>
            D'après service-public.gouv.fr (F31622, F10260 et F34982), la logique est la suivante.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Plan et origine des sommes</th>
                  <th>Impôt sur le revenu</th>
                  <th>Gains</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>PEE et participation, sommes débloquées</td>
                  <td>Exonérées</td>
                  <td>Prélèvements sociaux sur la part de gains ({nb(E.psGainsPct)} % en 2026)</td>
                </tr>
                <tr>
                  <td>PERCO</td>
                  <td>Capital exonéré ; rente imposée sur une fraction qui dépend de l'âge</td>
                  <td>Prélèvements sociaux sur la part de gains ({nb(E.psGainsPct)} % en 2026)</td>
                </tr>
                <tr>
                  <td>PER collectif : versements volontaires déduits</td>
                  <td>Capital imposé au barème de l'impôt sur le revenu</td>
                  <td>Prélèvement forfaitaire unique de {nb(FISCALITE.pfuIR)} % d'impôt, plus prélèvements sociaux</td>
                </tr>
                <tr>
                  <td>PER collectif : épargne salariale (participation, intéressement, abondement)</td>
                  <td>Capital exonéré</td>
                  <td>Prélèvement forfaitaire unique (gains)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Pour une sortie en capital d'un PER collectif, il est possible de demander une dispense
            du prélèvement de {nb(FISCALITE.pfuIR)} % à la source sur les gains si le revenu fiscal de référence est
            inférieur à {euros(T.dispenseRfrSeul)} (personne seule) ou {euros(T.dispenseRfrCouple)} (couple
            soumis à imposition commune), selon la fiche F34982. Le taux des prélèvements sociaux
            sur les gains est de {nb(E.psGainsPct)} % en 2026 (fiches F10260 et F2329) ; les gains
            des sommes placées avant 2018 peuvent relever de « taux historiques », que le relevé
            du teneur de compte détaille. Le
            détail de l'imposition d'un capital PER figure dans notre guide sur{" "}
            <a href="/guide/fiscalite-sortie-per">la fiscalité de sortie du PER</a>.
          </p>

          <h2 id="sortie">Capital ou rente sur le PERCO et le PER collectif ?</h2>
          <p>
            Un plan retraite collectif permet une sortie en capital, en rente viagère ou en
            combinant les deux, selon les sommes et le règlement. Les sommes issues de versements
            obligatoires de l'employeur ne peuvent en revanche être récupérées qu'en rente ; une
            rente de {euros(E.seuilRenteConvertibleMensuel)} par mois ou moins peut être convertie en capital, d'un commun
            accord avec l'assureur (F34982).
          </p>
          <ul>
            <li>
              <strong>Capital :</strong> disponible immédiatement, mais imposé selon l'origine des
              sommes l'année de sortie ; il peut faire monter la tranche et le revenu fiscal de
              référence, donc le taux de CSG ({" "}
              <a href="/guide/csg-retraite-taux-selon-revenu-fiscal">voir notre guide sur la CSG des retraités</a>).
            </li>
            <li>
              <strong>Rente :</strong> revenu régulier, traité comme une pension pour la part
              déduite, avec une fraction imposable aux prélèvements sociaux qui dépend de l'âge de
              la première perception ; voir{" "}
              <a href="/guide/rente-viagere-calcul-montant-taux-de-conversion">le calcul d'une rente viagère</a>.
            </li>
            <li>
              <strong>Capital fractionné :</strong> quand le règlement le permet, plusieurs
              retraits sur plusieurs années répartissent la charge fiscale.
            </li>
          </ul>

          <h2 id="transfert">Faut-il transférer vers un PER individuel ?</h2>
          <p>
            Après avoir quitté l'entreprise, vous pouvez transférer un PER d'entreprise collectif
            vers un autre plan d'épargne retraite à tout moment ; le transfert doit être réalisé
            dans un délai de {T.delaiTransfertCollectifMois} mois (F34982). Les frais sont nuls
            après {V3_PER_TRANSFERT.anneesFraisNuls} ans de détention, et plafonnés à{" "}
            {nb(V3_PER_TRANSFERT.fraisMaxPctAvantAnnees)} % de l'encours avant (à confirmer contrat
            par contrat). Les anciens produits (PERCO) peuvent aussi être transférés vers un PER
            d'entreprise ou un PER individuel.
          </p>
          <ul>
            <li>
              <strong>Pour transférer :</strong> frais de gestion de l'ancien plan trop élevés,
              supports peu adaptés, frais de tenue de compte facturés après le départ, volonté de
              regrouper pour piloter la sortie.
            </li>
            <li>
              <strong>Contre :</strong> frais de transfert, perte d'un avantage propre au plan
              d'entreprise (supports à frais réduits négociés par l'employeur), changement de
              règles de sortie, rien à gagner si la sortie est proche.
            </li>
          </ul>
          <p>
            Avant tout transfert, comparez les frais courants des deux contrats : la démarche est
            détaillée dans notre guide sur{" "}
            <a href="/guide/transferer-son-per-frais-demarche">le transfert d'un PER</a>.
          </p>

          <h2 id="exemple">Exemples chiffrés : sortie de PEE et coût de transfert</h2>
          <div className="note">
            <p>
              Les montants ci-dessous sont des hypothèses d'illustration, sans lien avec un cas
              réel. Le taux de prélèvements sociaux appliqué aux gains est celui de 2026 ; des gains
              anciens (sommes placées avant 2018) peuvent relever de taux historiques. Ils ne constituent ni une prévision ni un conseil personnalisé.
            </p>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Cas</th>
                  <th>Calcul</th>
                  <th>Résultat</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>PEE de plus de {E.delaiBlocagePeeAnnees} ans : encours {euros(encours)} dont {euros(gains)} de gains</td>
                  <td>Versements {euros(versements)}, exonérés d'impôt sur le revenu à la sortie</td>
                  <td>Impôt sur le revenu : 0 €</td>
                </tr>
                <tr>
                  <td>Prélèvements sociaux sur les gains</td>
                  <td>{euros(gains)} × {nb(E.psGainsPct)} %</td>
                  <td>{euros(ps)}</td>
                </tr>
                <tr>
                  <td>Somme nette perçue</td>
                  <td>{euros(encours)} − {euros(ps)}</td>
                  <td>{euros(netPee)}</td>
                </tr>
                <tr>
                  <td>Transfert d'un PER collectif de {euros(encoursTransfert)}, détenu depuis moins de {V3_PER_TRANSFERT.anneesFraisNuls} ans</td>
                  <td>{euros(encoursTransfert)} × {nb(V3_PER_TRANSFERT.fraisMaxPctAvantAnnees)} % (plafond de frais)</td>
                  <td>{euros(fraisTransfert)} au maximum ; zéro après {V3_PER_TRANSFERT.anneesFraisNuls} ans</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Lecture : la sortie d'un PEE de plus de {E.delaiBlocagePeeAnnees} ans ne fait pas
            grimper l'impôt sur le revenu, c'est une forme d'épargne plutôt « légère » fiscalement ;
            les prélèvements sociaux pèsent sur la part de gains. À l'inverse, un transfert récent
            a un coût plafonné qu'il faut comparer à l'économie annuelle de frais attendue, sans
            garantie sur les performances futures.
          </p>

          <h2 id="pieges">Quels pièges éviter ?</h2>
          <ul>
            <li>
              <strong>Croire que le PEE se débloque automatiquement au départ.</strong> Rien n'est
              versé sans demande : les sommes de plus de {E.delaiBlocagePeeAnnees} ans sont libres,
              les plus récentes se débloquent au titre de la rupture du contrat, sur justificatif.
            </li>
            <li>
              <strong>Laisser passer le délai de {E.delaiDemandeMois} mois</strong> d'un déblocage
              anticipé qui y est soumis (mariage, achat de la résidence principale…).
            </li>
            <li>
              <strong>Oublier un plan dormant</strong> chez un ancien employeur ou un ancien teneur
              de compte.
            </li>
            <li>
              <strong>Sortir tout en capital en une année</strong> alors qu'un fractionnement ou
              une rente limiterait l'impôt.
            </li>
            <li>
              <strong>Ignorer les frais de tenue de compte</strong> facturés après le départ.
            </li>
            <li>
              <strong>Transférer sans comparer les frais</strong> des deux contrats.
            </li>
          </ul>

          <h2 id="quand">Sortir, laisser en place ou transférer : comment choisir ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Piste de réflexion : sortir si…</th>
                  <th>Laisser en place ou transférer si…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>La somme finance un besoin identifié et la fiscalité de l'année est estimée</td>
                  <td>Les frais du plan d'entreprise sont faibles et la sortie peut attendre</td>
                </tr>
                <tr>
                  <td>Les frais de tenue de compte rongent un petit encours</td>
                  <td>Les supports et les frais du plan d'entreprise sont moins bons qu'ailleurs : transfert à étudier</td>
                </tr>
                <tr>
                  <td>Le PEE contient des sommes disponibles depuis plus de {E.delaiBlocagePeeAnnees} ans</td>
                  <td>La sortie ferait franchir un seuil d'imposition ou de CSG (voir plus haut)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Comment débloquer un PEE au départ à la retraite ?</h3>
          <p>
            Les sommes de plus de {E.delaiBlocagePeeAnnees} ans sont disponibles : il suffit d'en
            faire la demande au teneur de compte. Les sommes plus récentes peuvent être débloquées
            au titre de la rupture du contrat de travail, que le départ à la retraite entraîne :
            la demande se fait à tout moment, avec un justificatif de fin de contrat (F31622).
          </p>

          <h3>Comment débloquer l'épargne salariale à la retraite ?</h3>
          <p>
            Il faut faire une demande auprès du gestionnaire de chaque plan, avec les justificatifs
            et le RIB. Rien n'est versé automatiquement.
          </p>

          <h3>Que devient le PERCO à la retraite ?</h3>
          <p>
            Il est disponible au départ, en capital ou en rente selon le règlement du plan. Les
            nouveaux versements vont désormais sur le PER d'entreprise collectif.
          </p>

          <h3>Le PERCO est-il imposable à la sortie ?</h3>
          <p>
            En capital, les sommes sont exonérées d'impôt sur le revenu et seule la part de gains
            supporte les prélèvements sociaux ; en rente, une fraction de la rente, qui dépend de
            l'âge au premier versement, est imposable (service-public.gouv.fr, F10260).
          </p>

          <h3>Faut-il déclarer le déblocage du PERCO ou du PEE aux impôts ?</h3>
          <p>
            Pour les sommes exonérées, en principe non. Pour un PER collectif, certaines sorties
            (versements déduits, gains en capital) doivent être déclarées : le teneur de compte
            fournit un état fiscal.
          </p>

          <h3>Peut-on transférer son PERCO vers un PER individuel ?</h3>
          <p>
            Oui : les anciens produits peuvent être transférés vers un PER. Les frais sont plafonnés
            à {nb(V3_PER_TRANSFERT.fraisMaxPctAvantAnnees)} % avant {V3_PER_TRANSFERT.anneesFraisNuls} ans
            et nuls ensuite, à confirmer contrat par contrat.
          </p>

          <h3>Que faire de son PEE quand on quitte l'entreprise ?</h3>
          <p>
            Il reste ouvert chez le teneur de compte : vous pouvez en demander la sortie ou le
            laisser en place, avec d'éventuels frais de tenue de compte à votre charge.
          </p>

          <h3>Peut-on garder son PEE après avoir quitté l'entreprise ?</h3>
          <p>
            Oui, le plan reste ouvert chez le teneur de compte, sans nouveau versement possible.
            Les frais de tenue de compte peuvent alors être facturés au salarié selon le règlement,
            et les supports en unités de compte restent exposés aux marchés, avec un risque de
            perte en capital.
          </p>

          <h3>Combien de temps pour récupérer son épargne salariale ?</h3>
          <p>
            Le délai dépend du teneur de compte ; il se compte en général en jours ou en semaines à
            partir d'un dossier complet. Demandez-le au moment du dépôt.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            L'épargne salariale est une ressource souvent oubliée, qui devient pertinente au moment
            où les revenus du ménage changent. La première étape est d'inventorier les plans et de
            distinguer ce qui est déjà disponible de ce qui est bloqué jusqu'à la retraite. La
            seconde est de choisir un mode de sortie compatible avec la tranche d'imposition et le
            taux de CSG de l'année. Le transfert vers un PER individuel n'est qu'une option parmi
            d'autres, utile surtout si les frais du plan d'entreprise sont élevés.
          </p>
          <p>
            Pour replacer cette épargne dans votre stratégie globale,{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">notre guide complet pour préparer sa retraite</a>{" "}
            et le <a href="/simulateur-retraite">simulateur de retraite</a> donnent un cadre. Si
            vous voulez décider de l'ordre des sorties avec un regard extérieur, le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> permet de poser les
            options avant de déposer vos demandes.
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/retraite-par-capitalisation">Retraite par capitalisation : le cadre d'ensemble</a></li>
            <li><a href="/salaries">Espace salariés : épargne salariale et retraite</a></li>
            <li><a href="/guide/transferer-son-per-frais-demarche">Transférer son PER : frais, délais et démarche</a></li>
            <li><a href="/guide/liquider-son-per-a-la-retraite-demarche">Liquider son PER à la retraite</a></li>
            <li><a href="/guide/fiscalite-sortie-per">Fiscalité de sortie du PER</a></li>
            <li><a href="/guide/ordre-de-decaissement-retraite">Ordre de décaissement de l'épargne</a></li>
            <li><a href="/guide/csg-retraite-taux-selon-revenu-fiscal">CSG sur les pensions : quel taux selon le revenu fiscal ?</a></li>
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : les règles de
              chaque plan figurent dans son règlement, et le teneur de compte est compétent pour
              traiter votre demande. Les règles citées sont celles en vigueur en novembre 2026 ; les
              cas de déblocage, les délais et le taux des prélèvements sociaux sont à confirmer
              auprès du gestionnaire. Les cas chiffrés sont des illustrations pédagogiques. Les
              placements en unités de compte présentent un risque de perte en capital ; les
              performances passées ne préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Votre épargne salariale se débloque sur demande : préparez la sortie avant le départ." />
    </>
  );
}
