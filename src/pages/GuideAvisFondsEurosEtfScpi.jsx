import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  ARetenir,
  ArticleJsonLd,
  DatesPage,
  Definition,
  EnBref,
  FaqSection,
  LiensConnexes,
  PourQui,
  Reponse,
  Sommaire,
  Sources,
  Tableau,
} from "../components/Big5.jsx";
import {
  FISCALITE,
  FRAIS_TYPES,
  GARANTIES,
  RENDEMENTS,
  V6_AVIS_CLASSES,
  V6_BIG5,
  euros,
  pct,
} from "../components/hypotheses.js";
import { capitalConstitue, totalVerse } from "../lib/big5-calculs.js";
import { pickSources } from "../lib/big5-sources.js";
import {
  CONFLIT_INTERETS,
  CRITERES,
  DATE_NOTATION,
  ECHELLE,
  NOTES,
  PROFILS,
  noteMoyenne,
  noteTexte,
} from "../lib/big5-notation.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const H = V6_AVIS_CLASSES;
const PATH = "/guide/avis-fonds-euros-etf-monde-scpi-retraite";
const TITRE = "Avis sur les fonds en euros, les ETF monde et les SCPI pour la retraite";
const DESCRIPTION =
  "Avis fonds en euros, ETF monde, SCPI pour la retraite : notre grille de notation sur 5 critères, rendements en ordre de grandeur, frais, risques et limites, sans produit nommé.";

const R = RENDEMENTS;
const fe = R.fondsEuros;
const uc = R.ucActionsLongTerme;
const sc = R.scpi;
const fraisEtfMoy = (FRAIS_TYPES.etf.fraisCourants.min + FRAIS_TYPES.etf.fraisCourants.max) / 2;
const verse = totalVerse(H.versementMensuel, H.dureeAnnees);
const p = H.repartition;

// Taux de l'exemple composite : bas / moyen / haut des fourchettes (ce n'est pas un « pire cas »)
const taux = (k) => {
  const etf = uc[k] - H.fraisEtfPct;
  return (p.fondsEuros * fe[k] + p.etfMonde * etf + p.scpi * sc[k]) / 100;
};
const composite = ["min", "moyen", "max"].map((k) => ({
  k,
  taux: Math.round(taux(k) * 100) / 100,
  capital: capitalConstitue(H.versementMensuel, taux(k), H.dureeAnnees),
}));
const nomScenario = { min: "Défavorable (bas de fourchette)", moyen: "Médian", max: "Favorable (haut de fourchette)" };

const cles = ["fondsEuros", "etfMonde", "scpi"];
const n = (c, prof) => noteMoyenne(c, prof);
const plage = (a, b) => `${String(a).replace(".", ",")} % à ${String(b).replace(".", ",")} %`;

