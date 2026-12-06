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
import { FISCALITE, V6_AVIS_PER, V6_BIG5, euros, pct } from "../components/hypotheses.js";
import { capitalConstitue, fmt, totalVerse } from "../lib/big5-calculs.js";
import { pickSources } from "../lib/big5-sources.js";
import {
  CONFLIT_INTERETS,
  CRITERES,
  DATE_NOTATION,
  ECHELLE,
  NOTES,
  PROFILS,
  noteCritere,
  noteMoyenne,
  noteTexte,
} from "../lib/big5-notation.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const H = V6_AVIS_PER;
const PATH = "/guide/avis-per-retraite-ce-que-disent-les-chiffres";
const TITRE = "Avis sur le PER pour la retraite : ce que disent les chiffres";
const DESCRIPTION =
  "Avis PER retraite : pourquoi les avis en ligne trompent, notre grille de notation sur 5 critères, chiffres d'adoption officiels, limites et conflits d'intérêts.";

// ---- Exemple chiffré : PER, versements déduits à la TMI d'entrée, sortie en capital ----
const tauxNet = H.rendementBrutPct - H.fraisAnnuelsPct;
const capital = capitalConstitue(H.versementMensuel, tauxNet, H.dureeAnnees);
const verse = totalVerse(H.versementMensuel, H.dureeAnnees);
const gains = capital - verse;
const economieEntree = (verse * H.tmiEntreePct) / 100;
const pfuGains = FISCALITE.pfuIR + FISCALITE.prelevementsSociaux.per;
const impotGains = (gains * pfuGains) / 100;
const scenarios = FISCALITE.tmiOptions
  .filter((t) => t === H.tmiSortieBassePct || t === H.tmiSortieHautePct || t === 41)
  .map((t) => {
    const impotVersements = (verse * t) / 100;
    return { tmi: t, impotVersements, avantage: economieEntree - impotVersements };
  });
const signe = (n) => (n > 0 ? "+" : n < 0 ? "−" : "") + euros(Math.abs(n));

// Notes
const notePer = noteMoyenne("per");
const notePerHaute = noteMoyenne("per", "tmiElevee");
const notePerBasse = noteMoyenne("per", "tmiFaible");
const dispo = NOTES.per.disponibilite;

export const FAQ = [
  {
    q: "Peut-on se fier aux avis en ligne sur le PER ?",
    a: "Avec prudence. Les avis en ligne sont rédigés par des épargnants qui choisissent d'écrire, souvent juste après une souscription ou un désagrément, et parfois par des sites rémunérés à la commission. Ils mesurent rarement le coût réel, le risque pris ou l'adéquation au profil. Mieux vaut vérifier les frais, les supports et les conditions de sortie dans les documents du contrat.",
  },
  {
    q: "Le PER est-il un bon placement pour la retraite ?",
    a: `Le PER est une enveloppe, pas un rendement : sa qualité dépend de votre TMI, de vos frais et des supports choisis. Notre grille éditoriale lui donne ${noteTexte(notePer)} en pondération neutre, ${noteTexte(notePerHaute)} pour une TMI élevée et ${noteTexte(notePerBasse)} pour une TMI faible. C'est un jugement daté, pas une garantie.`,
  },
  {
    q: "Combien d'argent est placé sur les PER en France ?",
    a: `Selon la DG Trésor (publication du ${H.datePublication}), l'encours des PER atteint ${fmt(H.encoursMdEur, 1)} milliards d'euros au ${H.dateEncours}, pour ${fmt(H.titulairesMillions, 1)} millions de titulaires. Ce chiffre mesure l'adoption, pas la qualité : un produit très souscrit n'est pas forcément adapté à votre situation.`,
  },
  {
    q: "Quels sont les principaux défauts du PER ?",
    a: "Trois limites reviennent : l'argent est bloqué jusqu'à la retraite sauf cas de déblocage anticipé prévus par la loi, la sortie est imposée, et l'avantage fiscal disparaît si votre TMI à la sortie est égale ou supérieure à celle de l'entrée. Les frais du contrat et des supports peuvent aussi réduire le gain.",
  },
  {
    q: "L'écart de TMI entre l'entrée et la sortie change-t-il notre avis sur le PER ?",
    a: `Il n'existe pas de seuil légal : tout dépend de l'écart entre la TMI d'entrée et celle de la sortie. Dans notre exemple, une déduction à ${pct(H.tmiEntreePct)} puis une sortie à ${pct(H.tmiSortieBassePct)} donne un avantage net, alors qu'une sortie à ${pct(H.tmiSortieHautePct)} l'annule. À simuler cas par cas.`,
  },
  {
    q: "Peut-on perdre de l'argent sur un PER ?",
    a: "Oui, selon les supports. Un PER investi en unités de compte (actions, ETF, immobilier) peut afficher une valeur inférieure aux sommes versées, notamment en cas de krach proche de la sortie. Un support en euros est garanti par l'assureur mais rémunéré à un niveau modeste, et l'inflation peut éroder le pouvoir d'achat.",
  },
  {
    q: "Pourquoi ne nommez-vous aucun PER ou aucun assureur ?",
    a: "Parce que nous notons des catégories, pas des produits. Un classement de produits nommés suppose des données de satisfaction ou de performance que nous ne détenons pas, et il créerait un conflit d'intérêts avec notre activité de conseil. Nous publions donc la méthode pour que vous puissiez évaluer vous-même tout contrat.",
  },
];

