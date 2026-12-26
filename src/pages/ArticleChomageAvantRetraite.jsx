import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FaqSection, Sommaire, Sources, Tableau } from "../components/Contenu.jsx";
import { euros, FISCALITE, pct } from "../components/hypotheses.js";
import { CHOMAGE as C, CHOMAGE_EXEMPLE as X, eurosCts } from "../components/hypotheses-articles.js";
import { FAQ } from "../lib/articles-dec-faq-chomage.js";

const SP = "https://www.service-public.gouv.fr/particuliers/";
const sources = [
  { label: "Service-Public, allocation chômage, fin de contrat depuis avril 2025 (F38881, vérifiée le 23 juillet 2026)", url: SP + "vosdroits/F38881" },
  { label: "Service-Public, rupture conventionnelle, ce qui change au 1er septembre 2026 (mise à jour du 2 septembre 2026)", url: SP + "actualites/A18945" },
  { label: "Service-Public, périodes de chômage et retraite (F31249, vérifiée le 28 août 2025)", url: SP + "vosdroits/F31249" },
  { label: "Service-Public, âge de départ (F14043, vérifiée le 14 août 2026)", url: SP + "vosdroits/F14043" },
  { label: "Service-Public, montant de la retraite du salarié (F21552, vérifiée le 1er septembre 2026)", url: SP + "vosdroits/F21552" },
  { label: "Service-Public, retraite complémentaire Agirc-Arrco (F15396, vérifiée le 1er novembre 2026)", url: SP + "vosdroits/F15396" },
  { label: "Service-Public, impôt sur les indemnités de rupture (F408, vérifiée le 15 avril 2026)", url: SP + "vosdroits/F408" },
  { label: "Service-Public, plan d'épargne retraite (F34982, vérifiée le 12 octobre 2026)", url: SP + "vosdroits/F34982" },
  { label: "Service-Public, déblocage de l'épargne salariale (F31622, vérifiée le 27 novembre 2026)", url: SP + "vosdroits/F31622" },
  { label: "Service-Public, retraite anticipée pour carrière longue (F13845)", url: SP + "vosdroits/F13845" },
  { label: "Service-Public, allocation de solidarité spécifique (F12484, vérifiée le 1er avril 2026)", url: SP + "vosdroits/F12484" },
];

const brutJour = Math.min(
  Math.max(C.partFixe + (X.sjr * C.partVariable) / 100, (X.sjr * C.plancherSjr) / 100),
  (X.sjr * C.plafondSjr) / 100
);
const netJour = brutJour - (X.sjr * C.retenueSjr) / 100;
const differe = Math.ceil(X.supraLegal / C.differeDiviseur);
const mois = (n) => n.toLocaleString("fr-FR");

