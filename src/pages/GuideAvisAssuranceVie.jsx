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
  AV_RACHAT,
  FISCALITE,
  GARANTIES,
  TRANSMISSION,
  V6_AVIS_AV,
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
const H = V6_AVIS_AV;
const PATH = "/guide/avis-assurance-vie-retraite-ce-que-disent-les-chiffres";
const TITRE = "Avis sur l'assurance-vie pour la retraite : ce que disent les chiffres";
const DESCRIPTION =
  "Avis assurance-vie retraite : pourquoi les avis en ligne trompent, notre grille de notation sur 5 critères, fiscalité après 8 ans, transmission, limites et conflits d'intérêts.";

const dureeAv = AV_RACHAT.dureeTauxReduitAnnees;
const tauxNet = H.rendementBrutPct - H.fraisAnnuelsPct;
const capital = capitalConstitue(H.versementMensuel, tauxNet, H.dureeAnnees);
const verse = totalVerse(H.versementMensuel, H.dureeAnnees);
const gains = capital - verse;
const abattement = FISCALITE.avAbattementAnnuelSeul;
const irGains = (Math.max(gains - abattement, 0) * FISCALITE.avTauxReduitApres8Ans) / 100;
const psGains = (gains * FISCALITE.prelevementsSociaux.assuranceVie) / 100;
const totalImpot = irGains + psGains;

// Composition du contrat : rendement net de frais de l'exemple (fonds en euros déjà net de frais de gestion, UC nettes des frais annuels)
const partEuros = H.partFondsEurosPct;
const netEuros = H.rendementFondsEurosPct;
const netUc = H.rendementUcPct - H.fraisAnnuelsPct;
const netMixte = (partEuros * netEuros + (100 - partEuros) * netUc) / 100;
const compositions = [
  { nom: "100 % fonds en euros", taux: netEuros },
  { nom: `${partEuros} % fonds en euros, ${100 - partEuros} % unités de compte`, taux: netMixte },
  { nom: "100 % unités de compte (actions)", taux: netUc },
];

const noteAv = noteMoyenne("assuranceVie");
const noteAvHaute = noteMoyenne("assuranceVie", "tmiElevee");
const noteAvBasse = noteMoyenne("assuranceVie", "tmiFaible");

export const FAQ = [
  {
    q: "Peut-on se fier aux avis en ligne sur l'assurance-vie ?",
    a: "Avec prudence. Les avis viennent d'épargnants qui choisissent d'écrire, souvent après une bonne année de marché ou un incident, et parfois de sites rémunérés à la commission. Ils renseignent surtout sur le service, rarement sur le coût réel ni sur l'adéquation à votre profil. Les frais et les supports se vérifient dans les documents du contrat.",
  },
  {
    q: "Quelle note globale donnez-vous à l'assurance-vie pour la retraite ?",
    a: `C'est une enveloppe souple, pas un rendement. Notre grille éditoriale lui donne ${noteTexte(noteAv)} en pondération neutre : disponibilité, fiscalité après ${dureeAv} ans et transmission la servent bien, les frais et le risque dépendent des supports. Jugement daté de ${DATE_NOTATION}, à confronter à votre situation.`,
  },
  {
    q: "Que change le seuil de 8 ans pour l'assurance-vie ?",
    a: `Après ${dureeAv} ans, les gains d'un rachat bénéficient d'un abattement annuel de ${euros(abattement)} pour une personne seule et d'un taux d'impôt réduit de ${pct(FISCALITE.avTauxReduitApres8Ans)} sous le seuil de ${euros(AV_RACHAT.seuilPrimesTauxReduit)} de primes, plus les prélèvements sociaux. Avant ${dureeAv} ans, le prélèvement est plus lourd. Règles à vérifier à la date du rachat.`,
  },
  {
    q: "Le fonds en euros est-il vraiment sans risque ?",
    a: `Le capital y est garanti par l'assureur, mais pas contre sa défaillance au-delà du plafond du fonds de garantie, de l'ordre de ${euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assuré et par assureur (à vérifier). Le rendement est modeste et son pouvoir d'achat peut baisser avec l'inflation. Garanti ne veut pas dire rentable.`,
  },
  {
    q: "L'assurance-vie est-elle avantageuse pour transmettre ?",
    a: `Pour les versements avant 70 ans, chaque bénéficiaire désigné peut recevoir, en dehors de la succession, jusqu'à ${euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} sans droits, selon la règle en vigueur. Après 70 ans, l'abattement est de ${euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)} pour l'ensemble des bénéficiaires. Les intérêts et la clause bénéficiaire changent le résultat.`,
  },
  {
    q: "Peut-on perdre de l'argent en assurance-vie ?",
    a: "Oui sur les unités de compte : leur valeur varie avec les marchés, et une baisse proche de la sortie peut réduire le capital en dessous des sommes versées. Le fonds en euros limite ce risque, mais il peut aussi rapporter moins que l'inflation. Les frais, d'entrée, de gestion ou de supports, pèsent aussi sur le résultat.",
  },
  {
    q: "Pourquoi ne notez-vous pas des contrats ou des assureurs ?",
    a: "Parce que nous ne détenons ni données de satisfaction ni historique de performance indépendants sur des contrats nommés, et que noter des produits que nous pourrions distribuer créerait un conflit d'intérêts. Nous notons des catégories avec une méthode publiée, que vous pouvez appliquer vous-même à n'importe quel contrat.",
  },
];