export default function GuideAvisPer() {
  return (
    <>
      <ArticleJsonLd path={PATH} titre={TITRE} description={DESCRIPTION} publie={V6_BIG5.publie} modifie={V6_BIG5.modifie} faq={FAQ} />
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Avis · Épargne retraite · Retraite par capitalisation</span>
          <h1>Avis sur le PER pour la retraite : ce que disent les chiffres</h1>
          <p className="sub">
            Pourquoi les avis en ligne sont de mauvais juges, une grille éditoriale en 5 critères,
            les chiffres d'adoption officiels et les limites de l'exercice. Aucun produit nommé,
            aucun témoignage : une méthode que vous pouvez refaire.
          </p>
          <DatesPage publie={V6_BIG5.publie} modifie={V6_BIG5.modifie} />
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <EnBref>
            le plan d'épargne retraite (PER) pèse {fmt(H.encoursMdEur, 1)} milliards d'euros d'encours
            au {H.dateEncours} (DG Trésor), ce qui ne dit rien de votre cas. Sur
            notre grille éditoriale en 5 critères, le PER obtient {noteTexte(notePer)} : fort pour
            la retraite et la fiscalité d'entrée, faible sur la disponibilité. Jugement daté de{" "}
            {DATE_NOTATION}, sans produit nommé.
          </EnBref>
          <p>
            Vous tapez « avis PER retraite » dans un moteur de recherche et vous obtenez des notes,
            des étoiles et des témoignages sur des contrats précis. Cette page fait autre chose :
            elle juge l'<strong>enveloppe PER</strong> elle-même, avec une méthode publiée, et vous
            explique ce que ces avis peuvent ou non vous apprendre. Les chiffres et profils sont des
            illustrations composites, sans lien avec un cas réel.
          </p>
          <Sommaire
            items={[
              ["avis-en-ligne", "Pourquoi les avis en ligne sur un PER sont-ils peu fiables ?"],
              ["adoption", "Que disent les chiffres officiels d'adoption du PER ?"],
              ["grille", "Comment notons-nous le PER sur 5 critères ?"],
              ["notes", "Quelles notes pour le PER, critère par critère ?"],
              ["points-forts", "Quels sont les points forts et les limites du PER ?"],
              ["profil", "La note change-t-elle selon la TMI ?"],
              ["exemple", "Quel avantage fiscal du PER selon la TMI à la sortie ?"],
              ["scenarios", "Scénarios : que se passe-t-il si les hypothèses changent ?"],
              ["questions", "Quelles questions poser avant de choisir ?"],
              ["methode", "Quelle méthode, et quelles limites ?"],
              ["conflits", "Quels conflits d'intérêts devez-vous connaître ?"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Que retenir de notre analyse ?"],
            ]}
          />

          <h2 id="avis-en-ligne">Pourquoi les avis en ligne sur un PER sont-ils peu fiables ?</h2>
          <Reponse>
            Parce qu'ils sont écrits par un échantillon non représentatif, souvent rémunéré ou
            affilié, sur des performances passées, sans connaître votre profil. Un avis dit « ce
            contrat m'a convenu » ; il ne dit pas si ce contrat vous convient, à vous, avec votre
            TMI, votre horizon et votre tolérance au risque.
          </Reponse>
          <p>Quatre biais reviennent, quelle que soit la source :</p>
          <ol>
            <li>
              <strong>Biais de sélection</strong> : on écrit un avis quand on est très content ou
              très mécontent. La majorité silencieuse, qui n'a eu ni gain spectaculaire ni problème,
              est absente.
            </li>
            <li>
              <strong>Affiliation</strong> : certains sites de comparaison perçoivent une commission
              lorsqu'un lecteur souscrit. Leur classement peut refléter ce que l'on leur verse. Un
              site qui note des produits nommés doit afficher clairement comment il est rémunéré.
            </li>
            <li>
              <strong>Rendement passé</strong> : un bon avis suit souvent une bonne année de
              marché. Or les rendements passés ne préjugent pas des rendements futurs, et un support
              peut avoir été favorable sur un cycle sans l'être sur le suivant.
            </li>
            <li>
              <strong>Absence de profil</strong> : un PER est utile à une TMI élevée à l'entrée et
              plus discutable à une TMI faible. Un avis ne précise presque jamais l'âge, la TMI, la
              situation familiale ni le patrimoine de son auteur.
            </li>
          </ol>
          <p>
            Ces avis peuvent néanmoins renseigner sur le <em>service</em> (qualité de l'espace en
            ligne, délai de traitement d'un transfert). C'est un signal secondaire, à vérifier dans
            les conditions contractuelles. Pour lire un classement de contrats avec distance, voyez
            aussi <a href="/guide/quel-est-le-meilleur-per">pourquoi nous ne publions pas de
            classement du « meilleur PER »</a>.
          </p>

          <h2 id="adoption">Que disent les chiffres officiels d'adoption du PER ?</h2>
          <Reponse>
            Selon la DG Trésor (publication du {H.datePublication}), les PER cumulent{" "}
            {fmt(H.encoursMdEur, 1)} milliards d'euros d'encours au {H.dateEncours}, pour{" "}
            {fmt(H.titulairesMillions, 1)} millions de titulaires. Le PER individuel en représente{" "}
            {fmt(H.encoursPerIndividuelMdEur, 1)} milliards. Cela mesure l'adoption, pas la qualité
            ni l'adéquation à votre situation.
          </Reponse>
          <Definition terme="Plan d'épargne retraite (PER)">
            enveloppe d'épargne en vue de la retraite, bloquée en principe jusqu'à la retraite
            (sauf cas de déblocage anticipé prévus par la loi), dont les versements volontaires
            peuvent être déduits du revenu imposable dans la limite d'un plafond, et dont la sortie
            est imposée.
          </Definition>
          <p>
            Ces chiffres sont repris de la publication de la DG Trésor, consultée en
            décembre 2026. Ils montrent
            que le PER est largement entré dans les habitudes d'épargne. Ils ne disent pas combien
            de titulaires versent régulièrement, ni quels frais ils paient, ni s'ils auraient été
            mieux servis par une autre enveloppe : l'encours additionne des profils très différents.
          </p>
          <p>
            Pour rapprocher ces chiffres de votre décision, la page sur{" "}
            <a href="/guide/combien-coute-un-per">le coût d'un PER</a> détaille les frais, et celle
            sur <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a> compare les
            deux enveloppes.
          </p>

          <h2 id="grille">Comment notons-nous le PER sur 5 critères ?</h2>
          <Reponse>
            Nous notons de 1 à 5 cinq critères, une note haute étant toujours favorable à
            l'épargnant : coût, risque de perte, disponibilité, fiscalité d'entrée et de sortie,
            adéquation à la retraite. La note moyenne est pondérée selon le profil (TMI élevée ou
            faible). Les mêmes critères servent pour l'assurance-vie et les classes d'actifs.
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
            La pondération traduit une idée simple : pour une TMI élevée, l'avantage fiscal à
            l'entrée pèse davantage ; pour une TMI faible, la possibilité de récupérer son argent et
            la modicité des frais comptent plus. Ces poids sont un choix éditorial, discutable, que
            nous rendons visible pour que vous puissiez refaire le calcul avec les vôtres.
          </p>

          <h2 id="notes">Quelles notes pour le PER, critère par critère ?</h2>
          <Reponse>
            Notre jugement de {DATE_NOTATION} : coût {NOTES.per.cout}/5, risque de perte{" "}
            {NOTES.per.risque}/5, disponibilité {dispo}/5, fiscalité {NOTES.per.fiscalite}/5,
            adéquation retraite {NOTES.per.adequation}/5, soit {noteTexte(notePer)} en pondération
            neutre. Le PER est conçu pour la retraite et bloque l'argent jusqu'à la liquidation : c'est
            son principe même.
          </Reponse>
          <Tableau
            legende={`Notes éditoriales du PER (jugement de ${DATE_NOTATION})`}
            colonnes={["Critère", "Note", "Pourquoi"]}
            lignes={[
              [CRITERES[0].label, `${NOTES.per.cout} / 5`, "Les frais de contrat et de supports se cumulent ; ils varient fortement d'un contrat à l'autre (voir le coût d'un PER)."],
              [CRITERES[1].label, `${NOTES.per.risque} / 5`, "Le risque dépend des supports choisis : un support en euros limite la perte, des unités de compte l'autorisent. Une gestion pilotée réduit l'exposition en approchant de la retraite."],
              [CRITERES[2].label, `${NOTES.per.disponibilite} / 5`, "Argent bloqué jusqu'à la retraite, hors cas de déblocage anticipé prévus par la loi (achat de la résidence principale, accidents de la vie)."],
              [CRITERES[3].label, `${NOTES.per.fiscalite} / 5`, "Déduction possible à l'entrée dans la limite d'un plafond, sortie imposée : avantage réel si la TMI baisse, nul sinon. Note ajustée selon le profil, voir plus bas."],
              [CRITERES[4].label, `${NOTES.per.adequation} / 5`, "Conçu pour la retraite : blocage qui protège contre les retraits impulsifs, sortie en capital ou en rente."],
              ["Note moyenne (neutre)", noteTexte(notePer), "Moyenne pondérée à poids égaux."],
            ]}
          />

          <h2 id="points-forts">Quels sont les points forts et les limites du PER ?</h2>
          <Reponse>
            Points forts : déduction fiscale à l'entrée, discipline d'épargne liée au blocage,
            transfert possible entre contrats. Limites : indisponibilité, fiscalité de sortie,
            frais et supports parfois chers, avantage nul si la TMI ne baisse pas. Aucune de ces
            qualités ni de ces limites n'est propre à un contrat.
          </Reponse>
          <PourQui
            titrePour="Points forts"
            titrePasPour="Limites"
            pour={[
              "Impôt différé : les versements volontaires peuvent être déduits du revenu imposable, dans la limite du plafond individuel ; l'impôt est reporté à la sortie, pas effacé.",
              "Discipline : le blocage limite la tentation de dépenser l'épargne, ce qui compte pour un horizon de 10 à 20 ans.",
              "Sortie en capital ou en rente selon le cas, avec possibilité de mixer les deux.",
              "Transfert possible d'un contrat à un autre, ce qui permet de renégocier les frais.",
            ]}
            pasPour={[
              "Indisponibilité : peu de motifs de déblocage anticipé, et la liste est fixée par la loi.",
              "Fiscalité de sortie : les versements déduits sont imposés au barème à la sortie, les gains aux prélèvements forfaitaires.",
              "Frais : certains contrats cumulent frais d'entrée, de gestion et de supports élevés, au point d'absorber l'avantage fiscal.",
              "Avantage nul ou négatif si la TMI à la sortie est égale ou supérieure à celle de l'entrée.",
            ]}
          />
          <ARetenir
            points={[
              "Le PER est une enveloppe fiscale et contractuelle, pas un rendement : la performance vient des supports choisis.",
              "Son atout fiscal tient à l'écart de TMI entre l'entrée et la sortie, pas au simple fait de déduire.",
              "Son défaut principal est la disponibilité : il se prête mal à une épargne dont on pourrait avoir besoin avant la retraite.",
            ]}
          />

          <h2 id="profil">La note du PER change-t-elle selon la TMI ?</h2>
          <Reponse>
            Oui : nous attribuons à la fiscalité {noteCritere("per", "fiscalite", "tmiElevee")}/5 pour
            une TMI élevée et {noteCritere("per", "fiscalite", "tmiFaible")}/5 pour une TMI faible. Avec
            la pondération du profil, le PER obtient {noteTexte(notePerHaute)} pour une TMI élevée
            contre {noteTexte(notePerBasse)} pour une TMI faible.
          </Reponse>
          <Tableau
            legende="Note du PER selon le profil, pondérations et notes de fiscalité ajustées"
            colonnes={["Profil", "Note de fiscalité retenue", "Note moyenne pondérée"]}
            lignes={Object.entries(PROFILS).map(([cle, p]) => [
              p.label,
              `${noteCritere("per", "fiscalite", cle)} / 5`,
              noteTexte(noteMoyenne("per", cle)),
            ])}
          />
          <p>
            L'écart tient à une seule idée : la déduction de {pct(H.tmiEntreePct)} sur un versement
            vaut davantage qu'une déduction de {pct(H.tmiSortieBassePct)}, mais la sortie est taxée
            à la TMI future. Pour comparer selon l'âge, lisez{" "}
            <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon
            l'âge et la TMI</a>.
          </p>

          <h2 id="exemple">Quel avantage fiscal du PER selon la TMI à la sortie ?</h2>
          <Reponse>
            Avec {euros(H.versementMensuel)} par mois pendant {H.dureeAnnees} ans, soit{" "}
            {euros(verse)} versés, une déduction à {pct(H.tmiEntreePct)} représente {euros(economieEntree)}{" "}
            d'impôt différé. Selon la TMI à la sortie, l'avantage net va d'un gain à une perte : l'écart
            de TMI décide.
          </Reponse>
          <p>
            Hypothèses (illustration composite, non une prévision) : versement de{" "}
            {euros(H.versementMensuel)} par mois pendant {H.dureeAnnees} ans, rendement brut de{" "}
            {pct(H.rendementBrutPct)} par an, frais annuels totaux de {pct(H.fraisAnnuelsPct)}, soit
            {" "}{pct(tauxNet)} net. Toutes les cotisations sont supposées déduites à {pct(H.tmiEntreePct)}.
            Le capital obtenu est de l'ordre de {euros(capital)}, dont {euros(gains)} de gains.
            Sortie en capital : versements déduits imposés au barème, gains soumis au prélèvement
            forfaitaire de {pct(FISCALITE.pfuIR)} plus {pct(FISCALITE.prelevementsSociaux.per)} de
            prélèvements sociaux, soit {impotGains > 0 ? euros(impotGains) : "0 €"} sur les gains.
          </p>
          <Tableau
            legende="Avantage fiscal net du PER sur les versements, selon la TMI à la sortie"
            colonnes={["TMI à la sortie", "Économie à l'entrée", "Impôt sur les versements à la sortie", "Avantage net"]}
            lignes={scenarios.map((s) => [pct(s.tmi), euros(economieEntree), euros(s.impotVersements), signe(s.avantage)])}
          />
          <p>
            Lecture : l'avantage net est positif quand la TMI baisse (retraité moins imposé), nul
            quand elle est identique et négatif si elle monte. Il s'ajoute, ou non, au rendement des
            supports ; il ne remplace pas la question des frais. Le calcul laisse de côté les
            éventuelles réductions ou majorations liées au quotient familial ou aux autres revenus de
            retraite, d'où le « cas par cas » : simulez le vôtre avec{" "}
            <a href="/simulateur-retraite">le simulateur retraite</a>.
          </p>

          <h2 id="scenarios">Scénarios : que se passe-t-il si les hypothèses changent ?</h2>
          <Reponse>
            Le PER ne supprime pas l'incertitude : un krach juste avant la sortie, des frais plus
            lourds que prévu ou une TMI de sortie plus élevée dégradent le résultat. Les trois
            scénarios ci-dessous sont des sensibilités d'hypothèses, jamais des prévisions.
          </Reponse>
          <Tableau
            legende="Sensibilité de l'exemple (versements identiques, sortie en capital)"
            colonnes={["Scénario", "Hypothèse modifiée", "Capital après les versements"]}
            lignes={[
              ["Défavorable", `rendement brut de ${pct(V6_BIG5.rendementsGrille[0])}, frais de ${pct(V6_BIG5.fraisAnnuelsGrille[2])}`, euros(capitalConstitue(H.versementMensuel, V6_BIG5.rendementsGrille[0] - V6_BIG5.fraisAnnuelsGrille[2], H.dureeAnnees))],
              ["Médian", `rendement brut de ${pct(H.rendementBrutPct)}, frais de ${pct(H.fraisAnnuelsPct)}`, euros(capital)],
              ["Favorable", `rendement brut de ${pct(V6_BIG5.rendementsGrille[2])}, frais de ${pct(V6_BIG5.fraisAnnuelsGrille[0])}`, euros(capitalConstitue(H.versementMensuel, V6_BIG5.rendementsGrille[2] - V6_BIG5.fraisAnnuelsGrille[0], H.dureeAnnees))],
            ]}
          />
          <h3>Ce que nous ne savons pas</h3>
          <ul>
            <li>La fiscalité qui s'appliquera à votre sortie : plafonds, taux et règles peuvent changer.</li>
            <li>Votre TMI future : elle dépend de vos pensions, de votre situation familiale et du barème de l'époque.</li>
            <li>Le niveau réel des frais de votre contrat : seuls ses documents contractuels le disent.</li>
            <li>La satisfaction réelle des clients d'une catégorie : nous ne détenons aucune donnée là-dessus.</li>
          </ul>
          <h3>Erreurs fréquentes</h3>
          <ul>
            <li>Choisir un PER sur la seule promesse d'une réduction d'impôt, sans vérifier la TMI à la sortie.</li>
            <li>Y placer une épargne dont on pourrait avoir besoin avant la retraite.</li>
            <li>Ignorer les frais de supports en se concentrant sur les frais de contrat.</li>
            <li>Se fier à un classement de produits sans savoir comment le site est rémunéré.</li>
          </ul>

          <h2 id="questions">Quelles questions poser avant de choisir un PER ?</h2>
          <Reponse>
            Posez des questions vérifiables par écrit : le total des frais, les supports
            disponibles, les conditions de transfert, la gestion de la sortie, le rôle de l'interlocuteur
            et la façon dont il est rémunéré. Une réponse vague est une information en soi.
          </Reponse>
          <ol>
            <li>Quels sont <strong>tous</strong> les frais : entrée, versement, gestion annuelle, supports, arbitrage, transfert ?</li>
            <li>Quels supports sont accessibles, avec quels frais courants ?</li>
            <li>Que se passe-t-il à l'approche de la retraite (gestion pilotée, désensibilisation) ?</li>
            <li>Quelles sont les conditions et les frais d'un transfert vers un autre contrat ?</li>
            <li>Ma TMI actuelle et ma TMI probable à la retraite justifient-elles la déduction ?</li>
            <li>Comment mon interlocuteur est-il rémunéré (honoraires, commissions) ?</li>
          </ol>
          <p>
            Pour une évaluation plus générale des enveloppes, la{" "}
            <a href="/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation">grille
            de choix</a> applique la même logique aux autres options.
          </p>
          <PourQui
            pour={[
              "TMI élevée aujourd'hui et TMI probablement plus basse à la retraite.",
              "Épargne qui ne sera pas nécessaire avant l'âge de la retraite.",
              "Frais totaux connus, comparés et acceptés.",
            ]}
            pasPour={[
              "TMI faible ou nulle à l'entrée, ou revenus de retraite élevés prévus.",
              "Besoin probable de liquidités avant la retraite.",
              "Contrat aux frais élevés, non transférable à coût raisonnable.",
            ]}
          />

          <h2 id="methode">Quelle méthode, et quelles limites ?</h2>
          <Reponse>
            La note mesure un jugement éditorial sur cinq critères, daté de {DATE_NOTATION}, pour
            une enveloppe « moyenne ». Elle ne mesure ni la satisfaction réelle des clients, ni la
            performance d'un contrat, ni la qualité d'un service. Elle ne remplace pas la lecture de
            vos documents contractuels.
          </Reponse>
          <ul>
            <li><strong>Objet noté</strong> : une enveloppe, supposée contenir des supports variés ; pas un contrat, pas un assureur.</li>
            <li><strong>Sources</strong> : textes officiels et publications institutionnelles listés en fin de page, ordres de grandeur de frais lus dans nos hypothèses de {DATE_NOTATION}.</li>
            <li><strong>Notes</strong> : attribuées par l'équipe éditoriale, sans enquête auprès de clients ; elles peuvent être contestées et seront révisées avec la réglementation.</li>
            <li><strong>Absence de données de satisfaction</strong> : aucun avis, témoignage ou étoile n'a été collecté ni recomposé.</li>
            <li><strong>Limite principale</strong> : les notes portent sur des moyennes ; votre cas peut s'en écarter fortement.</li>
          </ul>

          <h2 id="conflits">Quels conflits d'intérêts devez-vous connaître ?</h2>
          <p>{CONFLIT_INTERETS}</p>
          <p>
            Cette page ne cite aucun contrat ni assureur et ne renvoie vers aucune souscription. Si
            vous faites appel à un accompagnement, sa rémunération éventuelle vous est communiquée
            avant tout engagement. Nous vous invitons à comparer notre grille à d'autres sources, notamment
            celles de l'<a href="https://www.amf-france.org/fr/espace-epargnants" target="_blank" rel="noopener noreferrer">AMF</a>.
            Notre démarche est détaillée dans la page sur{" "}
            <a href="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">le coût d'un conseiller en gestion de patrimoine</a>.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Que retenir de notre analyse ?</h2>
          <p>
            Le PER tend à être pertinent quand trois conditions sont réunies : une TMI élevée à
            l'entrée, une TMI plus basse prévisible à la sortie et une épargne réellement
            disponible à la retraite. Il obtient {noteTexte(notePer)} sur notre grille neutre,
            {" "}{noteTexte(notePerHaute)} pour une TMI élevée et {noteTexte(notePerBasse)} pour une
            TMI faible : un écart qui montre que la bonne question n'est pas « quel PER ? » mais « un
            PER pour qui, et à quel coût ? ». Les avis en ligne ne répondent pas à cette question.
          </p>
          <p>
            Pour replacer cette enveloppe dans un plan complet, voyez le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide de la retraite par
            capitalisation</a>, le <a href="/retraite-par-capitalisation">hub dédié</a> et{" "}
            <a href="/strategies/per">la stratégie PER</a>. Pour confronter ces pistes à votre
            situation, le <a href="/bilan-retraite">bilan retraite gratuit</a> est un point de départ.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/avis-assurance-vie-retraite-ce-que-disent-les-chiffres", "Avis sur l'assurance-vie pour la retraite : ce que disent les chiffres"],
              ["/guide/avis-fonds-euros-etf-monde-scpi-retraite", "Avis sur les fonds en euros, les ETF monde et les SCPI"],
              ["/guide/inconvenients-retraite-par-capitalisation", "Les inconvénients de la retraite par capitalisation"],
              ["/guide/per-vs-assurance-vie-retraite", "PER ou assurance-vie pour la retraite"],
              ["/guide/combien-coute-un-per", "Combien coûte un PER"],
            ]}
          />
          <Sources
            sources={pickSources("dgTresorPer", "spPerDeduction", "spPerCotisations", "spPrelevementsSociaux", "impotsRevenusMobiliers", "bofip", "amfEpargnants", "orias")}
          />

          <div className="note">
            <p>
              Cette page est générale et ne constitue pas un conseil personnalisé : elle se limite à
              une piste de réflexion à examiner cas par cas. Les notes sont un jugement éditorial
              daté de {DATE_NOTATION} sur des catégories, pas sur des produits ; elles ne reposent
              sur aucune donnée de satisfaction client. Les chiffres sont des illustrations
              composites, sans lien avec un cas réel, aucun rendement n'est promis et les règles
              fiscales peuvent évoluer. Tout investissement comporte un risque de perte en capital ;
              les performances passées ne préjugent pas des performances futures.
            </p>
          </div>
          <p>
            Pour prolonger cette lecture : les espaces dédiés aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>. Ces outils et pages sont informatifs et ne constituent pas un conseil personnalisé.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Avant de choisir un PER, comparez votre TMI d'entrée et de sortie avec un regard extérieur." />
    </>
  );
}
