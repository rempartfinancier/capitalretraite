import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { V4_RETRAITE_FRONTALIER, euros } from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const F = V4_RETRAITE_FRONTALIER;
const delaiContact = F.delaiContactCaisseMois; // 5

// ---- Exemple : proratisation d'une carrière France + autre pays ----
const trimFr = F.trimestresFranceExemple;
const trimAutre = F.trimestresAutrePaysExemple;
const trimTotal = trimFr + trimAutre;
const partFr = trimFr / trimTotal;
const partAutre = trimAutre / trimTotal;
const pensionFr = F.pensionTheoriqueFranceExemple * partFr;
const pensionAutre = F.pensionTheoriqueAutrePaysExemple * partAutre;
const pensionTotale = pensionFr + pensionAutre;
const pct1 = (x) => (x * 100).toLocaleString("fr-FR", { maximumFractionDigits: 1 }) + " %";

const sources = [
  {
    label:
      "Your Europe (Commission européenne) — Pensions d'État à l'étranger : où demander sa pension, totalisation des périodes, calcul au prorata, impôt",
    url: "https://europa.eu/youreurope/citizens/work/retire-abroad/state-pensions-abroad/index_fr.htm",
  },
  {
    label:
      "L'Assurance retraite — Mes droits retraite en cas d'expatriation : carrière en UE, EEE et Suisse, accords bilatéraux, où déposer la demande",
    url: "https://www.lassuranceretraite.fr/portail-info/portail-info/sites/pub/home/retraite/mes-demarches/retraite-etranger.html",
  },
  {
    label:
      "L'Assurance retraite — Je vis à l'étranger : justifier mon existence, déclarer mes revenus",
    url: "https://www.lassuranceretraite.fr/portail-info/home/retraite/vivre-etranger-retraite.html",
  },
  {
    label:
      "Cleiss — Centre des liaisons européennes et internationales de sécurité sociale : coordination entre régimes, frontaliers",
    url: "https://www.cleiss.fr",
  },
  {
    label:
      "Info Retraite — portail officiel inter-régimes : relevé de carrière, demande de retraite",
    url: "https://www.info-retraite.fr",
  },
  {
    label:
      "Service-Public.gouv.fr — Comment est calculée la retraite quand on a cotisé à plusieurs régimes de retraite ? Fiche F31666",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31666",
  },
  {
    label:
      "Impots.gouv.fr — situation des non-résidents et conventions fiscales (accueil du site)",
    url: "https://www.impots.gouv.fr",
  },
];

