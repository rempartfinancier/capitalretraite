import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  ENRICH_EPPEA_PEA,
  ENVELOPPES_NOV2026,
  FISCALITE,
  PEA_LIGNE_NOV2026,
  V3_PEA_TRANSFERT,
  euros,
  pct,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const T = V3_PEA_TRANSFERT;
const haute = PEA_LIGNE_NOV2026.grilleHaute; // grille fictive proche des plafonds
const basse = PEA_LIGNE_NOV2026.grilleBasse; // grille fictive à tarif réduit
const ordresParAn = PEA_LIGNE_NOV2026.ordresParAn;
const plafondLigne = ENVELOPPES_NOV2026.peaFraisTransfertMax.parLigne;
const plafondTotal = ENVELOPPES_NOV2026.peaFraisTransfertMax.total;
const plafondVersements = ENVELOPPES_NOV2026.peaPlafondVersements;
const delaiAns = FISCALITE.peaExonerationIRApres;

const r2 = (n) => Math.round(n * 100) / 100;
const eur = (n) =>
  Number.isInteger(r2(n))
    ? euros(n)
    : new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: "EUR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(r2(n));

// ---- Exemple chiffré : coût annuel avant / après, frais de transfert, amortissement ----
const achatsAnnuels = ordresParAn * T.versementMensuel; // montant acheté chaque année (€)
const coutAnnuel = (g) =>
  r2((T.valeurPlan * g.droitsGardePct) / 100 + (achatsAnnuels * g.courtagePct) / 100);
const droitsGardeHaute = r2((T.valeurPlan * haute.droitsGardePct) / 100);
const courtageHaute = r2((achatsAnnuels * haute.courtagePct) / 100);
const droitsGardeBasse = r2((T.valeurPlan * basse.droitsGardePct) / 100);
const courtageBasse = r2((achatsAnnuels * basse.courtagePct) / 100);
const coutHaute = coutAnnuel(haute);
const coutBasse = coutAnnuel(basse);
const economieAnnuelle = r2(coutHaute - coutBasse);
const fraisTransfert = Math.min(T.nombreLignes * plafondLigne, plafondTotal);
const moisAmortissement = Math.round((fraisTransfert / economieAnnuelle) * 12);
const economie5Ans = r2(economieAnnuelle * 5 - fraisTransfert);

const sources = [
  {
    label:
      "Service-Public.gouv.fr — Plan d'épargne en actions (PEA), fiche F2385, vérifiée le 22 mai 2026 : plafond de versements, date d'ouverture, interdiction de détenir plusieurs PEA classiques, titres éligibles",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2385",
  },
  {
    label:
      "Service-Public.gouv.fr — Impôt sur le revenu : comment sont imposés les revenus d'un PEA ? Fiche F22449, vérifiée le 15 avril 2026 : retrait avant ou après 5 ans, clôture du plan",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22449",
  },
  {
    label:
      "AMF — Plafonnement des frais pour le PEA : que faut-il retenir ? (10 juillet 2020) : frais d'ouverture, droits de garde, transaction, transfert et clôture",
    url: "https://www.amf-france.org/fr/actualites-publications/actualites/plafonnement-des-frais-pour-le-pea-que-faut-il-retenir",
  },
  {
    label:
      "AMF — Espace épargnants : informations sur les frais, les intermédiaires et les réclamations (médiateur de l'AMF)",
    url: "https://www.amf-france.org/fr/espace-epargnants",
  },
  {
    label:
      "impots.gouv.fr — Les revenus mobiliers (mise à jour du 8 avril 2026) : imprimé fiscal unique et déclaration des revenus du PEA",
    url: "https://www.impots.gouv.fr/particulier/les-revenus-mobiliers",
  },
  {
    label:
      "Légifrance — Code monétaire et financier, art. L. 221-30 et suivants (régime du plan d'épargne en actions)",
    url: "https://www.legifrance.gouv.fr/",
  },
];