export default function ArticleChomageAvantRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Licencié à 58, 59 ou 60 ans, comment tenir jusqu'à la retraite</h1>
          <p>Durée du chômage, trimestres, indemnités et épargne, dans l'ordre où les questions se posent.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            Quand on perd son emploi à 59 ans, on pense d'abord aux trimestres. Le chômage indemnisé en valide pourtant, et parfois même la période qui suit. Le vrai souci peut venir d'ailleurs, du revenu qui manque entre la dernière allocation et la première pension.
          </p>
          <p>
            Ce trou se calcule. Il suffit de deux dates et d'une feuille de papier, et il vaut mieux le faire avant
            de signer quoi que ce soit avec l'employeur.
          </p>
          <Sommaire
            items={[
              ["trou", "Mesurer le trou entre deux dates"],
              ["rupture", "Rupture conventionnelle ou licenciement"],
              ["trimestres", "Vos trimestres continuent, sous conditions"],
              ["allocation", "Combien et à partir de quand"],
              ["indemnite", "Que faire de l'indemnité"],
              ["epargne", "Dans quel ordre puiser dans l'épargne"],
              ["premieres-semaines", "Les premières semaines"],
              ["faq", "Questions fréquentes"],
            ]}
          />

          <h2 id="trou">Mesurer le trou entre deux dates</h2>
          <p>
            Prenons une salariée fictive née en mars 1967, qui a assez travaillé pour ouvrir la durée maximale de
            droits. Son contrat s'arrête le 31 décembre 2026, elle a 59 ans. Selon le tableau officiel de 2026, sa
            génération peut partir à partir de 63 ans et 6 mois, donc en septembre 2030.
          </p>
          <Tableau
            colonnes={["Mode de rupture", "Durée maximale", "Fin des allocations", "Attente jusqu'à septembre 2030"]}
            lignes={[
              ["Licenciement", `${C.dureeMaxMoisLicenciement57} mois (${C.dureeMaxJours} jours)`, "vers fin mars 2029", "environ un an et demi"],
              ["Rupture conventionnelle", `${mois(C.dureeMaxMoisRupture55)} mois`, "vers mi-septembre 2028", "environ deux ans"],
            ]}
          />
          <p>
            Ces dates ignorent les délais avant le premier paiement, qui décalent tout de quelques semaines à
            quelques mois. L'âge légal ne suffit d'ailleurs pas toujours. S'il lui manque des trimestres à 63 ans et
            demi, elle partira avec une décote ou devra attendre encore. Votre date à vous figure dans{" "}
            <a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">
              notre guide sur l'âge de départ
            </a>
            .
          </p>

          <h2 id="rupture">Rupture conventionnelle ou licenciement</h2>
          <p>
            Depuis le 1er septembre 2026, les deux n'ouvrent plus la même durée de chômage. En métropole, après une
            rupture conventionnelle individuelle, un salarié de 55 ans ou plus est indemnisé{" "}
            {mois(C.dureeMaxMoisRupture55)} mois au maximum. Après un licenciement à partir de 57 ans, le plafond
            est de {C.dureeMaxMoisLicenciement57} mois.
          </p>
          <p>
            Six mois et demi d'allocations, cela se chiffre. Si votre employeur vous propose une rupture
            conventionnelle à 59 ans, mettez cette différence dans la balance avec l'indemnité offerte. Un départ
            présenté comme une faveur peut être une mauvaise affaire. Il peut aussi rester préférable à un conflit
            long. Un avocat en droit du travail ou un syndicat vous dira ce que vaut réellement la proposition.
          </p>

          <h2 id="trimestres">Vos trimestres continuent, sous conditions</h2>
          <p>
            Chaque tranche de {C.joursParTrimestre} jours de chômage indemnisé valide un trimestre, dans la limite de{" "}
            {C.trimestresParAn} par an. Une année complète de chômage indemnisé compte donc comme une année pour la
            durée d'assurance.
          </p>
          <p>
            Et après la dernière allocation ? Le chômage non indemnisé qui suit directement peut encore être retenu,
            jusqu'à {C.prolongationAnnees} ans, si vous avez au moins {C.ageApresIndemnisation} ans quand
            l'indemnisation prend fin, {C.anneesCotiseesApresIndemnisation} ans de cotisations derrière vous, et
            aucun droit ouvert dans une nouvelle caisse de retraite. Sinon, la limite est d'un an. Avant de vous
            désinscrire de France Travail parce que « ça ne sert plus à rien », demandez donc à votre caisse
            l'effet sur vos trimestres.
          </p>
          <p>
            La pension peut malgré tout baisser un peu. Les allocations ne sont pas des salaires, elles n'entrent pas
            dans la moyenne de vos 25 meilleures années. Pour l'Agirc-Arrco, le chômage indemnisé donne des points
            sans cotisation, sous conditions. Enfin, si vous comptiez sur un{" "}
            <a href="/guide/retraite-anticipee-carriere-longue-conditions">départ pour carrière longue</a>, faites
            recalculer votre date : le chômage n'y compte que pour quatre trimestres en tout.
          </p>

          <h2 id="allocation">Combien et à partir de quand</h2>
          <p>
            Pour un salarié de 57 ans ou plus, l'allocation brute additionne {eurosCts(C.partFixe)} par jour et{" "}
            {pct(C.partVariable)} de l'ancien salaire journalier. Le résultat ne peut pas descendre sous{" "}
            {pct(C.plancherSjr)} de ce salaire, ni dépasser {pct(C.plafondSjr)}. Avec un salaire journalier de{" "}
            {euros(X.sjr)}, c'est le plancher qui s'applique, soit {eurosCts(brutJour)} par jour. Après le
            prélèvement de {pct(C.retenueSjr)} du salaire journalier, il reste environ{" "}
            {euros(netJour * C.joursParMois)} pour un mois de {C.joursParMois} jours, avant CSG, CRDS et impôt sur le
            revenu.
          </p>
          <p>
            Le premier versement se fait attendre. Il y a en principe {C.attenteJours} jours d'attente, auxquels s'ajoute un différé si des congés payés vous ont été réglés. Et si votre indemnité dépasse le minimum légal, ce supplément repousse encore le
            départ : on le divise par {mois(C.differeDiviseur)} pour obtenir un nombre de jours. Un supplément de{" "}
            {euros(X.supraLegal)} donnerait {differe} jours, ramenés au plafond de {C.differeMax} jours, ou{" "}
            {C.differeMaxEco} en cas de licenciement économique. Cinq mois sans revenu, cela se prépare.
          </p>

          <h2 id="indemnite">Que faire de l'indemnité</h2>
          <p>
            Rien, pendant quelques mois. La somme impressionne, mais elle doit d'abord couvrir le différé, puis le
            trou calculé plus haut. Avant de la placer à long terme, mettez de côté de quoi vivre pendant ces
            périodes sur des supports disponibles et peu exposés aux marchés.
          </p>
          <p>
            Côté impôt, la part prévue par la loi ou la convention collective est exonérée en cas de licenciement.
            Au-delà, l'exonération est plafonnée, avec un maximum de {euros(C.exonerationMax2026)} pour les sommes
            versées en 2026. La rupture conventionnelle suit les mêmes règles, sauf si vous avez déjà droit à une
            retraite. Verser sur un PER une somme qui n'est pas imposée pour réduire l'impôt sur vos
            autres revenus peut fonctionner l'année où vous avez encore touché plusieurs mois de salaire. L'année
            suivante, avec les seules allocations, l'intérêt fond souvent. Et l'argent se retrouve bloqué au moment
            où vous risquez d'en avoir besoin.
          </p>

          <h2 id="epargne">Dans quel ordre puiser dans l'épargne</h2>
          <p>
            L'épargne disponible passe en premier. Vient ensuite le PEE : la rupture du contrat de travail permet
            de le débloquer à tout moment, sans impôt sur le revenu. Les gains supportent les prélèvements sociaux,
            et si les fonds ont baissé, vendre fige la perte.
          </p>
          <p>
            Le PER réserve une bonne surprise à ceux qui l'ont gardé. L'expiration des droits au chômage est un cas de
            déblocage anticipé, et la part correspondant à vos versements est alors exonérée d'impôt sur le revenu,
            même si vous l'aviez déduite. Seuls les gains sont soumis aux prélèvements sociaux, au taux de{" "}
            {pct(FISCALITE.prelevementsSociaux.per)} en 2026. Débloqués à la retraite, les mêmes versements, s'ils ont été déduits, seraient imposés au barème. Pour quelqu'un qui arrive en fin de droits à 62 ans, regarder le PER avant de vider
            l'assurance-vie a donc du sens. Le détail des justificatifs est dans{" "}
            <a href="/guide/deblocage-anticipe-per">notre guide sur le déblocage du PER</a>.
          </p>
          <p>
            L'<a href="/guide/rachat-partiel-assurance-vie-imposition">assurance-vie</a> sert d'appoint, par retraits
            mesurés. Si l'essentiel est investi en actions, évitez d'avoir à vendre deux ans de dépenses un mauvais
            jour : la somme dont vous aurez besoin bientôt n'a pas sa place sur un support qui peut perdre de la
            valeur.
          </p>

          <h2 id="premieres-semaines">Les premières semaines</h2>
          <p>
            Inscrivez-vous à France Travail sans attendre, la limite est de douze mois après la fin du contrat. Demandez une
            estimation de vos droits avec les dates, puis récupérez votre relevé de carrière et corrigez les oublis.
            Une année manquante de 1989 peut déplacer votre date de départ de plusieurs mois.
          </p>
          <p>
            Reprendre un emploi, même moins payé ou à temps partiel, change beaucoup le calcul. Une partie de
            l'allocation peut se cumuler avec le salaire, et les jours non indemnisés repoussent la fin des droits.
            À 60 ans, deux ans de mi-temps peuvent éviter bien des retraits sur l'épargne.
          </p>
          <p>
            Il existe aussi un maintien de l'allocation jusqu'au taux plein pour les demandeurs d'emploi les plus
            âgés, sous conditions. Les âges requis dépendent de l'année de naissance et sont en train de bouger avec
            les règles de retraite. Demandez une réponse écrite à France Travail avant de compter dessus.
          </p>

          <FaqSection items={FAQ} />
          <Sources sources={sources} />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un emploi perdu avant la retraite ? Calculons ensemble les mois à financer." />
    </>
  );
}
