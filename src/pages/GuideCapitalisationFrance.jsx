import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  EnBref,
  Sommaire,
  Reponse,
  Definition,
  ARetenir,
  PourQui,
  Tableau,
  FaqSection,
  Sources,
  LiensConnexes,
} from "../components/Contenu.jsx";
import {
  V5_FRANCE,
  V5_FRANCE_DETAIL,
  V5_LMNP_PS,
  V5_ANCIENS_PRODUITS,
  V5_SCENARIOS,
  V5_MAJ,
  FISCALITE,
  PER_PLAFOND,
  ENVELOPPES_NOV2026,
  V4_EPARGNE_SALARIALE,
  euros,
  pct,
} from "../components/hypotheses.js";
import { capitalConstitue, renteDepuisCapital } from "../lib/capitalisation-calculs.js";
import { pickSources } from "../lib/capitalisation-sources.js";
import { FAQ } from "../lib/capitalisation-faq/france.js";

// ---- Paramètres : tout vient de hypotheses.js ----
const F = V5_FRANCE;
const D = V5_FRANCE_DETAIL.cotisations2024MdEur;
const S = V5_SCENARIOS;
const PS = FISCALITE.prelevementsSociaux;
const fr = (n) => n.toLocaleString("fr-FR");
const md = (n) => `${fr(n)} Md€`;

// Exemple composite : versement mensuel de référence, 25 ans, trois scénarios réels.
const VERSEMENT = S.versementMensuelRef;
const DUREE = S.ageDepart - 40; // départ à 65 ans, début à 40 ans
const TMI = FISCALITE.tmiOptions[2]; // 30 %
const arr = (n) => Math.round(n / 100) * 100;
const scenarios = ["defavorable", "median", "favorable"].map((k) => {
  const r = S[k].rendementReelPct;
  const capital = capitalConstitue(VERSEMENT, r, DUREE);
  const rente = renteDepuisCapital(capital, r, S.dureeRetraiteAnnees);
  return { nom: S[k].libelle, r, capital, rente };
});
const totalVerse = VERSEMENT * 12 * DUREE;
const effortNetPer = VERSEMENT * (1 - TMI / 100);
const pfuTotal = FISCALITE.pfuIR + PS.cto;

const SOMMAIRE = [
  ["existe", "La retraite par capitalisation existe-t-elle en France ?"],
  ["poids", "Quel poids pèse-t-elle dans les retraites ?"],
  ["per", "Que sont le PER et les anciens contrats ?"],
  ["salariale", "Épargne salariale et RAFP : de quoi s'agit-il ?"],
  ["autres", "Assurance-vie, PEA, compte-titres, immobilier : et pour la retraite ?"],
  ["frr", "Le FRR est-il un fonds de pension ?"],
  ["tableau", "Tableau comparatif des placements"],
  ["qui", "Qui a une retraite par capitalisation ?"],
  ["choisir", "Choisir en quatre questions"],
  ["exemple", `Que donnent ${VERSEMENT} € par mois pendant ${DUREE} ans ?`],
  ["erreurs", "Les erreurs à éviter"],
  ["incertitudes", "Ce que nous ne savons pas"],
  ["faq", "Questions fréquentes"],
  ["synthese", "Notre avis"],
  ["aller-plus-loin", "Pour aller plus loin"],
  ["sources", "Sources officielles"],
];