export default function GuideTransfererPea() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">PEA</span>
          <h1>Transférer son PEA : procédure, délais et frais à comparer</h1>
          <p className="sub">
            Comment changer d'établissement sans clôturer votre plan ni perdre son ancienneté, et
            comment calculer si l'opération en vaut la peine. Mis à jour en novembre 2026.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> un PEA transféré garde ses titres, ses espèces et sa date
              d'ouverture, donc l'ancienneté acquise pour le seuil de {delaiAns} ans. Adressez-vous à
              l'établissement d'accueil, qui organise le transfert, et surtout ne clôturez rien et ne
              retirez rien avant l'arrivée du plan. Les frais de transfert sont plafonnés par la
              réglementation à {euros(plafondLigne)} par ligne de titres cotés
              ({euros(T.fraisTransfertParLigneNonCote)} pour un titre non coté)
              et {euros(plafondTotal)} au total. Dans notre exemple, ils sont amortis en
              environ {moisAmortissement} mois.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#principe">Peut-on transférer son PEA sans le clôturer ni perdre son ancienneté ?</a></li>
              <li><a href="#etapes">Quelles sont les étapes d'un transfert de PEA ?</a></li>
              <li><a href="#documents">Quels documents fournir et quels délais prévoir ?</a></li>
              <li><a href="#frais">Quels frais comparer ?</a></li>
              <li><a href="#exemple">Le transfert est-il rentable ? Un exemple chiffré</a></li>
              <li><a href="#titres">Quels titres ne se transfèrent pas ?</a></li>
              <li><a href="#pieges">Quelles erreurs éviter ?</a></li>
              <li><a href="#tableau">Transférer ou rester ?</a></li>
              <li><a href="#checklist">À vérifier avant de lancer le transfert</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre avis</a></li>
              <li><a href="#aller-plus-loin">Pour aller plus loin</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            On découvre souvent ce que coûte son PEA des années après l'avoir ouvert : droits de
            garde annuels, courtage à chaque ordre, fonds maison. On pense alors à changer
            d'établissement, puis on renonce de peur de perdre les gains accumulés et l'ancienneté
            de {delaiAns} ans, qui donne droit à l'exonération d'impôt sur le revenu. Un transfert
            bien fait conserve les deux.
          </p>
          <p>
            Notre exemple sera un cadre fictif de 52 ans. Son PEA a neuf ans, il est dans sa banque
            de détail et contient {euros(T.valeurPlan)} répartis sur {T.nombreLignes} lignes. Il y
            verse {euros(T.versementMensuel)} par mois et compte partir à la retraite dans une
            douzaine d'années.
          </p>
          <p>
            Nous ne recommandons ici aucun établissement. Pour choisir le vôtre, lisez{" "}
            <a href="/guide/pea-banque-ou-courtier">PEA : banque ou courtier</a>.
          </p>

          <h2 id="principe">Peut-on transférer son PEA sans le clôturer ni perdre son ancienneté ?</h2>
          <p>
            Oui. Un PEA passe d'un établissement à un autre sans être clôturé et conserve sa date
            d'ouverture. Le délai de {delaiAns} ans court à partir du premier versement
            (Service-Public.gouv.fr, fiche F2385), et le changement d'établissement n'y touche pas.
          </p>
          <p>
            Il faut pour cela demander un transfert, et non ouvrir un nouveau plan. La loi interdit
            de détenir plusieurs PEA classiques (bancaire ou assurance) en même temps, et
            l'établissement d'accueil vous demandera si vous en avez déjà un. Si vous fermez l'ancien
            pour en ouvrir un neuf, vous repartez à zéro pour l'ancienneté. Et si l'ancien avait
            moins de {delaiAns} ans, sa clôture déclenche l'imposition des gains au taux
            de {pct(FISCALITE.pfuIR)}, en plus des prélèvements sociaux (fiche F22449).
          </p>
          <p>
            Un PEA-PME-ETI, qui peut coexister avec un PEA classique, se transfère de la même façon,
            mais par une demande distincte. Les plafonds de versements ne changent pas :{" "}
            {euros(plafondVersements)} pour le PEA classique, quels que soient le nombre de transferts
            et l'établissement.
          </p>

          <h2 id="etapes">Quelles sont les étapes d'un transfert de PEA ?</h2>
          <p>
            Tout part de l'établissement d'accueil, qui contacte lui-même l'établissement d'origine.
            Suivez ces six étapes dans l'ordre.
          </p>
          <ol>
            <li>
              <strong>Faire le point sur l'existant.</strong> Demandez à votre établissement actuel
              la liste de vos lignes, la valeur du plan, le total de vos versements et la date
              d'ouverture. Relevez aussi sa grille tarifaire : frais de transfert, frais de clôture,
              droits de garde.
            </li>
            <li>
              <strong>Vérifier l'éligibilité de vos lignes chez l'accueil.</strong> Une ligne que
              l'établissement d'accueil ne sait pas conserver ne pourra pas être transférée (voir plus
              bas). Mieux vaut le savoir avant de commencer.
            </li>
            <li>
              <strong>Choisir l'établissement d'accueil et demander un transfert.</strong>{" "}
              Précisez dans votre dossier que vous détenez déjà un PEA et que vous voulez le
              transférer. Selon les établissements, un formulaire de transfert se signe en ligne ou
              sur papier.
            </li>
            <li>
              <strong>Laisser l'accueil contacter l'établissement d'origine.</strong> Vous ne
              clôturez rien vous-même et ne retirez rien : le mandat de transfert que vous signez
              suffit.
            </li>
            <li>
              <strong>Attendre l'arrivée des titres et des espèces.</strong> Pendant ce temps, le
              plan est en principe gelé : ni ordre, ni versement. Vérifiez à l'arrivée que toutes les
              lignes, les espèces et la date d'ouverture sont conformes.
            </li>
            <li>
              <strong>Résilier ou solder l'ancien compte.</strong> Une fois le transfert confirmé,
              fermez les éventuels comptes annexes de l'ancien établissement, et vérifiez qu'aucun
              prélèvement résiduel ne subsiste.
            </li>
          </ol>

          <h2 id="documents">Quels documents fournir et quels délais prévoir ?</h2>
          <p>
            Le dossier est plus léger que pour une ouverture. L'établissement d'accueil doit quand
            même vérifier qui vous êtes et vous demandera en général :
          </p>
          <ul>
            <li>une pièce d'identité en cours de validité et un justificatif de domicile ;</li>
            <li>
              le dernier relevé du PEA (liste des lignes, espèces) et, s'il existe, l'avis d'ouverture
              précisant la date de premier versement ;
            </li>
            <li>
              les références du compte d'origine (établissement, numéro de plan), pour le formulaire
              de transfert ;
            </li>
            <li>un RIB du compte de rattachement, pour les versements futurs.</li>
          </ul>
          <p>
            Le transfert prend couramment {T.delaiIndicatifSemaines} semaines, davantage si une ligne
            pose problème. Tout dépend de l'établissement d'origine, du nombre de lignes et de leur
            nature : demandez une estimation des deux côtés. Et ne lancez pas l'opération si vous
            devez vendre bientôt, car le plan est gelé jusqu'à son arrivée.
          </p>

          <h2 id="frais">Quels frais comparer ?</h2>
          <p>
            On confond souvent les frais de transfert, payés une fois, les frais de clôture, qui ne
            vous concernent pas, et les frais courants, que vous payez chaque année.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Type de frais</th>
                  <th>Quand ?</th>
                  <th>Ce qu'il faut savoir</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Frais de transfert</td>
                  <td>Une fois, à la sortie du plan de l'établissement d'origine</td>
                  <td>
                    Plafonnés par la réglementation issue de la loi Pacte :{" "}
                    {euros(plafondLigne)} par ligne de titres cotés ({euros(T.fraisTransfertParLigneNonCote)}{" "}
                    par ligne non cotée), dans la limite de {euros(plafondTotal)} au total. Certains établissements d'accueil
                    remboursent tout ou partie de ces frais sous conditions : à demander.
                  </td>
                </tr>
                <tr>
                  <td>Frais de clôture</td>
                  <td>Si le plan est fermé définitivement (retrait total)</td>
                  <td>
                    Ne concernent pas un transfert ; ils sont plafonnés de la même façon que les frais
                    de transfert. Si l'on vous en réclame lors d'un transfert, demandez à quel titre.
                  </td>
                </tr>
                <tr>
                  <td>Frais courants</td>
                  <td>Chaque année et à chaque ordre</td>
                  <td>
                    Droits de garde (jusqu'à {pct(ENRICH_EPPEA_PEA.fraisTenueCompteMaxPct)} par an de
                    la valeur du plan, plus {euros(T.droitsGardeMajorationParLigneCote)} au plus par ligne
                    de titres cotés, selon le plafond de référence), courtage par ordre (jusqu'à{" "}
                    {pct(ENRICH_EPPEA_PEA.fraisOrdreEnLignePct)} en ligne), frais des supports. Un
                    transfert sert d'abord à les réduire.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Demandez à chaque établissement ses droits de garde annuels, son courtage (en ligne, au
            téléphone, en agence) et ses frais de transfert sortant. Celui qui affiche zéro frais de
            tenue de compte se rattrape parfois sur le courtage ou sur les fonds. Calculez donc ce
            que vous paieriez en un an avec vos propres versements.
          </p>

          <h2 id="exemple">Le transfert est-il rentable ? Un exemple chiffré</h2>
          <div className="note">
            <p>
              Les deux grilles tarifaires ci-dessous sont fictives et ne correspondent à aucun
              établissement. Les frais de transfert retenus sont au plafond ; votre facture réelle
              peut être inférieure.
            </p>
          </div>
          <p>
            Reprenons notre cadre, avec {euros(T.valeurPlan)} sur {T.nombreLignes} lignes
            et {euros(T.versementMensuel)} versés par mois, soit {euros(achatsAnnuels)} d'achats par an.
            Nous comparons une grille « haute », proche des plafonds, à une grille « basse ».
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Coût annuel</th>
                  <th>Grille haute</th>
                  <th>Grille basse</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Droits de garde ({pct(haute.droitsGardePct)} ou {pct(basse.droitsGardePct)} de la valeur)</td>
                  <td>{eur(droitsGardeHaute)}</td>
                  <td>{eur(droitsGardeBasse)}</td>
                </tr>
                <tr>
                  <td>
                    Courtage ({pct(haute.courtagePct)} ou {pct(basse.courtagePct)} de {euros(achatsAnnuels)} d'achats)
                  </td>
                  <td>{eur(courtageHaute)}</td>
                  <td>{eur(courtageBasse)}</td>
                </tr>
                <tr>
                  <td>Total par an</td>
                  <td>{eur(coutHaute)}</td>
                  <td>{eur(coutBasse)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            L'écart est de {eur(economieAnnuelle)} par an. Les frais de transfert sont de{" "}
            {T.nombreLignes} × {euros(plafondLigne)} ={" "}
            {euros(T.nombreLignes * plafondLigne)}, sous la limite de {euros(plafondTotal)}. Les{" "}
            {euros(fraisTransfert)} payés sont donc amortis en environ{" "}
            {moisAmortissement} mois ({euros(fraisTransfert)} ÷ {eur(economieAnnuelle)} × 12). Sur
            5 ans, notre cadre économiserait {eur(economie5Ans)}, frais de transfert déduits.
          </p>
          <p>
            Ce calcul suppose que la valeur du plan et le rythme des ordres ne bougent pas. Il laisse
            de côté les frais des fonds, qui pèsent souvent davantage que ceux du PEA lui-même, et la
            qualité du service. Si votre plan est petit ou votre grille actuelle déjà basse,
            l'économie peut être trop mince pour justifier l'effort.
          </p>

          <h2 id="titres">Quels titres ne se transfèrent pas ?</h2>
          <p>
            Un PEA ne peut contenir que des titres éligibles, dont la liste est fixée par la loi
            (fiche F2385). Tous les établissements ne savent pourtant pas conserver tous les titres
            éligibles. Trois cas posent problème :
          </p>
          <ul>
            <li>
              <strong>Les fonds propres à votre établissement actuel.</strong> Un fonds distribué
              uniquement par votre banque n'est souvent pas accepté ailleurs. Il faut alors le
              vendre avant le transfert.
            </li>
            <li>
              <strong>Les titres non cotés ou au nominatif pur.</strong> Leur transfert suppose des
              formalités propres, parfois impossibles chez un intermédiaire en ligne.
            </li>
            <li>
              <strong>Les lignes que l'accueil ne couvre pas.</strong> Certains intermédiaires
              n'offrent pas toutes les places de cotation européennes.
            </li>
          </ul>
          <p>
            À l'intérieur du PEA, vendre un titre ne déclenche aucune imposition tant que l'argent
            reste dans le plan. Vous pouvez donc vendre une ligne non transférable sans payer
            d'impôt, et l'argent sera transféré avec le reste. En revanche, vous vendez au prix du
            jour et cette somme n'est plus investie jusqu'à la fin de l'opération. Si le marché monte
            entre-temps, vous n'en profitez pas.
          </p>

          <h2 id="pieges">Quelles erreurs éviter ?</h2>
          <ul>
            <li>
              <strong>Clôturer l'ancien PEA « pour le rouvrir ailleurs ».</strong> C'est la plus
              coûteuse : vous perdez l'ancienneté et, avant {delaiAns} ans, vos gains sont imposés.
            </li>
            <li>
              <strong>Demander un retrait pendant le transfert.</strong> Un retrait avant {delaiAns}{" "}
              ans entraîne en principe la clôture du plan (fiche F22449).
            </li>
            <li>
              <strong>Ne pas déclarer le PEA existant.</strong> L'établissement d'accueil doit vous
              informer de l'interdiction de détenir deux PEA classiques et vous demander si vous en
              avez déjà un ; une réponse inexacte crée un risque de régularisation.
            </li>
            <li>
              <strong>Garder les mêmes fonds chers.</strong> Changer d'établissement sans changer de
              fonds laisse la plus grosse partie des coûts en place.
            </li>
            <li>
              <strong>Transférer en toute fin d'année sans vérifier les documents fiscaux.</strong>{" "}
              Demandez quel établissement édite l'imprimé fiscal unique de l'année, pour que votre
              déclaration reste cohérente.
            </li>
            <li>
              <strong>Oublier les versements programmés.</strong> Un versement automatique qui
              continue de partir pendant le gel du plan peut échouer ou créer un rejet.
            </li>
          </ul>

          <h2 id="tableau">Transférer ou rester ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Votre cas</th>
                  <th>Notre avis</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Droits de garde et courtage élevés, plan de plusieurs dizaines de milliers d'euros, versements réguliers</td>
                  <td>Faites le calcul : le transfert a de bonnes chances d'être amorti en quelques mois.</td>
                </tr>
                <tr>
                  <td>Majorité des avoirs en fonds propres à votre banque</td>
                  <td>Ce sont les fonds qui vous coûtent cher : transférer sans en changer n'apporte presque rien.</td>
                </tr>
                <tr>
                  <td>Petit plan, grille déjà modérée</td>
                  <td>Restez, sauf mauvaise surprise dans le calcul : l'économie annuelle peut être inférieure aux frais de transfert.</td>
                </tr>
                <tr>
                  <td>Besoin de vendre ou de retirer dans les semaines qui viennent</td>
                  <td>Reportez : le plan est gelé pendant l'opération.</td>
                </tr>
                <tr>
                  <td>Plan proche de {delaiAns} ans, envie d'un autre établissement</td>
                  <td>Transférez sans attendre si vous le souhaitez, l'ancienneté est conservée. Ne clôturez surtout pas.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="checklist">À vérifier avant de lancer le transfert</h2>
          <ol>
            <li>J'ai relevé la valeur du plan, mes versements totaux et la date d'ouverture.</li>
            <li>J'ai la grille tarifaire de l'établissement actuel et celle de l'accueil.</li>
            <li>J'ai vérifié que chacune de mes lignes est acceptée par l'accueil.</li>
            <li>J'ai demandé les frais de transfert exacts et les éventuels remboursements.</li>
            <li>J'ai prévenu l'accueil que je détiens déjà un PEA à transférer.</li>
            <li>J'ai suspendu mes versements programmés et reporté mes éventuels retraits.</li>
            <li>J'ai calculé la durée d'amortissement des frais sur mes propres chiffres.</li>
          </ol>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Peut-on transférer son PEA d'une banque vers un courtier en ligne ?</h3>
          <p>
            Oui, et la procédure est la même dans tous les sens : de la banque au courtier, du
            courtier à la banque ou entre deux courtiers. La date d'ouverture est conservée.
          </p>

          <h3>Transférer son PEA fait-il perdre l'antériorité de 5 ans ?</h3>
          <p>
            Non. Le délai court depuis la date d'ouverture, c'est-à-dire le premier versement
            (fiche F2385). Un transfert correctement réalisé ne la modifie pas. Seule la clôture
            suivie d'une réouverture la remet à zéro.
          </p>

          <h3>Combien coûte le transfert d'un PEA ?</h3>
          <p>
            Les frais sont plafonnés par la réglementation issue de la loi Pacte :{" "}
            {euros(plafondLigne)} par ligne de titres cotés ({euros(T.fraisTransfertParLigneNonCote)}{" "}
            par ligne non cotée) et {euros(plafondTotal)} au maximum. Selon
            les établissements, ces frais peuvent être remboursés par l'accueil sous conditions.
          </p>

          <h3>Combien de temps dure un transfert de PEA ?</h3>
          <p>
            En général {T.delaiIndicatifSemaines} semaines, parfois plus si certaines lignes
            demandent un traitement particulier. Vos deux établissements peuvent vous donner une
            estimation, sans s'engager sur une date.
          </p>

          <h3>Que devient le contenu de mon PEA pendant le transfert ?</h3>
          <p>
            Vos titres restent à vous, mais le plan est en principe gelé : ni achat, ni vente, ni
            versement. Les cours continuent de varier, et vous ne pouvez pas réagir si le marché
            baisse.
          </p>

          <h3>Peut-on transférer un PEA-PME ?</h3>
          <p>
            Oui, par une demande distincte de celle du PEA classique. Les deux plans conservent
            chacun leur date d'ouverture.
          </p>

          <h3>Quelle différence entre transférer et clôturer son PEA ?</h3>
          <p>
            Le transfert déplace le plan intact, avec son ancienneté. La clôture met fin au plan :
            avant {delaiAns} ans, les gains sont imposés à {pct(FISCALITE.pfuIR)} en plus des
            prélèvements sociaux ; après {delaiAns} ans, l'impôt sur le revenu est nul, mais vous
            n'avez plus de PEA et devrez repartir de zéro.
          </p>

          <h3>Peut-on transférer un PEA assurance vers un PEA bancaire ?</h3>
          <p>
            Les règles d'un PEA assurance (géré par un assureur) diffèrent de celles d'un PEA
            bancaire, et c'est aux deux établissements de dire si le transfert est possible. Posez-leur
            la question en premier, et ne clôturez rien tant que vous n'avez pas une confirmation
            écrite.
          </p>

          <h2 id="synthese">Notre avis</h2>
          <p>
            Si vous payez des droits de garde sur un PEA de plusieurs dizaines de milliers d'euros,
            un transfert a de bonnes chances d'être rentable. Le calcul prend dix minutes avec vos
            relevés, et beaucoup de gens restent des années sur une grille chère faute de l'avoir
            fait. Avec un petit plan ou des tarifs déjà bas, restez où vous êtes.
          </p>
          <p>
            Profitez-en pour revoir ce que contient le plan, car les fonds coûtent souvent plus que
            le compte : notre guide <a href="/guide/etf-ou-fonds-actifs">ETF ou fonds actifs</a> vous
            y aidera.
          </p>
          <p>
            Si vous vous demandez quelle place donner au PEA dans votre retraite, commencez par nos
            guides sur la <a href="/retraite-par-capitalisation">retraite par capitalisation</a> et
            le <a href="/simulateur-retraite">simulateur retraite</a>. Nous pouvons aussi en parler
            lors d'un <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>. D'autres
            pages s'adressent aux <a href="/independants">indépendants</a>, aux{" "}
            <a href="/professions-liberales">professions libérales</a> et aux{" "}
            <a href="/salaries">salariés</a>.
          </p>

          <h2 id="aller-plus-loin">Pour aller plus loin</h2>
          <ul>
            <li>
              <a href="/guide/pea-banque-ou-courtier">PEA : banque ou courtier, comment choisir</a>
            </li>
            <li>
              <a href="/guide/pea-en-ligne-comment-choisir-pour-la-retraite">PEA en ligne : comment choisir pour la retraite</a>
            </li>
            <li>
              <a href="/guide/inconvenients-du-pea">Les inconvénients du PEA</a>
            </li>
            <li>
              <a href="/guide/sortir-du-pea-a-la-retraite-retrait-rente">Sortir du PEA à la retraite : retraits ou rente</a>
            </li>
            <li>
              <a href="/guide/investir-100000-euros-pour-la-retraite">Investir 100 000 € pour la retraite</a>
            </li>
            <li>
              <a href="/strategies/pea-retraite">Le PEA pour la retraite</a>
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : seules les
              conditions communiquées par vos établissements font foi. Les plafonds de frais cités
              sont des maxima réglementaires, et les délais des ordres de grandeur. Un PEA investi en
              actions présente un risque de perte en capital, que le transfert ne réduit pas ; les
              performances passées ne préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Un doute sur les frais de votre PEA ? Regardons-les ensemble" />
    </>
  );
}
