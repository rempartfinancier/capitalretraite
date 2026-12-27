import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  RENDEMENTS,
  FRAIS_TYPES,
  FISCALITE,
  RENTE_VIAGERE,
  HYPOTHESES_MAJ,
  GARANTIES,
  SIMU_DEFAUTS,
  DECUMULATION,
  EPARGNE_RETRAITE_EXEMPLES,
  ENVELOPPES_NOV2026,
  AV_RACHAT,
  ENRICH_AVPER_NOV2026,
  TRANSMISSION,
  PER_PLAFOND,
  ILLUSTRATIF,
  V3_AVA_OUVRIR,
  euros,
  pct,
} from "../components/hypotheses.js";

// Moyenne d'une fourchette { min, max } de hypotheses.js.
const moy = (fourchette) => (fourchette.min + fourchette.max) / 2;

// Frais annuels cumulés typiques (frais du contrat + frais des supports),
// milieu de fourchette — recalculés automatiquement depuis hypotheses.js.
const fraisBancaireAnnuel =
  moy(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle) +
  moy(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports);
const fraisInternetAnnuel =
  moy(FRAIS_TYPES.contratInternet.gestionAnnuelle) +
  moy(FRAIS_TYPES.contratInternet.fraisSupports);
const fraisConseilleAnnuel = fraisInternetAnnuel + moy(FRAIS_TYPES.gestionPiloteeSurcout);

// ---- Calculs illustratifs enrichissement (tout vient de hypotheses.js) ----
const E = ENRICH_AVPER_NOV2026;
const psAv = FISCALITE.prelevementsSociaux.assuranceVie;
const dureeAv = AV_RACHAT.dureeTauxReduitAnnees;
const seuilPrimes = AV_RACHAT.seuilPrimesTauxReduit;
const taxeApres8 = FISCALITE.avTauxReduitApres8Ans + psAv; // IR réduit + PS, au-delà de l'abattement
const taxeAvant8 = FISCALITE.pfuIR + psAv; // PFU + PS
const gainsEx = E.gainsRachatExemple;
const irEx = (Math.max(gainsEx - FISCALITE.avAbattementAnnuelSeul, 0) * FISCALITE.avTauxReduitApres8Ans) / 100;
const psEx = (gainsEx * psAv) / 100;
const totalEx = irEx + psEx;
// Capital constitué par versements mensuels (valeurs par défaut du simulateur), 3 scénarios de rendement net.
const nMois = SIMU_DEFAUTS.dureeAnnees * 12;
const capitalApres = (rendementAnnuel) => {
  const i = Math.pow(1 + rendementAnnuel / 100, 1 / 12) - 1; // taux mensuel équivalent, comme le simulateur
  return SIMU_DEFAUTS.versementMensuel * (((1 + i) ** nMois - 1) / i);
};
const totalVerse = SIMU_DEFAUTS.versementMensuel * nMois;
// Sortie : rente viagère à titre onéreux sur un capital type, et retrait annuel « règle des 4 % ».
const capitalSortie = SIMU_DEFAUTS.capitalDecumulation;
const renteAnnuelle = (capitalSortie * DECUMULATION.tauxConversionRente65.defaut) / 100;
const ageRente = ENVELOPPES_NOV2026.ageDepartReference;
const fractionRente = ENVELOPPES_NOV2026.avRenteFractionImposable.find((t) => t.ages === "60 à 69 ans").pct;
const renteImposable = (renteAnnuelle * fractionRente) / 100;
const retraitAnnuel = (capitalSortie * EPARGNE_RETRAITE_EXEMPLES.regleRetraitAnnuel) / 100;

// ---- Coût réel illustratif des trois familles de contrats (tout vient de hypotheses.js) ----
const versementCout = V3_AVA_OUVRIR.versementExemple;
const dureeCout = V3_AVA_OUVRIR.dureeExempleAnnees;
const brutCout = ILLUSTRATIF.tauxDynamique;
const capitalNet = (entreePct, fraisAnnuelsPct) =>
  versementCout * (1 - entreePct / 100) * Math.pow(1 + (brutCout - fraisAnnuelsPct) / 100, dureeCout);
const capitalSansFrais = versementCout * Math.pow(1 + brutCout / 100, dureeCout);
const entreeBancaire = moy(FRAIS_TYPES.contratBancaireTraditionnel.entree);
const entreeInternet = moy(FRAIS_TYPES.contratInternet.entree);
const lignesCout = [
  { nom: "Contrat bancaire traditionnel, fonds « maison »", entree: entreeBancaire, annuel: fraisBancaireAnnuel },
  { nom: "Contrat en ligne, gestion libre en ETF", entree: entreeInternet, annuel: fraisInternetAnnuel },
  { nom: "Contrat conseillé, gestion pilotée ou conseillée", entree: entreeInternet, annuel: fraisConseilleAnnuel },
];

