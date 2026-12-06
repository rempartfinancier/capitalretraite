import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { V4_RETRAITE_ETRANGER, V4_RETRAITE_ETRANGER_EXEMPLE, euros, pct } from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const E = V4_RETRAITE_ETRANGER;
const X = V4_RETRAITE_ETRANGER_EXEMPLE;
const tauxMaladie = E.tauxCotisationMaladiePensionEtranger; // 3,2
const delaiContact = E.delaiContactCaisseMois; // 5

// ---- Exemple : effet d'une cotisation maladie éventuelle sur la pension ----
const pension = X.pensionMensuelleBruteExemple;
const cotisation = (pension * tauxMaladie) / 100;
const pensionNette = pension - cotisation;

const sources = [
  {
    label:
      "L'Assurance retraite — Démarches quand on vit à l'étranger : versement de la pension, changement d'adresse, certificat de vie, Aspa, CSG/CRDS, cotisation d'assurance maladie, droits aux soins",
    url: "https://www.lassuranceretraite.fr/portail-info/home/retraite/vivre-etranger-retraite/demarches-vie-etranger.html",
  },
  {
    label:
      "L'Assurance retraite — Je vis à l'étranger : justifier mon existence, déclarer mes revenus",
    url: "https://www.lassuranceretraite.fr/portail-info/home/retraite/vivre-etranger-retraite.html",
  },
  {
    label:
      "L'Assurance retraite — Transmettre mon certificat de vie",
    url: "https://www.lassuranceretraite.fr/portail-info/hors-menu/annexe/services-en-ligne/transmission-certificat-vie.html",
  },
  {
    label:
      "L'Assurance retraite — Mes droits retraite en cas d'expatriation : carrière en Europe, accords bilatéraux, où déposer la demande",
    url: "https://www.lassuranceretraite.fr/portail-info/portail-info/sites/pub/home/retraite/mes-demarches/retraite-etranger.html",
  },
  {
    label:
      "Impots.gouv.fr — Je suis non-résident : comment déclarer mes traitements, salaires et pensions",
    url: "https://www.impots.gouv.fr/international-particulier/questions/comment-declarer-mes-traitements-salaires-et-pensions-et-comment",
  },
  {
    label:
      "Impots.gouv.fr — conventions fiscales internationales et situation des non-résidents (accueil du site)",
    url: "https://www.impots.gouv.fr",
  },
  {
    label:
      "Cleiss — Centre des liaisons européennes et internationales de sécurité sociale : protection sociale à l'étranger",
    url: "https://www.cleiss.fr",
  },
  {
    label:
      "Info Retraite — portail officiel inter-régimes",
    url: "https://www.info-retraite.fr",
  },
];