export default function GuideCapitalisationFrance() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Retraite par capitalisation · France</span>
          <h1>Retraite par capitalisation en France : quelles enveloppes ?</h1>
          <p className="sub">
            PER, épargne salariale, RAFP, assurance-vie, PEA, immobilier : ce qui existe, à quoi
            chacun sert et où sont ses limites. Publié le {V5_MAJ} · mis à jour le {V5_MAJ}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <EnBref>
            la retraite par capitalisation existe en France, mais elle est le plus souvent
            facultative et pèse peu. Selon la DREES (édition 2026), les dispositifs supplémentaires,
            tous par capitalisation, représentent environ {F.partCotisationsSupplementairesPct} % des
            cotisations retraite ({md(F.cotisationsSupplementairesMdEur2024)}) et environ{" "}
            {F.partPrestationsSupplementairesPct} % des prestations ({md(F.prestationsSupplementairesMdEur2024)})
            en 2024. Selon la DG Trésor, les PER cumulaient {md(F.perEncoursMdEur)} d'encours fin 2025
            pour {fr(F.perTitulairesMillions)} millions de titulaires. Le RAFP, créé en {F.rafpCreation},
            est le principal régime obligatoire par capitalisation. Pour choisir un placement, regardez
            votre tranche d'imposition, votre horizon et le moment où vous aurez besoin de l'argent.
          </EnBref>

          <p>
            Nous suivrons un exemple fictif : Claire, 40 ans, salariée. Elle entend parler de « retraite
            par capitalisation » à la radio et se demande si elle en a déjà une sans le savoir, et si
            elle devrait ouvrir un PER, une assurance-vie ou un PEA. Pour la définition générale et la
            comparaison avec la répartition, lisez d'abord le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>{" "}
            et la page{" "}
            <a href="/guide/capitalisation-ou-repartition-differences-risques">capitalisation ou répartition</a>.
            Ici, nous parlons seulement de ce qui existe en France.
          </p>

          <Sommaire items={SOMMAIRE} />

          <h2 id="existe">La retraite par capitalisation existe-t-elle en France ?</h2>
          <Reponse>
            Oui. Elle n'est obligatoire que pour un public précis, les agents de la fonction
            publique, via le RAFP créé en {F.rafpCreation}. Pour tous les autres, elle est facultative
            et s'ajoute aux régimes de base et complémentaires, financés par répartition. Elle passe
            alors par le PER, l'épargne salariale et, au sens large, l'assurance-vie ou le PEA.
          </Reponse>
          <Definition terme="Retraite par capitalisation">
            mécanisme dans lequel chaque épargnant constitue, par ses versements et leurs
            rendements, un capital (ou des droits individuels) qui financera sa propre retraite.
            Elle s'oppose à la retraite par répartition, où les cotisations des actifs financent
            les pensions versées la même année.
          </Definition>
          <p>
            La pension de la plupart des retraités français vient de la répartition : régime général,
            régimes de la fonction publique, régimes des indépendants, retraites complémentaires comme
            l'Agirc-Arrco. Selon la DREES, les régimes obligatoires fonctionnent ainsi, à de rares
            exceptions près, dont le RAFP. Les dispositifs supplémentaires, eux, fonctionnent
            uniquement par capitalisation. Ils sont facultatifs, sauf certains contrats d'entreprise
            imposés à une catégorie de salariés (voir la partie sur le PER obligatoire).
          </p>
          <p>
            Ce complément existe donc déjà, à petite échelle. Vous y avez accès ou non selon votre
            statut, votre employeur et ce que vous pouvez mettre de côté. Quand le débat public
            revient sur la capitalisation, il porte sur la place à lui donner et sur son caractère
            obligatoire. Nous ne prenons pas parti sur ce point.
          </p>

          <h2 id="poids">Quel poids pèse-t-elle dans les retraites ?</h2>
          <Reponse>
            Selon la DREES (édition 2026, données 2024), les dispositifs de retraite supplémentaire
            ont reçu {md(F.cotisationsSupplementairesMdEur2024)} de cotisations, soit environ{" "}
            {F.partCotisationsSupplementairesPct} % de l'ensemble, et versé {md(F.prestationsSupplementairesMdEur2024)}{" "}
            de prestations, soit environ {F.partPrestationsSupplementairesPct} %. La répartition
            finance donc presque tout le reste.
          </Reponse>
          <p>
            Pourquoi la part des prestations est-elle plus faible que celle des cotisations ? Parce
            que beaucoup de contrats sont récents : on y verse aujourd'hui de l'argent qui sera
            surtout touché plus tard. L'écart ne signifie pas que la capitalisation « rapporte
            moins ». Ces pourcentages décrivent l'ensemble du système ; pour une personne donnée,
            tout dépend de ce qu'elle a épargné.
          </p>
          <Tableau
            legende="Cotisations 2024 aux dispositifs de retraite supplémentaire, en milliards d'euros (DREES, édition 2026, principaux dispositifs, ordres de grandeur arrondis : la somme peut différer du total de 21,4 Md€)"
            colonnes={["Dispositif", "Cotisations 2024", "Remarque"]}
            lignes={[
              ["PER individuel", md(D.perIndividuel), "Souscrit à titre personnel"],
              ["PER d'entreprise collectif et Perco", md(D.perCollectifEtPerco), "Épargne salariale, versements de l'employeur inclus"],
              ["PER obligatoire et contrats art. 82/83", md(D.perObligatoireEtArt82et83), "Réservé à des catégories de salariés"],
              ["PERP", md(D.perp), "Contrats anciens, non commercialisés depuis le " + V5_ANCIENS_PRODUITS.finCommercialisation],
              ["Contrats Madelin", md(D.madelin), "Contrats anciens des indépendants, non commercialisés depuis le " + V5_ANCIENS_PRODUITS.finCommercialisation],
              ["Contrats « article 39 » (prestations définies)", md(D.art39), "Régimes d'entreprise à prestations définies"],
            ]}
          />
          <p>
            Le tableau montre où va l'argent versé en une année. Il ne dit rien de la performance ni
            de la qualité des contrats, et on ne peut pas en déduire l'épargne moyenne d'un ménage.
          </p>

          <h2 id="per">Que sont le PER et les anciens contrats retraite ?</h2>
          <Reponse>
            Le plan d'épargne retraite (PER), créé par la loi PACTE et commercialisé depuis le{" "}
            {F.perDateCommercialisation}, remplace les anciens produits d'épargne retraite, dont la
            commercialisation a cessé le {V5_ANCIENS_PRODUITS.finCommercialisation}. Il comprend trois compartiments : individuel, collectif et
            obligatoire. Fin 2025, il cumulait {md(F.perEncoursMdEur)} d'encours (DG Trésor).
          </Reponse>
          <Definition terme="PER (plan d'épargne retraite)">
            produit d'épargne retraite à capitalisation, ouvert à tous, dont les sommes sont en
            principe bloquées jusqu'à la retraite, sauf cas de déblocage anticipé prévus par la loi
            (par exemple l'achat de la résidence principale pour les versements volontaires).
          </Definition>
          <p>
            Selon la DG Trésor (5 juin 2026), l'encours se répartit à fin 2025 en {md(F.perIndividuelMdEur)} pour
            les PER individuels, {md(F.perCollectifMdEur)} pour les PER collectifs et{" "}
            {md(F.perObligatoireMdEur)} pour les PER obligatoires, pour{" "}
            {fr(F.perTitulairesMillions)} millions de titulaires. Parmi eux, certains n'y versent
            presque rien. Attention aussi aux articles qui citent les seuls PER d'assurance : leur
            périmètre est plus étroit, et les chiffres diffèrent.
          </p>
          <h3>Ce que permet le PER individuel</h3>
          <p>
            Les versements volontaires peuvent être déduits du revenu imposable, dans la limite d'un
            plafond lié à vos revenus d'activité : {PER_PLAFOND.tauxRevenusActivite} % des revenus de
            l'année précédente, retenus dans la limite de {PER_PLAFOND.multiplePassMaximum} fois le
            plafond de la sécurité sociale (voir le guide sur le{" "}
            <a href="/guide/plafond-per-versement-avant-31-decembre-2026">plafond PER 2026</a>). Plus
            votre tranche marginale d'imposition est haute, plus la déduction vaut cher. En échange,
            l'épargne est bloquée et la sortie est imposée, selon des règles détaillées dans le guide
            sur la{" "}
            <a href="/guide/fiscalite-sortie-per">fiscalité de la sortie du PER</a>.
          </p>
          <h3>Et les anciens contrats (PERP, Madelin, contrats des agents publics) ?</h3>
          <p>
            Le PERP et les contrats Madelin ne sont plus commercialisés depuis le{" "}
            {V5_ANCIENS_PRODUITS.finCommercialisation} (réforme issue de la loi PACTE) ; les contrats déjà ouverts sont
            maintenus et peuvent être transférés vers un PER. Il existe aussi des contrats facultatifs
            réservés aux agents publics, devenus des PER individuels. La DREES chiffre les cotisations 2024 des anciens contrats (voir le tableau
            plus haut). Transfert, frais, sortie : les règles varient d'un contrat à l'autre. Relisez
            le vôtre et interrogez l'organisme qui le gère. Si vous êtes indépendant, voyez aussi{" "}
            <a href="/guide/retraite-independants-per-ou-madelin">PER ou Madelin</a>.
          </p>
          <p>
            Vous hésitez à en ouvrir un ? Deux guides peuvent vous aider :{" "}
            <a href="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</a> et{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>.
          </p>

          <h2 id="salariale">Épargne salariale et RAFP : de quoi s'agit-il ?</h2>
          <Reponse>
            L'épargne salariale (PEE, PER collectif) place des sommes issues de l'entreprise :
            intéressement, participation, abondement. Le RAFP est un régime obligatoire par
            capitalisation pour les agents publics. Dans les deux cas, vous choisissez peu ou pas du
            tout comment l'argent est investi, et la disponibilité obéit à d'autres règles que celles
            du PER individuel.
          </Reponse>
          <h3>Épargne salariale</h3>
          <p>
            Le plan d'épargne entreprise (PEE) bloque en principe chaque versement pendant{" "}
            {V4_EPARGNE_SALARIALE.delaiBlocagePeeAnnees} ans, avec des cas de déblocage anticipé ;
            le PER collectif bloque l'épargne jusqu'à la retraite, sauf exceptions. Si votre
            employeur complète vos versements (l'abondement), regardez de ce côté avant d'épargner
            ailleurs. Pour récupérer l'argent au moment du départ, voyez le guide sur{" "}
            <a href="/guide/debloquer-pee-perco-depart-retraite">le déblocage du PEE et du Perco</a>.
          </p>
          <h3>Le RAFP, obligatoire pour les fonctionnaires</h3>
          <p>
            Le régime de retraite additionnel de la fonction publique (RAFP, géré par l'ERAFP) est,
            selon son rapport annuel 2025, un régime par capitalisation obligatoire et collectif
            créé en {F.rafpCreation}. Il compte {fr(F.rafpAgentsCotisantsMillions)} millions d'agents
            ayant cotisé et un actif net de {md(F.rafpActifNetMdEur)} en valeur économique au 31
            décembre 2025. Son rendement annualisé depuis la création est de{" "}
            {fr(F.rafpRendementAnnualiseDepuisCreationPct)} % selon le même rapport, une
            performance passée qui ne préjuge pas des résultats futurs.
            La prestation est versée en rente à partir d'un certain nombre de points acquis, et en
            capital en dessous de ce seuil (règle fixée par décret).
            Sur ce que le RAFP change à la retraite d'un fonctionnaire, voir{" "}
            <a href="/guide/retraite-fonctionnaires-completer">compléter la retraite d'un fonctionnaire</a>{" "}
            et la page consacrée aux{" "}
            <a href="/guide/capitalisation-retraite-fonctionnaires-independants-cadres">fonctionnaires, indépendants et cadres</a>.
          </p>

          <h2 id="autres">Assurance-vie, PEA, compte-titres, immobilier : et pour la retraite ?</h2>
          <Reponse>
            Aucun de ces placements n'est légalement réservé à la retraite, mais beaucoup d'épargnants
            les utilisent dans ce but. À la différence du PER, ils ne bloquent pas l'argent jusqu'au
            départ. Ils n'ouvrent pas non plus droit à une déduction d'impôt au moment du versement.
            C'est vous qui décidez de les consacrer à votre retraite.
          </Reponse>
          <h3>Assurance-vie</h3>
          <p>
            L'assurance-vie reste disponible à tout moment (par rachat), avec une fiscalité
            allégée sur les gains après 8 ans : taux réduit de {pct(FISCALITE.avTauxReduitApres8Ans)} pour
            l'impôt sur le revenu (sur les contrats éligibles), abattement annuel de{" "}
            {euros(FISCALITE.avAbattementAnnuelSeul)} pour une personne seule ({euros(FISCALITE.avAbattementAnnuelCouple)}{" "}
            pour un couple soumis à imposition commune), et prélèvements sociaux de {pct(PS.assuranceVie)}.
            Elle sert aussi à transmettre. Ses défauts : des frais parfois élevés, un choix de fonds
            très inégal d'un contrat à l'autre et aucune déduction au versement. Voir{" "}
            <a href="/guide/risques-assurance-vie">les risques de l'assurance-vie</a> et{" "}
            <a href="/guide/assurance-vie-apres-8-ans-fiscalite-et-rente">la fiscalité après 8 ans</a>.
          </p>
          <h3>PEA et compte-titres</h3>
          <p>
            Le PEA est plafonné à {euros(ENVELOPPES_NOV2026.peaPlafondVersements)} de versements. Après{" "}
            {FISCALITE.peaExonerationIRApres} ans, les gains sont exonérés d'impôt sur le revenu, mais
            soumis aux prélèvements sociaux de {pct(PS.pea)}. Il est investi en actions et
            fonds éligibles, et peut donc baisser fortement avec les marchés. Le compte-titres ordinaire
            n'a pas de plafond ; ses gains supportent, selon les règles du prélèvement forfaitaire,
            environ {pct(pfuTotal)} au total ({pct(FISCALITE.pfuIR)} d'impôt et {pct(PS.cto)} de
            prélèvements sociaux), sauf option pour le barème. Voir{" "}
            <a href="/guide/pea-ou-per-pour-la-retraite">PEA ou PER pour la retraite</a> et{" "}
            <a href="/guide/pea-ou-assurance-vie">PEA ou assurance-vie</a>.
          </p>
          <h3>Immobilier (SCPI, LMNP)</h3>
          <p>
            L'immobilier locatif, en direct ou par des parts de SCPI, sert surtout à obtenir des
            revenus complémentaires. Vous misez sur un bien ou un marché, la revente peut être lente,
            et les loyers sont imposés comme revenus fonciers (SCPI, location nue) ou comme BIC
            (location meublée). Nos guides sur le sujet :{" "}
            <a href="/guide/immobilier-et-retraite-guide-complet">immobilier et retraite</a>,{" "}
            <a href="/guide/scpi-preparer-sa-retraite">SCPI et retraite</a> et{" "}
            <a href="/guide/lmnp-ou-locatif-nu">LMNP ou location nue</a>. Pour comparer des placements
            immobiliers, vous pouvez consulter un site partenaire du réseau,{" "}
            <a href="https://immobilierpassif.com" target="_blank" rel="noopener noreferrer">immobilierpassif.com</a>{" "}
            et, sur les SCPI, un autre site partenaire du réseau,{" "}
            <a href="https://scpirentable.fr" target="_blank" rel="noopener noreferrer">scpirentable.fr</a>.
            Ces liens ne constituent ni un classement ni une recommandation de produit.
          </p>

          <h2 id="frr">Le FRR est-il un fonds de pension ?</h2>
          <Reponse>
            Non. Le fonds de réserve pour les retraites (FRR) est une réserve publique collective :
            personne n'y détient de compte et on ne peut pas y souscrire. Selon son rapport annuel
            2025, son actif net était de {md(F.frrActifNetMdEur)} fin 2025. Il ne verse pas de
            pensions directement.
          </Reponse>
          <p>
            La confusion est fréquente, car le FRR investit sur les marchés et apparaît parfois dans
            les articles sur les fonds de pension. Un fonds de pension, au sens habituel, gère
            l'épargne de salariés ou d'adhérents pour leur verser une rente ou un capital. Le FRR
            est un outil de l'État, et ses versements sont fixés par la loi. L'OCDE compte d'ailleurs
            séparément les actifs des prestataires de retraite et les réserves publiques (voir notre
            page sur les{" "}
            <a href="/guide/retraite-par-capitalisation-pays-etrangers-enseignements">pays étrangers</a>).
          </p>

          <h2 id="tableau">Tableau comparatif des placements</h2>
          <Reponse>
            Trois points séparent surtout ces placements : la déduction au versement, que seuls le PER
            et l'épargne d'entreprise peuvent offrir, la durée de blocage et l'impôt à la sortie. Le
            tableau y ajoute l'objectif, le mode de sortie et les limites. Les règles complètes
            figurent dans nos guides détaillés et dans les fiches officielles.
          </Reponse>
          <Tableau
            legende="Les placements utilisables pour la retraite en France (règles en vigueur en décembre 2026)"
            colonnes={["Placement", "Objectif", "Déduction à l'entrée", "Blocage", "Sortie", "Fiscalité (une ligne)", "Limites"]}
            lignes={[
              ["PER individuel", "Retraite", "Oui, dans le plafond", "Jusqu'à la retraite (exceptions légales)", "Rente ou capital, selon le compartiment", "Versements déduits : barème à la sortie ; gains en capital : PFU " + pct(FISCALITE.pfuIR) + " + PS " + pct(PS.per) + " ; rente : régime des pensions si versements déduits", "Épargne indisponible ; effet dépendant de votre TMI"],
              ["Épargne salariale (PEE, PER collectif)", "Épargne d'entreprise", "Intéressement, participation et abondement exonérés d'impôt sur le revenu ; versements volontaires sur PER collectif déductibles (plafond PER)", "PEE : " + V4_EPARGNE_SALARIALE.delaiBlocagePeeAnnees + " ans ; PER collectif : retraite", "Capital ou rente", "Gains soumis aux prélèvements sociaux (" + pct(V4_EPARGNE_SALARIALE.psGainsPct) + ")", "Choix de supports limité, dépend de l'employeur"],
              ["RAFP (fonctionnaires)", "Retraite additionnelle", "Cotisation obligatoire", "Jusqu'à la retraite", "Rente, ou capital sous un seuil de points", "Régime obligatoire : règles propres", "Pas de choix ; montant modeste selon les primes"],
              ["Anciens contrats (PERP, Madelin, autres)", "Retraite", "Selon le contrat", "Selon le contrat", "Selon le contrat", "Selon le contrat", "Règles variables : se référer au contrat"],
              ["Assurance-vie", "Épargne polyvalente, transmission", "Non", "Aucun (rachats possibles)", "Rachats ou rente viagère", "Après 8 ans : " + pct(FISCALITE.avTauxReduitApres8Ans) + " d'IR (cas éligibles), abattement ; PS " + pct(PS.assuranceVie), "Frais, offre variable, risque en unités de compte"],
              ["PEA", "Actions à long terme", "Non", "Retrait avant " + FISCALITE.peaExonerationIRApres + " ans : clôture (exceptions)", "Capital ou rente", "Après " + FISCALITE.peaExonerationIRApres + " ans : IR exonéré, PS " + pct(PS.pea), "Plafond de versements, actions uniquement"],
              ["Compte-titres ordinaire", "Épargne libre", "Non", "Aucun", "Cession à tout moment", "PFU environ " + pct(pfuTotal) + " sur les gains", "Pas d'avantage fiscal spécifique"],
              ["Immobilier (SCPI, LMNP)", "Revenus complémentaires", "Non (cas particuliers)", "Faible liquidité", "Revenus ou revente", "Revenus fonciers : PS " + pct(V5_LMNP_PS.revenusFonciersPct) + " ; BIC en LMNP : PS " + pct(V5_LMNP_PS.lmnpBicPct) + " ; plus-values immobilières : PS " + pct(PS.immobilier), "Concentration, liquidité, frais d'entrée"],
            ]}
          />
          <p>
            La fiscalité tient ici en une ligne. Dans les faits, elle varie avec l'ancienneté du
            contrat, votre tranche d'imposition et l'option choisie, et elle peut évoluer (voir notre
            page sur la{" "}
            <a href="/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea">fiscalité de chaque placement</a>).
            Aucun placement ne gagne sur toutes les lignes. Le guide{" "}
            <a href="/guide/meilleure-enveloppe-retraite">meilleure enveloppe pour la retraite</a> les
            compare profil par profil.
          </p>

          <h2 id="qui">Qui a une retraite par capitalisation ?</h2>
          <Reponse>
            Les agents publics, de façon obligatoire via le RAFP, et les salariés dont l'entreprise
            propose un PER collectif ou obligatoire. Tous les autres, indépendants, salariés ou
            retraités, n'en ont une que s'ils épargnent eux-mêmes. L'accès est donc très inégal selon
            le statut et la capacité d'épargne.
          </Reponse>
          <Tableau
            legende="Profils et dispositifs de capitalisation les plus fréquents (liste non exhaustive)"
            colonnes={["Profil", "Dispositif possible", "Obligatoire ?", "À savoir"]}
            lignes={[
              ["Fonctionnaire", "RAFP ; PER individuel", "RAFP : oui", "La part de primes détermine la base de cotisation du RAFP"],
              ["Salarié du privé", "Épargne salariale, PER collectif ou obligatoire, PER individuel", "Selon l'entreprise", "Vérifier les accords d'entreprise et l'abondement"],
              ["Indépendant", "PER individuel, anciens contrats Madelin", "Non", "Régimes obligatoires propres (base, complémentaire), mais pas d'abondement d'entreprise : l'épargne supplémentaire dépend de vous"],
              ["Épargnant sans statut particulier", "Assurance-vie, PEA, compte-titres, PER", "Non", "Aucune obligation, aucune aide automatique"],
              ["Retraité", "Contrats existants ; placement du capital", "Non", "Le capital accumulé finance une partie de la retraite, avec risque de longévité"],
            ]}
          />
          <p>
            Claire, salariée du privé, a donc peut-être déjà un PER d'entreprise : ses accords
            d'entreprise le disent. Quant aux {fr(F.perTitulairesMillions)} millions de titulaires de PER,
            leur nombre ne dit rien du montant épargné par chacun. Les cadres trouveront le calcul de
            leur complémentaire dans{" "}
            <a href="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">l'Agirc-Arrco des cadres</a>.
            Avant de chercher un complément, vous pouvez{" "}
            <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">estimer votre pension et votre taux de remplacement</a>.
          </p>

          <h2 id="choisir">Choisir en quatre questions</h2>
          <Reponse>
            Commencez par la disponibilité : si l'argent peut vous servir avant la retraite, écartez
            le PER ou n'y mettez qu'une partie. Regardez ensuite votre tranche d'imposition, puis
            votre horizon et votre tolérance aux baisses. Enfin, demandez-vous si vous préférerez une
            rente ou un capital à la sortie.
          </Reponse>
          <ol>
            <li>
              <strong>Avez-vous besoin de disponibilité ?</strong> Si l'épargne peut servir avant la
              retraite, pour un projet ou un imprévu, l'assurance-vie ou le PEA après quelques
              années limitent le risque d'être bloqué. Si elle est strictement destinée à la
              retraite, le blocage du PER gêne moins, mais les cas de déblocage anticipé restent
              limités.
            </li>
            <li>
              <strong>Quelle est votre tranche marginale d'imposition ?</strong> Le PER est le plus
              intéressant quand la tranche est haute pendant les versements et plus basse à la
              sortie. Si la vôtre est faible ou nulle, vous y gagnez peu. Voir{" "}
              <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge et la tranche</a>.
            </li>
            <li>
              <strong>Quel horizon, quelle tolérance au risque ?</strong> Plus l'échéance est
              lointaine, plus vous pouvez envisager d'investir en actions, en acceptant de voir
              votre épargne baisser certaines années. Si elle est proche, restez prudent. Voir la
              page sur les{" "}
              <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">risques de la capitalisation</a>.
            </li>
            <li>
              <strong>Rente ou capital à la sortie ?</strong> La rente est versée à vie, mais son
              montant est figé. Avec un capital, vous gardez la main et le risque de l'épuiser. Selon
              le placement, les deux peuvent se combiner.
            </li>
          </ol>
          <PourQui
            pour={[
              "Vous voulez compléter votre pension et pouvez laisser cette épargne de côté jusqu'à la retraite",
              "Votre tranche d'imposition rend la déduction du PER intéressante",
              "Vous avez plusieurs années devant vous et pouvez supporter des baisses temporaires",
            ]}
            pasPour={[
              "Vous n'avez pas encore d'épargne de précaution suffisante : commencez par là",
              "Vous ne supporteriez pas une perte en capital, même temporaire",
              "Vous êtes non imposable ou faiblement imposé : la déduction du PER vous apporte peu",
            ]}
          />
          <p>
            Une fois le choix fait, suivez le{" "}
            <a href="/guide/construire-sa-retraite-par-capitalisation-plan-pas-a-pas">plan pas à pas</a>. Pour
            savoir quel montant viser, voyez la page{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">combien capitaliser</a>.
          </p>

          <h2 id="exemple">Que donnent {VERSEMENT} € par mois pendant {DUREE} ans ?</h2>
          <Reponse>
            Dans l'exemple de Claire, {VERSEMENT} € par mois de 40 à {S.ageDepart} ans
            représentent {euros(totalVerse)} versés. Selon le rendement réel retenu (0, 2 ou 4 % par
            an, hors inflation et net de frais), le capital serait d'environ {euros(arr(scenarios[0].capital))},{" "}
            {euros(arr(scenarios[1].capital))} ou {euros(arr(scenarios[2].capital))} en euros constants.
          </Reponse>
          <div className="note">
            <p>
              Hypothèses de cet exemple fictif : versement mensuel de{" "}
              {VERSEMENT} € pendant {DUREE} ans (de 40 ans à {S.ageDepart} ans) ; rendements réels
              annuels nets de frais et d'inflation de {S.defavorable.rendementReelPct} %,{" "}
              {S.median.rendementReelPct} % et {S.favorable.rendementReelPct} % ; montants en euros
              constants ; décaissement du capital sur {S.dureeRetraiteAnnees} ans. Aucune fiscalité
              à la sortie n'est déduite, et aucun scénario n'est une prévision ni une promesse.
            </p>
          </div>
          <Tableau
            legende="Capital constitué et retrait mensuel possible, trois scénarios (euros constants, avant fiscalité de sortie ; capital épuisé à l'issue de la période de retrait)"
            colonnes={["Scénario", "Rendement réel annuel", "Capital à " + S.ageDepart + " ans", "Retrait mensuel possible pendant " + S.dureeRetraiteAnnees + " ans (capital épuisé ensuite)"]}
            lignes={scenarios.map((s) => [s.nom, pct(s.r), euros(arr(s.capital)), euros(s.rente)])}
          />
          <p>
            La même épargne donne {euros(scenarios[0].rente)} par mois dans le scénario défavorable et{" "}
            {euros(scenarios[2].rente)} dans le scénario favorable. L'écart est considérable, et 0 % réel
            n'est pas un plancher : si le rendement réel est négatif, le capital vaudra moins, en
            pouvoir d'achat, que les sommes versées. Ces montants s'ajoutent à la pension de la
            répartition. Pour refaire le calcul avec vos chiffres, utilisez le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>.
          </p>
          <p>
            Et avec un PER ? Si ces {VERSEMENT} € étaient entièrement déductibles et que Claire était
            imposée dans la tranche à {pct(TMI)}, son effort réel tomberait à environ{" "}
            {euros(effortNetPer)} par mois après économie d'impôt. En contrepartie, le capital serait
            imposé à la sortie selon les règles en vigueur. Elle y gagne surtout si sa tranche est
            plus basse à la retraite, et si son plafond lui permet de déduire
            ({PER_PLAFOND.tauxRevenusActivite} % des revenus, dans la limite du plafond).
          </p>
          <ARetenir
            points={[
              "En France, la capitalisation est surtout facultative ; le principal régime obligatoire est le RAFP des agents publics.",
              "Selon la DREES, elle pèse environ " + F.partCotisationsSupplementairesPct + " % des cotisations et " + F.partPrestationsSupplementairesPct + " % des prestations en 2024.",
              "Le PER (" + md(F.perEncoursMdEur) + " d'encours, " + fr(F.perTitulairesMillions) + " M de titulaires) est conçu pour la retraite ; l'assurance-vie, le PEA et le compte-titres servent à toutes sortes de projets.",
              "Le FRR n'est pas un fonds individuel ; l'Agirc-Arrco reste un régime par répartition.",
              "Pour choisir : besoin de disponibilité, tranche d'imposition, horizon, puis mode de sortie.",
            ]}
          />

          <h2 id="erreurs">Les erreurs à éviter</h2>
          <Reponse>
            La plus coûteuse est souvent d'ouvrir un PER pour la seule déduction, sans penser à
            l'impôt de sortie ni à l'argent dont on aura besoin avant. Viennent ensuite les frais
            qu'on ne regarde pas, les contrats qui s'accumulent sans suivi et la confusion entre
            épargne retraite et pension obligatoire.
          </Reponse>
          <ul>
            <li>
              <strong>Croire que la capitalisation remplace la pension.</strong> Pour la plupart des
              Français, la pension de répartition reste la principale ressource, et l'épargne s'y ajoute.
            </li>
            <li>
              <strong>Négliger les frais.</strong> Un écart de frais annuels, répété pendant des
              décennies, réduit sensiblement le capital final. Voir{" "}
              <a href="/guide/combien-coute-un-per">combien coûte un PER</a> et{" "}
              <a href="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</a>.
            </li>
            <li>
              <strong>Bloquer trop d'épargne.</strong> Sans réserve de précaution, un déblocage forcé
              peut coûter cher fiscalement.
            </li>
            <li>
              <strong>Oublier la sortie.</strong> Le choix entre capital et rente change l'impôt à
              payer : il se prépare plusieurs années avant le départ.
            </li>
            <li>
              <strong>Confondre FRR, régimes obligatoires et épargne personnelle.</strong> Chacun obéit
              à des règles différentes.
            </li>
            <li>
              <strong>Disperser les contrats.</strong> Plusieurs petits contrats multiplient frais et
              formalités.
            </li>
          </ul>
          <p>Avant de souscrire, prenez le temps de faire ceci :</p>
          <ol>
            <li>Vérifier votre projection de pension sur le portail officiel et la carrière déclarée.</li>
            <li>Constituer une épargne de précaution disponible.</li>
            <li>Lister les dispositifs de votre employeur (abondement, PER collectif).</li>
            <li>Comparer frais, supports et conditions de sortie, par écrit.</li>
            <li>Définir l'horizon, le niveau de risque acceptable et le mode de sortie envisagé.</li>
          </ol>

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <Reponse>
            Personne ne connaît les rendements futurs, ni les règles fiscales qui s'appliqueront le
            jour de votre départ. Le PER, l'assurance-vie et le PEA peuvent aussi changer de
            conditions d'accès, et une réforme de la capitalisation reste possible. Les chiffres de
            cette page datent de décembre 2026 et peuvent évoluer.
          </Reponse>
          <p>
            Les statistiques citées décrivent le passé récent, et toutes ne mesurent pas la même chose
            (titulaires, encours, cotisations). La fiscalité du PER, de l'assurance-vie et du PEA a
            déjà changé par le passé. Si vous épargnez pour vingt ans, comptez avec ce risque. Quant
            aux projets de texte sur la capitalisation, nous n'en citons aucun que nous n'ayons pu
            lire dans une source officielle.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre avis</h2>
          <p>
            La capitalisation pèse peu dans les retraites françaises, mais elle peut compter dans le
            budget d'un foyer. Le PER mérite d'être étudié si vous êtes bien imposé aujourd'hui, si
            vous pensez l'être moins à la retraite et si vous pouvez vous passer de cet argent
            jusque-là. Quand l'une de ces conditions manque, l'assurance-vie et le PEA sont souvent
            plus adaptés : ils restent plus souples, sans déduction au versement.
          </p>
          <p>
            Il est rarement utile de tout mettre au même endroit, et le bon dosage change avec l'âge
            et les revenus. Si vous voulez en discuter avec vos chiffres, le bilan retraite est sans
            engagement.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/capitalisation-ou-repartition-differences-risques", "Capitalisation ou répartition : différences et risques"],
              ["/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea", "Fiscalité de la capitalisation : PER, assurance-vie, PEA"],
              ["/guide/preparer-sa-retraite-guide-complet", "Préparer sa retraite : le guide complet"],
              ["/guide/combien-epargner-par-mois-pour-la-retraite-selon-age", "Combien épargner par mois selon l'âge"],
              ["/guide/completer-sa-retraite-sans-per", "Compléter sa retraite sans PER : les alternatives"],
              ["/simulateur-retraite", "Simulateur de retraite"],
            ]}
          />

          <Sources
            sources={pickSources("drees2026", "dgTresorPer", "rafp2025", "frr2025", "spPerDeduction", "spAvRachat", "spPea", "spPrelevementsSociaux")}
          />

          <p>
            Selon votre métier, voyez aussi les espaces dédiés aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>. Ces outils et pages sont informatifs et ne constituent pas un conseil personnalisé.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner
        title="Faire le point sur votre retraite par capitalisation"
        button="Bilan retraite gratuit (15 min)"
        to="/bilan-retraite"
      />
    </>
  );
}
