import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { V4_PENSION_DECLARATION, euros } from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const P = V4_PENSION_DECLARATION;
const taux = P.abattementTauxPct;
const minAbat = P.abattementMin;
const maxAbat = P.abattementMax;

// Abattement : 10 % par pensionné, avec un minimum par pensionné (dans la limite de la pension)
const abatPensionne = (pension) =>
  Math.min(pension, Math.max(minAbat, (pension * taux) / 100));

// Exemple 1 : retraité seul, pension de base + complémentaire
const brutSeul = P.seulPensionBase + P.seulPensionComplementaire;
const abatSeul = Math.min(maxAbat, abatPensionne(brutSeul));
const imposableSeul = brutSeul - abatSeul;

// Exemple 2 : petite pension (plancher)
const abatPetite = abatPensionne(P.petitePension);
const imposablePetite = P.petitePension - abatPetite;

// Exemple 3 : couple, plafond par foyer
const abatA = abatPensionne(P.couplePensionA);
const abatB = abatPensionne(P.couplePensionB);
const abatCoupleBrut = abatA + abatB;
const abatCouple = Math.min(maxAbat, abatCoupleBrut);
const brutCouple = P.couplePensionA + P.couplePensionB;
const imposableCouple = brutCouple - abatCouple;

const sources = [
  {
    label:
      "Service-Public.gouv.fr — Impôt sur le revenu : déclarer les pensions de retraite, fiche F415 (abattement de 10 %, pensions pré-remplies, vérifiée le 15 avril 2026)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F415",
  },
  {
    label:
      "Impots.gouv.fr — Particuliers : déclaration de revenus, prélèvement à la source et gestion du taux",
    url: "https://www.impots.gouv.fr/particulier",
  },
  {
    label:
      "BOFiP-Impôts — Pensions et rentes viagères (rubrique officielle de la doctrine fiscale)",
    url: "https://bofip.impots.gouv.fr",
  },
  {
    label:
      "Service-Public.gouv.fr — Prélèvements sociaux sur les revenus du patrimoine et de placement, fiche F2329",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329",
  },
  {
    label:
      "Info Retraite — portail officiel inter-régimes : montants des pensions et attestations",
    url: "https://www.info-retraite.fr",
  },
  {
    label: "Agirc-Arrco — retraite complémentaire des salariés du privé",
    url: "https://www.agirc-arrco.fr",
  },
];