export default function GuideAvisAssuranceVie() {
  return (
    <>
      <ArticleJsonLd path={PATH} titre={TITRE} description={DESCRIPTION} publie={V6_BIG5.publie} modifie={V6_BIG5.modifie} faq={FAQ} />
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Avis · Assurance-vie · Retraite par capitalisation</span>
          <h1>Avis sur l'assurance-vie pour la retraite : ce que disent les chiffres</h1>
          <p className="sub">
            Pourquoi les avis en ligne sont de mauvais juges, une grille éditoriale en 5 critères
            appliquée à l'enveloppe assurance-vie, la fiscalité après {dureeAv} ans et la
            transmission. Aucun contrat nommé, aucun témoignage.
          </p>
          <DatesPage publie={V6_BIG5.publie} modifie={V6_BIG5.modifie} />
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <EnBref>
            l'assurance-vie est une enveloppe souple, qui vaut ce que valent ses supports (fonds
            en euros, unités de compte) et ses frais. Sur notre grille
            éditoriale en 5 critères, elle obtient {noteTexte(noteAv)} : forte sur la disponibilité,
            la fiscalité après {dureeAv} ans et la transmission. Jugement daté de {DATE_NOTATION},
            sur une catégorie, sans contrat nommé.
          </EnBref>
          <p>
            « Avis assurance-vie retraite » : la requête renvoie surtout des notes sur des contrats
            précis. Cette page juge à la place l'<strong>enveloppe assurance-vie</strong> avec la
            même méthode que pour le PER, et vous donne les chiffres à connaître. Les profils sont
            des illustrations composites, sans lien avec un cas réel.
          </p>
          <Sommaire
            items={[
              ["avis-en-ligne", "Pourquoi les avis en ligne sur l'assurance-vie sont-ils peu fiables ?"],
              ["grille", "Comment notons-nous l'assurance-vie sur 5 critères ?"],
              ["notes", "Quelles notes pour l'assurance-vie, critère par critère ?"],
              ["fonds-euros-uc", "Fonds en euros ou unités de compte : que change la composition ?"],
              ["fiscalite", "Que change la fiscalité après 8 ans ?"],
              ["transmission", "Quels points forts et vigilances pour la transmission et la garantie ?"],
              ["exemple", "Que donne un rachat total après 20 ans ?"],
              ["points-forts", "Quels sont les points forts et les limites de l'assurance-vie ?"],
              ["scenarios", "Quels scénarios, et que ne savons-nous pas ?"],
              ["questions", "Quelles questions poser avant de choisir ?"],
              ["methode", "Quelle méthode, et quelles limites ?"],
              ["conflits", "Quels conflits d'intérêts devez-vous connaître ?"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Que retenir de notre analyse ?"],
            ]}
          />

          <h2 id="avis-en-ligne">Pourquoi les avis en ligne sur l'assurance-vie sont-ils peu fiables ?</h2>
          <Reponse>
            Parce que leurs auteurs ne sont pas représentatifs, que certains sites sont rémunérés
            et que l'avis porte sur le passé, sans connaître votre profil. Un avis dit qu'un contrat a convenu
            à son auteur ; il ne dit ni les frais payés, ni le risque pris, ni la TMI, ni l'horizon.
          </Reponse>
          <ol>
            <li>
              <strong>Biais de sélection</strong> : un contrat « ordinaire », sans incident ni
              surprise, ne suscite presque jamais d'avis.
            </li>
            <li>
              <strong>Affiliation</strong> : un site rémunéré à la souscription peut mettre en avant
              les contrats qui le rémunèrent le mieux. Il est légitime de demander comment il est rémunéré.
            </li>
            <li>
              <strong>Rendement passé</strong> : le rendement d'un fonds en euros ou d'un support
              varie d'une année à l'autre ; il ne prédit pas le suivant. Une bonne année n'est pas
              une preuve de qualité durable.
            </li>
            <li>
              <strong>Absence de profil</strong> : un même contrat peut être excellent pour un
              investisseur autonome et inadapté à quelqu'un qui souhaite être accompagné.
            </li>
          </ol>
          <p>
            Retenez des avis ce qui concerne le service (délais de rachat, qualité de l'espace en
            ligne), puis vérifiez les frais dans la notice. Pour comprendre pourquoi le rendement
            affiché déçoit souvent, lisez{" "}
            <a href="/guide/pourquoi-votre-assurance-vie-rapporte-peu">pourquoi votre
            assurance-vie rapporte peu</a>.
          </p>

          <h2 id="grille">Comment notons-nous l'assurance-vie sur 5 critères ?</h2>
          <Reponse>
            Chaque critère reçoit une note de 1 à 5, la note 5 étant la plus favorable à
            l'épargnant : coût, risque de perte, disponibilité, fiscalité d'entrée et de sortie, adéquation à la
            retraite. La moyenne est pondérée selon la TMI. La grille est strictement la même que
            pour le PER et pour les classes d'actifs.
          </Reponse>
          <Tableau
            legende="Grille éditoriale commune : critères et question posée"
            colonnes={["Critère", "Ce que la note mesure", "Question posée"]}
            lignes={CRITERES.map((c) => [c.label, c.mesure, c.question])}
          />
          <Tableau
            legende="Échelle de notation"
            colonnes={["Note", "Signification"]}
            lignes={ECHELLE.map(([n, t]) => [String(n), t])}
          />
          <Tableau
            legende="Pondération selon le profil (somme = 100 %)"
            colonnes={["Critère", ...Object.values(PROFILS).map((p) => p.label)]}
            lignes={CRITERES.map((c) => [c.label, ...Object.values(PROFILS).map((p) => pct(p.poids[c.id]))])}
          />
          <p>
            Pondération et notes sont un choix éditorial, que nous rendons visible pour que vous
            puissiez les contester et refaire le calcul avec vos propres poids.
          </p>

          <h2 id="notes">Quelles notes pour l'assurance-vie, critère par critère ?</h2>
          <Reponse>
            Notre jugement de {DATE_NOTATION} : coût {NOTES.assuranceVie.cout}/5, risque{" "}
            {NOTES.assuranceVie.risque}/5, disponibilité {NOTES.assuranceVie.disponibilite}/5,
            fiscalité {NOTES.assuranceVie.fiscalite}/5, adéquation retraite{" "}
            {NOTES.assuranceVie.adequation}/5, soit {noteTexte(noteAv)} en pondération neutre
            ({noteTexte(noteAvHaute)} TMI élevée, {noteTexte(noteAvBasse)} TMI faible). Sa
            souplesse fait sa force ; son coût dépend surtout du contrat choisi.
          </Reponse>
          <Tableau
            legende={`Notes éditoriales de l'assurance-vie (jugement de ${DATE_NOTATION})`}
            colonnes={["Critère", "Note", "Pourquoi"]}
            lignes={[
              [CRITERES[0].label, `${NOTES.assuranceVie.cout} / 5`, "Les frais varient beaucoup entre un contrat bancaire traditionnel et un contrat en ligne ; à vérifier contrat par contrat (voir le coût d'une assurance-vie)."],
              [CRITERES[1].label, `${NOTES.assuranceVie.risque} / 5`, "Fonds en euros protecteur, unités de compte exposées : note intermédiaire pour un contrat qui mêle les deux."],
              [CRITERES[2].label, `${NOTES.assuranceVie.disponibilite} / 5`, "Rachat possible à tout moment, sous réserve du délai de traitement et de la fiscalité."],
              [CRITERES[3].label, `${NOTES.assuranceVie.fiscalite} / 5`, `Pas de déduction à l'entrée ; régime favorable des gains après ${dureeAv} ans et cadre successoral spécifique.`],
              [CRITERES[4].label, `${NOTES.assuranceVie.adequation} / 5`, "Polyvalente pour compléter une retraite : capital, rachats programmés, rente possible ; moins incitative que le PER."],
              ["Note moyenne (neutre)", noteTexte(noteAv), "Moyenne pondérée à poids égaux."],
            ]}
          />

          <h2 id="fonds-euros-uc">Fonds en euros ou unités de compte : que change la composition ?</h2>
          <Reponse>
            Beaucoup : le fonds en euros garantit le capital mais rapporte peu, les unités de compte
            offrent un potentiel plus élevé avec un risque de perte. Notre exemple suppose{" "}
            {pct(netEuros)} net pour le fonds en euros et {pct(netUc)} net pour les unités de
            compte, des hypothèses d'école, non des prévisions.
          </Reponse>
          <Definition terme="Fonds en euros">
            support d'une assurance-vie dont le capital est garanti par l'assureur, avec un
            rendement annuel variable annoncé en fin d'année, net des frais de gestion du contrat.
          </Definition>
          <Definition terme="Unité de compte (UC)">
            support de placement (action, obligation, ETF, immobilier) dont la valeur fluctue : le
            risque de perte en capital est supporté par l'épargnant.
          </Definition>
          <Tableau
            legende={`Capital après ${H.dureeAnnees} ans de versements de ${euros(H.versementMensuel)} par mois, selon la composition (illustration, rendements nets de frais supposés constants)`}
            colonnes={["Composition du contrat", "Rendement net supposé", "Capital obtenu", "Dont gains"]}
            lignes={compositions.map((c) => {
              const cap = capitalConstitue(H.versementMensuel, c.taux, H.dureeAnnees);
              return [c.nom, pct(Math.round(c.taux * 100) / 100), euros(cap), euros(cap - verse)];
            })}
          />
          <p>
            Ce tableau ne dit pas qu'une composition est « meilleure » : il montre l'effet d'une
            hypothèse. Le rendement réel des unités de compte n'est pas constant et peut être négatif
            certaines années, contrairement à l'hypothèse lissée du calcul. Pour le détail des
            risques, voyez <a href="/guide/risques-assurance-vie">les risques de l'assurance-vie</a>.
          </p>

          <h2 id="fiscalite">Que change la fiscalité après 8 ans ?</h2>
          <Reponse>
            Au-delà de {dureeAv} ans, les gains rachetés bénéficient d'un abattement annuel de{" "}
            {euros(abattement)} (personne seule) et d'un taux d'impôt de {pct(FISCALITE.avTauxReduitApres8Ans)}{" "}
            sous {euros(AV_RACHAT.seuilPrimesTauxReduit)} de primes non remboursées, plus{" "}
            {pct(FISCALITE.prelevementsSociaux.assuranceVie)} de prélèvements sociaux. Règles à
            vérifier à la date de chaque rachat.
          </Reponse>
          <p>
            Cette fiscalité s'applique à la part de gains du rachat, pas au capital versé. Elle
            explique pourquoi l'assurance-vie obtient une note de fiscalité de{" "}
            {NOTES.assuranceVie.fiscalite}/5 : pas d'avantage à l'entrée, mais une sortie
            progressive et un cadre successoral avantageux. Les cas particuliers (primes avant 2017,
            seuil de {euros(AV_RACHAT.seuilPrimesTauxReduit)} dépassé, plusieurs contrats) changent le calcul :
            voyez <a href="/guide/combien-coute-une-assurance-vie">le coût d'une assurance-vie</a> et{" "}
            <a href="/guide/pea-ou-assurance-vie">le comparatif PEA ou assurance-vie</a>.
          </p>

          <h2 id="transmission">Quels points forts et vigilances pour la transmission et la garantie ?</h2>
          <Reponse>
            Pour les versements avant 70 ans, chaque bénéficiaire peut recevoir hors succession
            jusqu'à {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} sans droits ; après 70 ans,
            l'abattement est de {euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)} pour l'ensemble des
            bénéficiaires. Le fonds de garantie couvre, en cas de défaillance de l'assureur, jusqu'à{" "}
            {euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assuré et par assureur (plafond à vérifier).
          </Reponse>
          <p>
            Ces montants sont des ordres de grandeur légaux à vérifier à la date de votre décision :
            les abattements relèvent des articles 990 I (versements avant 70 ans) et 757 B (versements
            après 70 ans) du code général des impôts, le plafond du fonds de
            garantie du code des assurances. La clause
            bénéficiaire, trop souvent laissée à sa rédaction standard, conditionne l'efficacité de
            l'ensemble : une clause inadaptée peut effacer l'avantage.
          </p>

          <h2 id="exemple">Que donne un rachat total après {H.dureeAnnees} ans ?</h2>
          <Reponse>
            Avec {euros(H.versementMensuel)} par mois pendant {H.dureeAnnees} ans ({euros(verse)} versés)
            et {pct(tauxNet)} net, le capital est de l'ordre de {euros(capital)}, dont {euros(gains)} de
            gains. Un rachat total après {dureeAv} ans entraîne, dans ce cas simple, environ{" "}
            {euros(totalImpot)} d'impôt et de prélèvements.
          </Reponse>
          <p>
            Hypothèses (illustration composite, non une prévision) : {pct(H.rendementBrutPct)} brut
            moins {pct(H.fraisAnnuelsPct)} de frais annuels, primes versées après le 27 septembre 2017,
            primes non remboursées inférieures à {euros(AV_RACHAT.seuilPrimesTauxReduit)}, rachat total en
            une seule année, contribuable seul, prélèvements sociaux supposés non encore prélevés.
          </p>
          <Tableau
            legende="Fiscalité d'un rachat total après plus de 8 ans (illustration)"
            colonnes={["Élément", "Calcul", "Montant"]}
            lignes={[
              ["Gains du contrat", `${euros(capital)} − ${euros(verse)}`, euros(gains)],
              ["Impôt sur le revenu", `(${euros(gains)} − ${euros(abattement)} d'abattement) × ${pct(FISCALITE.avTauxReduitApres8Ans)}`, euros(irGains)],
              ["Prélèvements sociaux", `${euros(gains)} × ${pct(FISCALITE.prelevementsSociaux.assuranceVie)}`, euros(psGains)],
              ["Total", "impôt + prélèvements", euros(totalImpot)],
            ]}
          />
          <p>
            Dans la réalité, des rachats partiels étalés sur plusieurs années utilisent
            l'abattement annuel plus efficacement qu'un rachat total unique. Voyez{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement à la retraite</a>{" "}
            pour articuler les enveloppes. Le calcul ne vaut pas conseil personnalisé : simulez
            votre cas avec <a href="/simulateur-retraite">le simulateur retraite</a>.
          </p>

          <h2 id="points-forts">Quels sont les points forts et les limites de l'assurance-vie ?</h2>
          <Reponse>
            Points forts : disponibilité, souplesse des supports, fiscalité des gains après{" "}
            {dureeAv} ans, transmission. Limites : pas de déduction à l'entrée, frais de contrat et de
            supports parfois élevés, fonds en euros peu rémunérateurs, UC risquées. Aucune de ces
            qualités n'est propre à un contrat.
          </Reponse>
          <PourQui
            titrePour="Points forts"
            titrePasPour="Limites"
            pour={[
              "Épargne disponible à tout moment, sans blocage jusqu'à la retraite.",
              "Choix entre sécurité (fonds en euros) et potentiel (unités de compte), modifiable dans le temps.",
              `Fiscalité des gains plus favorable après ${dureeAv} ans, avec abattement annuel.`,
              "Cadre de transmission spécifique, hors succession dans certaines limites.",
            ]}
            pasPour={[
              "Aucune déduction fiscale à l'entrée : l'enveloppe n'apporte pas d'avantage immédiat.",
              "Frais d'entrée, de gestion et de supports qui peuvent peser lourd sur un contrat bancaire traditionnel.",
              "Fonds en euros dont le rendement peut rester inférieur à l'inflation.",
              "Unités de compte exposées à une perte en capital, surtout proche de la sortie.",
            ]}
          />
          <ARetenir
            points={[
              "L'assurance-vie est une enveloppe : sa performance dépend des supports et des frais, pas du nom de l'enveloppe.",
              `Le seuil de ${dureeAv} ans change la fiscalité des gains : il se compte à partir de l'ouverture du contrat.`,
              "Sa force est la souplesse, qui peut aussi encourager des retraits prématurés : l'objectif retraite reste à vous de tenir.",
            ]}
          />

          <h2 id="scenarios">Quels scénarios, et que ne savons-nous pas ?</h2>
          <Reponse>
            Trois lectures de l'exemple, en sensibilité d'hypothèses et non en prévision : une
            composition prudente, mixte ou dynamique. Les écarts montrent le poids du rendement
            supposé et des frais, deux paramètres que personne ne connaît à l'avance, ni l'assureur
            ni le conseiller.
          </Reponse>
          <Tableau
            legende="Sensibilité du capital de l'exemple à la composition du contrat"
            colonnes={["Scénario", "Composition", "Capital après versements"]}
            lignes={[
              ["Prudent", compositions[0].nom, euros(capitalConstitue(H.versementMensuel, compositions[0].taux, H.dureeAnnees))],
              ["Médian", compositions[1].nom, euros(capitalConstitue(H.versementMensuel, compositions[1].taux, H.dureeAnnees))],
              ["Dynamique", compositions[2].nom, euros(capitalConstitue(H.versementMensuel, compositions[2].taux, H.dureeAnnees))],
            ]}
          />
          <h3>Ce que nous ne savons pas</h3>
          <ul>
            <li>Les rendements futurs des fonds en euros et des unités de compte.</li>
            <li>Les évolutions fiscales : taux, seuils et abattements peuvent changer.</li>
            <li>Les frais de votre contrat : seuls ses documents contractuels les donnent.</li>
            <li>La satisfaction réelle des clients d'une catégorie : nous n'avons aucune donnée de ce type.</li>
          </ul>
          <h3>Erreurs fréquentes</h3>
          <ul>
            <li>Ouvrir un contrat sans lire la liste complète des frais.</li>
            <li>Rester sur un fonds en euros par défaut sans comparer au besoin de rendement à long terme.</li>
            <li>Négliger la clause bénéficiaire.</li>
            <li>Racheter sans tenir compte de l'ancienneté du contrat.</li>
          </ul>

          <h2 id="questions">Quelles questions poser avant de choisir une assurance-vie ?</h2>
          <Reponse>
            Demandez par écrit l'ensemble des frais, la liste des supports et leurs frais courants,
            les conditions de rachat, la gestion de la clause bénéficiaire et la façon dont votre
            interlocuteur est rémunéré. Comparez deux offres avec la même liste de questions.
          </Reponse>
          <ol>
            <li>Quels frais d'entrée, de gestion annuelle, de supports et d'arbitrage ?</li>
            <li>Quels fonds en euros et quelles unités de compte, avec quels frais courants ?</li>
            <li>Quel est le délai de traitement d'un rachat ?</li>
            <li>La clause bénéficiaire peut-elle être détaillée et modifiée facilement ?</li>
            <li>Comment le distributeur est-il rémunéré (honoraires, commissions) ?</li>
          </ol>
          <PourQui
            pour={[
              "Besoin d'une épargne disponible tout en préparant la retraite.",
              "Horizon de plus de huit ans, avec ou sans projet de transmission.",
              "Frais connus et acceptés.",
            ]}
            pasPour={[
              "Recherche d'un avantage fiscal immédiat à l'entrée (voir plutôt le PER).",
              "Contrat aux frais élevés sans justification.",
              "Épargne à placer sur des supports que le contrat ne propose pas.",
            ]}
          />

          <h2 id="methode">Quelle méthode, et quelles limites ?</h2>
          <Reponse>
            La note mesure un jugement éditorial sur cinq critères, daté de {DATE_NOTATION}, pour
            une enveloppe assurance-vie « moyenne ». Elle ne mesure ni la satisfaction des clients,
            ni la performance d'un contrat, ni la solidité d'un assureur. Elle ne remplace pas la
            lecture des documents contractuels.
          </Reponse>
          <ul>
            <li><strong>Objet noté</strong> : l'enveloppe assurance-vie, supposée mêler fonds en euros et unités de compte ; pas un contrat, pas un assureur.</li>
            <li><strong>Sources</strong> : textes officiels et publications institutionnelles en fin de page ; ordres de grandeur de rendements et de frais lus dans nos hypothèses de {DATE_NOTATION}.</li>
            <li><strong>Notes</strong> : attribuées par l'équipe éditoriale, sans enquête auprès de clients ; contestables et révisées avec la réglementation.</li>
            <li><strong>Aucun avis client</strong> : ni étoiles, ni témoignages, ni enquête de satisfaction n'entrent dans la note.</li>
            <li><strong>Limite principale</strong> : la grille ne distingue pas un contrat bancaire traditionnel d'un contrat en ligne, dont les frais diffèrent fortement.</li>
          </ul>

          <h2 id="conflits">Quels conflits d'intérêts devez-vous connaître ?</h2>
          <p>{CONFLIT_INTERETS}</p>
          <p>
            Cette page ne cite aucun assureur ni contrat. Nous vous invitons à confronter notre
            grille à d'autres sources, notamment{" "}
            <a href="https://www.amf-france.org/fr/espace-epargnants" target="_blank" rel="noopener noreferrer">l'espace épargnants de l'AMF</a>,
            et à lire <a href="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">le coût d'un
            conseiller en gestion de patrimoine</a> pour comprendre ce que rémunère un accompagnement.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Que retenir de notre analyse ?</h2>
          <p>
            L'assurance-vie obtient {noteTexte(noteAv)} sur notre grille neutre. C'est une enveloppe
            polyvalente : elle ne bloque pas l'argent, offre un cadre fiscal favorable après{" "}
            {dureeAv} ans et un cadre de transmission, mais ne donne aucun avantage à l'entrée et
            laisse les frais et le risque à votre charge. La bonne question n'est pas « quelle
            assurance-vie a les meilleurs avis ? » mais « quels frais, quels supports, pour quel
            objectif ? ». Voyez aussi{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a> et{" "}
            <a href="/guide/meilleure-assurance-vie-retraite">le comparatif par profil</a>.
          </p>
          <p>
            Pour replacer cette enveloppe dans un plan complet, voyez le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide de la retraite par
            capitalisation</a>, le <a href="/retraite-par-capitalisation">hub dédié</a> et{" "}
            <a href="/strategies/assurance-vie-retraite">la stratégie assurance-vie</a>. Le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit</a> permet de confronter ces pistes à
            votre situation.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/avis-per-retraite-ce-que-disent-les-chiffres", "Avis sur le PER pour la retraite : ce que disent les chiffres"],
              ["/guide/avis-fonds-euros-etf-monde-scpi-retraite", "Avis sur les fonds en euros, les ETF monde et les SCPI"],
              ["/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation", "La grille de choix des enveloppes"],
              ["/guide/risques-assurance-vie", "Les risques de l'assurance-vie"],
              ["/guide/immobilier-locatif-ou-assurance-vie", "Immobilier locatif ou assurance-vie"],
            ]}
          />
          <Sources
            sources={pickSources("spAvFonctionnement", "spAvRachat", "spPrelevementsSociaux", "impotsRevenusMobiliers", "bofip", "amfEpargnants", "franceAssureurs", "orias")}
          />

          <div className="note">
            <p>
              Cette page est générale et ne constitue pas un conseil personnalisé : elle se limite à
              une piste de réflexion à examiner cas par cas. Les notes sont un jugement éditorial
              daté de {DATE_NOTATION} sur une catégorie, pas sur des produits ; elles ne reposent sur
              aucune donnée de satisfaction client. Les chiffres sont des illustrations composites,
              sans lien avec un cas réel, aucun rendement n'est promis et les règles fiscales
              peuvent évoluer. Tout investissement comporte un risque de perte en capital ; les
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
      <CtaBanner title="Avant d'ouvrir ou de conserver une assurance-vie, vérifiez frais, supports et clause bénéficiaire." />
    </>
  );
}