export default function GuideMeilleureAssuranceVie() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Assurance-vie</span>
          <h1>Assurance-vie pour la retraite : laquelle choisir ? Le comparatif par profil</h1>
          <p className="sub">
            Trois familles de contrats comparées sur leurs frais et leur accompagnement, la
            fiscalité en {E.maj}, et la façon de souscrire. Mis à jour en {E.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
          <p>
            <strong>Réponse courte :</strong> l'assurance-vie convient bien à la retraite.
            Vous épargnez sans plafond, vous gardez l'accès à l'argent et,
            après {dureeAv} ans, les gains retirés sont taxés à un taux réduit avec un
            abattement annuel. Aucun contrat n'est le meilleur pour tout le monde. Le contrat
            en ligne en gestion libre est le moins cher, pour qui sait gérer seul. Le contrat
            conseillé, en gestion pilotée ou conseillée, coûte plus cher et vous donne un
            interlocuteur. Le contrat bancaire traditionnel est simple, mais c'est celui dont
            les frais sont les plus élevés.
          </p>
          </div>

          <p>
            Cherchez « meilleure assurance-vie » dans un moteur de recherche : vous tomberez
            sur une demi-douzaine de classements qui ne se ressemblent pas. Le premier place
            un contrat en tête, le deuxième en choisit un autre, le troisième change d'avis
            d'une année sur l'autre sans que rien n'ait vraiment changé sur le marché. Il y a
            de quoi douter.
          </p>
          <p>
            Prenons un cas fictif : à 40 ans, vous voulez ouvrir une assurance-vie pour
            préparer votre retraite. Vous hésitez entre le contrat que votre banque vous
            propose depuis des années, un contrat en ligne repéré sur un forum et l'aide d'un
            professionnel. Sur le plan fiscal et juridique, les trois se valent :
            l'assurance-vie est une enveloppe, un cadre qui contient des placements, et ce
            cadre est globalement identique d'un assureur à l'autre. Les différences portent
            sur le coût, les supports proposés et l'accompagnement.
          </p>
          <p>
            Nous comparons donc trois catégories de contrats sur des critères que vous pouvez
            vérifier vous-même : les frais, l'autonomie requise, l'accompagnement disponible.
            Nous ne citons aucun contrat par son nom, et nous expliquons pourquoi juste après.
            À la fin, vous saurez quel type de contrat vous convient et quelles questions
            poser avant de signer.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#nexiste-pas">Quelle est la meilleure assurance-vie pour la retraite ?</a></li>
          <li><a href="#bancaire">Le contrat bancaire traditionnel</a></li>
          <li><a href="#internet">Le contrat en ligne en gestion libre</a></li>
          <li><a href="#conseille">Le contrat conseillé, en gestion pilotée ou conseillée</a></li>
          <li><a href="#comparatif">Le tableau comparatif des trois profils</a></li>
          <li><a href="#choisir">Comment choisir son assurance-vie pour la retraite : gérer seul ou être accompagné ?</a></li>
          <li><a href="#luxembourg">L'assurance-vie luxembourgeoise</a></li>
          <li><a href="#av-retraite">Se constituer un capital, puis en tirer un revenu</a></li>
              <li><a href="#fiscalite-2026">La fiscalité de l'assurance-vie en {E.maj}</a></li>
              <li><a href="#difference">Quelle est la différence entre l'assurance-vie, le PER, le PEA et le contrat de capitalisation ?</a></li>
              <li><a href="#alternatives">Quelles sont les alternatives à l'assurance-vie pour préparer sa retraite ?</a></li>
              <li><a href="#checklist">Critères de choix : la checklist avant de souscrire</a></li>
              <li><a href="#erreurs">Les erreurs fréquentes</a></li>
              <li><a href="#solutions">Quelles sont les solutions du marché, et comment souscrire ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Quel contrat pour quel profil</a></li>
            </ol>
          </div>

          <p>Pour un professionnel libéral, voir <Link to="/professions-liberales/assurance-vie-scpi-lmnp-liberaux">assurance-vie, SCPI et LMNP pour compléter sa retraite</Link>.</p>
          <h2 id="nexiste-pas">Quelle est la meilleure assurance-vie pour la retraite ?</h2>
          <p>
            Pourquoi les classements se contredisent-ils autant ? La plupart des palmarès
            gratuits, accessibles sans email ni rendez-vous, se financent par un lien
            d'affiliation : le site touche une commission quand vous souscrivez en passant par
            lui. On peut faire un travail sérieux avec ce modèle, mais il pousse le résultat
            vers les contrats qui rémunèrent le mieux l'éditeur, qui ne sont pas
            nécessairement ceux qui vous conviennent. D'autres classements reposent sur un
            partenariat commercial direct, moins visible, avec un ou plusieurs distributeurs.
          </p>
          <p>
            La méthode pose aussi problème. Beaucoup de comparatifs ne regardent que les frais
            affichés, parfois seulement les frais de gestion annuels. Ils ignorent la qualité
            des supports proposés, la souplesse de la gestion pilotée, le régime successoral
            du contrat ou la possibilité de joindre quelqu'un pour une question complexe. Deux
            contrats aux frais très proches peuvent être très différents à l'usage.
          </p>
          <p>
            Devant un comparatif trouvé en ligne, demandez-vous comment il est financé et sur
            quels critères il est construit. Nous appliquons la même règle au PER :
            voyez <a href="/guide/quel-est-le-meilleur-per">pourquoi nous ne publions pas de
            classement de PER</a>.
          </p>
          <p>
            Enfin, un classement unique ne sait rien de vous. Avez-vous envie de gérer
            vous-même votre allocation d'actifs, c'est-à-dire la répartition de l'épargne
            entre grandes familles de placements ? Combien d'années vous séparent de la
            retraite ? Quelle somme comptez-vous placer ? Voulez-vous quelqu'un à appeler en
            cas de coup dur ou de question fiscale ? Selon vos réponses, vous n'irez pas vers
            la même catégorie de contrats. Recommander un contrat nommé à une personne précise
            suppose d'avoir étudié son patrimoine et sa fiscalité, ce qu'un article public ne
            peut pas faire. Voilà pourquoi nous comparons ici des catégories de contrats et
            aucune marque.
          </p>
          <div className="note">
          <p>
              Certains paramètres sont les mêmes partout, car ils viennent de la loi ou des
            marchés. Le fonds en euros (le support dont le capital est garanti par l'assureur,
            hors faillite de celui-ci) a rapporté en moyenne autour
            de {pct(RENDEMENTS.fondsEuros.moyen)} en {RENDEMENTS.fondsEuros.periode}, avec des
            écarts sensibles d'un assureur à l'autre. C'est le millésime le plus récent retenu
            dans nos hypothèses, et il ne préjuge pas des taux futurs. La fiscalité après huit
            ans de détention est elle aussi commune à tous les contrats : abattement annuel
            sur les gains rachetés de {euros(FISCALITE.avAbattementAnnuelSeul)} pour une
            personne seule ou {euros(FISCALITE.avAbattementAnnuelCouple)} pour un couple, puis
            taux réduit de {pct(FISCALITE.avTauxReduitApres8Ans)} sous conditions (barèmes en
            vigueur en {HYPOTHESES_MAJ}).
          </p>
          </div>

          <h2 id="bancaire">Le contrat bancaire traditionnel</h2>
          <p>
            C'est le contrat que propose votre conseiller bancaire, dans l'agence où vous avez
            déjà vos comptes courants. Il a pour lui la simplicité : un seul interlocuteur
            pour toutes vos finances, une ouverture rapide, un rendez-vous physique possible
            et une marque que vous connaissez.
          </p>
          <p>
            Cette simplicité se paie. Les grilles tarifaires publiques des grands réseaux
            bancaires affichent couramment des frais sur versement
            de {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.min)} à {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.max)} et
            des frais de gestion annuels
            de {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.min)} à {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max)}.
            S'y ajoutent les frais des supports (les « frais courants », prélevés à
            l'intérieur de chaque fonds),
            de {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.min)} à {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.max)} par
            an. Ces ordres de grandeur, révisés en {HYPOTHESES_MAJ}, sont à vérifier contrat
            par contrat. Les fonds proposés sont généralement des fonds « maison », gérés par
            la société de gestion du même groupe bancaire, ce qui limite votre choix.
          </p>
          <p>
            Faut-il fuir ces contrats ? Non. Les frais financent un réseau d'agences, des
            équipes, un conseiller joignable, et une assurance-vie bancaire, même chère, reste
            dans la plupart des cas largement préférable à ne rien épargner du tout. Elle peut
            convenir si vous n'êtes pas à l'aise avec les outils financiers, si vous craignez
            de faire une erreur de gestion et si vous tenez à voir quelqu'un que vous
            connaissez. Sachez simplement ce qu'elle vous coûte et vérifiez régulièrement ce
            qu'elle rapporte net de frais. Notre
            guide <a href="/guide/pourquoi-votre-assurance-vie-rapporte-peu">pourquoi votre
            assurance-vie rapporte peu</a> montre où trouver ces frais et comment les
            contrôler.
          </p>

          <h2 id="internet">Le contrat en ligne en gestion libre</h2>
          <p>
            Le contrat en ligne se souscrit auprès d'un courtier ou d'un assureur direct, sans
            passer en agence. Il coûte nettement moins cher. Les contrats en ligne de
            référence affichent le plus
            souvent {pct(FRAIS_TYPES.contratInternet.entree.min)} de frais sur versement et
            des frais de gestion annuels
            de {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.min)} à {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.max)}.
            Ils donnent accès à des ETF (des fonds cotés en bourse qui répliquent un indice à
            bas coût), dont les frais courants vont
            de {pct(FRAIS_TYPES.contratInternet.fraisSupports.min)} à {pct(FRAIS_TYPES.contratInternet.fraisSupports.max)} par
            an.
          </p>
          <p>
            Au total, un contrat en ligne investi en ETF revient couramment autour
            de {pct(fraisInternetAnnuel)} de frais par an, contre de l'ordre
            de {pct(fraisBancaireAnnuel)} pour un contrat bancaire investi en fonds maison
            (ordres de grandeur révisés en {HYPOTHESES_MAJ}). Sur quinze ou vingt ans, cet
            écart se voit nettement sur le capital final.
          </p>
          <p>
            Ce contrat s'adresse à ceux qui ont le temps et l'envie de s'informer, savent déjà
            ce qu'est une allocation d'actifs et préfèrent décider seuls. En cas de question
            complexe, il n'y a personne à appeler : clause bénéficiaire à adapter après un
            changement de situation familiale, support à vendre ou à garder en pleine baisse,
            transmission à préparer avec d'autres contrats. Le support client répond aux
            questions techniques sur l'outil. Il ne vous dira pas quoi faire de votre
            patrimoine.
          </p>
          <p>
            Les frais que vous économisez, vous les payez en temps passé à vous former. Vous
            prenez aussi le risque de rester trop prudent par précaution, ou au contraire de
            céder à la panique pendant une baisse, sans personne pour prendre du recul avec
            vous. Si vous êtes autonome et discipliné, c'est un excellent choix. Si vous
            doutez de votre sang-froid face aux marchés, le calcul est moins évident. La même
            question se pose pour le PEA (plan d'épargne en actions) : voyez notre
            comparatif <a href="/guide/pea-banque-ou-courtier">PEA banque ou courtier</a>.
          </p>

          <h2 id="conseille">Le contrat conseillé, en gestion pilotée ou conseillée</h2>
          <p>
            Vous souscrivez ici avec l'aide d'un professionnel : conseiller en gestion de
            patrimoine, courtier ou mandataire en assurance, immatriculé à l'ORIAS. En gestion
            pilotée, un gérant choisit les investissements à votre place, selon un profil de
            risque. En gestion conseillée, le professionnel propose et vous décidez. Dans les
            deux cas, vous avez un interlocuteur capable de répondre à une question fiscale,
            d'ajuster l'allocation quand votre vie change et de tenir compte du reste de votre
            patrimoine.
          </p>
          <p>
            La gestion pilotée ajoute des frais de mandat de l'ordre
            de {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} à {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)} par
            an, en plus des frais du contrat et des fonds (ordre de grandeur révisé
            en {HYPOTHESES_MAJ}). Avec une tarification proche d'un contrat en ligne pour le
            reste, le total tourne autour de {pct(fraisConseilleAnnuel)} par an, entre le
            contrat en ligne et le contrat bancaire. Ce surcoût se justifie s'il paie un vrai
            travail : une allocation construite puis revue, une fiscalité et une succession
            préparées, quelqu'un au moment d'une décision importante. Il se justifie beaucoup
            moins pour un contrat mis en gestion pilotée puis jamais revu.
          </p>
          <p>
            Regardez aussi comment la gestion pilotée fonctionne. Certaines sont rigides : le
            profil est figé sur un questionnaire initial, et un rachat vend une part de toutes
            les lignes, quel que soit l'état du marché. D'autres sont réellement revues au fil
            du temps. Notre guide <a href="/guide/gestion-pilotee-ou-gestion-libre">gestion
            pilotée ou gestion libre</a> détaille ces différences pour le PER comme pour
            l'assurance-vie.
          </p>
          <p>
            Si vous hésitez sur le principe même de vous faire aider,
            lisez <a href="/guide/conseiller-ou-gerer-seul-sa-retraite">faut-il un conseiller,
            ou peut-on tout gérer seul</a>. Pour connaître le prix d'un accompagnement, quel
            que soit le contrat,
            voyez <a href="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">combien
            coûte un conseiller en gestion de patrimoine</a>.
          </p>

          <h2 id="comparatif">Le tableau comparatif des trois profils</h2>
          <p>
            Les trois catégories côte à côte, avec l'épargnant auquel chacune s'adresse.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Profil de contrat</th>
                  <th>Frais typiques (contrat + supports)</th>
                  <th>Autonomie requise</th>
                  <th>Accompagnement disponible</th>
                  <th>Pour qui c'est fait</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Contrat bancaire traditionnel</td>
                  <td>
                    De l'ordre de {pct(fraisBancaireAnnuel)} par an, frais sur versement de{" "}
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.min)} à{" "}
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.max)} en plus
                  </td>
                  <td>Faible : le conseiller propose, guide et exécute</td>
                  <td>Un conseiller en agence, généralement polyvalent sur l'ensemble de vos comptes</td>
                  <td>Qui privilégie la simplicité et un interlocuteur physique connu, sans viser le coût le plus bas</td>
                </tr>
                <tr>
                  <td>Contrat en ligne, gestion libre</td>
                  <td>De l'ordre de {pct(fraisInternetAnnuel)} par an, {pct(FRAIS_TYPES.contratInternet.entree.min)} à l'entrée</td>
                  <td>Élevée : allocation, changements de supports et suivi à la charge de l'épargnant</td>
                  <td>Support technique sur l'outil ; pas de conseil patrimonial personnalisé</td>
                  <td>Qui est autonome, discipliné face aux marchés, et veut minimiser les frais</td>
                </tr>
                <tr>
                  <td>Contrat conseillé, gestion pilotée ou conseillée</td>
                  <td>
                    De l'ordre de {pct(fraisConseilleAnnuel)} par an, surcoût de mandat de{" "}
                    {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} à {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)}{" "}
                    inclus
                  </td>
                  <td>Faible à modérée selon la formule (pilotée ou conseillée)</td>
                  <td>Un professionnel identifié, joignable pour les décisions et les ajustements</td>
                  <td>Qui veut déléguer ou être conseillé, avec un suivi dans la durée</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ces frais, constatés sur le marché et révisés en {HYPOTHESES_MAJ}, ne préjugent en
            rien de la performance nette. Celle-ci dépend avant tout des supports choisis.
          </p>

          <h2 id="choisir">Comment choisir son assurance-vie pour la retraite : gérer seul ou être accompagné ?</h2>
          <p>
            Préférez-vous gérer seul ou être accompagné ? Une fois cette question réglée, le
            choix de la catégorie vient presque tout seul. Trois éléments peuvent vous aider.
          </p>
          <p>
            Le montant, d'abord. Sur une petite épargne régulière, l'écart de frais reste
            limité en euros et le confort peut primer. Sur un capital important, ou des
            versements réguliers pendant quinze ou vingt ans, il devient significatif :
            regardez de près le coût de chaque option.
          </p>
          <p>
            Votre situation, ensuite. Plusieurs contrats et plans à coordonner, une
            transmission à préparer, une expatriation passée ou à venir, une activité
            d'indépendant : chacun de ces éléments plaide pour un accompagnement, même si vous
            êtes à l'aise avec les outils financiers.
          </p>
          <p>
            Votre réaction aux baisses, enfin. Si vous avez déjà vendu dans la précipitation
            quand les marchés chutaient, un professionnel qui vous en empêche peut valoir son
            coût à lui seul.
          </p>
          <p>
            Gérer seul vous coûte du temps et des risques, être accompagné vous coûte des
            frais. Aucun des deux choix n'est meilleur que l'autre en général. Notre
            article <a href="/guide/conseiller-ou-gerer-seul-sa-retraite">faut-il un
            conseiller, ou peut-on tout gérer seul</a> aide à trancher pour l'ensemble de
            votre retraite.
          </p>

          <h2 id="luxembourg">L'assurance-vie luxembourgeoise</h2>
          <p>
            Pour les patrimoines importants, il existe une quatrième famille de contrats,
            souscrits auprès d'assureurs luxembourgeois. Ils offrent une sécurité juridique
            renforcée, dite « triangle de sécurité », une neutralité fiscale en cas de
            mobilité internationale et un accès à des supports plus larges. Notre guide
            de <a href="/guide/assurance-vie-luxembourgeoise">l'assurance-vie
            luxembourgeoise</a> explique à qui elle s'adresse et dans quels cas l'étudier.
          </p>

          <h2 id="av-retraite">Se constituer un capital, puis en tirer un revenu</h2>
          <p>
            Une assurance-vie « pour la retraite » est un contrat ordinaire, sans statut
            particulier. Pendant vos années d'activité, vous versez régulièrement ou
            ponctuellement sur des supports adaptés à votre horizon. À la retraite, vous en
            tirez un complément de revenu, par rachats programmés ou en rente.
          </p>
          <h3>Pendant la vie active : épargner</h3>
          <p>
            {euros(SIMU_DEFAUTS.versementMensuel)} versés chaque mois
            pendant {SIMU_DEFAUTS.dureeAnnees} ans représentent {euros(totalVerse)} de
            versements. Le capital obtenu dépend du rendement net de frais, que personne ne
            peut garantir :
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Rendement annuel net de frais (hypothèse illustrative)</th>
                  <th>Capital après {SIMU_DEFAUTS.dureeAnnees} ans, avant fiscalité</th>
                </tr>
              </thead>
              <tbody>
                {EPARGNE_RETRAITE_EXEMPLES.rendementsEpargneNets.map((r) => (
                  <tr key={r}>
                    <td>{pct(r)}</td>
                    <td>{euros(capitalApres(r))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Ces trois scénarios sont des illustrations. Un fonds en euros et un support en
            actions n'ont ni le même risque ni la même fourchette de résultats. Pour vous
            fixer un objectif,
            voyez <a href="/guide/capital-retraite-objectif-et-construction">le capital
            retraite : objectif et
            construction</a> et <a href="/guide/combien-epargner-par-mois-pour-la-retraite-selon-age">combien
            épargner par mois pour la retraite selon l'âge</a>.
          </p>
          <h3>À la retraite : rachats programmés ou rente</h3>
          <p>
            <strong>Les rachats programmés</strong> consistent à retirer régulièrement une
            somme du contrat, le reste continuant à être investi. Seule la part de gains
            incluse dans chaque retrait est imposée, et vous choisissez le montant et la date.
            Notre guide <a href="/guide/rachat-partiel-assurance-vie-imposition">rachat
            partiel d'assurance-vie</a> détaille le calcul. La règle dite
            des {pct(EPARGNE_RETRAITE_EXEMPLES.regleRetraitAnnuel)} (retirer chaque année
            cette part du capital initial) donnerait {euros(retraitAnnuel)} par an
            sur {euros(capitalSortie)}. C'est un ordre de grandeur, sans garantie que le
            capital tienne.
          </p>
          <p>
            <strong>La rente viagère</strong> transforme le capital en revenu versé à vie.
            Sur {euros(capitalSortie)}, un taux de conversion indicatif
            de {pct(DECUMULATION.tauxConversionRente65.defaut)} donnerait
            environ {euros(renteAnnuelle)} par an (barèmes variables selon l'assureur, l'âge
            et les options). Pour une rente à titre onéreux démarrant à {ageRente} ans, seule
            une fraction de {pct(fractionRente)} est imposable,
            soit {euros(renteImposable)} ici, à soumettre au barème de l'impôt sur le revenu.
            S'y ajoutent des prélèvements sociaux, supposés assis sur cette même fraction au
            taux de {pct(RENTE_VIAGERE.prelevementsSociauxRvto)} (hypothèse d'illustration :
            le régime exact se confirme auprès de l'assureur).
          </p>
          <p>
            En contrepartie, vous ne disposez plus du capital et vous ne pouvez plus le
            transmettre dans les mêmes conditions. Pour aller plus loin,
            lisez <a href="/guide/assurance-vie-apres-8-ans-fiscalite-et-rente">l'assurance-vie
            après 8 ans : fiscalité et rente</a>,
            et <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement à la
            retraite</a> si vous avez plusieurs placements.
          </p>
          <p>
            Si votre tranche d'imposition est élevée, comparez l'assurance-vie avec le
            PER. <a href="/guide/per-vs-assurance-vie-retraite">Notre comparatif PER ou
            assurance-vie</a> chiffre le résultat selon la TMI et l'horizon,
            et <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie
            selon l'âge et la TMI</a> regarde le cas de chaque âge. Voir
            aussi <a href="/strategies/assurance-vie-retraite">la stratégie assurance-vie pour
            la retraite</a>.
          </p>

          <h2 id="fiscalite-2026">La fiscalité de l'assurance-vie en {E.maj}</h2>
          <p>
            L'impôt ne porte que sur la part de gains comprise dans un retrait, jamais sur le
            capital versé. Il dépend de l'ancienneté du contrat et du montant des primes
            versées.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Situation</th>
                  <th>Impôt sur le revenu sur les gains</th>
                  <th>Prélèvements sociaux</th>
                  <th>Ordre de grandeur total sur les gains</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Rachat avant {dureeAv} ans</td>
                  <td>{pct(FISCALITE.pfuIR)} (prélèvement forfaitaire unique) ou barème sur option</td>
                  <td>{pct(psAv)}</td>
                  <td>{pct(taxeAvant8)}</td>
                </tr>
                <tr>
                  <td>Rachat après {dureeAv} ans, primes nettes inférieures à {euros(seuilPrimes)} par personne</td>
                  <td>
                    Abattement annuel de {euros(FISCALITE.avAbattementAnnuelSeul)} (seul) ou{" "}
                    {euros(FISCALITE.avAbattementAnnuelCouple)} (couple), puis{" "}
                    {pct(FISCALITE.avTauxReduitApres8Ans)}
                  </td>
                  <td>{pct(psAv)} sur la totalité des gains</td>
                  <td>De {pct(psAv)} à {pct(taxeApres8)} selon le montant de gains retiré</td>
                </tr>
                <tr>
                  <td>Rachat après {dureeAv} ans, au-delà de {euros(seuilPrimes)} de primes nettes</td>
                  <td>Abattement annuel, puis {pct(FISCALITE.pfuIR)} sur la fraction concernée</td>
                  <td>{pct(psAv)}</td>
                  <td>Entre les deux cas précédents selon la répartition</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Prenons une personne seule qui fait un rachat comprenant {euros(gainsEx)} de gains
            sur un contrat de plus de {dureeAv} ans. Elle paie {euros(psEx)} de prélèvements
            sociaux et {euros(irEx)} d'impôt sur le revenu (après abattement
            de {euros(FISCALITE.avAbattementAnnuelSeul)}), soit {euros(totalEx)} au total,
            environ {pct((totalEx / gainsEx) * 100)} des gains.
          </p>
          <p>
            Les prélèvements sociaux sont restés à {pct(psAv)} pour l'assurance-vie, alors que
            le taux est de {pct(FISCALITE.prelevementsSociaux.per)} pour le PER, le PEA et le
            compte-titres. Sur le fonds en euros, ils sont prélevés chaque année lors de
            l'inscription des intérêts ; sur les unités de compte, lors du rachat. Taux de
            l'assurance-vie vérifiés le {AV_RACHAT.maj} : ils peuvent changer à chaque loi de
            finances.
          </p>

          <h2 id="difference">Quelle est la différence entre l'assurance-vie, le PER, le PEA et le contrat de capitalisation ?</h2>
          <p>
            L'assurance-vie, le PER, le PEA et le contrat de capitalisation contiennent
            souvent des placements proches. Ils se distinguent par cinq règles : le plafond,
            la disponibilité de l'argent, l'avantage fiscal à l'entrée, l'impôt à la sortie et
            le sort du capital au décès.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Règle</th>
                  <th>Assurance-vie</th>
                  <th>PER individuel</th>
                  <th>PEA</th>
                  <th>Contrat de capitalisation</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Plafond de versement</td>
                  <td>Aucun</td>
                  <td>
                    Aucun pour verser ; la déduction est plafonnée à {pct(PER_PLAFOND.tauxRevenusActivite)}{" "}
                    des revenus d'activité, avec un plancher et un maximum liés au plafond de la
                    sécurité sociale
                  </td>
                  <td>{euros(ENVELOPPES_NOV2026.peaPlafondVersements)} de versements, un seul plan par personne</td>
                  <td>Aucun</td>
                </tr>
                <tr>
                  <td>Disponibilité de l'argent</td>
                  <td>À tout moment, par rachat partiel ou total</td>
                  <td>
                    Bloqué jusqu'à la retraite, sauf cas prévus par la loi (accidents de la vie, achat
                    de la résidence principale)
                  </td>
                  <td>
                    Retrait possible, mais un retrait avant {FISCALITE.peaExonerationIRApres} ans
                    entraîne en principe la clôture du plan
                  </td>
                  <td>À tout moment, par rachat partiel ou total</td>
                </tr>
                <tr>
                  <td>Avantage fiscal à l'entrée</td>
                  <td>Aucun</td>
                  <td>
                    Versements déductibles du revenu imposable, jusqu'à {PER_PLAFOND.ageFinDeduction} ans
                  </td>
                  <td>Aucun</td>
                  <td>Aucun</td>
                </tr>
                <tr>
                  <td>Impôt sur le revenu à la sortie</td>
                  <td>
                    Sur les gains seulement ; après {dureeAv} ans, abattement annuel de{" "}
                    {euros(FISCALITE.avAbattementAnnuelSeul)} ou {euros(FISCALITE.avAbattementAnnuelCouple)},
                    puis {pct(FISCALITE.avTauxReduitApres8Ans)} sous conditions
                  </td>
                  <td>
                    Si les versements ont été déduits : capital versé imposé au barème, gains soumis
                    au prélèvement forfaitaire
                  </td>
                  <td>Gains exonérés d'impôt sur le revenu après {FISCALITE.peaExonerationIRApres} ans</td>
                  <td>Mêmes règles que l'assurance-vie pour les rachats</td>
                </tr>
                <tr>
                  <td>Prélèvements sociaux sur les gains</td>
                  <td>{pct(psAv)}</td>
                  <td>{pct(FISCALITE.prelevementsSociaux.per)}</td>
                  <td>{pct(FISCALITE.prelevementsSociaux.pea)}</td>
                  <td>{pct(psAv)}, comme l'assurance-vie</td>
                </tr>
                <tr>
                  <td>Supports accessibles</td>
                  <td>Fonds en euros et unités de compte (fonds, ETF, immobilier selon le contrat)</td>
                  <td>Proches de l'assurance-vie pour un PER assurantiel, avec une gestion à horizon par défaut</td>
                  <td>Actions européennes et fonds éligibles ; pas de fonds en euros</td>
                  <td>Les mêmes que l'assurance-vie</td>
                </tr>
                <tr>
                  <td>Au décès</td>
                  <td>
                    Capital versé aux bénéficiaires désignés, hors succession ; abattement de{" "}
                    {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par bénéficiaire pour les
                    primes versées avant 70 ans, de {euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)}{" "}
                    pour l'ensemble des bénéficiaires au-delà
                  </td>
                  <td>Règles proches de l'assurance-vie pour un PER assurantiel, selon l'âge au décès</td>
                  <td>Le plan est clôturé et sa valeur entre dans la succession</td>
                  <td>
                    La valeur entre dans la succession ; le contrat peut en revanche être donné ou
                    transmis en gardant son ancienneté fiscale
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Barèmes en vigueur en {HYPOTHESES_MAJ}. Le tableau simplifie : chaque case
            comporte des exceptions, à vérifier sur les fiches de service-public.gouv.fr ou
            avec un professionnel.
          </p>
          <p>
            Pour la retraite, trois différences comptent plus que les autres. Des trois grands
            placements de retraite, l'assurance-vie est le seul qui laisse l'argent accessible
            sans condition et sans plafond. L'avantage fiscal n'arrive pas non plus au même
            moment : le PER le donne à l'entrée et en reprend une partie à la sortie,
            l'assurance-vie ne donne rien à l'entrée et allège la sortie. Au décès enfin,
            l'assurance-vie se transmet à la personne de votre choix par la clause
            bénéficiaire, ce que ni le PEA ni le contrat de capitalisation ne permettent.
          </p>
          <p>
            Pour comparer deux à deux,
            lisez <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>, où
            le résultat est chiffré selon la tranche d'imposition,
            et <a href="/guide/pea-ou-assurance-vie">PEA ou assurance-vie</a> pour la part
            investie en actions. Sur l'impôt à la sortie,
            voyez <a href="/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea">la
            fiscalité comparée du PER, de l'assurance-vie et du PEA</a>.
          </p>
          <p>
            Le contrat de capitalisation fonctionne comme une assurance-vie pour les
            versements, les supports et les rachats, mais il n'y a ni assuré ni bénéficiaire.
            Il intéresse surtout ceux qui veulent donner le contrat de leur vivant, ou qui ont
            déjà versé beaucoup sur une assurance-vie après 70 ans. Pour un premier contrat
            destiné à la retraite, commencez plutôt par l'assurance-vie.
          </p>

          <h2 id="alternatives">Quelles sont les alternatives à l'assurance-vie pour préparer sa retraite ?</h2>
          <p>
            Six autres solutions sont à regarder avant de vous décider. La dernière colonne
            indique dans quel cas chacune passe devant.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Alternative</th>
                  <th>Ce qu'elle apporte</th>
                  <th>Ses limites</th>
                  <th>Elle passe devant l'assurance-vie quand…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>PER individuel</td>
                  <td>Une réduction d'impôt immédiate, proportionnelle à votre tranche d'imposition</td>
                  <td>Argent bloqué jusqu'à la retraite ; sortie imposée ; prélèvements sociaux plus élevés</td>
                  <td>votre tranche est de 30 % ou plus aujourd'hui et sera plus basse à la retraite</td>
                </tr>
                <tr>
                  <td>PEA</td>
                  <td>Des gains exonérés d'impôt sur le revenu après {FISCALITE.peaExonerationIRApres} ans, des frais souvent bas</td>
                  <td>Plafond de versement ; actions seulement, donc pas de poche sécurisée ; pas d'avantage au décès</td>
                  <td>vous cherchez une exposition en actions sur quinze ans ou plus et acceptez de gérer seul</td>
                </tr>
                <tr>
                  <td>Immobilier locatif ou SCPI en direct</td>
                  <td>Des revenus réguliers, un effet de levier par le crédit</td>
                  <td>Fiscalité des loyers, frais d'entrée élevés, revente lente, gestion à assumer</td>
                  <td>vous pouvez emprunter et disposez de dix ans ou plus avant la retraite</td>
                </tr>
                <tr>
                  <td>Rachat de trimestres</td>
                  <td>Une pension de base augmentée à vie, parfois un départ plus tôt</td>
                  <td>Coût élevé, irréversible, rentable seulement dans certaines carrières</td>
                  <td>il vous manque quelques trimestres pour le taux plein et le départ approche</td>
                </tr>
                <tr>
                  <td>Livrets réglementés et épargne de précaution</td>
                  <td>Capital garanti, disponible le jour même, intérêts exonérés</td>
                  <td>Plafonds bas, rendement qui suit à peine l'inflation sur la durée</td>
                  <td>vous n'avez pas encore trois à six mois de dépenses de côté</td>
                </tr>
                <tr>
                  <td>Remboursement anticipé d'un crédit</td>
                  <td>Une économie d'intérêts certaine, des mensualités en moins à la retraite</td>
                  <td>Argent définitivement immobilisé ; peu utile sur un crédit ancien à taux bas</td>
                  <td>vous remboursez un crédit à la consommation ou un prêt à taux élevé</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Vous n'aurez pas forcément à choisir une seule solution. Un cadre imposé à 30 %
            verse souvent d'abord sur un PER, dans la limite de ce qu'il accepte de bloquer,
            puis sur une assurance-vie pour tout ce qui doit rester disponible. Un épargnant
            peu imposé fait l'inverse.
          </p>
          <p>
            Les SCPI se logent aussi dans une assurance-vie, avec une fiscalité différente de
            la détention en direct : voir <a href="/guide/scpi-assurance-vie-ou-per">SCPI en
            assurance-vie ou en PER</a>. Si le PER ne vous convient pas,
            lisez <a href="/guide/completer-sa-retraite-sans-per">compléter sa retraite sans
            PER</a>, et si vous pensez à acheter pour
            louer, <a href="/guide/immobilier-locatif-ou-assurance-vie">immobilier locatif ou
            assurance-vie</a>.
          </p>
          <h3>Dans quels cas vaut-il mieux ne pas souscrire d'assurance-vie ?</h3>
          <ul>
            <li><strong>Vous n'avez pas d'épargne de précaution.</strong> Un contrat ouvert avec de l'argent dont vous aurez besoin dans six mois vous obligera à racheter au mauvais moment. Les livrets passent d'abord.</li>
            <li><strong>Vous remboursez un crédit à la consommation.</strong> Aucun placement prudent ne rapporte, net de frais et d'impôt, ce que coûte ce type de crédit.</li>
            <li><strong>Vous aurez besoin de la somme dans moins de trois ans</strong> et vous envisagez des unités de compte. Le capital n'y est pas garanti, et l'horizon est trop court pour absorber une baisse.</li>
            <li><strong>Votre seul objectif est de réduire votre impôt cette année.</strong> L'assurance-vie n'offre aucune déduction à l'entrée ; c'est le rôle du PER.</li>
            <li><strong>Vous voulez un revenu garanti à vie et rien d'autre.</strong> Le rachat de trimestres ou une rente répondent plus directement à ce besoin, avec leurs propres contraintes.</li>
            <li><strong>On vous propose un contrat sans vous avoir interrogé</strong> sur vos revenus, votre patrimoine et votre horizon. Le produit est peut-être bon, mais personne n'a vérifié qu'il l'était pour vous.</li>
          </ul>
          <p>
            Hors de ces cas, ouvrez un contrat tôt, même avec un petit versement :
            l'ancienneté fiscale de {dureeAv} ans commence à courir.
          </p>

          <h2 id="checklist">Critères de choix : la checklist avant de souscrire</h2>
          <ol>
            <li><strong>Les frais sur versement</strong> : de {pct(FRAIS_TYPES.contratInternet.entree.min)} sur un contrat en ligne à {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.min)}–{pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.max)} sur un contrat bancaire, ordres de grandeur à vérifier.</li>
            <li><strong>Les frais de gestion annuels</strong> du contrat, sur le fonds en euros comme sur les unités de compte.</li>
            <li><strong>Les frais courants des supports</strong> : de {pct(FRAIS_TYPES.etf.fraisCourants.min)} à {pct(FRAIS_TYPES.etf.fraisCourants.max)} pour un ETF courant, contre {pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.min)} à {pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.max)} pour un fonds actions de gestion active classique.</li>
          <li><strong>Les supports proposés</strong> : fonds en euros, fonds obligataires, actions, immobilier. Regardez si l'offre est diverse ou limitée aux fonds « maison ».</li>
          <li><strong>Les conditions du fonds en euros</strong> : contraintes d'investissement en unités de compte, bonus conditionnels, historique de rendement (qui ne garantit pas les années suivantes).</li>
            <li><strong>La solidité de l'assureur</strong> : garantie des assurés à hauteur de {euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assuré et par assureur (FGAP), à vérifier.</li>
            <li><strong>La gestion pilotée</strong> : profil figé ou revu, surcoût de {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} à {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)} par an.</li>
            <li><strong>Les options de sortie</strong> : rachats programmés, rente, règles de transfert et de clause bénéficiaire.</li>
            <li><strong>Votre besoin d'accompagnement</strong> : qui répond en cas de question fiscale ou de baisse de marché ?</li>
          </ol>
          <p>
            Lisez les conditions générales et la notice d'information avant de signer, et
            comparez le coût total sur la durée. Si votre contrat est déjà
            ouvert, <a href="/guide/combien-coute-une-assurance-vie">combien coûte une
            assurance-vie</a> vous aide à en vérifier les frais.
          </p>

          <h2 id="erreurs">Les erreurs fréquentes</h2>
          <ul>
            <li><strong>Se fier à un classement</strong> au lieu de chercher le type de contrat qui vous convient.</li>
            <li><strong>Négliger l'ancienneté</strong> : fermer un vieux contrat pour en ouvrir un nouveau fait repartir le compteur des {dureeAv} ans à zéro. Garder l'ancien en parallèle est souvent préférable.</li>
            <li><strong>Ne regarder que les frais de gestion</strong> et ignorer les frais des supports et les frais d'arbitrage.</li>
            <li><strong>Tout placer sur le fonds en euros</strong> par réflexe, même à quinze ans de la retraite : l'inflation, de l'ordre de {pct(RENDEMENTS.inflationLongTerme.moyen)} par an selon l'objectif de la BCE, grignote alors votre épargne.</li>
            <li><strong>Oublier la clause bénéficiaire</strong> ou ne pas la mettre à jour après un changement familial.</li>
            <li><strong>Racheter sans calculer la part de gains</strong>, alors que c'est elle seule qui est imposée.</li>
            <li><strong>Opposer systématiquement PER et assurance-vie</strong> alors que les deux se complètent : voir{" "}
              <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>.</li>
          </ul>

          <h2 id="solutions">Quelles sont les solutions du marché, et comment souscrire ?</h2>
          <p>
            Une fois la catégorie choisie, il reste à savoir à qui s'adresser, ce que cela
            coûtera et comment se déroule la souscription.
          </p>
          <h3>Qui distribue l'assurance-vie en France ?</h3>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Type d'acteur</th>
                  <th>Ce qu'il propose</th>
                  <th>Comment il est rémunéré</th>
                  <th>Point à vérifier</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Banque de réseau, bancassureur</td>
                  <td>Le ou les contrats de l'assureur du groupe, en agence</td>
                  <td>Frais sur versement, frais de gestion, frais des fonds du groupe</td>
                  <td>La part de fonds extérieurs au groupe, et la possibilité de négocier les frais d'entrée</td>
                </tr>
                <tr>
                  <td>Assureur ou mutuelle, par ses agents ou ses conseillers salariés</td>
                  <td>Les contrats d'une seule compagnie</td>
                  <td>Commissions versées par la compagnie</td>
                  <td>Les conditions d'accès au fonds en euros et la largeur de la gamme</td>
                </tr>
                <tr>
                  <td>Courtier en ligne</td>
                  <td>Des contrats de plusieurs assureurs, souscrits à distance, en gestion libre ou pilotée</td>
                  <td>Partage des frais de gestion avec l'assureur</td>
                  <td>Le service en cas de succession ou de question fiscale, et la solidité de l'assureur derrière la marque</td>
                </tr>
                <tr>
                  <td>Conseiller en gestion de patrimoine, courtier ou mandataire en assurance</td>
                  <td>Une sélection de contrats, avec une étude préalable de votre situation</td>
                  <td>Part des frais de gestion du contrat, parfois des honoraires</td>
                  <td>L'inscription à l'ORIAS, le statut exact, la liste des contrats accessibles et la rémunération perçue</td>
                </tr>
                <tr>
                  <td>Banque privée</td>
                  <td>Des contrats haut de gamme, parfois luxembourgeois, avec mandat de gestion</td>
                  <td>Frais de gestion et de mandat</td>
                  <td>Le montant minimum demandé et le coût total, mandat compris</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Tout distributeur doit être inscrit au registre de l'ORIAS, que chacun peut
            consulter gratuitement sur orias.fr. Vous avez aussi le droit de savoir comment il
            est payé. Demandez-le dès le premier rendez-vous.
          </p>
          <h3>Combien coûte une assurance-vie sur {dureeCout} ans ?</h3>
          <p>
            Prenons {euros(versementCout)} versés en une fois et laissés {dureeCout} ans sur
            des supports dynamiques, avec un rendement de {pct(brutCout)} par an avant tous
            frais, le même dans les trois cas. Cette hypothèse est fictive et sert uniquement
            à isoler l'effet des frais : aucun rendement n'est garanti sur des unités de
            compte.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Famille de contrat</th>
                  <th>Frais sur versement retenus</th>
                  <th>Frais annuels cumulés retenus</th>
                  <th>Capital après {dureeCout} ans, avant fiscalité</th>
                  <th>Écart avec un placement sans aucun frais</th>
                </tr>
              </thead>
              <tbody>
                {lignesCout.map((l) => (
                  <tr key={l.nom}>
                    <td>{l.nom}</td>
                    <td>{pct(l.entree)}</td>
                    <td>{pct(Math.round(l.annuel * 100) / 100)}</td>
                    <td>{euros(capitalNet(l.entree, l.annuel))}</td>
                    <td>{euros(capitalSansFrais - capitalNet(l.entree, l.annuel))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Les frais retenus sont les milieux des fourchettes citées plus haut, révisées
            en {HYPOTHESES_MAJ}. Un point de frais par an pèse plusieurs milliers d'euros
            sur {dureeCout} ans. Le tableau ne dit pas pour autant quel contrat rapportera le
            plus : il suppose des supports identiques, ce qui n'est jamais le cas en pratique,
            et ne compte ni l'accompagnement reçu ni les erreurs évitées. Le détail poste par
            poste figure dans <a href="/guide/combien-coute-une-assurance-vie">combien coûte
            une assurance-vie</a>.
          </p>
          <h3>Quelles sont les étapes de la souscription ?</h3>
          <ol>
            <li><strong>Fixer l'objectif.</strong> Un montant, un horizon, la part qui doit rester disponible. Le <a href="/simulateur-retraite">simulateur retraite</a> donne un premier ordre de grandeur.</li>
            <li><strong>Comparer deux ou trois contrats</strong> sur pièces : conditions générales, liste des supports, document d'informations clés de chaque support, grille de frais complète.</li>
            <li><strong>Répondre au questionnaire du distributeur.</strong> Il porte sur vos revenus, votre patrimoine, vos connaissances financières et votre tolérance au risque. Prenez-le au sérieux : la loi impose au distributeur de vérifier que le contrat vous convient, et ses recommandations dépendent de vos réponses.</li>
            <li><strong>Rédiger la clause bénéficiaire.</strong> La clause type convient à beaucoup de familles, pas à toutes : voir <a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">comment rédiger la clause bénéficiaire</a>.</li>
            <li><strong>Signer et effectuer le premier versement.</strong> La date d'effet du contrat fait démarrer l'ancienneté fiscale.</li>
            <li><strong>Mettre en place des versements programmés</strong> si vous épargnez chaque mois, puis revoir l'allocation une fois par an et à chaque changement de situation.</li>
          </ol>
          <h3>Quels documents faut-il fournir, et dans quels délais ?</h3>
          <p>
            Le dossier comprend en général une pièce d'identité en cours de validité, un
            justificatif de domicile récent, un relevé d'identité bancaire à votre nom et une
            déclaration de résidence fiscale. Pour un versement important, l'assureur demande
            aussi l'origine des fonds (acte de vente, relevé d'épargne, attestation
            notariée) : la lutte contre le blanchiment l'y oblige.
          </p>
          <p>
            La souscription en ligne se fait souvent en moins d'une heure, signature
            électronique comprise. L'assureur enregistre ensuite le contrat en quelques jours
            à quelques semaines, selon l'acteur et le dossier : demandez-lui son délai. Le
            versement initial minimum des contrats grand public se situe couramment
            entre {euros(V3_AVA_OUVRIR.versementInitialOrdreGrandeur.min)} et {euros(V3_AVA_OUVRIR.versementInitialOrdreGrandeur.max)}.
            Tout est détaillé
            dans <a href="/guide/comment-ouvrir-une-assurance-vie-etapes">comment ouvrir une
            assurance-vie, étape par étape</a>.
          </p>
          <h3>Peut-on changer d'avis après avoir signé ?</h3>
          <p>
            Oui. Vous disposez de {V3_AVA_OUVRIR.delaiRenonciationJours} jours calendaires pour
            renoncer au contrat, à compter du moment où vous êtes informé qu'il est conclu (Code des
            assurances, art. L132-5-1). La renonciation se fait par lettre recommandée avec accusé de
            réception, ou par envoi recommandé électronique ; un modèle figure dans la notice du
            contrat. L'assureur doit alors restituer l'intégralité des sommes versées, dans un délai
            de trente jours. Passé ce délai de renonciation, vous restez libre de racheter le contrat
            à tout moment, mais à sa valeur du jour et avec la fiscalité des rachats.
          </p>
          <p>
            Si vous détenez déjà un contrat qui ne vous convient plus, ne le clôturez pas
            avant d'avoir
            lu <a href="/guide/transferer-assurance-vie-sans-perdre-anteriorite">comment
            transférer une assurance-vie sans perdre son antériorité</a>. Et si vous prévoyez
            de dépasser {euros(GARANTIES.fgapPlafondParAssureParAssureur)} chez un même
            assureur, demandez-vous s'il faut répartir entre plusieurs compagnies :
            voir <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">la garantie de
            l'assurance-vie en cas de faillite de l'assureur</a>.
          </p>
          <h3>Comment demander un avis avant de signer ?</h3>
          <p>
            Vous pouvez soumettre un contrat qu'on vous propose, ou celui que vous détenez déjà, lors
            d'un <a href="/bilan-retraite">bilan retraite gratuit</a> de quinze minutes. Munissez-vous
            de la grille de frais et de votre dernier relevé annuel. Nous reprenons les critères de ce
            guide un par un et nous vous disons ce que nous en pensons, y compris quand la conclusion
            est de ne rien changer. EXP Capital est mandataire d'intermédiaire d'assurance, inscrit à
            l'ORIAS sous le n° 25005915 : à ce titre, nous ne distribuons qu'une sélection de contrats et non
            l'ensemble du marché, et nous le disons. Notre façon de travailler et d'être rémunérés est exposée
            dans <Link to="/comment-nous-travaillons">comment nous travaillons</Link>.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>L'assurance-vie est-elle un bon placement pour la retraite ?</h3>
          <p>
            Oui. Vous versez sans plafond, vous gardez l'accès à l'argent à tout moment, les
            gains sont moins taxés après {dureeAv} ans et vous pouvez sortir en rente ou en
            rachats programmés. En revanche, vos versements ne sont pas déductibles du revenu,
            contrairement à ceux d'un PER.
          </p>
          <h3>Quelle assurance-vie pour la retraite à 40 ans, à 50 ans ou à 60 ans ?</h3>
          <p>
            Plus la retraite est loin, plus vous pouvez donner de place aux supports
            dynamiques. À 60 ans, si vous comptez retirer bientôt, sécuriser compte davantage.
            L'âge joue donc surtout par l'horizon et par le moment où vous aurez besoin de
            l'argent. Voir <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou
            assurance-vie selon l'âge et la TMI</a>.
          </p>
          <h3>Combien faut-il verser par mois sur une assurance-vie pour sa retraite ?</h3>
          <p>
            Partez du complément de revenu que vous visez, du nombre d'années qui vous restent
            et d'un rendement net prudent (non garanti). Notre
            guide <a href="/guide/combien-epargner-par-mois-pour-la-retraite-selon-age">combien
            épargner par mois pour la retraite</a> chiffre plusieurs hypothèses.
          </p>
          <h3>Comment sortir de son assurance-vie à la retraite : rente ou rachats ?</h3>
          <p>
            Les rachats gardent le capital disponible et transmissible, et seuls les gains
            sont imposés. La rente garantit un revenu à vie mais fige le capital. Vous pouvez
            aussi combiner les deux en ne convertissant qu'une partie du contrat.
            Voir <a href="/guide/assurance-vie-apres-8-ans-fiscalite-et-rente">l'assurance-vie
            après 8 ans</a>.
          </p>
          <h3>Assurance-vie ou PER : lequel choisir pour préparer sa retraite ?</h3>
          <p>
            Le PER est souvent plus intéressant si votre TMI est élevée et si vous pouvez
            bloquer l'argent. L'assurance-vie convient mieux si vous voulez rester libre de
            retirer ou préparer une transmission. Beaucoup d'épargnants combinent les deux :
            voir le <a href="/guide/per-vs-assurance-vie-retraite">comparatif PER ou
            assurance-vie</a>.
          </p>
          <h3>Les prélèvements sociaux de l'assurance-vie ont-ils augmenté en 2026 ?</h3>
          <p>
            Non. Le taux de {pct(psAv)} a été maintenu pour l'assurance-vie, alors que celui
            du PER, du PEA et du compte-titres est passé
            à {pct(FISCALITE.prelevementsSociaux.per)} (LFSS 2026, barème en vigueur
            en {HYPOTHESES_MAJ}).
          </p>
          <h3>Peut-on changer de type de contrat en cours de route, par exemple passer d'un contrat bancaire à un contrat en ligne ?</h3>
          <p>
            Pas par un simple transfert : il n'existe pas, à ce jour, de portabilité totale
            entre deux contrats d'assurance-vie chez deux assureurs différents sans perdre
            l'antériorité fiscale. En pratique, on garde l'ancien contrat, on en ouvre un
            nouveau à côté et on y dirige les futurs versements. Clôturer le premier ne se
            justifie que dans des situations particulières.
          </p>
          <h3>Un contrat plus cher est-il toujours moins performant ?</h3>
          <p>
            Non. Ce qui compte, c'est la performance nette de frais dans la durée. Certains
            contrats plus coûteux créent de la valeur après frais, notamment grâce à
            l'accompagnement qu'ils financent. Ce n'est toutefois pas la règle : avant de
            payer plus, comparez le coût total et le service réellement rendu.
          </p>
          <h3>Faut-il se méfier d'un contrat qui affiche « 0 % de frais » partout ?</h3>
          <p>
            Cherchez où se loge le coût. Un contrat à frais d'entrée et de gestion nuls
            facture presque toujours autre chose : les frais courants des supports, un écart
            entre prix d'achat et de vente (le spread) sur certaines transactions, ou il ne
            comprend simplement aucun accompagnement. Cela peut vous convenir, à condition de
            le savoir avant de comparer deux offres.
          </p>
          <h3>La gestion pilotée est-elle réservée aux gros patrimoines ?</h3>
          <p>
            Non, elle est aujourd'hui accessible dès les premiers versements sur la plupart
            des contrats, bancaires comme en ligne. C'est plutôt la gestion conseillée, avec
            un professionnel identifié, dont l'accès varie selon le montant du patrimoine.
          </p>
          <h3>Combien de temps l'argent reste-t-il bloqué sur une assurance-vie ?</h3>
          <p>
            L'argent n'est jamais bloqué : un rachat (un retrait, partiel ou total) reste
            possible à tout moment, quel que soit le type de contrat. Le cap des huit ans,
            souvent confondu avec un blocage, ne joue que sur la fiscalité des gains retirés.
          </p>
          <h3>Peut-on avoir plusieurs assurances-vie de catégories différentes en même temps ?</h3>
          <p>
            Oui, sans aucune limite de nombre. Il est même courant de conserver un ancien
            contrat bancaire pour son antériorité fiscale et d'ouvrir un contrat en ligne ou
            conseillé pour les nouveaux versements. Cela a surtout du sens si les frais du
            nouveau contrat sont nettement plus bas ou le service meilleur.
          </p>
          <h3>Un conseiller en gestion de patrimoine peut-il proposer n'importe quel contrat du marché ?</h3>
          <p>
            Non. Un intermédiaire en assurance, immatriculé à l'ORIAS, doit agir au mieux des
            intérêts du client et motiver son conseil, mais son offre reste limitée aux
            contrats des partenaires avec lesquels il a noué un accord de distribution.
            Demandez-lui la liste des contrats accessibles avant de vous engager.
          </p>

          <h2 id="synthese">Quel contrat pour quel profil</h2>
          <p>
            Si vous savez gérer seul et garder votre calme quand les marchés baissent, prenez
            un contrat en ligne en gestion libre : c'est le moins cher des trois. Si vous
            voulez quelqu'un pour vous aider à décider, un contrat conseillé peut valoir son
            surcoût, à condition qu'il soit réellement suivi. Le contrat bancaire traditionnel se défend
            surtout si vous tenez à tout garder dans votre agence, en acceptant d'en payer le
            prix.
          </p>
          <p>
            Rester par défaut sur un contrat mal adapté coûte chaque année, sans qu'aucun
            relevé ne le signale explicitement : trop cher si vous pourriez gérer seul, trop
            solitaire si vous auriez besoin d'aide. Pour vérifier un contrat existant,
            lisez <a href="/guide/pourquoi-votre-assurance-vie-rapporte-peu">pourquoi votre
            assurance-vie rapporte
            peu</a> et <a href="/guide/combien-coute-une-assurance-vie">combien coûte une
            assurance-vie</a>. Avant d'aller vers des supports plus dynamiques, prenez
            connaissance des <a href="/guide/risques-assurance-vie">risques d'une
            assurance-vie</a>.
          </p>
          <p>
            Notre rôle n'est pas de vous orienter vers un contrat plutôt qu'un autre
            en fonction d'un partenariat commercial, mais d'appliquer cette grille de lecture à votre
            situation réelle — vos versements, votre horizon, votre besoin ou non d'accompagnement — pour
            déterminer quelle catégorie de contrat vous convient, et comment l'articuler avec le reste de
            votre stratégie retraite. Lors d'un <a href="/bilan-retraite">bilan retraite gratuit</a>,
            vous venez avec votre contrat actuel, ou celui qu'on vous propose, et nous reprenons chaque
            critère de cet article.
          </p>
          <p>
            Pour comparer l'assurance-vie aux autres solutions, voyez
            la <a href="/retraite-par-capitalisation">retraite par capitalisation</a>.
            Le <a href="/simulateur-retraite">simulateur retraite</a> vous donne l'effort
            d'épargne nécessaire. Et gardez en tête que sur les unités de compte, le capital
            n'est pas garanti et peut diminuer ; seul le fonds en euros bénéficie d'une
            garantie du capital par l'assureur.
          </p>

          <div className="note">
            <p>
              Cet article compare des catégories de contrats, pas des marques commerciales précises : EXP
              Capital est mandataire d'intermédiaire d'assurance (ORIAS n° 25005915) ; nous ne publions pas de classement nommé, et
              cette analyse ne constitue pas un conseil en investissement personnalisé. Les montants,
              abattements et taux cités sont les barèmes en vigueur en {HYPOTHESES_MAJ}, susceptibles
              d'évoluer à chaque loi de finances ; les frais indiqués sont des ordres de grandeur
              constatés sur le marché, à vérifier contrat par contrat, et les performances passées ne
              préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner
        title="Quel type de contrat vous convient ?"
        button="Bilan retraite gratuit (15 min)"
        to="/bilan-retraite"
      />
    </>
  );
}