export const FAQ = [
  {
    q: "Peut-on se fier aux avis en ligne sur les fonds en euros, les ETF et les SCPI ?",
    a: "Avec prudence. Les avis viennent d'épargnants qui choisissent d'écrire, souvent après une bonne ou une mauvaise année, et parfois de sites rémunérés à la commission. Ils citent un rendement passé sans dire les frais, le risque ni l'horizon. Pour juger une classe d'actifs, mieux vaut raisonner sur ses caractéristiques structurelles.",
  },
  {
    q: "Les fonds en euros sont-ils encore intéressants pour la retraite ?",
    a: `Ils servent de poche de sécurité, pas de moteur de rendement. Nos hypothèses de ${DATE_NOTATION} situent le rendement de l'ordre de ${plage(fe.min, fe.max)} par an (moyenne de l'ordre de ${pct(fe.moyen)}, non garanti pour l'avenir). Sur notre grille, ils obtiennent ${noteTexte(n("fondsEuros"))}, car l'adéquation à un objectif de long terme est limitée.`,
  },
  {
    q: "Un ETF actions monde est-il adapté à la retraite ?",
    a: `Il peut jouer le rôle de moteur de croissance sur un horizon long, à faible coût (frais courants de l'ordre de ${plage(FRAIS_TYPES.etf.fraisCourants.min, FRAIS_TYPES.etf.fraisCourants.max)}), mais il expose à des baisses importantes, y compris proches de la sortie. Notre grille lui donne ${noteTexte(n("etfMonde"))} en pondération neutre. L'adaptation dépend de votre horizon et de votre tolérance au risque.`,
  },
  {
    q: "Les SCPI sont-elles un bon complément de revenus à la retraite ?",
    a: `Elles peuvent fournir des revenus potentiels réguliers (taux de distribution de l'ordre de ${plage(sc.min, sc.max)}, non garantis), mais avec des frais d'entrée élevés de l'ordre de ${plage(FRAIS_TYPES.scpiEntree.min, FRAIS_TYPES.scpiEntree.max)}, une liquidité limitée et une valeur des parts variable. Notre grille leur donne ${noteTexte(n("scpi"))}.`,
  },
  {
    q: "Quelle classe obtient la meilleure note sur votre grille ?",
    a: `Sur notre grille neutre, ${NOTES.etfMonde.label} obtient ${noteTexte(n("etfMonde"))}, les fonds en euros ${noteTexte(n("fondsEuros"))} et les SCPI ${noteTexte(n("scpi"))}. Ces classes ne sont pas substituables : la note la plus haute ne désigne pas celle à privilégier, car elle ne tient pas compte de votre profil ni de la façon dont les classes se complètent.`,
  },
  {
    q: "Peut-on perdre de l'argent sur ces trois classes ?",
    a: "Oui, à des degrés différents. Les fonds en euros garantissent le capital mais dépendent de l'assureur et rapportent peu. Les ETF actions fluctuent et peuvent perdre fortement certaines années. Les SCPI voient leurs parts varier, et la revente peut prendre du temps. Aucune de ces classes ne protège de l'inflation de façon certaine.",
  },
  {
    q: "Pourquoi ne citez-vous aucun fonds, ETF ou SCPI ?",
    a: "Parce que nous notons des classes d'actifs, pas des produits. Citer des produits nommés suppose des données de performance et de satisfaction indépendantes que nous ne détenons pas, et créerait un conflit d'intérêts avec notre activité de conseil. Nous publions la méthode pour que vous puissiez évaluer vous-même tout produit.",
  },
];

