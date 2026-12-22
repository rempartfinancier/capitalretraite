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
          <span className="eyebrow">Assurance-vie et retraite — comparatif de référence</span>
          <h1>Assurance-vie pour la retraite : laquelle choisir ? Le comparatif par profil</h1>
          <p className="sub">
            Comment l'assurance-vie prépare la retraite, quelle fiscalité en {E.maj}, comment choisir
            un contrat sans classement commercial. Mis à jour en {E.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>Réponse courte :</strong> l'assurance-vie est une enveloppe souple qui convient
              bien à la retraite : vous épargnez sans plafond, vous gardez l'accès à l'argent, et
              après {dureeAv} ans les gains retirés sont taxés à un taux réduit avec un abattement
              annuel. Le « meilleur » contrat n'existe pas dans l'absolu : il dépend du coût, des
              supports et de l'accompagnement dont vous avez besoin.
            </p>
            <p>
              <strong>L'essentiel :</strong> il n'existe pas de « meilleure assurance-vie » universelle
              — trois grands archétypes de contrat coexistent sur le marché français, et le bon choix
              dépend de votre profil, pas d'un nom de marque. Le contrat bancaire traditionnel offre de
              la simplicité au prix de frais plus élevés. Le contrat en ligne en gestion libre convient à
              qui veut piloter seul son épargne, à frais réduits, en échange d'une autonomie totale et
              d'aucun accompagnement en cas de doute. Le contrat conseillé, en gestion pilotée ou
              conseillée par un professionnel, convient à qui préfère être accompagné, moyennant un
              surcoût mesurable. Aucun des trois n'est « meilleur » dans l'absolu ; l'un des trois est
              probablement mieux adapté à vous.
            </p>
          </div>

          <p>
            Vous avez tapé « meilleure assurance-vie » dans un moteur de recherche, et vous êtes tombé
            sur une demi-douzaine de classements qui ne se ressemblent pas : celui-ci place tel contrat
            en tête, celui-là un autre, un troisième change d'avis d'une année sur l'autre sans que rien
            n'ait vraiment changé sur le marché. De quoi douter de la fiabilité de l'exercice — et à
            raison.
          </p>
          <p>
            Prenons une situation illustrative, composite, qui ne décrit aucun cas réel documenté mais
            qui revient très souvent sous une forme ou une autre : quelqu'un a 40 ans, veut ouvrir une
            assurance-vie pour préparer sa retraite, et hésite entre le contrat que lui propose sa banque
            depuis des années, un contrat en ligne repéré sur un forum, et l'idée de se faire accompagner
            par un professionnel. Chercher « la meilleure assurance-vie » revient, dans ce cas, à poser
            la mauvaise question. L'assurance-vie est une enveloppe (un cadre fiscal et juridique qui
            contient des placements) : ce qui varie d'un contrat à l'autre, ce n'est pas la nature de
            l'enveloppe — globalement identique d'un assureur à l'autre — mais son coût, l'étendue des
            supports proposés, et surtout le niveau d'accompagnement qui va avec.
          </p>
          <p>
            Cet article ne désigne aucun contrat par son nom — nous expliquons pourquoi plus bas — et
            compare à la place trois catégories de contrats sur des critères vérifiables : frais,
            autonomie requise, accompagnement disponible. À la fin, vous devriez savoir non pas quel
            contrat souscrire, mais quel type de contrat correspond à votre situation, et quelles
            questions poser avant de signer.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#nexiste-pas">Quelle est la meilleure assurance-vie pour la retraite ?</a></li>
              <li><a href="#bancaire">Le contrat bancaire traditionnel : la simplicité a un prix</a></li>
              <li><a href="#internet">Le contrat en ligne en gestion libre : pour qui veut tout faire seul</a></li>
              <li><a href="#conseille">Le contrat conseillé, en gestion pilotée ou conseillée : pour qui veut être accompagné</a></li>
              <li><a href="#comparatif">Le tableau comparatif des trois profils</a></li>
              <li><a href="#choisir">Comment choisir son assurance-vie pour la retraite : gérer seul ou être accompagné ?</a></li>
              <li><a href="#luxembourg">Et l'assurance-vie luxembourgeoise, dans tout ça ?</a></li>
              <li><a href="#av-retraite">Comment l'assurance-vie sert la retraite : constituer puis sortir</a></li>
              <li><a href="#fiscalite-2026">La fiscalité de l'assurance-vie en {E.maj}</a></li>
              <li><a href="#difference">Quelle est la différence entre l'assurance-vie, le PER, le PEA et le contrat de capitalisation ?</a></li>
              <li><a href="#alternatives">Quelles sont les alternatives à l'assurance-vie pour préparer sa retraite ?</a></li>
              <li><a href="#checklist">Critères de choix : la checklist avant de souscrire</a></li>
              <li><a href="#erreurs">Les erreurs fréquentes</a></li>
              <li><a href="#solutions">Quelles sont les solutions du marché, et comment souscrire ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
            </ol>
          </div>

          <p>Pour un professionnel libéral, voir <Link to="/professions-liberales/assurance-vie-scpi-lmnp-liberaux">assurance-vie, SCPI et LMNP pour compléter sa retraite</Link>.</p>
          <h2 id="nexiste-pas">Quelle est la meilleure assurance-vie pour la retraite ?</h2>
          <p>
            Avant de comparer les catégories de contrats, il faut comprendre pourquoi les classements
            « meilleure assurance-vie » que vous avez déjà consultés se contredisent aussi souvent. La
            plupart des palmarès gratuits, accessibles sans email ni rendez-vous, se financent par un
            lien d'affiliation : le site touche une commission quand vous souscrivez via son lien. Ce
            n'est pas nécessairement malhonnête — un travail sérieux peut coexister avec ce modèle — mais
            cela oriente mécaniquement le résultat vers les contrats qui rémunèrent le mieux l'éditeur du
            classement, pas nécessairement vers ceux qui conviennent le mieux à votre situation. D'autres
            classements reposent sur un partenariat commercial direct, moins visible, avec un ou
            plusieurs distributeurs de contrats.
          </p>
          <p>
            Un troisième biais, plus subtil, tient à la méthode elle-même : beaucoup de comparatifs
            réduisent l'analyse aux seuls frais affichés — parfois seulement les frais de gestion
            annuels — en ignorant la qualité et la profondeur de l'univers de supports proposé, la
            rigidité ou non de la gestion pilotée, le régime successoral du contrat, ou la disponibilité
            d'un interlocuteur en cas de question complexe. Deux contrats peuvent afficher des frais très
            proches et offrir, à l'usage, des expériences radicalement différentes.
          </p>
          <p>
            Nous ne visons aucun éditeur de classement en particulier : ce mécanisme est général et
            documenté, pas propre à tel ou tel site. Mais il justifie une règle de lecture simple pour
            tout comparatif trouvé en ligne : demandez-vous toujours comment il est financé et sur quels
            critères il est construit, avant de lui accorder votre confiance. C'est la même logique
            éditoriale que nous appliquons de notre côté sur le PER, détaillée dans{" "}
            <a href="/guide/quel-est-le-meilleur-per">pourquoi nous ne publions pas de classement de PER</a>.
          </p>
          <p>
            Il y a aussi une raison plus structurelle à l'absence de vainqueur universel : le bon contrat
            dépend de vous, pas d'un score agrégé. Votre appétence — ou votre réticence — à gérer
            vous-même une allocation d'actifs (la répartition de l'épargne entre grandes familles de
            placements), votre horizon avant la retraite, le montant que vous comptez y loger, et votre
            besoin ou non d'être accompagné en cas de coup dur ou de question fiscale pointent vers des
            catégories de contrats structurellement différentes. Un classement unique, qui désigne un
            vainqueur toutes situations confondues, répond nécessairement à une question qui n'est pas
            tout à fait la vôtre. S'ajoute une raison qui nous concerne directement : recommander un
            contrat nommé à une personne précise relève d'un conseil personnalisé, adossé à l'étude de sa
            situation patrimoniale et fiscale complète — pas d'un article public dans lequel nous
            ignorons tout de votre situation. C'est pour cela que cet article compare des catégories de
            contrats, jamais des marques.
          </p>
          <div className="note">
            <p>
              Un repère utile avant de comparer les catégories de contrats : certains paramètres de
              l'assurance-vie sont fixés par la loi et par les conditions de marché, pas par le
              distributeur. Le rendement du fonds en euros (le support qui garantit le capital, porté par
              l'assureur, hors faillite de celui-ci) s'est établi en moyenne autour de{" "}
              {pct(RENDEMENTS.fondsEuros.moyen)} en {RENDEMENTS.fondsEuros.periode}, avec des écarts
              sensibles d'un assureur à l'autre (millésime le plus récent retenu dans nos
              hypothèses) — un constat passé qui ne préjuge pas des taux futurs. De
              même, la fiscalité après huit ans de détention (abattement annuel sur les gains rachetés de{" "}
              {euros(FISCALITE.avAbattementAnnuelSeul)} pour une personne seule ou{" "}
              {euros(FISCALITE.avAbattementAnnuelCouple)} pour un couple, taux réduit de{" "}
              {pct(FISCALITE.avTauxReduitApres8Ans)} au-delà sous conditions, barèmes en vigueur en{" "}
              {HYPOTHESES_MAJ}) s'applique quel que soit le type de contrat choisi. Ce sont les frais,
              l'univers de supports et l'accompagnement qui différencient réellement les catégories de
              contrats — pas ces paramètres communs à toute assurance-vie.
            </p>
          </div>

          <h2 id="bancaire">Le contrat bancaire traditionnel : la simplicité a un prix</h2>
          <p>
            C'est le contrat que propose votre conseiller bancaire habituel, dans l'agence où vous avez
            déjà vos comptes courants. Son principal atout est la simplicité : un seul interlocuteur pour
            l'ensemble de vos finances, une ouverture rapide, un rendez-vous physique possible, et une
            marque que vous connaissez déjà.
          </p>
          <p>
            Cette simplicité a une contrepartie mesurable. Les grilles tarifaires publiques des grands
            réseaux bancaires affichent couramment des frais sur versement de{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.min)} à{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.max)}, des frais de gestion annuels de{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.min)} à{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max)}, et des frais de supports
            (les « frais courants » de chaque fonds, prélevés à l'intérieur du fonds lui-même) de{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.min)} à{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.max)} par an — ordres de grandeur
            à vérifier contrat par contrat, révisés en {HYPOTHESES_MAJ}. Les fonds proposés sont
            généralement des fonds « maison », gérés par la société de gestion du même groupe bancaire,
            ce qui limite l'univers de supports accessibles.
          </p>
          <p>
            Faut-il en conclure que ces contrats sont à éviter ? Non — et c'est un point où notre analyse
            s'écarte d'un discours parfois trop tranché sur les réseaux sociaux. Ces frais ne sont pas
            une escroquerie : ils financent un modèle économique réel — un réseau d'agences, des équipes,
            un conseiller joignable — et une assurance-vie bancaire, même onéreuse, reste dans la
            plupart des cas largement préférable à ne rien épargner du tout. Pour quelqu'un qui n'est pas
            à l'aise avec les outils financiers, ne veut prendre aucun risque d'erreur de gestion, et
            valorise avant tout la relation avec un interlocuteur physique connu, ce type de contrat peut
            rester un choix cohérent — à condition d'avoir conscience de son coût et de vérifier
            régulièrement ce qu'il produit net de frais. Notre guide{" "}
            <a href="/guide/pourquoi-votre-assurance-vie-rapporte-peu">pourquoi votre assurance-vie
            rapporte peu</a> détaille la mécanique exacte de ces frais et comment l'auditer.
          </p>

          <h2 id="internet">Le contrat en ligne en gestion libre : pour qui veut tout faire seul</h2>
          <p>
            Le contrat en ligne (souscrit auprès d'un courtier ou d'un assureur direct, sans passage en
            agence) fonctionne à l'opposé sur l'axe du coût. Les grilles tarifaires des contrats en ligne
            de référence affichent le plus souvent {pct(FRAIS_TYPES.contratInternet.entree.min)} de
            frais sur versement, des frais de gestion annuels de{" "}
            {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.min)} à{" "}
            {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.max)}, et un accès à des supports en ETF
            (des fonds cotés en bourse qui répliquent un indice à bas coût) facturés{" "}
            {pct(FRAIS_TYPES.contratInternet.fraisSupports.min)} à{" "}
            {pct(FRAIS_TYPES.contratInternet.fraisSupports.max)} de frais courants par an — ordres de
            grandeur à vérifier, révisés en {HYPOTHESES_MAJ}. Au global, un contrat en ligne investi en
            ETF revient couramment autour de {pct(fraisInternetAnnuel)} de frais annuels cumulés, contre
            de l'ordre de {pct(fraisBancaireAnnuel)} pour un contrat bancaire investi en fonds maison —
            un écart qui, capitalisé sur quinze ou vingt ans, pèse significativement sur le capital
            final.
          </p>
          <p>
            Ce type de contrat convient à un profil précis : quelqu'un qui a le temps et l'envie de
            s'informer, sait déjà ce qu'est une allocation d'actifs et un ordre d'arbitrage, et préfère
            piloter seul plutôt que déléguer. C'est une autonomie totale, avec ses deux faces. Le revers,
            rarement mis en avant par les comparatifs qui vantent uniquement les frais bas : en cas de
            question complexe — clause bénéficiaire à adapter après un changement de situation
            familiale, arbitrage à faire au pire moment d'un marché baissier, articulation avec d'autres
            enveloppes ou avec une problématique de transmission — il n'y a personne à appeler. Le
            support client d'un contrat en ligne répond à des questions techniques sur l'outil, pas à des
            questions de stratégie patrimoniale.
          </p>
          <p>
            Notre analyse : les frais bas ne sont pas gratuits. Ce que vous ne payez pas en frais, vous
            le payez en temps passé à vous former, en risque de rester investi trop prudemment par excès
            de précaution, ou en risque inverse de céder à la panique lors d'une baisse faute d'un tiers
            pour objectiver la décision. Pour un profil autonome et discipliné, c'est un excellent choix.
            Pour quelqu'un qui doute de sa propre discipline face aux marchés, le calcul est moins
            évident qu'il n'y paraît. Le même arbitrage se pose, presque à l'identique, sur le PEA (plan
            d'épargne en actions) : notre comparatif{" "}
            <a href="/guide/pea-banque-ou-courtier">PEA banque ou courtier</a> creuse la question sous un
            angle très proche.
          </p>

          <h2 id="conseille">Le contrat conseillé, en gestion pilotée ou conseillée : pour qui veut être accompagné</h2>
          <p>
            La troisième catégorie regroupe les contrats souscrits avec l'accompagnement d'un
            professionnel — conseiller en gestion de patrimoine ou conseiller en investissement financier
            (CIF, un statut réglementé par l'ORIAS) — en gestion pilotée (les choix d'investissement sont
            délégués à un gérant, selon un profil de risque) ou en gestion conseillée (le professionnel
            propose, vous décidez). Le point commun : un interlocuteur identifié, capable de répondre à
            une question fiscale, d'ajuster l'allocation quand votre situation change, et d'articuler
            l'assurance-vie avec le reste de votre patrimoine.
          </p>
          <p>
            Ce service a un coût mesurable : la gestion pilotée ajoute un surcoût de mandat de l'ordre de{" "}
            {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} à {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)}{" "}
            par an, en plus des frais du contrat et des fonds sous-jacents — ordre de grandeur à
            vérifier, révisé en {HYPOTHESES_MAJ}. Sur un contrat par ailleurs proche d'un contrat en
            ligne pour le reste de sa tarification, cela porte le total annuel autour de{" "}
            {pct(fraisConseilleAnnuel)}, soit un niveau intermédiaire entre un contrat internet pur et un
            contrat bancaire traditionnel. Le surcoût se justifie quand l'accompagnement qu'il finance —
            allocation construite et revue dans le temps, optimisation fiscale et successorale, présence
            au moment où une décision compte — rapporte davantage qu'il ne coûte. Il se justifie beaucoup
            moins pour un contrat mis en gestion pilotée puis jamais revu.
          </p>
          <p>
            Deux nuances à connaître avant de choisir cette voie. D'abord, toute gestion pilotée n'est
            pas identique : certaines restent rigides — un profil figé sur un questionnaire initial, un
            rachat qui liquide proportionnellement toutes les lignes quel que soit le contexte de marché
            — quand d'autres sont réellement revues au fil du temps. Ensuite, l'accompagnement n'implique
            pas nécessairement une délégation totale : la gestion conseillée laisse la décision finale à
            l'épargnant, avec un avis professionnel en amont. Notre guide{" "}
            <a href="/guide/gestion-pilotee-ou-gestion-libre">gestion pilotée ou gestion libre</a>{" "}
            détaille ces nuances pour le PER comme pour l'assurance-vie, et notre article{" "}
            <a href="/guide/conseiller-ou-gerer-seul-sa-retraite">faut-il un conseiller, ou peut-on tout
            gérer seul</a> pose la question de fond, au-delà du seul choix de contrat. Pour situer ce que
            coûte réellement un accompagnement humain, indépendamment du contrat choisi,{" "}
            <a href="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">combien coûte un
            conseiller en gestion de patrimoine</a> répond à la question en détail.
          </p>

          <h2 id="comparatif">Le tableau comparatif des trois profils</h2>
          <p>
            Voici la synthèse, à conserver comme grille de lecture plutôt que comme verdict — aucune
            colonne n'est « la bonne », chacune décrit un profil d'épargnant différent.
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
                  <td>Faible — le conseiller propose, guide et exécute</td>
                  <td>Un conseiller en agence, généralement polyvalent sur l'ensemble de vos comptes</td>
                  <td>Qui privilégie la simplicité et un interlocuteur physique connu, sans viser le coût le plus bas</td>
                </tr>
                <tr>
                  <td>Contrat en ligne, gestion libre</td>
                  <td>De l'ordre de {pct(fraisInternetAnnuel)} par an, {pct(FRAIS_TYPES.contratInternet.entree.min)} à l'entrée</td>
                  <td>Élevée — allocation, arbitrages et suivi à la charge de l'épargnant</td>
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
            Les frais indiqués sont des ordres de grandeur constatés sur le marché, à vérifier contrat
            par contrat et révisés en {HYPOTHESES_MAJ} ; ils ne préjugent en rien de la performance nette
            réellement délivrée, qui dépend avant tout des supports choisis et non du seul niveau de
            frais.
          </p>

          <h2 id="choisir">Comment choisir son assurance-vie pour la retraite : gérer seul ou être accompagné ?</h2>
          <p>
            Derrière « quelle est la meilleure assurance-vie » se cache en réalité une question plus
            simple à trancher : préférez-vous gérer seul, ou être accompagné ? Une fois cette question
            réglée, le choix de catégorie de contrat découle presque naturellement.
          </p>
          <p>
            Quelques repères pour vous situer. Le montant en jeu compte : sur une petite épargne
            régulière, l'écart de frais entre les catégories reste limité en valeur absolue, et le
            confort peut primer ; sur un capital important ou des versements réguliers sur quinze ou
            vingt ans, l'écart de frais capitalisé devient significatif, ce qui pousse à regarder de
            près le coût de chaque option. La complexité de votre situation compte aussi : plusieurs
            enveloppes à articuler, un projet de transmission, une expatriation passée ou à venir, une
            activité d'indépendant — chacun de ces éléments plaide pour un accompagnement, quelle que
            soit par ailleurs votre aisance avec les outils financiers. Enfin, votre rapport aux marchés
            compte davantage qu'on ne le pense : si un mouvement de baisse vous pousse historiquement à
            arbitrer dans la précipitation, un accompagnement peut valoir son coût rien que pour cette
            fonction de garde-fou.
          </p>
          <p>
            Il n'y a pas de réponse honteuse. Gérer seul n'est pas plus vertueux qu'être accompagné, et
            l'inverse non plus — ce sont deux façons différentes de payer pour un résultat : en temps et
            en risque d'un côté, en frais de l'autre. Notre article{" "}
            <a href="/guide/conseiller-ou-gerer-seul-sa-retraite">faut-il un conseiller, ou peut-on tout
            gérer seul</a> détaille cette grille de décision au-delà du seul cas de l'assurance-vie.
          </p>

          <h2 id="luxembourg">Et l'assurance-vie luxembourgeoise, dans tout ça ?</h2>
          <p>
            Pour des patrimoines importants, il existe une quatrième famille de contrats, souscrits
            auprès d'assureurs luxembourgeois : elle répond à des besoins spécifiques (sécurité
            juridique renforcée dite « triangle de sécurité », neutralité fiscale en cas de mobilité
            internationale, accès à des supports plus larges) qui dépassent le cadre de cet article.
            Notre guide dédié, <a href="/guide/assurance-vie-luxembourgeoise">l'assurance-vie
            luxembourgeoise</a>, explique à qui elle s'adresse et dans quels cas elle mérite d'être
            étudiée.
          </p>

          <h2 id="av-retraite">Comment l'assurance-vie sert la retraite : constituer puis sortir</h2>
          <p>
            Une assurance-vie « pour la retraite » n'a pas de statut particulier : c'est un contrat
            ordinaire que l'on dédie mentalement à cet objectif. Elle intervient en deux temps.
            Pendant la phase de constitution, vous versez régulièrement (ou ponctuellement) sur des
            supports adaptés à votre horizon ; à partir de la retraite, vous en tirez un complément
            de revenu, soit par rachats programmés, soit en rente.
          </p>
          <h3>Phase 1 — constituer</h3>
          <p>
            Pour fixer les idées : {euros(SIMU_DEFAUTS.versementMensuel)} versés chaque mois
            pendant {SIMU_DEFAUTS.dureeAnnees} ans représentent {euros(totalVerse)} de versements.
            Le capital obtenu dépend du rendement net de frais, que personne ne peut garantir :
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
            Ces trois scénarios sont des illustrations, pas des projections : un fonds en euros et
            un support en actions n'ont ni le même risque ni la même fourchette de résultats. Pour
            construire un objectif de capital, voir{" "}
            <a href="/guide/capital-retraite-objectif-et-construction">le capital retraite : objectif
            et construction</a> et{" "}
            <a href="/guide/combien-epargner-par-mois-pour-la-retraite-selon-age">combien épargner
            par mois pour la retraite selon l'âge</a>.
          </p>
          <h3>Phase 2 — sortir : rachats programmés ou rente</h3>
          <p>
            <strong>Les rachats programmés</strong> consistent à retirer régulièrement une somme du
            contrat, le reste continuant à être investi. Seule la part de gains incluse dans chaque
            retrait est imposée, ce qui rend la fiscalité douce et pilotable ; notre guide{" "}
            <a href="/guide/rachat-partiel-assurance-vie-imposition">rachat partiel d'assurance-vie</a>{" "}
            détaille le calcul. À titre d'ordre de grandeur non garanti, la règle dite des{" "}
            {pct(EPARGNE_RETRAITE_EXEMPLES.regleRetraitAnnuel)} (retirer chaque année cette part du
            capital initial) donnerait {euros(retraitAnnuel)} par an sur {euros(capitalSortie)}.
          </p>
          <p>
            <strong>La rente viagère</strong> transforme le capital en revenu versé à vie : sur{" "}
            {euros(capitalSortie)}, un taux de conversion indicatif de{" "}
            {pct(DECUMULATION.tauxConversionRente65.defaut)} donnerait environ{" "}
            {euros(renteAnnuelle)} par an (barèmes variables selon l'assureur, l'âge et les options).
            Pour une rente à titre onéreux démarrant à {ageRente} ans, seule une fraction de{" "}
            {pct(fractionRente)} est imposable, soit {euros(renteImposable)} ici, à soumettre au
            barème de l'impôt sur le revenu, auxquels s'ajoutent des prélèvements sociaux,
            supposés assis sur cette même fraction au taux de {pct(RENTE_VIAGERE.prelevementsSociauxRvto)} (hypothèse d'illustration : le
            régime exact se confirme auprès de l'assureur). En contrepartie, le capital n'est plus disponible ni transmissible dans les
            mêmes conditions. Le sujet est approfondi dans{" "}
            <a href="/guide/assurance-vie-apres-8-ans-fiscalite-et-rente">l'assurance-vie après 8 ans :
            fiscalité et rente</a>, et l'enchaînement avec les autres enveloppes dans{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement à la retraite</a>.
          </p>
          <p>
            L'assurance-vie ne remplace pas le PER dans tous les cas : si votre tranche
            d'imposition est élevée, comparez les deux avec{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">notre comparatif PER ou assurance-vie</a>, qui
            chiffre le résultat selon la TMI et l'horizon, ou avec{" "}
            <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon
            l'âge et la TMI</a>. Voir aussi{" "}
            <a href="/strategies/assurance-vie-retraite">la stratégie assurance-vie pour la
            retraite</a>.
          </p>

          <h2 id="fiscalite-2026">La fiscalité de l'assurance-vie en {E.maj}</h2>
          <p>
            L'assurance-vie ne se tarife pas selon le contrat mais selon l'ancienneté de ce dernier
            et le montant des primes versées. L'impôt ne porte que sur la part de gains comprise
            dans un retrait, jamais sur le capital versé.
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
            Exemple chiffré, personne seule : un rachat comprenant {euros(gainsEx)} de gains sur un
            contrat de plus de {dureeAv} ans donne {euros(psEx)} de prélèvements sociaux et{" "}
            {euros(irEx)} d'impôt sur le revenu (après abattement de{" "}
            {euros(FISCALITE.avAbattementAnnuelSeul)}), soit {euros(totalEx)} au total, environ{" "}
            {pct((totalEx / gainsEx) * 100)} des gains. Les prélèvements sociaux de {pct(psAv)} sont
            restés à ce niveau pour l'assurance-vie, alors que le taux est de{" "}
            {pct(FISCALITE.prelevementsSociaux.per)} pour le PER, le PEA et le compte-titres. Sur le
            fonds en euros, ils sont prélevés chaque année lors de l'inscription des intérêts ; sur
            les unités de compte, lors du rachat. Taux de l'assurance-vie vérifiés le{" "}
            {AV_RACHAT.maj} : ils peuvent changer à chaque loi de finances.
          </p>

          <h2 id="difference">Quelle est la différence entre l'assurance-vie, le PER, le PEA et le contrat de capitalisation ?</h2>
          <p>
            Les trois familles de contrats comparées plus haut sont des variantes d'un même produit.
            La question se pose aussi à l'étage au-dessus : l'assurance-vie est-elle la bonne
            enveloppe pour votre retraite, ou une autre ferait-elle mieux le travail ? Quatre
            enveloppes reviennent dans presque tous les dossiers. Elles ne diffèrent pas par les
            placements qu'elles contiennent, souvent proches, mais par cinq règles : le plafond, la
            disponibilité de l'argent, l'avantage fiscal à l'entrée, l'impôt à la sortie et le sort
            du capital au décès.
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
                  <td>À vérifier auprès de l'assureur selon le contrat et la date</td>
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
            Barèmes en vigueur en {HYPOTHESES_MAJ}, susceptibles de changer à chaque loi de finances.
            Le tableau simplifie volontairement : chaque case comporte des exceptions, qui se
            vérifient sur les fiches de service-public.gouv.fr ou avec un professionnel.
          </p>
          <p>
            Trois différences pèsent plus que les autres dans un projet de retraite. La première est
            la disponibilité : l'assurance-vie est la seule des trois grandes enveloppes de retraite
            qui laisse l'argent accessible sans condition et sans plafond. La deuxième est le moment
            où l'avantage fiscal intervient : le PER le donne à l'entrée et reprend une partie à la
            sortie, l'assurance-vie ne donne rien à l'entrée et allège la sortie. La troisième est le
            décès : l'assurance-vie se transmet à la personne de votre choix par la clause
            bénéficiaire, ce que ni le PEA ni le contrat de capitalisation ne permettent. Chaque
            comparaison a son guide détaillé :{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>, où le résultat
            est chiffré selon la tranche d'imposition, <a href="/guide/pea-ou-assurance-vie">PEA ou
            assurance-vie</a> pour la part investie en actions, et{" "}
            <a href="/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea">la fiscalité
            comparée du PER, de l'assurance-vie et du PEA</a> pour la sortie.
          </p>
          <p>
            Une variante mérite un mot : le contrat de capitalisation. Il fonctionne comme une
            assurance-vie pour les versements, les supports et les rachats, mais il n'y a ni assuré
            ni bénéficiaire. Il intéresse surtout ceux qui veulent donner le contrat de leur vivant,
            ou qui ont déjà versé beaucoup sur une assurance-vie après 70 ans. Pour un premier
            contrat destiné à la retraite, l'assurance-vie reste le point de départ habituel.
          </p>

          <h2 id="alternatives">Quelles sont les alternatives à l'assurance-vie pour préparer sa retraite ?</h2>
          <p>
            L'assurance-vie n'est pas toujours la bonne réponse, et elle est rarement la seule. Six
            autres solutions méritent d'être examinées avant de la retenir ; chacune a ses atouts
            et son prix.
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
            Dans la plupart des situations, la question est moins de choisir que de doser. Un cadre
            imposé à 30 % verse souvent d'abord sur un PER, dans la limite de ce qu'il accepte de
            bloquer, puis sur une assurance-vie pour tout ce qui doit rester disponible. Un épargnant
            peu imposé fait l'inverse. Les SCPI se logent aussi dans une assurance-vie, avec une
            fiscalité différente de la détention en direct : voir{" "}
            <a href="/guide/scpi-assurance-vie-ou-per">SCPI en assurance-vie ou en PER</a>. Pour une
            vue d'ensemble sans PER, voir{" "}
            <a href="/guide/completer-sa-retraite-sans-per">compléter sa retraite sans PER</a>, et
            pour l'arbitrage avec la pierre,{" "}
            <a href="/guide/immobilier-locatif-ou-assurance-vie">immobilier locatif ou
            assurance-vie</a>.
          </p>
          <h3>Dans quels cas vaut-il mieux ne pas souscrire d'assurance-vie ?</h3>
          <ul>
            <li><strong>Vous n'avez pas d'épargne de précaution.</strong> Un contrat ouvert avec de l'argent dont vous aurez besoin dans six mois vous obligera à racheter au mauvais moment. Les livrets passent d'abord.</li>
            <li><strong>Vous remboursez un crédit à la consommation.</strong> Aucun placement prudent ne rapporte, net de frais et d'impôt, ce que coûte ce type de crédit.</li>
            <li><strong>Vous aurez besoin de la somme dans moins de trois ans</strong> et vous envisagez des unités de compte. Le capital n'y est pas garanti, et l'horizon est trop court pour absorber une baisse.</li>
            <li><strong>Votre seul objectif est de réduire votre impôt cette année.</strong> L'assurance-vie n'offre aucune déduction à l'entrée ; c'est le rôle du PER.</li>
            <li><strong>Vous voulez un revenu garanti à vie et rien d'autre.</strong> Le rachat de trimestres ou une rente répondent plus directement à ce besoin, avec leurs propres contraintes.</li>
            <li><strong>On vous propose un contrat sans vous avoir interrogé</strong> sur vos revenus, votre patrimoine et votre horizon. Le problème n'est alors pas le produit, mais la manière dont il est vendu.</li>
          </ul>
          <p>
            Hors de ces cas, ouvrir un contrat tôt, même avec un petit versement, a un intérêt
            concret : l'ancienneté fiscale de {dureeAv} ans commence à courir.
          </p>

          <h2 id="checklist">Critères de choix : la checklist avant de souscrire</h2>
          <ol>
            <li><strong>Les frais sur versement</strong> : de {pct(FRAIS_TYPES.contratInternet.entree.min)} sur un contrat en ligne à {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.min)}–{pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.max)} sur un contrat bancaire, ordres de grandeur à vérifier.</li>
            <li><strong>Les frais de gestion annuels</strong> du contrat, sur le fonds en euros comme sur les unités de compte.</li>
            <li><strong>Les frais courants des supports</strong> : de {pct(FRAIS_TYPES.etf.fraisCourants.min)} à {pct(FRAIS_TYPES.etf.fraisCourants.max)} pour un ETF courant, contre {pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.min)} à {pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.max)} pour un fonds actions de gestion active classique.</li>
            <li><strong>L'univers de supports</strong> : fonds en euros, fonds obligataires, actions, immobilier ; diversité réelle ou simple catalogue de fonds « maison ».</li>
            <li><strong>Les conditions du fonds en euros</strong> : contraintes d'investissement en unités de compte, bonus conditionnels, historique de rendement (jamais une promesse).</li>
            <li><strong>La solidité de l'assureur</strong> : garantie des assurés à hauteur de {euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assuré et par assureur (FGAP), à vérifier.</li>
            <li><strong>La gestion pilotée</strong> : profil figé ou revu, surcoût de {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} à {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)} par an.</li>
            <li><strong>Les options de sortie</strong> : rachats programmés, rente, règles de transfert et de clause bénéficiaire.</li>
            <li><strong>Votre besoin d'accompagnement</strong> : qui répond en cas de question fiscale ou de baisse de marché ?</li>
          </ol>
          <p>
            Une étape de plus : lisez les conditions générales et la notice d'information du
            contrat avant de signer, et comparez le coût total sur la durée plutôt qu'un seul
            poste. Pour auditer un contrat déjà ouvert, voir{" "}
            <a href="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</a>.
          </p>

          <h2 id="erreurs">Les erreurs fréquentes</h2>
          <ul>
            <li><strong>Chercher un classement</strong> plutôt qu'un profil de contrat adapté : le classement ne connaît pas votre situation.</li>
            <li><strong>Négliger l'ancienneté</strong> : fermer un vieux contrat pour en ouvrir un nouveau fait repartir le compteur des {dureeAv} ans à zéro ; garder l'ancien en parallèle est souvent préférable.</li>
            <li><strong>Ne regarder que les frais de gestion</strong> et ignorer les frais des supports et les frais d'arbitrage.</li>
            <li><strong>Tout placer sur le fonds en euros</strong> par réflexe, sans lien avec l'horizon : le risque est alors celui de l'érosion par l'inflation, de l'ordre de {pct(RENDEMENTS.inflationLongTerme.moyen)} par an selon l'objectif de la BCE.</li>
            <li><strong>Oublier la clause bénéficiaire</strong> ou ne pas la mettre à jour après un changement familial.</li>
            <li><strong>Racheter sans calculer la part de gains</strong> : un rachat n'est pas imposé sur le capital versé, mais sur la part de gains qu'il contient.</li>
            <li><strong>Opposer systématiquement PER et assurance-vie</strong> alors que les deux se complètent : voir{" "}
              <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>.</li>
          </ul>

          <h2 id="solutions">Quelles sont les solutions du marché, et comment souscrire ?</h2>
          <p>
            Une fois la catégorie de contrat choisie, il reste à savoir à qui s'adresser, ce que
            cela coûtera vraiment et comment se déroule la souscription.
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
            Tout distributeur doit être inscrit au registre de l'ORIAS, que chacun peut consulter
            gratuitement sur orias.fr. Vous avez aussi le droit de savoir comment il est payé : la
            question se pose sans gêne dès le premier rendez-vous.
          </p>
          <h3>Combien coûte réellement une assurance-vie sur {dureeCout} ans ?</h3>
          <p>
            Prenons {euros(versementCout)} versés en une fois et laissés {dureeCout} ans sur des
            supports dynamiques. Supposons un rendement de {pct(brutCout)} par an avant tous frais,
            le même dans les trois cas. Cette hypothèse est fictive : elle sert uniquement à isoler
            l'effet des frais, et aucun rendement n'est garanti sur des unités de compte.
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
            Les frais retenus sont les milieux des fourchettes citées plus haut, révisées en{" "}
            {HYPOTHESES_MAJ}. Le tableau ne dit pas quel contrat rapportera le plus : il suppose des
            supports identiques, ce qui n'est jamais le cas en pratique, et il ne compte ni
            l'accompagnement reçu ni les erreurs évitées. Il montre une seule chose : un point de
            frais par an pèse plusieurs milliers d'euros sur {dureeCout} ans. Le détail poste par
            poste figure dans{" "}
            <a href="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</a>.
          </p>
          <h3>Quelles sont les étapes de la souscription ?</h3>
          <ol>
            <li><strong>Fixer l'objectif.</strong> Un montant, un horizon, la part qui doit rester disponible. Le <a href="/simulateur-retraite">simulateur retraite</a> donne un premier ordre de grandeur.</li>
            <li><strong>Comparer deux ou trois contrats</strong> sur pièces : conditions générales, liste des supports, document d'informations clés de chaque support, grille de frais complète.</li>
            <li><strong>Répondre au questionnaire du distributeur.</strong> Il porte sur vos revenus, votre patrimoine, vos connaissances financières et votre tolérance au risque. Ce n'est pas une formalité : la loi impose au distributeur de vérifier que le contrat vous convient, et ses recommandations en dépendent.</li>
            <li><strong>Rédiger la clause bénéficiaire.</strong> La clause type convient à beaucoup de familles, pas à toutes : voir <a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">comment rédiger la clause bénéficiaire</a>.</li>
            <li><strong>Signer et effectuer le premier versement.</strong> La date d'effet du contrat fait démarrer l'ancienneté fiscale.</li>
            <li><strong>Mettre en place des versements programmés</strong> si vous épargnez chaque mois, puis revoir l'allocation une fois par an et à chaque changement de situation.</li>
          </ol>
          <h3>Quels documents faut-il fournir, et dans quels délais ?</h3>
          <p>
            Le dossier comprend en général une pièce d'identité en cours de validité, un justificatif
            de domicile récent, un relevé d'identité bancaire à votre nom et une déclaration de
            résidence fiscale. Pour un versement important, l'assureur demande un justificatif de
            l'origine des fonds (acte de vente, relevé d'épargne, attestation notariée) : c'est une
            obligation de la lutte contre le blanchiment, pas une marque de défiance.
          </p>
          <p>
            La souscription en ligne se fait souvent en moins d'une heure, signature électronique
            comprise. Le contrat est ensuite enregistré par l'assureur en quelques jours à quelques
            semaines selon l'acteur et la complétude du dossier ; ce délai est un ordre de grandeur,
            à vous faire préciser. Le versement initial minimum des contrats grand public se situe
            couramment entre {euros(V3_AVA_OUVRIR.versementInitialOrdreGrandeur.min)} et{" "}
            {euros(V3_AVA_OUVRIR.versementInitialOrdreGrandeur.max)}. La démarche complète est
            décrite dans{" "}
            <a href="/guide/comment-ouvrir-une-assurance-vie-etapes">comment ouvrir une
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
            Si vous détenez déjà un contrat qui ne vous convient plus, ne le clôturez pas avant
            d'avoir lu{" "}
            <a href="/guide/transferer-assurance-vie-sans-perdre-anteriorite">comment transférer une
            assurance-vie sans perdre son antériorité</a>. Et si vous prévoyez de dépasser{" "}
            {euros(GARANTIES.fgapPlafondParAssureParAssureur)} chez un même assureur, la question de
            la répartition entre plusieurs compagnies se pose : voir{" "}
            <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">la garantie de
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
            Elle y est bien adaptée : pas de plafond de versement, accès à l'argent à tout moment,
            fiscalité allégée sur les gains après {dureeAv} ans et possibilité de sortie en rente ou
            en rachats programmés. Elle ne comporte pas de déduction fiscale à l'entrée, ce qui
            la distingue du PER.
          </p>
          <h3>Quelle assurance-vie pour la retraite à 40 ans, à 50 ans ou à 60 ans ?</h3>
          <p>
            Le critère n'est pas l'âge mais l'horizon et le besoin de liquidité : plus l'horizon est
            long, plus la place des supports dynamiques peut être importante ; plus la retraite est
            proche, plus la sécurisation compte. Voir{" "}
            <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge
            et la TMI</a>.
          </p>
          <h3>Combien faut-il verser par mois sur une assurance-vie pour sa retraite ?</h3>
          <p>
            Cela dépend de l'objectif de complément de revenu, de l'horizon et du rendement net
            retenu (non garanti). Notre guide{" "}
            <a href="/guide/combien-epargner-par-mois-pour-la-retraite-selon-age">combien épargner
            par mois pour la retraite</a> chiffre plusieurs hypothèses.
          </p>
          <h3>Comment sortir de son assurance-vie à la retraite : rente ou rachats ?</h3>
          <p>
            Les rachats gardent le capital disponible et transmissible, avec une fiscalité qui ne
            porte que sur les gains ; la rente garantit un revenu à vie mais fige le capital. Les deux
            ne sont pas exclusifs : on peut convertir une partie du contrat seulement. Voir{" "}
            <a href="/guide/assurance-vie-apres-8-ans-fiscalite-et-rente">l'assurance-vie après 8 ans</a>.
          </p>
          <h3>Assurance-vie ou PER : lequel choisir pour préparer sa retraite ?</h3>
          <p>
            Le PER est souvent plus intéressant si votre TMI est élevée et si vous pouvez bloquer
            l'argent ; l'assurance-vie convient mieux quand la souplesse ou la transmission comptent.
            Les deux sont fréquemment combinés : voir le{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">comparatif PER ou assurance-vie</a>.
          </p>
          <h3>Les prélèvements sociaux de l'assurance-vie ont-ils augmenté en 2026 ?</h3>
          <p>
            Pas pour l'assurance-vie : le taux de {pct(psAv)} a été maintenu, alors que celui du PER,
            du PEA et du compte-titres est passé à {pct(FISCALITE.prelevementsSociaux.per)} (LFSS
            2026, barème en vigueur en {HYPOTHESES_MAJ}) ; les taux peuvent changer à chaque loi de
            finances.
          </p>
          <h3>Peut-on changer de type de contrat en cours de route, par exemple passer d'un contrat bancaire à un contrat en ligne ?</h3>
          <p>
            Pas directement par un simple transfert : il n'existe pas, à ce jour, de portabilité totale
            entre deux contrats d'assurance-vie chez deux assureurs différents sans perdre l'antériorité
            fiscale. En pratique, on ouvre un nouveau contrat à côté de l'ancien et l'on redirige les
            futurs versements, plutôt que de clôturer le premier — sauf situation particulière à étudier
            au cas par cas.
          </p>
          <h3>Un contrat plus cher est-il toujours moins performant ?</h3>
          <p>
            Non, et c'est un point que les comparatifs focalisés sur les seuls frais affichés
            occultent : ce qui compte, c'est la performance nette de frais réellement délivrée dans la
            durée, pas le niveau de frais isolé. Il existe des contrats plus coûteux qui créent de la
            valeur après frais, notamment grâce à l'accompagnement qu'ils financent. Ce n'est
            toutefois pas la règle : un surcoût se vérifie plutôt qu'il ne se présume, en comparant
            le coût total et le service réellement rendu.
          </p>
          <h3>Faut-il se méfier d'un contrat qui affiche « 0 % de frais » partout ?</h3>
          <p>
            Il faut surtout comprendre où se loge le coût réel. Un contrat à frais d'entrée et de gestion
            nuls facture presque toujours autre chose : les frais courants des supports proposés, un
            écart de spread sur certaines transactions, ou simplement l'absence de tout service
            d'accompagnement. Ce n'est pas un défaut en soi, mais cela mérite d'être identifié avant de
            comparer deux offres sur le seul critère du « gratuit ».
          </p>
          <h3>La gestion pilotée est-elle réservée aux gros patrimoines ?</h3>
          <p>
            Non, elle est aujourd'hui accessible dès les premiers versements sur la plupart des
            contrats, bancaires comme en ligne. Ce qui varie avec le montant du patrimoine, c'est plutôt
            l'accès à une gestion conseillée personnalisée par un professionnel identifié, davantage
            qu'à la gestion pilotée standardisée elle-même.
          </p>
          <h3>Combien de temps l'argent reste-t-il bloqué sur une assurance-vie ?</h3>
          <p>
            Contrairement à une idée répandue, l'argent n'est jamais bloqué : un rachat (un retrait,
            partiel ou total) reste possible à tout moment, quel que soit le type de contrat. Le cap des
            huit ans, souvent confondu avec un blocage, ne conditionne que la fiscalité applicable aux
            gains retirés — pas leur disponibilité.
          </p>
          <h3>Peut-on avoir plusieurs assurances-vie de catégories différentes en même temps ?</h3>
          <p>
            Oui, sans aucune limite de nombre. Il est même courant de conserver un ancien contrat
            bancaire pour son antériorité fiscale tout en ouvrant un contrat en ligne ou conseillé pour
            les nouveaux versements — une pratique à évaluer selon votre situation plutôt qu'à appliquer
            par principe.
          </p>
          <h3>Un conseiller en gestion de patrimoine peut-il proposer n'importe quel contrat du marché ?</h3>
          <p>
            Cela dépend de son statut et des accords de distribution qu'il a mis en place. Un conseiller
            en investissement financier (CIF), statut réglementé par l'ORIAS, doit motiver ses
            recommandations par l'intérêt du client, mais son offre de contrats reste par nature limitée
            à ceux avec lesquels il a noué un partenariat de distribution — demander la liste des
            contrats accessibles fait partie des questions légitimes à poser avant de s'engager.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Revenons à la question de départ. Il n'existe pas de meilleure assurance-vie dans l'absolu,
            et se méfier de tout classement qui en désigne une devrait désormais être un réflexe : la
            bonne question n'est pas « quel contrat est le meilleur », mais « quel profil de contrat
            correspond à ma situation ». Un contrat bancaire traditionnel, un contrat en ligne en
            gestion libre, un contrat conseillé en gestion pilotée ou conseillée : chacun répond à un
            arbitrage différent entre coût, autonomie requise et accompagnement disponible, et aucun
            n'est structurellement supérieur aux deux autres.
          </p>
          <p>
            Ne pas trancher cette question a un coût, lui bien réel : rester par défaut sur un contrat
            mal adapté à son profil — trop cher pour qui pourrait gérer seul, ou trop isolé pour qui
            aurait besoin d'être accompagné — pèse chaque année sur le capital constitué, silencieusement,
            sans qu'aucun relevé annuel ne le signale explicitement. Pour comprendre comment ce
            phénomène se manifeste concrètement sur un contrat existant, notre guide{" "}
            <a href="/guide/pourquoi-votre-assurance-vie-rapporte-peu">pourquoi votre assurance-vie
            rapporte peu</a> et notre article{" "}
            <a href="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</a>{" "}
            prolongent utilement cette analyse, tout comme{" "}
            <a href="/guide/risques-assurance-vie">les risques d'une assurance-vie</a> à connaître avant
            d'arbitrer vers des supports plus dynamiques.
          </p>
          <p>
            Notre rôle n'est pas de vous orienter vers un contrat plutôt qu'un autre
            en fonction d'un partenariat commercial, mais d'appliquer cette grille de lecture à votre
            situation réelle — vos versements, votre horizon, votre besoin ou non d'accompagnement — pour
            déterminer quelle catégorie de contrat vous convient, et comment l'articuler avec le reste de
            votre stratégie retraite. C'est ce que nous faisons lors d'un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit</a> : vous venez avec votre contrat actuel,
            ou vos questions sur celui qu'on vous propose, et nous reprenons ensemble chaque critère de
            cet article, point par point. Pour situer l'assurance-vie parmi les autres solutions de{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a>, ou estimer
            l'effort d'épargne nécessaire avec le{" "}
            <a href="/simulateur-retraite">simulateur retraite</a>, ces pages complètent l'analyse.
            Rappel : sur les unités de compte, le capital n'est pas garanti et peut diminuer ; seul
            le fonds en euros bénéficie d'une garantie du capital par l'assureur.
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
        title="Quel type de contrat correspond vraiment à votre profil ?"
        button="Bilan retraite gratuit (15 min)"
        to="/bilan-retraite"
      />
    </>
  );
}