export default function GuideRetraiteFrontalier() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide pratique · Carrière en plusieurs pays</span>
          <h1>Retraite de frontalier : demander ses pensions en France, Suisse, Luxembourg ou Belgique</h1>
          <p className="sub">
            Où déposer sa demande, comment les périodes se totalisent, qui verse quoi et ce qu'il
            faut vérifier côté impôts et prélèvements quand la carrière s'est partagée entre
            plusieurs pays. Mis à jour le {F.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> entre pays de l'Union européenne, et en pratique avec la
              Suisse, les règles européennes de coordination permettent de ne déposer qu'une demande :
              auprès de l'organisme du pays de résidence ou de celui où l'on a travaillé en dernier
              lieu. Les périodes sont totalisées pour ouvrir le droit, chaque pays calcule sa part
              au prorata de la durée accomplie chez lui et verse sa propre pension. Ce guide fixe
              la méthode et les limites ; les situations frontalières sont variées et chaque cas se
              confirme auprès de sa caisse.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#information">Comment savoir ce que l'on a acquis dans chaque pays ?</a></li>
              <li><a href="#etapes">Comment demander sa retraite quand on a travaillé dans plusieurs pays ?</a></li>
              <li><a href="#depot">Où déposer la demande ?</a></li>
              <li><a href="#totalisation">Comment fonctionnent la totalisation et le prorata ?</a></li>
              <li><a href="#suisse">Et la Suisse ?</a></li>
              <li><a href="#impots">Quels impôts et prélèvements sur des pensions de plusieurs pays ?</a></li>
              <li><a href="#documents">Quels documents préparer, quels délais ?</a></li>
              <li><a href="#exemple">Exemple chiffré</a></li>
              <li><a href="#pieges">Quels pièges éviter ?</a></li>
              <li><a href="#limites">Ce que ce guide ne couvre pas</a></li>
              <li><a href="#quand">Quand attendre, quand déposer</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Imaginons Julien, 62 ans, qui habite en Alsace et a travaillé quinze ans en Suisse
            après vingt ans en France (cas composite, sans lien avec une situation réelle). Il se
            demande à qui s'adresser, s'il doit déposer plusieurs dossiers et si ses années
            suisses compteront pour atteindre le taux plein en France. Il craint surtout de
            rater une pension faute d'avoir frappé à la bonne porte.
          </p>
          <p>
            Ce guide s'adresse aux personnes ayant cotisé en France et dans un pays voisin
            (Suisse, Luxembourg, Belgique, Allemagne). Il ne traite pas du calcul d'une pension
            française seule (voir{" "}
            <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">l'estimation de la pension</a>)
            ni du calendrier général de la demande (voir{" "}
            <a href="/guide/demande-de-retraite-demarches-calendrier">démarches et calendrier</a>).
            Si vous quittez la France pour vivre dans un autre pays, notre guide sur{" "}
            <a href="/guide/retraite-a-l-etranger-pension-impot-demarches">la retraite à l'étranger</a>{" "}
            complète celui-ci.
          </p>

          <h2 id="information">Comment savoir ce que l'on a acquis dans chaque pays ?</h2>
          <p>
            Commencez par un inventaire. Côté France, le compte retraite sur{" "}
            <a href="https://www.info-retraite.fr" target="_blank" rel="noopener noreferrer">info-retraite.fr</a>{" "}
            donne le relevé de carrière (voir{" "}
            <a href="/guide/verifier-releve-de-carriere-retraite">comment le vérifier</a>) ; le portail
            propose aussi des informations adaptées aux parcours internationaux. Côté étranger,
            adressez-vous à l'organisme de pension de chaque pays pour obtenir un relevé de vos
            périodes d'assurance. Gardez vos anciens certificats de salaire et contrats : ils
            servent de preuves si une période manque.
          </p>

          <h2 id="etapes">Comment demander sa retraite quand on a travaillé dans plusieurs pays ?</h2>
          <ol>
            <li>
              <strong>Lister tous les pays et toutes les périodes</strong>, avec employeurs, dates et
              numéros d'assuré.
            </li>
            <li>
              <strong>Vérifier le cadre applicable à chaque pays</strong> : règlements européens
              (UE), cadre spécifique pour la Suisse, accord bilatéral pour certains autres pays, ou
              aucun accord (les périodes ne comptent alors que dans le pays où elles ont été
              accomplies).
            </li>
            <li>
              <strong>Contacter la caisse compétente environ {delaiContact} mois avant</strong> la date de
              retraite souhaitée, comme le recommande l'Assurance retraite.
            </li>
            <li>
              <strong>Déposer une demande unique</strong> auprès de l'organisme désigné (voir
              ci-dessous) en déclarant toutes les périodes.
            </li>
            <li>
              <strong>Laisser l'organisme transmettre le dossier</strong> aux autres pays, puis
              répondre aux demandes de pièces.
            </li>
            <li>
              <strong>Attendre les notifications de chaque pays</strong> : chacun statue et verse
              séparément, avec son propre calendrier.
            </li>
            <li>
              <strong>Contrôler chaque notification</strong> et contester sans attendre en cas
              d'écart, auprès de l'organisme concerné.
            </li>
          </ol>

          <h2 id="depot">Où déposer la demande ?</h2>
          <p>
            Selon Your Europe, la pension se demande auprès de l'organisme de retraite du pays de
            résidence ou de celui où l'on a travaillé en dernier lieu ; si l'on n'a jamais travaillé
            dans son pays de résidence, celui-ci transmet la demande au pays du dernier emploi.
            L'Assurance retraite précise pour la France :
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Votre situation</th>
                  <th>Où déposer</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Vous résidez en France</td>
                  <td>Auprès de votre caisse régionale, qui transmet aux caisses des pays où vous avez travaillé</td>
                </tr>
                <tr>
                  <td>Vous résidez dans un pays de la zone européenne</td>
                  <td>
                    Auprès de la caisse de retraite du pays de résidence, ou de la caisse du dernier
                    lieu de travail en France ; en cas de plusieurs régimes français, le dernier
                    joue le rôle de régime pivot
                  </td>
                </tr>
                <tr>
                  <td>Vous résidez dans un pays signataire d'un accord avec la France</td>
                  <td>Auprès de la caisse du pays de résidence</td>
                </tr>
                <tr>
                  <td>Vous résidez dans un pays sans accord</td>
                  <td>En ligne, via votre espace personnel</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ces règles changent selon les situations ; confirmez avec la caisse avant de
            déposer, et conservez un accusé de réception.
          </p>

          <h2 id="totalisation">Comment fonctionnent la totalisation et le prorata ?</h2>
          <p>
            Dans l'Union européenne, si un pays exige une durée minimale de travail pour ouvrir
            droit à une pension, il doit prendre en compte les périodes accomplies dans les autres
            pays : c'est la <strong>totalisation</strong>. Le montant est ensuite calculé au{" "}
            <strong>prorata</strong> : chaque pays détermine un montant théorique, comme si toute la
            carrière y avait été accomplie, puis applique la proportion de la durée réellement
            effectuée chez lui. Il compare ce résultat à sa pension nationale et verse le plus
            élevé (Your Europe). Chaque pays paie donc sa part : la totalisation ouvre le droit,
            elle ne fait pas payer l'autre pays à votre place.
          </p>

          <h2 id="suisse">Et la Suisse ?</h2>
          <p>
            La Suisse n'est pas membre de l'Union européenne, mais l'Assurance retraite indique que
            les périodes validées dans l'UE, l'EEE et en Suisse peuvent être prises en compte pour
            la retraite française grâce à une coordination entre ces pays : les périodes UE et
            Suisse peuvent être additionnées. Elle précise que les périodes UE, EEE et Suisse ne
            peuvent pas être totalisées toutes ensemble : le calcul se fait soit sur UE et Suisse,
            soit sur UE et EEE, et le plus avantageux est retenu. Les modalités exactes (formulaires,
            caisse suisse compétente) sont à confirmer avec la caisse.
          </p>
          <p>
            Attention : la prévoyance professionnelle suisse (deuxième pilier) et l'épargne
            individuelle suisse (troisième pilier) suivent des règles propres, différentes de celles de
            la pension de base ; elles ne sont pas traitées ici. Renseignez-vous auprès de
            l'institution concernée.
          </p>

          <h2 id="impots">Quels impôts et prélèvements sur des pensions de plusieurs pays ?</h2>
          <p>
            C'est le point le plus variable. La résidence fiscale et la convention fiscale entre la
            France et l'autre pays déterminent où une pension est imposée et comment éviter la double
            imposition ; les pensions privées et publiques n'y sont pas toujours traitées de la même
            façon. Cleiss et l'administration fiscale publient des informations par pays. Les
            prélèvements sociaux appliqués aux pensions étrangères d'un résident français, ou à la pension
            française d'un résident à l'étranger, dépendent de votre protection sociale :
            consultez votre caisse d'assurance maladie et votre centre des impôts.
          </p>
          <p>
            Dans tous les cas, déclarez vos pensions étrangères dans votre déclaration de revenus
            quand la règle l'exige, et conservez les attestations de chaque organisme.
          </p>

          <h2 id="documents">Quels documents préparer, quels délais ?</h2>
          <ul>
            <li>Pièce d'identité, numéro de sécurité sociale et numéros d'assuré à l'étranger.</li>
            <li>Relevés de carrière de chaque pays, ou à défaut certificats de travail et fiches de paie anciennes.</li>
            <li>Justificatifs des périodes particulières : maladie, chômage, service militaire, congé parental.</li>
            <li>Coordonnées bancaires où chaque pays devra verser sa pension.</li>
            <li>Certificat d'existence annuel pour les pays qui le demandent.</li>
          </ul>
          <p>
            Côté délais, la seule recommandation chiffrée est de contacter la caisse compétente
            environ {delaiContact} mois avant la date souhaitée. En pratique, plusieurs pays instruisent
            le dossier avec leurs propres délais : prévoyez de la trésorerie, car la première
            pension de chacun peut arriver à des dates différentes.
          </p>

          <h2 id="exemple">Exemple chiffré</h2>
          <div className="note">
            <p>
              Hypothèses d'illustration, sans lien avec un cas réel. Le calcul réel est plus
              complexe (comparaison avec la pension nationale, règles propres à chaque pays) :
              ce n'est ni une prévision ni un conseil personnalisé.
            </p>
          </div>
          <p>
            Julien a validé {trimFr} trimestres en France et {trimAutre} dans l'autre pays, soit {trimTotal}{" "}
            au total. Chaque pays évalue un montant théorique mensuel, comme si toute la carrière
            avait été accomplie chez lui : {euros(F.pensionTheoriqueFranceExemple)} pour la France et{" "}
            {euros(F.pensionTheoriqueAutrePaysExemple)} pour l'autre pays.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Pays</th>
                  <th>Calcul du prorata</th>
                  <th>Pension mensuelle</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>France</td>
                  <td>
                    {euros(F.pensionTheoriqueFranceExemple)} × {trimFr} / {trimTotal} ({pct1(partFr)})
                  </td>
                  <td>{euros(pensionFr)}</td>
                </tr>
                <tr>
                  <td>Autre pays</td>
                  <td>
                    {euros(F.pensionTheoriqueAutrePaysExemple)} × {trimAutre} / {trimTotal} ({pct1(partAutre)})
                  </td>
                  <td>{euros(pensionAutre)}</td>
                </tr>
                <tr>
                  <td>Total versé</td>
                  <td>{euros(pensionFr)} + {euros(pensionAutre)}</td>
                  <td>{euros(pensionTotale)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ce que montre l'exemple : sans totalisation, chaque pays n'aurait vu que sa part de
            carrière, avec le risque de ne pas atteindre la durée minimale ; avec elle, les
            périodes s'additionnent pour ouvrir le droit, mais le montant versé par chacun reste
            proportionnel à ce qu'il a effectivement couvert. Montants bruts, avant impôts et
            prélèvements éventuels.
          </p>

          <h2 id="pieges">Quels pièges éviter ?</h2>
          <ul>
            <li>
              <strong>Oublier un pays ou une période</strong> dans la demande : la pension de ce pays
              ne sera pas instruite.
            </li>
            <li>
              <strong>Supposer que « Suisse » veut dire « Union européenne ».</strong> Le cadre existe
              mais comporte des particularités (voir plus haut).
            </li>
            <li>
              <strong>Négliger les piliers complémentaires</strong> : prévoyance professionnelle ou
              individuelle étrangère, souvent hors de la pension de base.
            </li>
            <li>
              <strong>Confondre résidence et lieu de travail</strong> pour l'impôt et la couverture
              maladie.
            </li>
            <li>
              <strong>Ne pas prévoir de trésorerie</strong> : plusieurs pays, plusieurs calendriers de
              paiement.
            </li>
            <li>
              <strong>Ignorer le certificat d'existence</strong> demandé par certaines caisses.
            </li>
          </ul>

          <h2 id="limites">Ce que ce guide ne couvre pas</h2>
          <p>
            Pays par pays, les montants, les âges de départ, les formulaires et la fiscalité
            changent. Ce guide ne couvre ni les régimes spéciaux, ni le calcul détaillé des
            pensions étrangères, ni la protection sociale du frontalier retraité (couverture
            maladie, droit d'option selon les pays), ni les cas hors Europe. Pour votre dossier :
            Info Retraite, votre caisse, le Cleiss, l'organisme étranger et, pour l'impôt,
            l'administration fiscale ou un professionnel.
          </p>

          <h2 id="quand">Quand attendre, quand déposer</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Ça vaut le coup de déposer quand…</th>
                  <th>À différer quand…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Les relevés de chaque pays sont réunis et cohérents entre eux</td>
                  <td>Une période étrangère n'est documentée par aucun justificatif</td>
                </tr>
                <tr>
                  <td>Vous avez identifié l'organisme de dépôt et l'accord applicable à chaque pays</td>
                  <td>Vous hésitez encore entre pays de résidence et dernier pays d'emploi</td>
                </tr>
                <tr>
                  <td>Vous avez prévu la trésorerie et l'impôt sur plusieurs pensions</td>
                  <td>Vous n'avez pas simulé le total net après impôt ni les retenues</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Comment faire sa demande de retraite quand on est frontalier ?</h3>
          <p>
            Une demande unique, auprès de l'organisme désigné par les règles de coordination
            (pays de résidence ou dernier pays d'emploi), en déclarant tous les pays où vous avez
            travaillé. Il la transmet ensuite aux autres.
          </p>

          <h3>Demande de retraite frontalier Suisse : auprès de qui ?</h3>
          <p>
            Résidant en France, auprès de votre caisse régionale, qui transmet aux organismes suisses ;
            dans les autres cas, voir le tableau ci-dessus. Confirmez avec la caisse.
          </p>

          <h3>Demande de retraite frontalier Luxembourg ou Belgique : même règle ?</h3>
          <p>
            Oui : ces pays relèvent des règlements européens de coordination, avec totalisation
            des périodes et prorata. Chaque pays calcule et verse sa pension.
          </p>

          <h3>Les années travaillées en Suisse comptent-elles pour la retraite française ?</h3>
          <p>
            Elles peuvent être prises en compte pour ouvrir le droit grâce à la coordination
            (UE et Suisse), selon l'Assurance retraite. Le montant versé par la France reste
            calculé sur les périodes françaises, au prorata.
          </p>

          <h3>Faut-il plusieurs demandes de retraite quand on a travaillé dans deux pays ?</h3>
          <p>
            En principe non dans le cadre européen : une seule, transmise aux autres pays.
            Hors accord, une demande distincte auprès du pays étranger peut être nécessaire.
          </p>

          <h3>Quels impôts sur la retraite d'un frontalier ?</h3>
          <p>
            Cela dépend de la résidence fiscale et de la convention fiscale applicable. Faites
            confirmer votre cas par l'administration fiscale.
          </p>

          <h3>La CSG s'applique-t-elle aux pensions de frontaliers ?</h3>
          <p>
            Selon la protection sociale dont vous relevez : à vérifier auprès de votre caisse
            d'assurance maladie, car la règle n'est pas la même selon les situations.
          </p>

          <h3>Quand demander sa retraite à l'étranger et en France ?</h3>
          <p>
            Contactez la caisse compétente environ {delaiContact} mois avant la date souhaitée, puis
            prévoyez les délais propres à chaque pays.
          </p>

          <h3>Que devient mon deuxième pilier suisse (LPP) à la retraite ?</h3>
          <p>
            Il ne relève pas de la pension de base et suit ses propres règles : rente ou capital
            selon le règlement de la caisse de pension, avec une fiscalité qui dépend de la
            résidence. Demandez les conditions à votre institution de prévoyance avant de décider.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Une carrière en France et dans un pays voisin se traite en une démarche, mais avec
            plusieurs interlocuteurs et plusieurs pensions. Les trois réflexes utiles : dresser
            l'inventaire de ses périodes, identifier l'organisme de dépôt, et ne pas considérer le
            montant total sans l'impôt et les prélèvements qui s'y appliqueront.
          </p>
          <p>
            Pour situer le total que ces pensions peuvent représenter face à vos dépenses, le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> et notre{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">guide complet pour préparer sa retraite</a>{" "}
            posent les bases. Le <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>{" "}
            permet d'articuler ces pensions avec votre épargne. Si un capital doit compléter ces
            pensions, voir <a href="/retraite-par-capitalisation">la retraite par
            capitalisation</a> ; selon votre statut, des repères figurent aussi dans{" "}
            <a href="/salaries">l'espace salariés</a>, <a href="/independants">l'espace
            indépendants</a> ou <a href="/professions-liberales">l'espace professions libérales</a>.
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/demande-de-retraite-demarches-calendrier">Demande de retraite : démarches et calendrier</a></li>
            <li><a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">Âge de départ et trimestres</a></li>
            <li><a href="/guide/retraite-a-l-etranger-pension-impot-demarches">Retraite à l'étranger : pension, impôt, démarches</a></li>
            <li><a href="/guide/pension-de-reversion-conditions-demarche">Pension de réversion : conditions et démarche</a></li>
            <li><a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">Estimer sa pension de retraite</a></li>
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : seuls vos
              organismes de retraite sont compétents pour fixer vos droits, et l'administration
              fiscale pour votre imposition. Les règles européennes et bilatérales citées sont celles
              consultées en novembre 2026 ; elles peuvent évoluer et sont à confirmer pour
              chaque pays. Le cas chiffré est une illustration pédagogique. Les placements en
              unités de compte présentent un risque de perte en capital ; les performances passées
              ne préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Plusieurs pays, plusieurs pensions : vérifions ce que votre épargne doit compléter." />
    </>
  );
}