export default function GuideAvisFondsEurosEtfScpi() {
  return (
    <>
      <ArticleJsonLd path={PATH} titre={TITRE} description={DESCRIPTION} publie={V6_BIG5.publie} modifie={V6_BIG5.modifie} faq={FAQ} />
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Avis · Classes d'actifs · Retraite par capitalisation</span>
          <h1>Avis sur les fonds en euros, les ETF monde et les SCPI pour la retraite</h1>
          <p className="sub">
            Pourquoi les avis en ligne trompent, une grille éditoriale en 5 critères appliquée à
            trois classes d'actifs, des ordres de grandeur de rendement et de frais, un tableau
            comparatif noté. Aucun produit nommé, aucun témoignage.
          </p>
          <DatesPage publie={V6_BIG5.publie} modifie={V6_BIG5.modifie} />
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <EnBref>
            Les fonds en euros, les ETF actions monde et les SCPI sont trois classes d'actifs aux
            rôles différents : sécurité, croissance, revenus potentiels. Sur notre grille éditoriale
            en 5 critères, elles obtiennent {noteTexte(n("fondsEuros"))}, {noteTexte(n("etfMonde"))}{" "}
            et {noteTexte(n("scpi"))}. Notes datées de {DATE_NOTATION}, sur des catégories, sans
            produit nommé ni témoignage.
          </EnBref>
          <p>
            « Avis ETF monde », « avis SCPI », « avis fonds euros » : ces requêtes mènent à des
            notes sur des produits nommés. Cette page fait autre chose : elle examine trois{" "}
            <strong>classes d'actifs</strong> avec la même grille que pour le PER et l'assurance-vie,
            et explique ce que les avis ne disent pas. Les chiffres sont des ordres de grandeur,
            les exemples des illustrations composites sans lien avec un cas réel.
          </p>
          <Sommaire
            items={[
              ["avis-en-ligne", "Pourquoi les avis en ligne sur ces placements sont-ils peu fiables ?"],
              ["grille", "Comment notons-nous ces trois classes sur 5 critères ?"],
              ["fonds-euros", "Fonds en euros : que valent-ils pour la retraite ?"],
              ["etf-monde", "ETF actions monde : que valent-ils pour la retraite ?"],
              ["scpi", "SCPI : que valent-elles pour la retraite ?"],
              ["comparatif", "Quelles notes pour les trois classes, côte à côte ?"],
              ["exemple", "Que donne une répartition composite, non recommandée ?"],
              ["scenarios", "Quels scénarios, et que ne savons-nous pas ?"],
              ["questions", "Quelles questions poser avant de choisir ?"],
              ["methode", "Quelle méthode, et quelles limites ?"],
              ["conflits", "Quels conflits d'intérêts devez-vous connaître ?"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Que retenir de notre analyse ?"],
            ]}
          />

          <h2 id="avis-en-ligne">Pourquoi les avis en ligne sur ces placements sont-ils peu fiables ?</h2>
          <Reponse>
            Parce qu'ils reposent sur un échantillon non représentatif, parfois rémunéré, sur des
            rendements passés et sans connaître votre profil. Un avis sur un ETF ou une SCPI dit ce
            qu'un épargnant a gagné ou perdu sur une période, pas ce que vous obtiendrez sur la vôtre.
          </Reponse>
          <ol>
            <li><strong>Biais de sélection</strong> : un épargnant prend la plume après une très bonne ou une très mauvaise année, rarement entre les deux.</li>
            <li><strong>Affiliation</strong> : un comparateur payé par la société de gestion ou le distributeur a intérêt à mettre en avant ses partenaires ; vérifiez sa source de revenus.</li>
            <li><strong>Rendement passé</strong> : le meilleur rendement d'une année est souvent un mauvais indicateur de la suivante ; les avis le suivent, rarement l'anticipent.</li>
            <li><strong>Absence de profil</strong> : un fonds en euros peut satisfaire un épargnant prudent et décevoir un épargnant à 20 ans de l'horizon ; l'avis ne distingue pas.</li>
          </ol>
          <p>
            Pour comparer des supports, raisonnez par critères structurels : frais, risque,
            liquidité, fiscalité, rôle. C'est ce que fait cette page. Pour la comparaison ETF et gestion
            active, voyez <a href="/guide/etf-ou-fonds-actifs">ETF ou fonds actifs</a>.
          </p>

          <h2 id="grille">Comment notons-nous ces trois classes sur 5 critères ?</h2>
          <Reponse>
            Chaque classe est notée de 1 (défavorable) à 5 (favorable à l'épargnant) sur cinq
            critères : coût, risque de perte, disponibilité, fiscalité et adéquation retraite.
            La moyenne est pondérée selon la TMI. La grille est identique à celle appliquée au PER
            et à l'assurance-vie.
          </Reponse>
          <Tableau
            legende="Grille éditoriale commune : critères et question posée"
            colonnes={["Critère", "Ce que la note mesure", "Question posée"]}
            lignes={CRITERES.map((c) => [c.label, c.mesure, c.question])}
          />
          <Tableau
            legende="Échelle de notation"
            colonnes={["Note", "Signification"]}
            lignes={ECHELLE.map(([x, t]) => [String(x), t])}
          />
          <Tableau
            legende="Pondération selon le profil (somme = 100 %)"
            colonnes={["Critère", ...Object.values(PROFILS).map((q) => q.label)]}
            lignes={CRITERES.map((c) => [c.label, ...Object.values(PROFILS).map((q) => pct(q.poids[c.id]))])}
          />
          <p>
            Ces classes sont logées dans des enveloppes (assurance-vie, PER, PEA, compte-titres), qui
            changent la fiscalité et parfois les frais. Nos notes de fiscalité supposent une enveloppe
            « moyenne » : elles se corrigent selon votre cas.
          </p>

          <h2 id="fonds-euros">Fonds en euros : que valent-ils pour la retraite ?</h2>
          <Reponse>
            Un fonds en euros est un support de sécurité, au rendement de l'ordre de{" "}
            {plage(fe.min, fe.max)} par an dans nos hypothèses (moyenne de l'ordre de {pct(fe.moyen)}),
            non garanti pour l'avenir. Notre note : {noteTexte(n("fondsEuros"))}, forte sur le risque,
            faible sur l'adéquation à un objectif de long terme.
          </Reponse>
          <Definition terme="Fonds en euros">
            support d'une assurance-vie ou d'un PER dont le capital est garanti par l'assureur, avec
            un rendement annuel variable annoncé en fin d'année, net des frais de gestion du contrat.
          </Definition>
          <ul>
            <li><strong>Rendement</strong> : de l'ordre de {plage(fe.min, fe.max)} par an, millésime {fe.periode} ; non garanti pour l'avenir. Source : moyenne de marché publiée par le secteur, avant prélèvements sociaux.</li>
            <li><strong>Frais</strong> : frais de gestion du contrat de l'ordre de {plage(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.min, FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max)} par an sur un contrat bancaire traditionnel, de l'ordre de {plage(FRAIS_TYPES.contratInternet.gestionAnnuelle.min, FRAIS_TYPES.contratInternet.gestionAnnuelle.max)} sur un contrat en ligne.</li>
            <li><strong>Risques</strong> : défaillance de l'assureur au-delà du plafond de garantie de l'ordre de {euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assuré et par assureur (à vérifier), érosion du pouvoir d'achat si le rendement reste inférieur à l'inflation (hypothèse de l'ordre de {pct(R.inflationLongTerme.moyen)}).</li>
            <li><strong>Rôle possible</strong> : poche de sécurité, stabilisation d'un portefeuille à l'approche de la retraite, base de rachats programmés.</li>
            <li><strong>Liquidité</strong> : rachat possible, sous réserve du délai de traitement et de la fiscalité de l'enveloppe.</li>
          </ul>
          <p>
            Pourquoi ce rendement déçoit souvent : <a href="/guide/pourquoi-votre-assurance-vie-rapporte-peu">pourquoi
            votre assurance-vie rapporte peu</a>. Sur les risques de l'enveloppe :{" "}
            <a href="/guide/risques-assurance-vie">les risques de l'assurance-vie</a>.
          </p>

          <h2 id="etf-monde">ETF actions monde : que valent-ils pour la retraite ?</h2>
          <Reponse>
            Un ETF actions monde réplique un indice d'actions internationales à faible coût (frais
            courants de l'ordre de {plage(FRAIS_TYPES.etf.fraisCourants.min, FRAIS_TYPES.etf.fraisCourants.max)}).
            Les moyennes historiques long terme de l'ordre de {plage(uc.min, uc.max)} par an ne sont pas
            garanties et cachent de fortes baisses. Notre note : {noteTexte(n("etfMonde"))}.
          </Reponse>
          <Definition terme="ETF actions monde">
            fonds indiciel coté qui réplique un indice d'actions de grandes entreprises de nombreux
            pays, sans chercher à le battre : sa valeur varie avec les marchés, sans garantie de capital.
          </Definition>
          <ul>
            <li><strong>Rendement</strong> : moyennes annualisées historiques de l'ordre de {plage(uc.min, uc.max)} sur 20 à 30 ans (moyenne de l'ordre de {pct(uc.moyen)}), avant frais et fiscalité, non garanti pour l'avenir ; années négatives incluses.</li>
            <li><strong>Frais</strong> : frais courants de l'ordre de {plage(FRAIS_TYPES.etf.fraisCourants.min, FRAIS_TYPES.etf.fraisCourants.max)}, contre {plage(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.min, FRAIS_TYPES.fondsActionsClassiques.fraisCourants.max)} pour un fonds actions classique ; s'ajoutent les frais d'enveloppe et de courtage.</li>
            <li><strong>Risques</strong> : baisse importante possible, y compris proche de la sortie ; risque de change ; concentration sur les grandes capitalisations.</li>
            <li><strong>Rôle possible</strong> : moteur de croissance d'un plan à horizon long, réduit progressivement à l'approche de la retraite.</li>
            <li><strong>Liquidité</strong> : forte (cotation quotidienne), sous réserve des conditions de l'enveloppe qui les contient.</li>
          </ul>
          <p>
            Sur le coût comparé aux fonds actifs :{" "}
            <a href="/guide/etf-ou-fonds-actifs">ETF ou fonds actifs</a> ; sur l'enveloppe PEA :{" "}
            <a href="/guide/pea-ou-per-pour-la-retraite">PEA ou PER pour la retraite</a>.
          </p>

          <h2 id="scpi">SCPI : que valent-elles pour la retraite ?</h2>
          <Reponse>
            Avec une SCPI, on achète des parts d'un patrimoine immobilier mutualisé, confié à une
            société de gestion. Le taux de distribution moyen est de
            l'ordre de {plage(sc.min, sc.max)} dans nos hypothèses, non garanti, avec des frais d'entrée
            de l'ordre de {plage(FRAIS_TYPES.scpiEntree.min, FRAIS_TYPES.scpiEntree.max)}. Note : {noteTexte(n("scpi"))}.
          </Reponse>
          <Definition terme="SCPI">
            société civile de placement immobilier : véhicule collectif qui détient des immeubles et
            distribue les loyers, après frais, aux porteurs de parts. Ni le revenu ni le capital ne
            sont garantis.
          </Definition>
          <ul>
            <li><strong>Rendement</strong> : taux de distribution moyen de l'ordre de {plage(sc.min, sc.max)} (moyenne de l'ordre de {pct(sc.moyen)}), millésime {sc.periode} ; non garanti, avant fiscalité, à distinguer de la variation de la valeur des parts.</li>
            <li><strong>Frais</strong> : frais de souscription historiques de l'ordre de {plage(FRAIS_TYPES.scpiEntree.min, FRAIS_TYPES.scpiEntree.max)} ; certaines formules sans frais d'entrée compensent par des frais de gestion plus élevés.</li>
            <li><strong>Risques</strong> : baisse de la valeur des parts, baisse des loyers, vacance locative, liquidité limitée (revente non immédiate, parfois impossible).</li>
            <li><strong>Fiscalité</strong> : en détention directe, revenus fonciers au barème avec {pct(FISCALITE.prelevementsSociaux.immobilier)} de prélèvements sociaux ; via assurance-vie ou PER, la fiscalité de l'enveloppe s'applique.</li>
            <li><strong>Rôle possible</strong> : diversification vers l'immobilier et revenus potentiels, à dimensionner prudemment.</li>
          </ul>
          <p>
            Pour approfondir : <a href="/guide/scpi-preparer-sa-retraite">les SCPI pour préparer sa
            retraite</a> et <a href="/guide/comment-choisir-une-scpi-checklist">la check-list pour choisir
            une SCPI</a>. Le sujet est aussi traité sur{" "}
            <a href="https://scpirentable.fr" target="_blank" rel="noopener noreferrer">scpirentable.fr</a> (lien vers un site partenaire du réseau).
          </p>

          <h2 id="comparatif">Quelles notes pour les trois classes, côte à côte ?</h2>
          <Reponse>
            Sur la grille commune, les fonds en euros ont la meilleure note de risque, les ETF la
            meilleure note de coût, et les SCPI n'ont la meilleure note sur aucun critère. Les notes moyennes vont de {noteTexte(n("scpi"))} à{" "}
            {noteTexte(n("etfMonde"))} : des classes complémentaires, pas des concurrentes.
          </Reponse>
          <Tableau
            legende={`Notes éditoriales par critère (jugement de ${DATE_NOTATION}, 5 = favorable)`}
            colonnes={["Classe", ...CRITERES.map((c) => c.label)]}
            lignes={cles.map((c) => [NOTES[c].label, ...CRITERES.map((k) => `${NOTES[c][k.id]} / 5`)])}
          />
          <Tableau
            legende="Notes moyennes pondérées selon le profil"
            colonnes={["Classe", ...Object.values(PROFILS).map((q) => q.label)]}
            lignes={cles.map((c) => [NOTES[c].label, ...Object.keys(PROFILS).map((prof) => noteTexte(n(c, prof)))])}
          />
          <p>
            Lecture : un écart de 0,2 point n'a pas de signification statistique, ce sont des
            jugements. Une note haute ne signale pas « le meilleur placement », car elle ne dit rien
            de la façon dont une classe complète les autres dans votre plan.
          </p>
          <ARetenir
            points={[
              "Les fonds en euros achètent de la sécurité au prix d'un rendement faible ; ils ne remplacent pas une poche de croissance.",
              "Les ETF actions monde ont la meilleure note de coût de la grille, mais l'une des plus basses sur le risque de perte : leur potentiel n'est jamais garanti.",
              "Les SCPI sont les moins bien notées, ce qui ne les disqualifie pas : leur rôle (revenus, diversification) est distinct et leurs frais d'entrée doivent être justifiés.",
            ]}
          />

          <h2 id="exemple">Que donne une répartition composite, non recommandée ?</h2>
          <Reponse>
            Avec {euros(H.versementMensuel)} par mois pendant {H.dureeAnnees} ans ({euros(verse)} versés)
            répartis {p.fondsEuros} % fonds en euros, {p.etfMonde} % ETF actions monde et {p.scpi} % SCPI,
            le capital va de l'ordre de {euros(composite[0].capital)} à {euros(composite[2].capital)}
            {" "}selon que l'on retient le bas ou le haut des fourchettes. Illustration, pas un conseil.
          </Reponse>
          <p>
            Hypothèses (non garanti, avant fiscalité) : répartition fictive de{" "}
            {p.fondsEuros} / {p.etfMonde} / {p.scpi} %, ETF net de {pct(H.fraisEtfPct)} de frais
            courants, rendements pris dans nos fourchettes de {DATE_NOTATION}, rendement constant,
            SCPI en taux de distribution. Ce n'est pas une répartition recommandée : elle sert
            uniquement à montrer le calcul.
          </p>
          <Tableau
            legende="Capital de l'exemple composite selon le point de la fourchette retenu"
            colonnes={["Scénario", "Rendement composite supposé", "Capital obtenu", "Dont gains"]}
            lignes={composite.map((c) => [nomScenario[c.k], pct(c.taux), euros(c.capital), euros(c.capital - verse)])}
          />
          <p>
            Attention : le « défavorable » n'est pas le pire cas. Il retient le bas de fourchette,
            pas une baisse des marchés ni une vacance locative durable. Ces rendements ne sont pas
            constants dans la réalité. Pour articuler les trois classes dans un plan, voyez{" "}
            <a href="/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision">la matrice de décision
            de la capitalisation</a> ou testez votre cas avec{" "}
            <a href="/simulateur-retraite">le simulateur retraite</a>.
          </p>

          <h2 id="scenarios">Quels scénarios, et que ne savons-nous pas ?</h2>
          <Reponse>
            Un plan sain survit à plusieurs scénarios, pas seulement au médian. Les risques propres
            à chaque classe sont différents : inflation pour les fonds en euros, séquence de marché
            pour les ETF, liquidité et vacance pour les SCPI. Diversifier n'élimine pas le risque.
          </Reponse>
          <PourQui
            pour={[
              "Horizon long avec poche de sécurité identifiée (fonds en euros) et poche de croissance (ETF).",
              "Besoin de revenus complémentaires, avec une part immobilière dimensionnée à votre capacité à vous passer des fonds.",
              "Frais connus par classe et par enveloppe.",
            ]}
            pasPour={[
              "Épargne qu'il faudra peut-être récupérer rapidement (SCPI plutôt à éviter).",
              "Horizon court avec un portefeuille entièrement en actions.",
              "Plan composé d'une seule classe, quelle qu'elle soit.",
            ]}
          />
          <h3>Ce que nous ne savons pas</h3>
          <ul>
            <li>Les rendements futurs de chaque classe : les moyennes passées ne les prédisent pas.</li>
            <li>La fiscalité qui s'appliquera à votre sortie, selon l'enveloppe.</li>
            <li>Les frais exacts de vos supports : les documents d'information le disent.</li>
            <li>La satisfaction réelle des épargnants d'une classe : aucune donnée de ce type.</li>
          </ul>
          <h3>Erreurs fréquentes</h3>
          <ul>
            <li>Comparer un taux de distribution de SCPI et un rendement de fonds en euros comme s'ils étaient équivalents.</li>
            <li>Choisir un ETF sur sa performance de l'an dernier.</li>
            <li>Oublier les frais d'entrée de SCPI dans le calcul du rendement.</li>
            <li>Concentrer tout son plan sur une seule classe.</li>
          </ul>

          <h2 id="questions">Quelles questions poser avant de choisir ?</h2>
          <Reponse>
            Pour chaque support, demandez par écrit les frais totaux, la liquidité réelle, le risque
            maximal envisageable, la fiscalité dans votre enveloppe et la rémunération de votre
            interlocuteur. Une réponse qui se limite au rendement passé, sans chiffrer les frais, est un
            signal d'alerte.
          </Reponse>
          <ol>
            <li>Quels sont tous les frais, à l'entrée, annuels et à la sortie ?</li>
            <li>Dans quelles conditions et en combien de temps puis-je récupérer l'argent ?</li>
            <li>Quelle perte maximale ai-je déjà connue sur des périodes comparables ?</li>
            <li>Dans quelle enveloppe détenir ce support, et avec quelle fiscalité ?</li>
            <li>Comment mon interlocuteur est-il rémunéré (honoraires, commissions) ?</li>
          </ol>

          <h2 id="methode">Quelle méthode, et quelles limites ?</h2>
          <Reponse>
            La note mesure un jugement éditorial sur cinq critères, daté de {DATE_NOTATION}, pour
            trois classes d'actifs « moyennes ». Elle ne mesure ni la satisfaction des clients, ni la
            performance d'un produit, ni la qualité d'une société de gestion. Elle ne remplace pas
            la lecture des documents d'information.
          </Reponse>
          <ul>
            <li><strong>Objet noté</strong> : une classe d'actifs ; pas un fonds, pas un ETF, pas une SCPI particulière, pas une société.</li>
            <li><strong>Sources</strong> : textes officiels et publications institutionnelles en fin de page ; rendements et frais lus dans nos hypothèses de {DATE_NOTATION}, en ordres de grandeur indicatifs.</li>
            <li><strong>Notes</strong> : attribuées par l'équipe éditoriale, sans enquête auprès de clients ; contestables et révisées avec les données.</li>
            <li><strong>Pas de satisfaction client</strong> : la note ne s'appuie sur aucun avis, témoignage ni classement d'internautes.</li>
            <li><strong>Limite principale</strong> : les classes sont notées isolément ; en pratique, elles se combinent et se détiennent dans des enveloppes qui changent coûts et fiscalité.</li>
          </ul>

          <h2 id="conflits">Quels conflits d'intérêts devez-vous connaître ?</h2>
          <p>{CONFLIT_INTERETS}</p>
          <p>
            Cette page ne cite aucun produit ni aucune société. Le lien vers un site partenaire du
            réseau est signalé comme tel. Confrontez notre grille à d'autres sources, notamment{" "}
            <a href="https://www.amf-france.org/fr/espace-epargnants" target="_blank" rel="noopener noreferrer">l'espace épargnants de l'AMF</a>,
            et lisez <a href="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">le coût d'un
            conseiller en gestion de patrimoine</a>.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Que retenir de notre analyse ?</h2>
          <p>
            Fonds en euros, ETF actions monde et SCPI ne sont pas des concurrents mais des briques
            aux rôles distincts. Sur notre grille neutre, ils obtiennent {noteTexte(n("fondsEuros"))},{" "}
            {noteTexte(n("etfMonde"))} et {noteTexte(n("scpi"))}. La bonne question n'est pas « quelle
            classe a les meilleurs avis ? » mais « quel rôle pour chacune, dans quelle enveloppe, avec
            quels frais ? ». Voir aussi{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">le guide de la retraite par
            capitalisation</a>, <a href="/retraite-par-capitalisation">le hub dédié</a> et le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit</a> pour confronter ces pistes à votre situation.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/avis-per-retraite-ce-que-disent-les-chiffres", "Avis sur le PER pour la retraite"],
              ["/guide/avis-assurance-vie-retraite-ce-que-disent-les-chiffres", "Avis sur l'assurance-vie pour la retraite"],
              ["/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation", "La grille de choix des enveloppes"],
              ["/guide/etf-ou-fonds-actifs", "ETF ou fonds actifs"],
              ["/guide/scpi-preparer-sa-retraite", "Les SCPI pour préparer sa retraite"],
            ]}
          />
          <Sources
            sources={pickSources("aspim", "amfEpargnants", "spAvFonctionnement", "spPrelevementsSociaux", "impotsRevenusMobiliers", "franceAssureurs", "bofip", "orias")}
          />

          <div className="note">
            <p>
              Cette page est générale et ne constitue pas un conseil personnalisé : elle se limite à
              une piste de réflexion à examiner cas par cas. Les notes sont un jugement éditorial
              daté de {DATE_NOTATION} sur des catégories, pas sur des produits ; elles ne reposent sur
              aucune donnée de satisfaction client. Les rendements cités sont des ordres de grandeur
              indicatifs, non garantis ; les exemples sont des illustrations composites sans lien avec
              un cas réel. Tout investissement comporte un risque de perte en capital ; les
              performances passées ne préjugent pas des performances futures.
            </p>
          </div>
          <p>
            Pour prolonger cette lecture : les espaces dédiés aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>. Ces outils et pages sont informatifs et ne constituent pas un conseil personnalisé.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Avant de répartir votre épargne entre sécurité, croissance et immobilier, confrontez vos hypothèses à votre situation." />
    </>
  );
}
