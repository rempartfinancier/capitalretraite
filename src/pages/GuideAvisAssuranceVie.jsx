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
    a: "Avec prudence. Ceux qui écrivent le font souvent après une bonne année de marché ou un incident, et certains sites sont rémunérés à la commission. Les avis renseignent surtout sur le service, rarement sur le coût réel ou sur ce qui vous convient. Vérifiez les frais et les supports dans les documents du contrat.",
  },
  {
    q: "Quelle note globale donnez-vous à l'assurance-vie pour la retraite ?",
    a: `Notre grille éditoriale lui donne ${noteTexte(noteAv)} en pondération neutre. Ses points forts sont la disponibilité, la fiscalité après ${dureeAv} ans et la transmission. Les frais et le risque, eux, dépendent du contrat et des supports choisis. Ce jugement date de ${DATE_NOTATION}.`,
  },
  {
    q: "Que change le seuil de 8 ans pour l'assurance-vie ?",
    a: `Après ${dureeAv} ans, les gains d'un rachat bénéficient d'un abattement annuel de ${euros(abattement)} pour une personne seule et d'un taux d'impôt réduit de ${pct(FISCALITE.avTauxReduitApres8Ans)} sous le seuil de ${euros(AV_RACHAT.seuilPrimesTauxReduit)} de primes, plus les prélèvements sociaux. Avant ${dureeAv} ans, le prélèvement est plus lourd. Règles à vérifier à la date du rachat.`,
  },
  {
    q: "Le fonds en euros est-il vraiment sans risque ?",
    a: `Le capital y est garanti par l'assureur, mais pas contre sa défaillance au-delà du plafond du fonds de garantie, de l'ordre de ${euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assuré et par assureur (à vérifier). Le rendement est modeste, et votre épargne peut perdre du pouvoir d'achat si l'inflation va plus vite.`,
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
          <span className="eyebrow">Assurance-vie</span>
          <h1>Avis sur l'assurance-vie pour la retraite : ce que disent les chiffres</h1>
          <p className="sub">
            Ce que valent les avis en ligne, notre note sur 5 critères, et ce que vous payez en
            sortant après {dureeAv} ans. Nous ne citons aucun contrat ni aucun témoignage.
          </p>
          <DatesPage publie={V6_BIG5.publie} modifie={V6_BIG5.modifie} />
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <EnBref>
            sur notre grille éditoriale en 5 critères, l'assurance-vie
            obtient {noteTexte(noteAv)}. Elle est forte sur la disponibilité, la fiscalité
            après {dureeAv} ans et la transmission. Le reste dépend du contrat : ses frais et ses
            supports (fonds en euros, unités de compte) font la différence entre un bon et un mauvais
            placement. Ce jugement date de {DATE_NOTATION}.
          </EnBref>
          <p>
            Quand on cherche un avis sur l'assurance-vie, on trouve surtout des notes sur des contrats
            précis. Nous jugeons ici l'<strong>assurance-vie en général</strong>, avec la même
            méthode que pour le PER, et nous donnons les chiffres à connaître avant d'en ouvrir une.
          </p>
          <Sommaire
            items={[
              ["avis-en-ligne", "Pourquoi les avis en ligne sur l'assurance-vie sont-ils peu fiables ?"],
              ["grille", "Comment notons-nous l'assurance-vie sur 5 critères ?"],
              ["notes", "Quelles notes pour l'assurance-vie, critère par critère ?"],
              ["fonds-euros-uc", "Fonds en euros ou unités de compte : que change la composition ?"],
              ["fiscalite", "Que change la fiscalité après 8 ans ?"],
              ["transmission", "Transmission et garantie : quels plafonds ?"],
              ["exemple", "Que donne un rachat total après 20 ans ?"],
              ["points-forts", "Quels sont les points forts et les limites de l'assurance-vie ?"],
              ["scenarios", "Trois scénarios, et ce que nous ne savons pas"],
              ["questions", "Quelles questions poser avant de choisir ?"],
              ["methode", "Ce que notre note mesure, et ce qu'elle ne mesure pas"],
              ["conflits", "Quels conflits d'intérêts devez-vous connaître ?"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre avis"],
            ]}
          />

          <h2 id="avis-en-ligne">Pourquoi les avis en ligne sur l'assurance-vie sont-ils peu fiables ?</h2>
          <Reponse>
            Leurs auteurs ne sont pas représentatifs, certains sites sont rémunérés, et l'avis porte sur
            le passé. Vous apprenez qu'un contrat a convenu à quelqu'un. Vous ne savez ni ce qu'il a
            payé en frais, ni le risque qu'il a pris, ni sa tranche d'imposition, ni la durée de son
            placement.
          </Reponse>
          <ol>
            <li>
              <strong>Seuls les extrêmes écrivent.</strong> Un contrat ordinaire, sans incident ni
              surprise, ne suscite presque jamais d'avis.
            </li>
            <li>
              <strong>Le site peut être payé.</strong> S'il touche une commission à la souscription, il
              peut mettre en avant les contrats qui le rémunèrent le mieux. Cherchez comment il gagne
              sa vie.
            </li>
            <li>
              <strong>Le rendement cité est passé.</strong> Celui d'un fonds en euros ou d'un autre
              support varie d'une année à l'autre, et une bonne année ne prédit pas la suivante.
            </li>
            <li>
              <strong>L'auteur n'est pas vous.</strong> Un même contrat peut être excellent pour un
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
            Nous notons de 1 à 5 le coût, le risque de perte, la disponibilité, la fiscalité d'entrée et
            de sortie, et l'adéquation à la retraite. Un 5 est la note la plus favorable à l'épargnant.
            La moyenne est pondérée selon la TMI, avec la même grille que pour le PER et les
            classes d'actifs.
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
            Ces poids et ces notes sont nos choix. Si vous n'êtes pas d'accord, refaites le calcul avec
            les vôtres : si vous devez pouvoir retirer l'argent à tout moment, par exemple, donnez
            plus de poids à la disponibilité.
          </p>

          <h2 id="notes">Quelles notes pour l'assurance-vie, critère par critère ?</h2>
          <Reponse>
            Notre jugement de {DATE_NOTATION} : coût {NOTES.assuranceVie.cout}/5, risque{" "}
            {NOTES.assuranceVie.risque}/5, disponibilité {NOTES.assuranceVie.disponibilite}/5,
            fiscalité {NOTES.assuranceVie.fiscalite}/5, adéquation retraite{" "}
            {NOTES.assuranceVie.adequation}/5, soit {noteTexte(noteAv)} en pondération neutre
            ({noteTexte(noteAvHaute)} TMI élevée, {noteTexte(noteAvBasse)} TMI faible). Sa
            souplesse est son meilleur atout. Son coût dépend surtout du contrat choisi.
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
            Beaucoup. Le fonds en euros garantit le capital mais rapporte peu, les unités de compte
            peuvent rapporter plus mais vous risquez une perte. Notre exemple suppose{" "}
            {pct(netEuros)} net pour le fonds en euros et {pct(netUc)} net pour les unités de
            compte : ce sont des hypothèses de calcul.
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
            Le calcul suppose un rendement identique chaque année. Dans la vie d'un contrat, celui des
            unités de compte varie et peut être négatif certaines années : la dernière ligne du
            tableau est la moins certaine des trois. Pour le détail des risques, voyez <a href="/guide/risques-assurance-vie">les risques de l'assurance-vie</a>.
          </p>

          <h2 id="fiscalite">Que change la fiscalité après 8 ans ?</h2>
          <Reponse>
            Au-delà de {dureeAv} ans, les gains rachetés bénéficient d'un abattement annuel de{" "}
            {euros(abattement)} (personne seule) et d'un taux d'impôt de {pct(FISCALITE.avTauxReduitApres8Ans)}{" "}
            sous {euros(AV_RACHAT.seuilPrimesTauxReduit)} de primes non remboursées, plus{" "}
            {pct(FISCALITE.prelevementsSociaux.assuranceVie)} de prélèvements sociaux. Vérifiez ces
            règles avant chaque rachat, car elles peuvent changer.
          </Reponse>
          <p>
            Seule la part de gains du rachat est imposée ; le capital versé ne l'est pas. Nous
            donnons {NOTES.assuranceVie.fiscalite}/5 à la fiscalité, parce que l'assurance-vie
            n'offre aucun avantage à l'entrée mais permet d'étaler les retraits et de transmettre
            dans de bonnes conditions. Les cas particuliers (primes avant 2017,
            seuil de {euros(AV_RACHAT.seuilPrimesTauxReduit)} dépassé, plusieurs contrats) changent le calcul :
            voyez <a href="/guide/combien-coute-une-assurance-vie">le coût d'une assurance-vie</a> et{" "}
            <a href="/guide/pea-ou-assurance-vie">le comparatif PEA ou assurance-vie</a>.
          </p>

          <h2 id="transmission">Transmission et garantie : quels plafonds ?</h2>
          <Reponse>
            Pour les versements avant 70 ans, chaque bénéficiaire peut recevoir hors succession
            jusqu'à {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} sans droits ; après 70 ans,
            l'abattement est de {euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)} pour l'ensemble des
            bénéficiaires. Le fonds de garantie couvre, en cas de défaillance de l'assureur, jusqu'à{" "}
            {euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assuré et par assureur (plafond à vérifier).
          </Reponse>
          <p>
            Les abattements relèvent des articles 990 I (versements avant 70 ans) et 757 B (versements
            après 70 ans) du code général des impôts, le plafond du fonds de garantie du code des
            assurances. Relisez aussi votre clause bénéficiaire, trop souvent laissée à sa rédaction
            standard : une clause inadaptée peut effacer l'avantage.
          </p>

          <h2 id="exemple">Que donne un rachat total après {H.dureeAnnees} ans ?</h2>
          <Reponse>
            Avec {euros(H.versementMensuel)} par mois pendant {H.dureeAnnees} ans ({euros(verse)} versés)
            et {pct(tauxNet)} net, le capital est de l'ordre de {euros(capital)}, dont {euros(gains)} de
            gains. Un rachat total après {dureeAv} ans entraîne, dans ce cas simple, environ{" "}
            {euros(totalImpot)} d'impôt et de prélèvements.
          </Reponse>
          <p>
            Hypothèses du calcul : {pct(H.rendementBrutPct)} brut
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
            Mieux vaut étaler : des rachats partiels sur plusieurs années utilisent
            l'abattement annuel plus efficacement qu'un rachat total unique. Si vous avez aussi un
            PER ou un PEA, voyez{" "}
            <a href="/guide/ordre-de-decaissement-retraite">dans quel ordre les vider à la retraite</a>
            . Et pour refaire le calcul avec vos chiffres, utilisez{" "}
            <a href="/simulateur-retraite">le simulateur retraite</a>.
          </p>

          <h2 id="points-forts">Quels sont les points forts et les limites de l'assurance-vie ?</h2>
          <Reponse>
            Points forts : disponibilité, souplesse des supports, fiscalité des gains après{" "}
            {dureeAv} ans, transmission. Limites : pas de déduction à l'entrée, frais de contrat et de
            supports parfois élevés, fonds en euros peu rémunérateurs, UC risquées. Tout cela vaut
            pour la plupart des contrats, mais les frais varient beaucoup de l'un à l'autre.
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
              "Aucune déduction fiscale à l'entrée, donc aucun avantage immédiat.",
              "Frais d'entrée, de gestion et de supports qui peuvent peser lourd sur un contrat bancaire traditionnel.",
              "Fonds en euros dont le rendement peut rester inférieur à l'inflation.",
              "Unités de compte exposées à une perte en capital, surtout proche de la sortie.",
            ]}
          />
          <ARetenir
            points={[
              "Ce que rapporte une assurance-vie dépend des supports choisis et des frais du contrat.",
              `Le seuil de ${dureeAv} ans change la fiscalité des gains : il se compte à partir de l'ouverture du contrat.`,
              "L'argent reste disponible, ce qui peut aussi pousser à des retraits prématurés : rien ne vous oblige à le garder pour la retraite.",
            ]}
          />

          <h2 id="scenarios">Trois scénarios, et ce que nous ne savons pas</h2>
          <Reponse>
            Nous reprenons l'exemple avec une composition prudente, mixte ou dynamique. Les écarts
            montrent le poids du rendement supposé et des frais. Personne ne connaît ces deux
            chiffres à l'avance, ni l'assureur ni le conseiller : lisez le tableau comme un test
            d'hypothèses.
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
            <li>Rester sur un fonds en euros par défaut alors que l'argent ne servira que dans longtemps.</li>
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

          <h2 id="methode">Ce que notre note mesure, et ce qu'elle ne mesure pas</h2>
          <Reponse>
            La note est un jugement éditorial sur cinq critères, daté de {DATE_NOTATION}, pour une
            assurance-vie « moyenne ». Elle ne mesure ni la satisfaction des clients, ni la
            performance d'un contrat, ni la solidité d'un assureur. Lisez toujours les documents du
            contrat avant de signer.
          </Reponse>
          <ul>
            <li><strong>Objet noté</strong> : l'assurance-vie comme catégorie, supposée mêler fonds en euros et unités de compte.</li>
            <li><strong>Sources</strong> : textes officiels et publications institutionnelles en fin de page ; ordres de grandeur de rendements et de frais lus dans nos hypothèses de {DATE_NOTATION}.</li>
            <li><strong>Notes</strong> : attribuées par l'équipe éditoriale, sans enquête auprès de clients ; contestables et révisées avec la réglementation.</li>
            <li><strong>Aucun avis client</strong> : ni étoiles, ni témoignages, ni enquête de satisfaction n'entrent dans la note.</li>
            <li><strong>Limite principale</strong> : la grille ne distingue pas un contrat bancaire traditionnel d'un contrat en ligne, dont les frais diffèrent fortement.</li>
          </ul>

          <h2 id="conflits">Quels conflits d'intérêts devez-vous connaître ?</h2>
          <p>{CONFLIT_INTERETS}</p>
          <p>
            Cette page ne cite aucun assureur ni contrat. Comparez notre grille à d'autres sources,
            notamment{" "}
            <a href="https://www.amf-france.org/fr/espace-epargnants" target="_blank" rel="noopener noreferrer">l'espace épargnants de l'AMF</a>,
            et à lire <a href="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">le coût d'un
            conseiller en gestion de patrimoine</a> pour comprendre ce que rémunère un accompagnement.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre avis</h2>
          <p>
            L'assurance-vie, notée {noteTexte(noteAv)} sur notre grille neutre, convient bien si vous
            voulez garder la main sur votre argent et si vous avez au moins {dureeAv} ans devant
            vous. Si vous cherchez surtout à réduire votre impôt dès cette année, regardez plutôt le
            PER. Dans les deux cas, commencez par les frais et les supports du contrat : ils comptent
            davantage que sa réputation en ligne. Voyez aussi{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a> et{" "}
            <a href="/guide/meilleure-assurance-vie-retraite">le comparatif par profil</a>.
          </p>
          <p>
            Pour une vue d'ensemble, lisez le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide de la retraite par
            capitalisation</a>, parcourez{" "}
            <a href="/retraite-par-capitalisation">nos guides classés par profil</a> ou voyez{" "}
            <a href="/strategies/assurance-vie-retraite">comment utiliser l'assurance-vie pour la
            retraite</a>. Si vous voulez en parler, le{" "}
            <a href="/bilan-retraite">bilan retraite</a> est gratuit.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/avis-per-retraite-ce-que-disent-les-chiffres", "Avis sur le PER pour la retraite : ce que disent les chiffres"],
              ["/guide/avis-fonds-euros-etf-monde-scpi-retraite", "Avis sur les fonds en euros, les ETF monde et les SCPI"],
              ["/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation", "PER, assurance-vie, courtier, PEA, SCPI : la grille de choix"],
              ["/guide/risques-assurance-vie", "Les risques de l'assurance-vie"],
              ["/guide/immobilier-locatif-ou-assurance-vie", "Immobilier locatif ou assurance-vie"],
            ]}
          />
          <Sources
            sources={pickSources("spAvFonctionnement", "spAvRachat", "spPrelevementsSociaux", "impotsRevenusMobiliers", "bofip", "amfEpargnants", "franceAssureurs", "orias")}
          />

          <div className="note">
            <p>
              Cette page est générale et ne constitue pas un conseil personnalisé. Les notes sont un
              jugement éditorial daté de {DATE_NOTATION} sur une catégorie de placement ; elles ne
              reposent sur aucune donnée de satisfaction client. Les exemples chiffrés sont fictifs,
              aucun rendement n'est promis et les règles fiscales peuvent évoluer. Tout investissement comporte un risque de perte en capital ; les
              performances passées ne préjugent pas des performances futures.
            </p>
          </div>
          <p>
            Nous avons aussi des guides pour les <a href="/salaries">salariés</a>, les <a href="/independants">indépendants</a> et les <a href="/professions-liberales">professions libérales</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Avant d'ouvrir ou de conserver une assurance-vie, vérifiez frais, supports et clause bénéficiaire." />
    </>
  );
}