export default function GuideRetraiteEtranger() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide pratique · Retraite et expatriation</span>
          <h1>Retraite à l'étranger : pension, impôts et démarches avant de partir</h1>
          <p className="sub">
            Faire verser sa pension française à l'étranger, prouver son existence chaque année,
            comprendre ce qui change pour la CSG, l'assurance maladie et la fiscalité, et ce qu'il
            faut vérifier avant le départ. Mis à jour le {E.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> une retraite française peut être versée à l'étranger,
              sur un compte français ou étranger, à condition de signaler son départ à sa caisse
              et de justifier son existence chaque année. Si le domicile fiscal est hors de France,
              la CSG, la CRDS et la Casa (contribution additionnelle de solidarité pour
              l'autonomie) ne sont pas prélevées sur la pension ; une cotisation
              d'assurance maladie peut en revanche l'être dans certains cas. La fiscalité des
              pensions et de l'épargne dépend de la résidence et de la convention fiscale : ce
              guide donne la méthode, pas un calcul personnalisé.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#principe">La retraite française est-elle versée à l'étranger ?</a></li>
              <li><a href="#etapes">Quelles démarches faire avant et après le départ ?</a></li>
              <li><a href="#certificat">Comment fonctionne le certificat d'existence ?</a></li>
              <li><a href="#residence">Qu'est-ce que la résidence fiscale, et pourquoi décide-t-elle de tout ?</a></li>
              <li><a href="#csg">CSG, CRDS et cotisation maladie : que devient la retenue sur la pension ?</a></li>
              <li><a href="#sante">Comment être soigné : assurance maladie à l'étranger ?</a></li>
              <li><a href="#epargne">Assurance-vie, PER, PEA : que change l'expatriation ?</a></li>
              <li><a href="#exemple">Exemple chiffré</a></li>
              <li><a href="#pieges">Quels pièges éviter ?</a></li>
              <li><a href="#quand">Partir à la retraite à l'étranger : quand c'est jouable, quand attendre</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Imaginons Nadia, 64 ans, qui prévoit de passer sa retraite dans un pays chaud où
            elle a de la famille (cas composite, sans lien avec une situation réelle). Elle a
            deux questions simples et une inquiétude : sa pension française va-t-elle continuer
            d'arriver, sera-t-elle encore taxée comme en France, et que deviennent son
            assurance-vie et son PER ? Elle craint de s'engager sans avoir vérifié l'essentiel.
          </p>
          <p>
            Ce guide traite des démarches côté retraite française. Il ne remplace ni l'avis de
            l'administration fiscale, ni celui d'un professionnel compétent sur le pays
            concerné : les règles varient d'un pays à l'autre et selon votre statut. Si vous avez
            aussi travaillé hors de France, notre guide sur{" "}
            <a href="/guide/retraite-frontalier-demande-pensions-plusieurs-pays">la demande de pensions dans plusieurs pays</a>{" "}
            complète celui-ci. Pour le calendrier de la demande de retraite elle-même, voir{" "}
            <a href="/guide/demande-de-retraite-demarches-calendrier">nos démarches et calendrier</a>.
          </p>

          <h2 id="principe">La retraite française est-elle versée à l'étranger ?</h2>
          <p>
            Oui. D'après l'Assurance retraite, la pension peut être versée à l'étranger, sur
            votre compte bancaire français ou sur un compte étranger ; les frais bancaires
            dépendent de votre banque. Certaines prestations, comme l'Aspa et l'ASI, ne sont
            versées que si vous résidez en France : il faut signaler son départ, car elles
            cessent, et une nouvelle demande est possible au retour.
          </p>
          <p>
            La pension de base du régime général et la retraite complémentaire Agirc-Arrco sont
            deux versements distincts, avec leur propre suivi. Prévenez les deux, ainsi que
            tous vos autres régimes.
          </p>

          <h2 id="etapes">Quelles démarches faire avant et après le départ ?</h2>
          <ol>
            <li>
              <strong>Déposer sa demande de retraite en amont</strong>, si ce n'est pas déjà fait,
              environ {delaiContact} mois avant la date souhaitée (voir{" "}
              <a href="/guide/demande-de-retraite-demarches-calendrier">le calendrier de la demande</a>).
            </li>
            <li>
              <strong>Signaler son changement d'adresse</strong> à la caisse régionale par courrier
              postal : nouvelle adresse, éventuelles nouvelles coordonnées bancaires, avec nom,
              prénom, numéro de sécurité sociale et justificatifs demandés.
            </li>
            <li>
              <strong>Prévenir tous les régimes</strong> (base, complémentaire, autres caisses) :
              chacun gère son propre dossier.
            </li>
            <li>
              <strong>Régler la question de l'assurance maladie</strong> : demander, si vous vivez
              dans l'Union européenne ou dans un pays lié à la France par une convention, l'attestation
              de droits aux soins de santé, et la transmettre à l'organisme du pays de résidence.
            </li>
            <li>
              <strong>Régler la situation fiscale</strong> : déterminer sa résidence fiscale, déclarer
              le changement et vérifier la convention applicable (voir plus bas).
            </li>
            <li>
              <strong>Mettre en place le certificat d'existence</strong> annuel et noter la date de
              retour.
            </li>
            <li>
              <strong>Contrôler le premier paiement</strong> à l'étranger : montant, retenues,
              compte crédité.
            </li>
          </ol>

          <h2 id="certificat">Comment fonctionne le certificat d'existence ?</h2>
          <p>
            Chaque année, la caisse envoie un certificat de vie, à faire remplir par une autorité
            compétente du pays de résidence, puis à renvoyer dans les délais pour éviter la
            suspension du versement. Il peut être transmis en ligne depuis l'espace personnel,
            via le service « Transmettre mon certificat de vie », ou par courrier. Si le
            document n'arrive pas, vérifiez l'espace personnel et contactez la caisse sans
            attendre.
          </p>

          <h2 id="residence">Qu'est-ce que la résidence fiscale, et pourquoi décide-t-elle de tout ?</h2>
          <p>
            La résidence fiscale n'est pas la même chose que l'adresse postale ou la
            nationalité. En droit français, une personne est en général considérée comme
            fiscalement domiciliée en France si son foyer ou son lieu de séjour principal s'y
            trouve, si elle y exerce une activité professionnelle à titre principal, ou si le
            centre de ses intérêts économiques s'y situe (article 4 B du code général des impôts) :
            un seul de ces critères suffit. Une même
            personne peut avoir un lien avec deux pays : c'est la convention fiscale conclue
            entre la France et l'autre État qui tranche alors.
          </p>
          <p>
            La résidence fiscale conditionne à la fois la CSG sur la pension, le lieu
            d'imposition des revenus et la fiscalité de l'épargne. Elle se démontre par des
            faits (logement, séjours, famille, comptes), pas par une simple déclaration.
            Rappelons que les non-résidents restent en principe imposables en France sur les
            revenus de source française dans les cas prévus par les conventions : l'administration
            fiscale publie une page dédiée aux non-résidents.
          </p>

          <h2 id="csg">CSG, CRDS et cotisation maladie : que devient la retenue sur la pension ?</h2>
          <p>
            Selon l'Assurance retraite, la CSG, la CRDS et la Casa ne sont pas prélevées sur la
            retraite si le domicile fiscal est hors de France. En revanche, une cotisation
            d'assurance maladie peut être prélevée sur la pension versée à l'étranger, au taux
            de {pct(tauxMaladie)} sur la pension de base, si vous relevez d'un régime français
            obligatoire, ou si vous êtes de nationalité étrangère avec au moins {E.anneesAssuranceNationaliteEtrangere} ans d'assurance
            vieillesse en France. Selon le Cleiss, le taux est en règle générale de{" "}
            {pct(E.tauxCotisationMaladieComplementaireEtranger)} sur la retraite complémentaire. Ces
            conditions précises sont à confirmer avec votre caisse.
          </p>
          <p>
            Ne présumez donc pas que « hors de France » signifie « sans prélèvement » : le
            prélèvement qui subsiste dépend de votre protection sociale, pas seulement de votre
            domicile fiscal.
          </p>

          <h2 id="sante">Comment être soigné : assurance maladie à l'étranger ?</h2>
          <p>
            Si vous vivez à long terme dans l'Union européenne ou dans un pays ayant signé une
            convention avec la France, vous pouvez demander une attestation de droits aux soins de
            santé ; sans sa transmission à l'organisme de sécurité sociale du pays de résidence,
            vos soins ne sont pas pris en charge (Assurance retraite). La liste des pays
            conventionnés est publiée sur le site de l'Assurance retraite et au Cleiss. Dans un pays
            sans accord, une assurance privée est souvent nécessaire : elle se compare au cas
            par cas, avec ses exclusions et ses limites d'âge.
          </p>

          <h2 id="epargne">Assurance-vie, PER, PEA : que change l'expatriation ?</h2>
          <p>
            Il faut rester prudent : aucune règle simple ne vaut pour tous les pays. À retenir :
          </p>
          <ul>
            <li>
              <strong>Assurance-vie :</strong> le contrat reste en principe ouvert, mais la
              fiscalité des rachats et des rentes dépend de la résidence fiscale au moment du
              retrait, de la convention applicable et des règles du pays d'accueil. Voir{" "}
              <a href="/guide/rachat-partiel-assurance-vie-imposition">la fiscalité d'un rachat d'assurance-vie</a>{" "}
              pour le cas d'un résident français.
            </li>
            <li>
              <strong>PER :</strong> la sortie en capital ou en rente se demande à l'assureur ; son
              traitement fiscal dépend de la résidence au moment de la sortie (
              <a href="/guide/liquider-son-per-a-la-retraite-demarche">liquidation du PER</a>,{" "}
              <a href="/guide/fiscalite-sortie-per">fiscalité de sortie</a>).
            </li>
            <li>
              <strong>PEA :</strong> un transfert du domicile fiscal hors de France peut avoir des conséquences
              sur les versements et sur le régime fiscal des gains ; interrogez votre
              établissement et l'administration fiscale avant le départ.
            </li>
            <li>
              <strong>Planification :</strong> avant de changer de résidence, listez les retraits à
              faire et comparez avec un professionnel la fiscalité avant et après : voir{" "}
              <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a>.
            </li>
          </ul>

          <h2 id="exemple">Exemple chiffré</h2>
          <div className="note">
            <p>
              Hypothèses d'illustration, sans lien avec un cas réel : ni une prévision ni un
              conseil personnalisé. La cotisation maladie n'est prélevée que dans les conditions
              évoquées plus haut.
            </p>
          </div>
          <p>
            Nadia perçoit une pension de base brute de {euros(pension)} par mois. Si une cotisation
            d'assurance maladie de {pct(tauxMaladie)} s'appliquait, l'effet serait le suivant, avant
            toute imposition dans son pays de résidence.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Poste</th>
                  <th>Calcul</th>
                  <th>Résultat mensuel</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Cotisation d'assurance maladie éventuelle</td>
                  <td>{euros(pension)} × {pct(tauxMaladie)}</td>
                  <td>{euros(cotisation)}</td>
                </tr>
                <tr>
                  <td>Pension après cotisation</td>
                  <td>{euros(pension)} − {euros(cotisation)}</td>
                  <td>{euros(pensionNette)}</td>
                </tr>
                <tr>
                  <td>CSG, CRDS, Casa si domicile fiscal hors de France</td>
                  <td>Non prélevées selon l'Assurance retraite</td>
                  <td>0 €</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Reste à déterminer l'impôt sur le revenu : en France ou dans le pays de résidence,
            selon la convention et la nature de la pension. C'est le point où une vérification
            auprès de l'administration fiscale et d'un professionnel est indispensable : on ne
            chiffre pas ce poste sans connaître le pays.
          </p>

          <h2 id="pieges">Quels pièges éviter ?</h2>
          <ul>
            <li>
              <strong>Partir sans prévenir la caisse.</strong> Le certificat de vie ou la pension
              risquent de se perdre.
            </li>
            <li>
              <strong>Oublier le certificat d'existence.</strong> Le versement est suspendu s'il
              n'arrive pas à temps.
            </li>
            <li>
              <strong>Confondre résidence et nationalité.</strong> C'est la résidence fiscale qui
              compte, et la convention fiscale qui tranche.
            </li>
            <li>
              <strong>Supposer l'absence de toute retenue.</strong> Une cotisation maladie peut
              subsister.
            </li>
            <li>
              <strong>Négliger la couverture maladie.</strong> Sans attestation transmise, les soins
              peuvent ne pas être pris en charge.
            </li>
            <li>
              <strong>Décider sans simuler les retraits d'épargne.</strong> L'année du changement de
              résidence mérite un calendrier précis.
            </li>
          </ul>

          <h2 id="quand">Partir à la retraite à l'étranger : quand c'est jouable, quand attendre</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Ça vaut le coup d'avancer quand…</th>
                  <th>À éviter ou à différer quand…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Le pays est dans l'Union européenne ou lié à la France par une convention, ce qui simplifie santé et fiscalité</td>
                  <td>Aucun accord n'existe et la couverture santé n'est pas chiffrée</td>
                </tr>
                <tr>
                  <td>Vous avez simulé votre budget avec les retenues réelles et le coût de la vie sur place</td>
                  <td>Votre budget repose sur une pension brute sans avoir vérifié les prélèvements</td>
                </tr>
                <tr>
                  <td>Vous avez comparé la fiscalité de votre épargne avant et après le départ avec un professionnel</td>
                  <td>Vous prévoyez des retraits importants l'année du changement de résidence sans calendrier</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Comment recevoir sa retraite quand on part à l'étranger ?</h3>
          <p>
            En prévenant sa caisse de sa nouvelle adresse et de ses coordonnées bancaires, par
            courrier postal. La pension peut être versée sur un compte français ou étranger.
          </p>

          <h3>Retraite à l'étranger : quelles conditions ?</h3>
          <p>
            Il n'y a pas de condition de résidence en France pour percevoir une pension déjà
            acquise. Les prestations sous condition de résidence, comme l'Aspa, cessent en
            revanche à l'étranger.
          </p>

          <h3>Formulaire retraite à l'étranger : lequel remplir ?</h3>
          <p>
            Le certificat d'existence annuel, envoyé par la caisse, à faire remplir par une
            autorité compétente du pays de résidence, ou transmis en ligne depuis l'espace
            personnel. Vérifiez le modèle en vigueur sur le site de l'Assurance retraite.
          </p>

          <h3>Paie-t-on la CSG sur sa retraite quand on vit à l'étranger ?</h3>
          <p>
            Selon l'Assurance retraite, elle n'est pas prélevée si le domicile fiscal est hors de
            France. Une cotisation d'assurance maladie peut l'être dans certains cas.
          </p>

          <h3>Où est imposée la retraite d'un Français à l'étranger ?</h3>
          <p>
            Cela dépend de la résidence fiscale, de la nature de la pension (privée ou publique)
            et de la convention fiscale entre la France et le pays. Consultez la page « non-résident »
            de l'administration fiscale et faites-vous confirmer votre cas.
          </p>

          <h3>Comment être couvert pour la santé quand on prend sa retraite à l'étranger ?</h3>
          <p>
            Dans l'Union européenne ou un pays conventionné, par une attestation de droits aux soins
            transmise à l'organisme local. Ailleurs, par une assurance privée à comparer.
          </p>

          <h3>Quel pays choisir pour sa retraite à l'étranger ?</h3>
          <p>
            Nous ne classons pas les pays : le bon choix dépend de la santé, de la fiscalité, de la
            langue et du budget. Les critères à comparer sont la convention fiscale, la couverture
            santé et le coût de la vie réel.
          </p>

          <h3>Peut-on garder son assurance-vie française en vivant à l'étranger ?</h3>
          <p>
            En principe oui, mais la fiscalité des retraits dépend de la résidence et de la
            convention : faites-la vérifier avant tout rachat important.
          </p>

          <h3>Que se passe-t-il si je reviens vivre en France ?</h3>
          <p>
            Il faut prévenir la caisse de son retour et de sa nouvelle adresse. La CSG, la CRDS et
            la Casa redeviennent en principe applicables si le domicile fiscal est de nouveau en
            France, et les prestations sous condition de résidence peuvent faire l'objet d'une
            nouvelle demande. Le détail se confirme auprès de chaque caisse.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Partir à la retraite à l'étranger est surtout une question de préparation
            administrative et fiscale : prévenir toutes les caisses, tenir le certificat
            d'existence, organiser la couverture santé, et surtout fixer sa résidence fiscale et
            la convention applicable avant de retirer de l'épargne. Les chiffres qui comptent (impôt,
            fiscalité de l'assurance-vie et du PER) ne se donnent pas sans connaître le pays.
          </p>
          <p>
            Pour situer ce que votre pension et votre épargne peuvent financer, le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> et notre{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">guide complet pour préparer sa retraite</a>{" "}
            posent les bases. Le <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>{" "}
            permet de préparer les questions à poser à l'administration fiscale et à un
            professionnel du pays visé. Pour comprendre comment un capital constitué peut compléter
            une pension versée à l'étranger, voir{" "}
            <a href="/retraite-par-capitalisation">la retraite par capitalisation</a> ; les
            professions libérales et les indépendants trouveront des repères propres à leur statut
            dans <a href="/professions-liberales">leur espace</a> et{" "}
            <a href="/independants">celui des indépendants</a>.
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/retraite-frontalier-demande-pensions-plusieurs-pays">Retraite du frontalier : demander ses pensions dans plusieurs pays</a></li>
            <li><a href="/guide/demande-de-retraite-demarches-calendrier">Demande de retraite : démarches et calendrier</a></li>
            <li><a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">Estimer sa pension de retraite</a></li>
            <li><a href="/guide/ordre-de-decaissement-retraite">Ordre de décaissement de l'épargne</a></li>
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : seules
              l'administration, vos caisses et un professionnel compétent sur le pays concerné
              peuvent apprécier votre situation. Les règles citées sont celles en vigueur en
              novembre 2026 et peuvent évoluer ; les taux et conditions sont à confirmer. Le cas
              chiffré est une illustration pédagogique. Les placements en unités de compte
              présentent un risque de perte en capital ; les performances passées ne préjugent
              pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Préparer sa retraite à l'étranger commence ici. Faisons le point sur votre épargne avant le départ." />
    </>
  );
}
