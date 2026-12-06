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
  ["autres", "Assurance-vie, PEA, compte-titres, immobilier : sont-ils des retraites ?"],
  ["frr", "Le FRR est-il un fonds de pension ?"],
  ["tableau", "Quelles enveloppes comparer ?"],
  ["qui", "Qui a une retraite par capitalisation ?"],
  ["choisir", "Comment choisir en quatre questions ?"],
  ["exemple", `Que donnent ${VERSEMENT} € par mois pendant ${DUREE} ans ?`],
  ["erreurs", "Quelles erreurs éviter ?"],
  ["incertitudes", "Ce que nous ne savons pas"],
  ["faq", "Questions fréquentes"],
  ["synthese", "Notre analyse, en synthèse"],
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
            PER, épargne salariale, RAFP, assurance-vie, PEA, immobilier : ce qui existe, ce que
            chaque enveloppe permet et ses limites. Publié le {V5_MAJ} · mis à jour le {V5_MAJ}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <EnBref>
            la retraite par capitalisation existe en France, mais elle est facultative pour
            l'essentiel : selon la DREES (édition 2026), les dispositifs supplémentaires, tous par
            capitalisation, représentent environ {F.partCotisationsSupplementairesPct} % des
            cotisations retraite ({md(F.cotisationsSupplementairesMdEur2024)}) et environ{" "}
            {F.partPrestationsSupplementairesPct} % des prestations ({md(F.prestationsSupplementairesMdEur2024)})
            en 2024. Selon la DG Trésor, les PER cumulaient {md(F.perEncoursMdEur)} d'encours fin 2025
            pour {fr(F.perTitulairesMillions)} millions de titulaires. Le RAFP, créé en {F.rafpCreation},
            est le principal régime obligatoire par capitalisation. Le choix d'une enveloppe dépend de la
            fiscalité, de l'horizon et du besoin de disponibilité ; ce guide n'est pas un conseil
            personnalisé.
          </EnBref>

          <p>
            Prenons une situation composite, sans lien avec un cas réel : Claire, 40 ans, salariée,
            entend parler de « retraite par capitalisation » à la radio. Elle se demande si cela
            existe déjà en France, si elle en a une sans le savoir, et si elle devrait ouvrir un
            PER, une assurance-vie ou un PEA. Pour la définition générale et la comparaison avec
            la répartition, voir d'abord le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>{" "}
            et la page{" "}
            <a href="/guide/capitalisation-ou-repartition-differences-risques">capitalisation ou répartition</a>.
            Cette page se concentre sur les enveloppes françaises.
          </p>

          <Sommaire items={SOMMAIRE} />

          <h2 id="existe">La retraite par capitalisation existe-t-elle en France ?</h2>
          <Reponse>
            Oui. Elle n'est obligatoire que pour un public précis, les agents de la fonction
            publique, via le RAFP créé en {F.rafpCreation}. Pour tous les autres, elle est facultative
            et s'ajoute aux régimes de base et complémentaires, qui fonctionnent par répartition :
            PER, épargne salariale et, au sens large, assurance-vie ou PEA.
          </Reponse>
          <Definition terme="Retraite par capitalisation">
            mécanisme dans lequel chaque épargnant constitue, par ses versements et leurs
            rendements, un capital (ou des droits individuels) qui financera sa propre retraite.
            Elle s'oppose à la retraite par répartition, où les cotisations des actifs financent
            les pensions versées la même année.
          </Definition>
          <p>
            En France, la pension de la plupart des retraités provient donc de la répartition :
            régime général, régimes de la fonction publique, régimes des indépendants et retraites
            complémentaires comme l'Agirc-Arrco. Selon la DREES, les régimes obligatoires
            fonctionnent par répartition, à de rares exceptions près, dont le RAFP, et les dispositifs supplémentaires
            fonctionnent uniquement par capitalisation. Ces derniers sont facultatifs, à quelques
            exceptions près : certains contrats d'entreprise sont obligatoires pour une catégorie
            de salariés (voir la partie sur le PER obligatoire).
          </p>
          <p>
            La retraite par capitalisation n'est donc pas une nouveauté à introduire, mais une
            couche existante, de taille modeste, dont l'accès dépend de votre statut, de votre
            employeur et de votre capacité d'épargne. C'est aussi ce qui explique les débats
            récurrents sur son éventuel développement : ils portent sur l'ampleur et le caractère
            obligatoire ou non de cette couche, pas sur son existence. Cette page ne prend pas
            parti.
          </p>

          <h2 id="poids">Quel poids pèse-t-elle dans les retraites ?</h2>
          <Reponse>
            Selon la DREES (édition 2026, données 2024), les dispositifs de retraite supplémentaire
            ont reçu {md(F.cotisationsSupplementairesMdEur2024)} de cotisations, soit environ{" "}
            {F.partCotisationsSupplementairesPct} % de l'ensemble, et versé {md(F.prestationsSupplementairesMdEur2024)}{" "}
            de prestations, soit environ {F.partPrestationsSupplementairesPct} %. La répartition
            reste très largement dominante.
          </Reponse>
          <p>
            L'écart entre la part des cotisations et la part des prestations s'explique par la
            montée en charge : les contrats récents reçoivent des versements qui seront
            majoritairement servis plus tard. Il ne signifie pas que la capitalisation « rapporte
            moins » : il mesure surtout l'âge du dispositif. Ces ordres de grandeur concernent
            l'ensemble du système ; à l'échelle d'un individu, tout dépend de ce qu'il a réellement
            épargné.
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
            Lecture : ces chiffres décrivent des flux de cotisations. Ils ne disent rien de la
            performance ni de la qualité des contrats, et ne permettent pas de déduire l'épargne
            moyenne d'un ménage. Ils servent seulement à situer l'ordre de grandeur.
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
            {fr(F.perTitulairesMillions)} millions de titulaires. Un titulaire n'est pas
            nécessairement un épargnant actif : certains PER sont peu alimentés. Ne pas confondre
            non plus avec les chiffres des seuls PER d'assurance, qui n'ont pas le même périmètre.
          </p>
          <h3>Ce que permet le PER individuel</h3>
          <p>
            Les versements volontaires peuvent être déduits du revenu imposable, dans la limite d'un
            plafond lié à vos revenus d'activité : {PER_PLAFOND.tauxRevenusActivite} % des revenus de
            l'année précédente, retenus dans la limite de {PER_PLAFOND.multiplePassMaximum} fois le
            plafond de la sécurité sociale (voir le guide sur le{" "}
            <a href="/guide/plafond-per-versement-avant-31-decembre-2026">plafond PER 2026</a>). L'intérêt
            dépend donc de votre tranche marginale d'imposition. La contrepartie : l'épargne est
            bloquée, et la sortie est imposée selon des règles propres, détaillées dans le guide sur la{" "}
            <a href="/guide/fiscalite-sortie-per">fiscalité de la sortie du PER</a>.
          </p>
          <h3>Et les anciens contrats (PERP, Madelin, contrats des agents publics) ?</h3>
          <p>
            Le PERP et les contrats Madelin ne sont plus commercialisés depuis le{" "}
            {V5_ANCIENS_PRODUITS.finCommercialisation} (réforme issue de la loi PACTE) ; les contrats déjà ouverts sont
            maintenus et peuvent être transférés vers un PER. Il existe aussi des contrats facultatifs
            réservés aux agents publics, devenus des PER individuels. La DREES chiffre les cotisations 2024 des anciens contrats (voir le tableau
            plus haut). Leurs règles de transfert, de frais et de sortie varient d'un contrat à
            l'autre, et nous ne les détaillons pas ici : le contrat lui-même et l'organisme
            gestionnaire font foi. Pour les indépendants, voir{" "}
            <a href="/guide/retraite-independants-per-ou-madelin">PER ou Madelin</a>.
          </p>
          <p>
            Pour décider si un PER a du sens pour vous, deux guides détaillent la réflexion :{" "}
            <a href="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</a> et{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>.
          </p>

          <h2 id="salariale">Épargne salariale et RAFP : de quoi s'agit-il ?</h2>
          <Reponse>
            L'épargne salariale (PEE, PER collectif) place des sommes issues de l'entreprise :
            intéressement, participation, abondement. Le RAFP est un régime obligatoire par
            capitalisation pour les agents publics. Dans les deux cas, l'épargnant a peu ou pas de
            choix sur l'allocation, et les règles de disponibilité diffèrent du PER individuel.
          </Reponse>
          <h3>Épargne salariale</h3>
          <p>
            Le plan d'épargne entreprise (PEE) bloque en principe chaque versement pendant{" "}
            {V4_EPARGNE_SALARIALE.delaiBlocagePeeAnnees} ans, avec des cas de déblocage anticipé ;
            le PER collectif bloque l'épargne jusqu'à la retraite, sauf exceptions. L'abondement de
            l'employeur est un avantage réel, à connaître avant de décider d'épargner ailleurs.
            Le détail du déblocage au départ à la retraite figure dans le guide sur{" "}
            <a href="/guide/debloquer-pee-perco-depart-retraite">le déblocage du PEE et du Perco</a>.
          </p>
          <h3>Le RAFP, obligatoire pour les fonctionnaires</h3>
          <p>
            Le régime de retraite additionnel de la fonction publique (RAFP, géré par l'ERAFP) est,
            selon son rapport annuel 2025, un régime par capitalisation obligatoire et collectif
            créé en {F.rafpCreation}. Il compte {fr(F.rafpAgentsCotisantsMillions)} millions d'agents
            ayant cotisé et un actif net de {md(F.rafpActifNetMdEur)} en valeur économique au 31
            décembre 2025. Son rendement annualisé depuis la création est de{" "}
            {fr(F.rafpRendementAnnualiseDepuisCreationPct)} % selon le même rapport : une
            performance passée de ce gestionnaire, qui ne préjuge pas de ses résultats futurs.
            La prestation est versée en rente à partir d'un certain nombre de points acquis, et en
            capital en dessous de ce seuil (règle fixée par décret).
            Pour comprendre ce que le RAFP change à la retraite d'un fonctionnaire, voir{" "}
            <a href="/guide/retraite-fonctionnaires-completer">compléter la retraite d'un fonctionnaire</a>{" "}
            et la page consacrée aux{" "}
            <a href="/guide/capitalisation-retraite-fonctionnaires-independants-cadres">fonctionnaires, indépendants et cadres</a>.
          </p>

          <h2 id="autres">Assurance-vie, PEA, compte-titres, immobilier : sont-ils des retraites ?</h2>
          <Reponse>
            Ce ne sont pas des dispositifs de retraite à proprement parler, mais des enveloppes
            d'épargne que beaucoup utilisent pour préparer la retraite par capitalisation. Elles
            n'ont ni blocage obligatoire ni déduction à l'entrée comme le PER, mais offrent de la
            souplesse. Leur usage « retraite » est un choix personnel, pas un statut légal.
          </Reponse>
          <h3>Assurance-vie</h3>
          <p>
            L'assurance-vie reste disponible à tout moment (par rachat), avec une fiscalité
            allégée sur les gains après 8 ans : taux réduit de {pct(FISCALITE.avTauxReduitApres8Ans)} pour
            l'impôt sur le revenu (sur les contrats éligibles), abattement annuel de{" "}
            {euros(FISCALITE.avAbattementAnnuelSeul)} pour une personne seule ({euros(FISCALITE.avAbattementAnnuelCouple)}{" "}
            pour un couple soumis à imposition commune), et prélèvements sociaux de {pct(PS.assuranceVie)}.
            Elle sert aussi à la transmission. Limites : frais parfois élevés, offre de
            supports très variable, pas de déduction à l'entrée. Voir{" "}
            <a href="/guide/risques-assurance-vie">les risques de l'assurance-vie</a> et{" "}
            <a href="/guide/assurance-vie-apres-8-ans-fiscalite-et-rente">la fiscalité après 8 ans</a>.
          </p>
          <h3>PEA et compte-titres</h3>
          <p>
            Le PEA est plafonné à {euros(ENVELOPPES_NOV2026.peaPlafondVersements)} de versements. Après{" "}
            {FISCALITE.peaExonerationIRApres} ans, les gains sont exonérés d'impôt sur le revenu, mais
            soumis aux prélèvements sociaux de {pct(PS.pea)}. Il est investi en actions et
            fonds éligibles : l'exposition au risque de marché est forte. Le compte-titres ordinaire
            n'a pas de plafond ; ses gains supportent, selon les règles du prélèvement forfaitaire,
            environ {pct(pfuTotal)} au total ({pct(FISCALITE.pfuIR)} d'impôt et {pct(PS.cto)} de
            prélèvements sociaux), sauf option pour le barème. Voir{" "}
            <a href="/guide/pea-ou-per-pour-la-retraite">PEA ou PER pour la retraite</a> et{" "}
            <a href="/guide/pea-ou-assurance-vie">PEA ou assurance-vie</a>.
          </p>
          <h3>Immobilier (SCPI, LMNP)</h3>
          <p>
            L'immobilier locatif, direct ou via des parts de SCPI, relève d'une logique de revenus
            complémentaires plutôt que de capitalisation « retraite ». Il suppose de la concentration
            (un bien, un marché), de la liquidité limitée et une fiscalité des revenus fonciers (SCPI, location nue) ou
            des BIC (location meublée). Nous y consacrons des guides dédiés :{" "}
            <a href="/guide/immobilier-et-retraite-guide-complet">immobilier et retraite</a>,{" "}
            <a href="/guide/scpi-preparer-sa-retraite">SCPI et retraite</a> et{" "}
            <a href="/guide/lmnp-ou-locatif-nu">LMNP ou location nue</a>. Pour comparer des véhicules
            immobiliers, un lien vers un site partenaire du réseau :{" "}
            <a href="https://immobilierpassif.com" target="_blank" rel="noopener noreferrer">immobilierpassif.com</a>{" "}
            et, pour de l'information sur les SCPI, un autre site partenaire du réseau :{" "}
            <a href="https://scpirentable.fr" target="_blank" rel="noopener noreferrer">scpirentable.fr</a>.
            Ces liens ne constituent ni un classement ni une recommandation de produit.
          </p>

          <h2 id="frr">Le FRR est-il un fonds de pension ?</h2>
          <Reponse>
            Non. Le fonds de réserve pour les retraites (FRR) est une réserve publique collective,
            pas un fonds individuel : personne n'y détient de compte. Selon son rapport annuel 2025,
            son actif net était de {md(F.frrActifNetMdEur)} fin 2025. Il ne verse pas de pensions
            directement et ne se souscrit pas.
          </Reponse>
          <p>
            Cette confusion est fréquente, car le FRR investit sur les marchés et est parfois cité
            dans les articles sur les fonds de pension. Un fonds de pension, au sens habituel, gère
            l'épargne de salariés ou d'adhérents pour leur verser une rente ou un capital. Le FRR,
            lui, est un outil de l'État dont les versements sont fixés par la loi. En termes de
            comparaison internationale, l'OCDE distingue d'ailleurs les actifs des prestataires
            de retraite et les réserves publiques (voir notre page sur les{" "}
            <a href="/guide/retraite-par-capitalisation-pays-etrangers-enseignements">pays étrangers</a>).
          </p>

          <h2 id="tableau">Quelles enveloppes comparer ?</h2>
          <Reponse>
            Le tableau ci-dessous compare les principales enveloppes sur six critères : objectif,
            déduction à l'entrée, blocage, mode de sortie, fiscalité en une ligne et limites. C'est
            un aperçu, pas un conseil : les règles complètes figurent dans les guides détaillés et
            les fiches officielles.
          </Reponse>
          <Tableau
            legende="Comparatif des enveloppes de capitalisation en France (aperçu synthétique, règles en vigueur en décembre 2026, à vérifier selon votre situation)"
            colonnes={["Enveloppe", "Objectif", "Déduction à l'entrée", "Blocage", "Sortie", "Fiscalité (une ligne)", "Limites"]}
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
            Deux remarques sur ce tableau. D'abord, la fiscalité y est résumée en une ligne : la
            réalité dépend de l'ancienneté, de la tranche d'imposition et de l'option choisie, et
            peut évoluer (voir notre page sur la{" "}
            <a href="/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea">fiscalité par enveloppe</a>).
            Ensuite, aucune enveloppe n'est « la meilleure » : le guide{" "}
            <a href="/guide/meilleure-enveloppe-retraite">meilleure enveloppe pour la retraite</a> détaille
            la comparaison selon les profils.
          </p>

          <h2 id="qui">Qui a une retraite par capitalisation ?</h2>
          <Reponse>
            Les agents publics, de façon obligatoire via le RAFP, et les salariés dont l'entreprise
            propose un PER collectif ou obligatoire. Tous les autres ne l'ont que s'ils épargnent
            eux-mêmes : indépendants, salariés, retraités. La capitalisation est donc inégalement
            répartie, selon le statut et la capacité d'épargne.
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
            Cette diversité explique pourquoi le nombre de titulaires de PER ({fr(F.perTitulairesMillions)} millions)
            ne dit rien du montant épargné par chacun. Pour les cadres,
            l'articulation avec la retraite complémentaire est détaillée dans{" "}
            <a href="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">l'Agirc-Arrco des cadres</a>.
            Pour situer votre pension future, vous pouvez{" "}
            <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">estimer votre pension et votre taux de remplacement</a>.
          </p>

          <h2 id="choisir">Comment choisir une enveloppe en quatre questions ?</h2>
          <Reponse>
            Quatre questions aident à s'orienter : avez-vous besoin de disponibilité avant la
            retraite ? Quelle est votre tranche d'imposition ? Quel est votre horizon et votre
            tolérance aux fluctuations ? Quelle sortie souhaitez-vous, rente ou capital ? Les
            réponses suggèrent des pistes, pas une décision.
          </Reponse>
          <ol>
            <li>
              <strong>Avez-vous besoin de disponibilité ?</strong> Si l'épargne peut servir avant la
              retraite (projet, aléas), une enveloppe souple (assurance-vie, PEA après quelques
              années) limite le risque d'être bloqué. Si l'objectif est strictement la retraite, le
              blocage du PER est moins gênant, mais il reste une contrainte (déblocages anticipés limités).
            </li>
            <li>
              <strong>Quelle est votre tranche marginale d'imposition ?</strong> La déduction à
              l'entrée du PER pèse davantage quand la tranche est haute à l'entrée et plus basse à
              la sortie. Si votre tranche est faible ou nulle, l'avantage est plus limité. Voir{" "}
              <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge et la tranche</a>.
            </li>
            <li>
              <strong>Quel horizon, quelle tolérance au risque ?</strong> Plus l'horizon est long,
              plus une exposition aux marchés actions peut être envisagée, avec des fluctuations
              réelles. Plus il est court, plus la prudence s'impose. Voir la page sur les{" "}
              <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">risques de la capitalisation</a>.
            </li>
            <li>
              <strong>Rente ou capital à la sortie ?</strong> La rente protège contre la longévité mais
              fige le montant ; le capital laisse la main, avec le risque d'épuisement. Les deux
              peuvent se combiner selon l'enveloppe.
            </li>
          </ol>
          <PourQui
            pour={[
              "Salarié ou indépendant qui veut compléter sa pension future et accepte de ne pas toucher l'épargne avant la retraite",
              "Contribuable dont la tranche d'imposition rend la déduction à l'entrée intéressante",
              "Épargnant avec un horizon de plusieurs années et la capacité d'absorber des baisses temporaires",
            ]}
            pasPour={[
              "Personne sans épargne de précaution suffisante : la disponibilité prime d'abord",
              "Épargnant qui ne supporte pas une perte temporaire en capital",
              "Contribuable non imposable ou à faible tranche, pour qui la déduction du PER apporte peu",
            ]}
          />
          <p>
            Pour passer de la réflexion à l'action, le{" "}
            <a href="/guide/construire-sa-retraite-par-capitalisation-plan-pas-a-pas">plan pas à pas</a> propose
            une démarche en étapes ; et, si vous cherchez les montants, la page{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">combien capitaliser</a> les détaille.
          </p>

          <h2 id="exemple">Que donnent {VERSEMENT} € par mois pendant {DUREE} ans ?</h2>
          <Reponse>
            Dans l'exemple composite de Claire, {VERSEMENT} € par mois de 40 à {S.ageDepart} ans
            représentent {euros(totalVerse)} versés. Selon le rendement réel retenu (0, 2 ou 4 % par
            an, hors inflation et net de frais), le capital serait d'environ {euros(arr(scenarios[0].capital))},{" "}
            {euros(arr(scenarios[1].capital))} ou {euros(arr(scenarios[2].capital))} en euros constants. Un
            rendement réel négatif, donc un capital inférieur aux versements, reste possible. Ce n'est pas une prévision.
          </Reponse>
          <div className="note">
            <p>
              Exemple illustratif, sans lien avec un cas réel. Hypothèses : versement mensuel de{" "}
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
            Le scénario défavorable (0 % réel) n'est pas un plancher : un rendement réel négatif reste possible, et le capital serait alors inférieur, en pouvoir d'achat, aux sommes versées. Deux enseignements prudents. D'abord, l'écart entre les scénarios est considérable : la
            même épargne donne un complément mensuel de {euros(scenarios[0].rente)} dans le scénario
            défavorable et de {euros(scenarios[2].rente)} dans le scénario favorable. Ensuite, ces
            montants sont des compléments, pas des pensions : ils s'ajoutent à la pension de la
            répartition. Pour les tester avec votre situation, utilisez le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>.
          </p>
          <p>
            Effet de la déduction fiscale : si ces {VERSEMENT} € étaient versés sur un PER avec des
            versements entièrement déductibles et une tranche marginale de {pct(TMI)}, l'effort net
            après économie d'impôt serait d'environ {euros(effortNetPer)} par mois. En contrepartie,
            le capital sera imposé à la sortie selon les règles en vigueur. L'avantage dépend donc
            de l'écart entre la tranche à l'entrée et celle à la sortie, et de la possibilité de
            déduire ({PER_PLAFOND.tauxRevenusActivite} % des revenus, dans la limite du plafond).
          </p>
          <ARetenir
            points={[
              "La capitalisation existe en France sous forme facultative, avec, comme principal régime obligatoire par capitalisation, le RAFP.",
              "Selon la DREES, elle pèse environ " + F.partCotisationsSupplementairesPct + " % des cotisations et " + F.partPrestationsSupplementairesPct + " % des prestations en 2024.",
              "Le PER (" + md(F.perEncoursMdEur) + " d'encours, " + fr(F.perTitulairesMillions) + " M de titulaires) est l'enveloppe dédiée ; l'assurance-vie, le PEA et le compte-titres sont des enveloppes d'épargne polyvalentes.",
              "Le FRR n'est pas un fonds individuel ; l'Agirc-Arrco reste un régime par répartition.",
              "Aucune enveloppe n'est universelle : disponibilité, tranche d'imposition, horizon et sortie guident le choix.",
            ]}
          />

          <h2 id="erreurs">Quelles erreurs éviter ?</h2>
          <Reponse>
            Les erreurs les plus fréquentes : confondre épargne retraite et pension obligatoire,
            ignorer les frais, ouvrir un PER pour la seule déduction sans penser à la sortie,
            immobiliser l'épargne dont on a besoin, ou multiplier les contrats sans suivi. Une
            check-list simple permet de les limiter.
          </Reponse>
          <ul>
            <li>
              <strong>Croire que la capitalisation remplace la pension.</strong> Elle la complète : la
              pension de répartition reste, pour la plupart des Français, la principale ressource.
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
              <strong>Oublier la sortie.</strong> Capital, rente, fiscalité et disponibilité se
              préparent avant, pas au dernier moment.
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
          <p>Check-list avant de souscrire :</p>
          <ol>
            <li>Vérifier votre projection de pension sur le portail officiel et la carrière déclarée.</li>
            <li>Constituer une épargne de précaution disponible.</li>
            <li>Lister les dispositifs de votre employeur (abondement, PER collectif).</li>
            <li>Comparer frais, supports et conditions de sortie, par écrit.</li>
            <li>Définir l'horizon, le niveau de risque acceptable et le mode de sortie envisagé.</li>
          </ol>

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <Reponse>
            Nous ne savons pas comment évolueront les règles fiscales et d'accès aux enveloppes, ni
            les rendements futurs, ni les éventuelles réformes du cadre de la capitalisation. Les
            chiffres de cette page sont datés de décembre 2026 et peuvent changer.
          </Reponse>
          <p>
            Les statistiques ci-dessus décrivent le passé récent et mélangent des périmètres
            (titulaires, encours, cotisations). La fiscalité du PER, de l'assurance-vie ou du PEA a
            déjà évolué par le passé et peut encore changer, ce qui fait partie des risques à
            garder en tête. Nous ne prenons pas position sur les débats concernant un éventuel
            élargissement de la capitalisation, et nous ne citons aucun texte en projet que nous
            n'aurions pas pu lire dans une source officielle.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            En France, la retraite par capitalisation est une couche facultative, de taille modeste
            à l'échelle du système, mais pas négligeable à l'échelle d'un foyer. Le PER est
            l'enveloppe qui lui est dédiée ; l'assurance-vie, le PEA et le compte-titres sont des
            outils d'épargne que l'on peut mobiliser pour le même objectif, avec plus de souplesse
            et moins d'avantage fiscal à l'entrée. Chacune a des coûts, des plafonds et des
            limites.
          </p>
          <p>
            Le bon choix est rarement une enveloppe unique. Il dépend de la tranche d'imposition, de
            l'horizon, du besoin de disponibilité et de la sortie visée, et il s'ajuste dans le
            temps. Un bilan retraite permet de replacer ces arbitrages dans votre situation, sans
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
            Pour prolonger cette lecture : les espaces dédiés aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>. Ces outils et pages sont informatifs et ne constituent pas un conseil personnalisé.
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