export default function GuideDeclarerPensionRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide pratique · Fiscalité de la retraite</span>
          <h1>Déclarer sa pension de retraite aux impôts : abattement et pièges</h1>
          <p className="sub">
            Pensions pré-remplies, abattement de {taux} % avec plancher et plafond, cases à
            vérifier, prélèvement à la source : la démarche de la première déclaration, pas à pas.
            Mis à jour le {P.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> vos pensions de retraite (base, complémentaire,
              réversion) sont en principe déjà pré-remplies dans la déclaration en ligne : votre
              travail est de les contrôler, pas de les ressaisir. Un abattement de {taux} % est
              appliqué automatiquement, avec un minimum de {euros(minAbat)} par pensionné et un
              maximum de {euros(maxAbat)} par foyer fiscal (service-public.gouv.fr, fiche F415).
              Les vrais risques sont ailleurs : une pension manquante ou en double, une rente à
              titre onéreux mal classée, ou un taux de prélèvement à la source qui ne suit pas la
              baisse de revenus du départ.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#quoi">Quelles pensions faut-il déclarer ?</a></li>
              <li><a href="#etapes">Comment déclarer sa pension de retraite, étape par étape ?</a></li>
              <li><a href="#abattement">Comment fonctionne l'abattement de {taux} % ?</a></li>
              <li><a href="#cases">Quelles cases vérifier : 1AS, 1BS et les autres ?</a></li>
              <li><a href="#pas">Prélèvement à la source : quel taux pour un retraité ?</a></li>
              <li><a href="#cas">Complémentaire, rentes, réversion : des cas particuliers</a></li>
              <li><a href="#exemple">Exemples chiffrés : seul, petite pension, couple</a></li>
              <li><a href="#pieges">Quels pièges de la pré-déclaration éviter ?</a></li>
              <li><a href="#quand">Quand tout vérifier à la main, quand se contenter de valider ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Prenons Odile, 63 ans, qui vient de prendre sa retraite en cours d'année (cas composite,
            sans lien avec une situation réelle). Pendant quarante ans, son employeur s'est occupé
            du lien avec l'administration fiscale : son salaire arrivait pré-rempli, avec un impôt
            déjà prélevé. Au printemps, elle ouvre sa déclaration : une ligne « pensions » apparaît,
            un salaire de fin de carrière aussi, et elle se demande si elle doit corriger quelque
            chose, et surtout si son prélèvement à la source est encore le bon.
          </p>
          <p>
            Ce guide est volontairement un mode d'emploi. Il ne traite ni du montant de la pension
            (voir <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">l'estimation de la pension</a>),
            ni de la CSG prélevée sur les pensions, détaillée dans notre guide sur{" "}
            <a href="/guide/csg-retraite-taux-selon-revenu-fiscal">les taux de CSG selon le revenu fiscal</a>,
            ni de la déclaration de l'épargne privée (rachats d'assurance-vie, sortie de PER), qui a
            ses propres pages. Il traite la question concrète : que contrôler, où, et dans quel
            ordre.
          </p>

          <h2 id="quoi">Quelles pensions faut-il déclarer ?</h2>
          <p>
            Selon service-public.gouv.fr (fiche F415), il faut déclarer les pensions de retraite de
            base et complémentaires obligatoires, y compris celles des régimes spéciaux et de l'État,
            les pensions de réversion versées par ces mêmes organismes, ainsi que les retraites
            complémentaires obligatoires d'entreprise. Les majorations pour charges de famille, les
            avantages en nature et certaines allocations complémentaires font aussi partie des
            sommes à déclarer.
          </p>
          <p>
            À l'inverse, certaines prestations ne se déclarent pas, comme l'Aspa, l'Asi et
            l'allocation supplémentaire du minimum vieillesse. Une petite pension de base peut aussi
            ne pas avoir à être déclarée en dessous de seuils de ressources fixés par l'administration
            : la fiche F415 donne les montants à jour. Quant aux sommes issues de l'épargne privée,
            leur traitement dépend de l'enveloppe : voir par exemple{" "}
            <a href="/guide/fiscalite-rente-viagere-titre-onereux">la fiscalité de la rente viagère à titre onéreux</a>.
          </p>

          <h2 id="etapes">Comment déclarer sa pension de retraite, étape par étape ?</h2>
          <ol>
            <li>
              <strong>Réunir les attestations fiscales.</strong> Chaque caisse (Assurance retraite,
              Agirc-Arrco, régime spécial, caisse étrangère) met à disposition le total versé dans
              l'année. Ces montants sont normalement transmis à l'administration, mais les avoir
              sous la main permet de comparer.
            </li>
            <li>
              <strong>Ouvrir la déclaration en ligne</strong> sur impots.gouv.fr à l'ouverture de la
              campagne (au printemps), avec votre espace particulier.
            </li>
            <li>
              <strong>Contrôler la rubrique « Pensions, retraites, rentes ».</strong> Chaque
              montant pré-rempli doit correspondre à une caisse et aux mois de pension versés dans
              l'année.
            </li>
            <li>
              <strong>Vérifier les salaires de l'année du départ.</strong> Les derniers salaires,
              le solde de congés et l'éventuelle indemnité de départ sont des revenus d'activité,
              à ne pas confondre avec la pension.
            </li>
            <li>
              <strong>Compléter ou corriger.</strong> Ajoutez une pension non pré-remplie
              (étranger, régime d'un ancien employeur), supprimez un doublon, rectifiez un montant
              erroné en vous appuyant sur l'attestation.
            </li>
            <li>
              <strong>Contrôler le taux de prélèvement à la source</strong> proposé après la
              déclaration (voir plus bas) et le modifier si besoin.
            </li>
            <li>
              <strong>Valider, puis conserver l'accusé de réception</strong> et les attestations
              des caisses.
            </li>
          </ol>

          <h2 id="abattement">Comment fonctionne l'abattement de {taux} % ?</h2>
          <p>
            L'abattement de {taux} % est appliqué automatiquement sur le total des pensions et rentes
            déclarées du foyer fiscal : il n'y a rien à cocher. Il est encadré par deux bornes,
            selon service-public.gouv.fr (F415, vérifiée le 15 avril 2026) : un minimum de{" "}
            {euros(minAbat)} par pensionné et un maximum de {euros(maxAbat)} par foyer fiscal. Ces
            montants sont revalorisés régulièrement : consultez la fiche pour l'année en cours.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Situation</th>
                  <th>Abattement appliqué</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Pension annuelle dont {taux} % est inférieur au minimum</td>
                  <td>Le minimum par pensionné ({euros(minAbat)}), dans la limite de la pension</td>
                </tr>
                <tr>
                  <td>Pension moyenne</td>
                  <td>{taux} % du montant déclaré</td>
                </tr>
                <tr>
                  <td>Pensions élevées (cumul du foyer au-dessus du maximum)</td>
                  <td>Plafonné à {euros(maxAbat)} pour l'ensemble du foyer</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Deux précisions utiles. L'abattement ne s'applique qu'aux pensions : il ne remplace pas
            la déduction de frais professionnels des salaires, qui reste distincte. Et il s'applique
            au foyer : dans un couple, les deux pensions sont additionnées avant plafonnement, mais
            chaque conjoint conserve son propre minimum.
          </p>

          <h2 id="cases">Quelles cases vérifier : 1AS, 1BS et les autres ?</h2>
          <p>
            Dans la déclaration en ligne, les pensions et retraites de la personne qui déclare
            figurent en général en case 1AS, celles de son conjoint ou partenaire en case 1BS (et
            1CS, 1DS pour les personnes à charge). La numérotation évolue : vérifiez-la dans la
            notice de la déclaration de l'année, qui est la référence.
          </p>
          <ul>
            <li>
              <strong>Montant imposable déjà net des cotisations :</strong> les caisses transmettent
              le montant à retenir, il ne faut pas lui soustraire la CSG ni l'abattement.
            </li>
            <li>
              <strong>Un seul total par ligne :</strong> si plusieurs caisses versent une pension,
              la ligne reprend la somme ; pensez à contrôler chaque caisse sur son attestation.
            </li>
            <li>
              <strong>Pensions étrangères :</strong> elles ne sont pas toujours pré-remplies et
              relèvent de lignes ou d'annexes spécifiques, selon la convention fiscale applicable.
            </li>
            <li>
              <strong>Rentes viagères à titre onéreux (contrats privés) :</strong> elles ne sont
              pas des pensions de retraite et se déclarent dans une rubrique distincte, avec une
              fraction imposable selon l'âge.
            </li>
          </ul>

          <h2 id="pas">Prélèvement à la source : quel taux pour un retraité ?</h2>
          <p>
            Les caisses de retraite prélèvent l'impôt à la source sur la pension, en appliquant le
            taux que l'administration fiscale leur transmet. À la première année de retraite, ce
            taux est souvent issu de revenus de salariés, donc trop élevé par rapport à la pension
            réelle. Il se met à jour à chaque déclaration, mais un décalage est possible sur les
            premiers mois.
          </p>
          <ul>
            <li>
              <strong>Modifier le taux :</strong> depuis votre espace particulier, rubrique de
              gestion du prélèvement à la source, vous pouvez déclarer le changement de situation
              et demander une actualisation du taux.
            </li>
            <li>
              <strong>Taux individualisé ou commun :</strong> pour un couple, le choix du taux
              individualisé répartit la charge entre les conjoints selon leurs revenus propres.
            </li>
            <li>
              <strong>Trop-perçu :</strong> si trop d'impôt a été retenu, l'excédent est restitué
              après la déclaration ; s'il manque, un solde est à régler.
            </li>
          </ul>

          <h2 id="cas">Complémentaire, rentes, réversion : des cas particuliers</h2>
          <p>
            La retraite complémentaire obligatoire (Agirc-Arrco pour le privé) suit exactement le
            même régime que la pension de base : elle s'ajoute à celle-ci avant abattement. La
            retraite supplémentaire d'entreprise obligatoire est dans le même cas. Notre guide sur{" "}
            <a href="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">la retraite complémentaire Agirc-Arrco</a>{" "}
            explique d'où vient le montant.
          </p>
          <p>
            La pension de réversion, versée par les mêmes caisses, se déclare avec les pensions et
            entre dans le total soumis à l'abattement (F415). Les conditions et la démarche pour
            l'obtenir sont détaillées dans notre guide sur{" "}
            <a href="/guide/pension-de-reversion-conditions-demarche">la pension de réversion</a>.
            Enfin, les rentes issues de l'épargne privée (PER en rente, rente viagère
            d'assurance-vie) suivent leurs propres règles : la sortie de PER est vue dans{" "}
            <a href="/guide/fiscalite-sortie-per">notre guide sur la fiscalité de sortie du PER</a>.
          </p>

          <h2 id="exemple">Exemples chiffrés : seul, petite pension, couple</h2>
          <div className="note">
            <p>
              Les montants ci-dessous sont des hypothèses d'illustration, sans lien avec un cas
              réel. Ils ne constituent ni une prévision ni un conseil personnalisé, et ils s'arrêtent
              au revenu net imposable : l'impôt dépend ensuite du barème et de la situation de
              famille.
            </p>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Cas</th>
                  <th>Pensions déclarées</th>
                  <th>Abattement</th>
                  <th>Revenu net imposable</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Retraité seul : base {euros(P.seulPensionBase)} + complémentaire {euros(P.seulPensionComplementaire)}</td>
                  <td>{euros(brutSeul)}</td>
                  <td>{taux} % = {euros(abatSeul)}</td>
                  <td>{euros(imposableSeul)}</td>
                </tr>
                <tr>
                  <td>Petite pension de {euros(P.petitePension)} par an</td>
                  <td>{euros(P.petitePension)}</td>
                  <td>{taux} % = {euros((P.petitePension * taux) / 100)}, relevé au minimum de {euros(abatPetite)}</td>
                  <td>{euros(imposablePetite)}</td>
                </tr>
                <tr>
                  <td>Couple : {euros(P.couplePensionA)} et {euros(P.couplePensionB)}</td>
                  <td>{euros(brutCouple)}</td>
                  <td>
                    {euros(abatA)} + {euros(abatB)} = {euros(abatCoupleBrut)}, plafonné à {euros(abatCouple)}
                  </td>
                  <td>{euros(imposableCouple)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Lecture : pour le retraité seul, l'abattement reste proportionnel ; pour la petite
            pension, c'est le minimum qui joue ; pour le couple, le plafond du foyer écrête
            l'avantage ({euros(abatCoupleBrut - abatCouple)} de moins que {taux} % de chaque
            pension). À partir d'un certain niveau de pensions, le plafond est donc atteint, et
            chaque euro de pension supplémentaire est imposé sans abattement.
          </p>

          <h2 id="pieges">Quels pièges de la pré-déclaration éviter ?</h2>
          <ul>
            <li>
              <strong>Valider sans regarder.</strong> Une pension manquante (régime d'un ancien
              employeur, caisse étrangère) ou en double n'est détectée que par vous.
            </li>
            <li>
              <strong>Confondre année de départ et année pleine.</strong> L'année du départ mêle
              salaires et pensions : la ligne pension ne couvre que les mois de retraite.
            </li>
            <li>
              <strong>Oublier le salaire de fin de carrière ou l'indemnité de départ.</strong> Ils
              doivent figurer en salaires : voir notre guide sur{" "}
              <a href="/guide/indemnite-depart-retraite-impot-que-faire">l'indemnité de départ à la retraite</a>.
            </li>
            <li>
              <strong>Garder un taux de prélèvement de salarié.</strong> Il peut conduire à une
              avance excessive sur la pension pendant des mois.
            </li>
            <li>
              <strong>Corriger une somme déjà nette.</strong> Les pensions sont transmises avec le
              montant imposable : ne retranchez ni CSG ni abattement vous-même.
            </li>
            <li>
              <strong>Mélanger rente de retraite et rente d'épargne privée.</strong> Elles ne
              relèvent pas des mêmes cases ni des mêmes règles.
            </li>
          </ul>

          <h2 id="quand">Quand tout vérifier à la main, quand se contenter de valider ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Contrôle approfondi utile quand…</th>
                  <th>Validation rapide possible quand…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Première année de retraite, avec salaires et pensions mêlés</td>
                  <td>Pension d'un seul régime, déjà pré-remplie les années précédentes</td>
                </tr>
                <tr>
                  <td>Plusieurs caisses, dont une étrangère ou un régime spécial</td>
                  <td>Montants conformes aux attestations de chaque caisse</td>
                </tr>
                <tr>
                  <td>Pension de réversion, rente d'épargne ou indemnité de départ</td>
                  <td>Aucun autre revenu que la pension de retraite</td>
                </tr>
                <tr>
                  <td>Revenus qui ont fortement baissé depuis le départ</td>
                  <td>Taux de prélèvement déjà ajusté à la nouvelle situation</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Comment déclarer sa pension de retraite aux impôts ?</h3>
          <p>
            En vérifiant la ligne pensions pré-remplie de la déclaration en ligne, en la corrigeant
            ou en la complétant si besoin, puis en validant. Chaque caisse transmet le montant à
            l'administration.
          </p>

          <h3>Faut-il déclarer sa retraite complémentaire ?</h3>
          <p>
            Oui : elle s'ajoute à la pension de base dans le total des pensions du foyer, avant
            application de l'abattement.
          </p>

          <h3>Quel est l'abattement fiscal sur la retraite ?</h3>
          <p>
            {taux} % du montant des pensions, avec un minimum de {euros(minAbat)} par pensionné et un
            maximum de {euros(maxAbat)} par foyer fiscal, selon la fiche F415 (à confirmer chaque
            année).
          </p>

          <h3>Quelle case pour la pension de retraite : 1AS ou 1BS ?</h3>
          <p>
            1AS pour la personne qui déclare, 1BS pour son conjoint ou partenaire, en principe. Les
            montants sont pré-remplis ; la notice de la déclaration confirme la numérotation de
            l'année.
          </p>

          <h3>Faut-il déclarer sa pension de réversion ?</h3>
          <p>
            Oui, avec les pensions : elle est incluse dans le total soumis à l'abattement
            (service-public.gouv.fr, F415).
          </p>

          <h3>Comment changer son taux de prélèvement à la source de retraité ?</h3>
          <p>
            Depuis l'espace particulier sur impots.gouv.fr, rubrique de gestion du prélèvement à la
            source : il faut déclarer le changement de situation et demander l'actualisation du
            taux. La modification s'applique ensuite sur les pensions dans un délai de quelques
            mois.
          </p>

          <h3>Les retraités paient-ils des impôts sur leur pension ?</h3>
          <p>
            Oui, la pension est un revenu imposable, après abattement. Selon le niveau de revenu du
            foyer et sa composition, l'impôt peut toutefois être nul : le revenu net imposable est
            comparé au barème en tenant compte du quotient familial.
          </p>

          <h3>Que faire si une pension n'est pas pré-remplie ?</h3>
          <p>
            La saisir manuellement à partir de l'attestation fiscale de la caisse concernée, en
            conservant ce justificatif. C'est fréquent pour les pensions étrangères.
          </p>

          <h3>Que faire si le montant pré-rempli ne correspond pas à mon attestation ?</h3>
          <p>
            Corrigez la ligne en ligne en vous appuyant sur l'attestation de la caisse, et
            conservez les deux documents. En cas de doute sur l'origine de l'écart, contactez la
            caisse concernée avant de valider, puis signalez l'erreur à l'administration fiscale
            si elle persiste.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            La déclaration de pension est rarement difficile, mais elle est piégeuse par omission :
            comme tout arrive pré-rempli, on valide par réflexe. Quelques minutes de comparaison
            avec les attestations des caisses suffisent en général à écarter les erreurs les plus
            courantes, et un taux de prélèvement actualisé évite une avance de trésorerie
            inutile à l'État pendant les premiers mois.
          </p>
          <p>
            Pour situer ce que la fiscalité retire à votre pension et ce que l'épargne privée peut
            compenser, le <a href="/simulateur-retraite">simulateur de retraite</a> donne un
            premier repère, et{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">notre guide complet pour préparer sa retraite</a>{" "}
            replace la fiscalité dans la stratégie d'ensemble. Si vous voulez regarder votre cas
            avec un regard extérieur, le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> est fait pour cela.
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/retraite-par-capitalisation">Retraite par capitalisation : compléter sa pension</a></li>
            <li><a href="/salaries">Espace salariés</a> · <a href="/independants">Espace indépendants</a> · <a href="/professions-liberales">Espace professions libérales</a></li>
            <li><a href="/guide/csg-retraite-taux-selon-revenu-fiscal">CSG sur les pensions : quel taux selon le revenu fiscal ?</a></li>
            <li><a href="/guide/demande-de-retraite-demarches-calendrier">Demande de retraite : démarches et calendrier</a></li>
            <li><a href="/guide/pension-de-reversion-conditions-demarche">Pension de réversion : conditions et démarche</a></li>
            <li><a href="/guide/fiscalite-rente-viagere-titre-onereux">Fiscalité de la rente viagère à titre onéreux</a></li>
            <li><a href="/guide/declarer-versements-per-impots-case-6ns">Déclarer ses versements PER (case 6NS)</a></li>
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : la
              déclaration de revenus engage le foyer fiscal et l'administration reste seule
              compétente pour apprécier votre situation. Les règles citées sont celles en vigueur
              en novembre 2026 ; les montants de l'abattement et la numérotation des cases sont
              révisés régulièrement et sont à confirmer sur la notice de l'année. Les cas chiffrés
              sont des illustrations pédagogiques. Les placements financiers présentent un risque
              de perte en capital ; les performances passées ne préjugent pas des performances
              futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Votre pension est pré-remplie. Le reste de votre retraite se prépare." />
    </>
  );
}
