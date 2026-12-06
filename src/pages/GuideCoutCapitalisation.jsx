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
  CONSEIL,
  ENVELOPPES_NOV2026,
  FISCALITE,
  FRAIS_TYPES,
  PEA_LIGNE_NOV2026,
  RENDEMENTS,
  V6_BIG5,
  V6_COUT_CAPI,
  euros,
  pct,
} from "../components/hypotheses.js";
import {
  capitalConstitue,
  coutDesFrais,
  fmt,
  tauxNetFrais,
  totalVerse,
  valeurReelle,
} from "../lib/big5-calculs.js";
import { pickSources } from "../lib/big5-sources.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const PATH = "/guide/combien-coute-une-retraite-par-capitalisation";
const TITRE = "Combien coûte une retraite par capitalisation ? Frais réels poste par poste";
const DESCRIPTION =
  "Frais d'entrée, de gestion, de supports, de courtage, de conseil et fiscalité de sortie : le coût global d'un plan de capitalisation, chiffré sur 20 ans.";

const V = V6_BIG5.versementMensuel;
const N = V6_BIG5.dureeAnnees;
const BRUT = V6_BIG5.rendementBrutIllustratif;
const INFLATION = V6_BIG5.inflationIllustrative;
const maj = V6_BIG5.maj;
const mid = (r) => (r.min + r.max) / 2;

const bqT = FRAIS_TYPES.contratBancaireTraditionnel;
const ligneT = FRAIS_TYPES.contratInternet;
const bq = {
  entree: mid(bqT.entree),
  gestion: mid(bqT.gestionAnnuelle),
  supports: mid(bqT.fraisSupports),
};
const ligne = {
  entree: mid(ligneT.entree),
  gestion: mid(ligneT.gestionAnnuelle),
  supports: mid(ligneT.fraisSupports),
};
const fraisAnBq = bq.gestion + bq.supports;
const fraisAnLigne = ligne.gestion + ligne.supports;

// Deux montages composites : frais d'entrée prélevés sur chaque versement, frais annuels déduits du rendement
const montage = (m, brut = BRUT) => {
  const fraisAn = m.gestion + m.supports;
  return capitalConstitue(V * (1 - m.entree / 100), tauxNetFrais(brut, fraisAn), N);
};
const capSansFrais = capitalConstitue(V, BRUT, N);
const capBq = montage(bq);
const capLigne = montage(ligne);
const verse = totalVerse(V, N);
const coutBq = capSansFrais - capBq;
const coutLigne = capSansFrais - capLigne;
const ecartMontages = capLigne - capBq;

// Sensibilité au rendement brut
const sensibilite = V6_BIG5.rendementsGrille.map((r) => {
  const b = montage(bq, r);
  const l = montage(ligne, r);
  return [`${pct(r)} brut par an`, euros(b), euros(l), euros(l - b)];
});

// Conseil : rétrocession ou honoraires
const retro = V6_COUT_CAPI.retrocessionHypothesePct;
const coutRetro = coutDesFrais(V, BRUT, retro, N);
const bilanInitial = mid(CONSEIL.honorairesBilanPatrimonial);
const nbMajs = Math.floor(N / V6_COUT_CAPI.intervalleMiseAJourAns) - 1;
const coutHonoraires = bilanInitial + nbMajs * V6_COUT_CAPI.bilanMiseAJourEuros;

// Coût fiscal de sortie (assurance-vie, rachat total en une fois, contrat de plus de 8 ans)
const ps = FISCALITE.prelevementsSociaux.assuranceVie;
const fiscalSortie = (capital) => {
  const gains = Math.max(capital - verse, 0);
  const ir = (Math.max(gains - FISCALITE.avAbattementAnnuelSeul, 0) * FISCALITE.avTauxReduitApres8Ans) / 100;
  const prel = (gains * ps) / 100;
  return { gains, ir, prel, total: ir + prel };
};
const fBq = fiscalSortie(capBq);
const fLigne = fiscalSortie(capLigne);
const netBq = capBq - fBq.total;
const netLigne = capLigne - fLigne.total;

// Inflation
const reelBq = valeurReelle(capBq, INFLATION, N);
const reelLigne = valeurReelle(capLigne, INFLATION, N);
const pea = PEA_LIGNE_NOV2026;

export const FAQ = [
  {
    q: "Combien coûte une retraite par capitalisation ?",
    a: `Le coût se compose de frais d'entrée, de gestion, de supports et d'arbitrage, du conseil éventuel et de la fiscalité de sortie. Pour ${euros(V)} par mois pendant ${N} ans à ${pct(BRUT)} brut, nos hypothèses donnent ${euros(coutBq)} de frais avec un contrat bancaire traditionnel et ${euros(coutLigne)} avec un contrat en ligne, sans compter l'impôt.`,
  },
  {
    q: "Quels sont les frais d'un plan de capitalisation retraite ?",
    a: `Selon l'enveloppe : frais sur versement (de ${pct(bqT.entree.min)} à ${pct(bqT.entree.max)} dans un contrat bancaire), frais de gestion du contrat, frais courants des supports (de ${pct(FRAIS_TYPES.etf.fraisCourants.min)} à ${pct(FRAIS_TYPES.etf.fraisCourants.max)} pour un ETF, de ${pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.min)} à ${pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.max)} pour un fonds actif), arbitrage, courtage et droits de garde. Ordres de grandeur, à vérifier contrat par contrat.`,
  },
  {
    q: "Quelle différence entre frais et fiscalité dans le coût d'une retraite par capitalisation ?",
    a: `Les frais sont prélevés par les établissements tout au long du plan ; la fiscalité est prélevée par l'État au moment des retraits (impôt sur le revenu, prélèvements sociaux). Les deux se cumulent mais ne se confondent pas : réduire les frais augmente les gains, donc peut augmenter l'impôt en valeur absolue, tout en laissant un capital net plus élevé.`,
  },
  {
    q: "Un conseiller en gestion de patrimoine coûte-t-il plus cher qu'un plan en ligne ?",
    a: `Le conseil a un coût : une rétrocession de l'ordre de ${pct(CONSEIL.retrocessionAnnuelleTypique.min)} à ${pct(CONSEIL.retrocessionAnnuelleTypique.max)} par an incluse dans les frais, ou des honoraires (de l'ordre de ${euros(CONSEIL.honorairesBilanPatrimonial.min)} à ${euros(CONSEIL.honorairesBilanPatrimonial.max)} pour un bilan). Sur ${N} ans, ${pct(retro)} par an représente environ ${euros(coutRetro)} dans notre exemple. À vous de juger ce que le service apporte.`,
  },
  {
    q: "Les frais d'assurance-vie sont-ils plus élevés que ceux d'un PEA ?",
    a: `Les structures diffèrent. Un PEA ne prélève ni frais d'entrée ni frais de gestion de contrat, mais des frais de courtage (de ${pct(pea.grilleBasse.courtagePct)} à ${pct(pea.grilleHaute.courtagePct)} par ordre dans nos grilles d'illustration) et des droits de garde éventuels, plus les frais des supports. Il faut comparer le total annuel, frais et fiscalité inclus, pas une ligne isolée.`,
  },
  {
    q: "Quels coûts cachés faut-il surveiller dans un plan de capitalisation ?",
    a: `Les frais des supports, rarement lisibles sur le contrat, les frais d'arbitrage répétés, les frais de transfert à la sortie (plafonnés pour le PEA à ${euros(ENVELOPPES_NOV2026.peaFraisTransfertMax.parLigne)} par ligne et ${euros(ENVELOPPES_NOV2026.peaFraisTransfertMax.total)} au total, selon nos références à vérifier) et surtout l'inflation : ${euros(capLigne)} dans ${N} ans valent ${euros(reelLigne)} d'aujourd'hui à ${pct(INFLATION)} par an.`,
  },
  {
    q: "Comment réduire le coût d'une retraite par capitalisation ?",
    a: `Quatre leviers : comparer le total annuel des frais (contrat plus supports), éviter les frais d'entrée quand une alternative existe, limiter les arbitrages inutiles et choisir sciemment le mode de rémunération du conseil. Sur ${N} ans, un écart de frais de ${pct(fraisAnBq - fraisAnLigne)} par an, plus ${pct(bq.entree - ligne.entree)} de frais sur chaque versement, change le capital final d'environ ${euros(ecartMontages)} dans notre illustration.`,
  },
];

export default function GuideCoutCapitalisation() {
  return (
    <>
      <ArticleJsonLd path={PATH} titre={TITRE} description={DESCRIPTION} publie={V6_BIG5.publie} modifie={V6_BIG5.modifie} faq={FAQ} />
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide coûts · Retraite par capitalisation</span>
          <h1>{TITRE}</h1>
          <p className="sub">
            Frais d'entrée, de gestion, de supports, de courtage, de conseil, puis fiscalité de
            sortie : le coût global d'un plan de capitalisation, comparé sur deux montages
            composites. Hypothèses affichées, aucune promesse de rendement.
          </p>
          <DatesPage publie={V6_BIG5.publie} modifie={V6_BIG5.modifie} />
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <EnBref>
            une retraite par capitalisation coûte des frais (entrée, gestion, supports,
            arbitrages, conseil) et une fiscalité à la sortie. Pour{" "}
            {euros(V)} par mois pendant {N} ans à {pct(BRUT)} brut, nos hypothèses donnent{" "}
            {euros(coutBq)} de frais avec un contrat bancaire classique contre {euros(coutLigne)}{" "}
            en ligne, soit {euros(ecartMontages)} d'écart de capital final.
          </EnBref>

          <p>
            « Combien ça coûte vraiment ? » est la première question d'une personne de 50 ans qui
            ouvre un PER, une assurance-vie ou un PEA pour compléter sa pension. Cas composite,
            sans lien avec une personne réelle : un cadre de 48 ans veut épargner {euros(V)} par
            mois jusqu'à {48 + N} ans et reçoit deux propositions très différentes. Ce guide
            additionne tous les postes pour qu'il puisse les comparer entre eux, sur la même base.
            Il complète notre{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>{" "}
            et la page <a href="/retraite-par-capitalisation">retraite par capitalisation</a>, qui
            posent le cadre général.
          </p>

          <Sommaire
            items={[
              ["total", "Combien coûte une retraite par capitalisation, au total ?"],
              ["enveloppes", "Quels frais pour chaque enveloppe (PER, assurance-vie, PEA, SCPI, ETF) ?"],
              ["montages", "Que donnent deux montages composites sur 20 ans ?"],
              ["conseil", "Combien coûte le conseil : honoraires ou rétrocessions ?"],
              ["fiscalite", "Que coûte la fiscalité à la sortie, distincte des frais ?"],
              ["caches", "Quels coûts cachés : inflation, transfert, arbitrages ?"],
              ["reduire", "Comment faire baisser le coût sans prendre plus de risque ?"],
              ["pour-qui", "Quand le coût se justifie-t-il, quand le questionner ?"],
              ["limites", "Que ne savons-nous pas ?"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Que retenir de notre analyse ?"],
            ]}
          />

          <h2 id="total">Combien coûte une retraite par capitalisation, au total ?</h2>
          <Reponse>
            Le coût total additionne quatre blocs : les frais de l'enveloppe (entrée, gestion,
            arbitrage, courtage), les frais des supports (fonds, ETF), le coût du conseil et la
            fiscalité de sortie. Les trois premiers réduisent chaque année le rendement net ; le
            dernier ne se paie qu'au retrait.
          </Reponse>
          <Definition terme="Coût global d'un plan de capitalisation">
            somme de tous les prélèvements, directs ou indirects, qui séparent le rendement brut
            des supports du capital réellement disponible à la retraite : frais d'enveloppe, frais
            de supports, rémunération du conseil et impôts à la sortie.
          </Definition>
          <p>
            Les frais sont proportionnels à l'encours. C'est ce qui les rend discrets : prélevés
            chaque année sur un capital qui grossit, ils pèsent peu la première année et beaucoup
            la vingtième. Nous traitons ici le coût de l'ensemble. Le détail contrat par contrat
            figure dans nos guides{" "}
            <a href="/guide/combien-coute-un-per">combien coûte un PER</a> et{" "}
            <a href="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</a> ;
            l'effet cumulé dans le temps est détaillé dans{" "}
            <a href="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite">frais de gestion : leur effet sur 20 ans</a>.
          </p>

          <h2 id="enveloppes">Quels frais pour chaque enveloppe (PER, assurance-vie, PEA, SCPI, ETF) ?</h2>
          <Reponse>
            Un PER ou une assurance-vie cumule frais d'entrée, frais de gestion du contrat, frais
            des supports et frais d'arbitrage. Un PEA remplace les frais de contrat par du courtage
            et des droits de garde. Une SCPI facture surtout à l'entrée. Les fourchettes ci-dessous
            sont des ordres de grandeur à vérifier contrat par contrat.
          </Reponse>
          <Tableau
            legende={`Frais constatés par poste, ordres de grandeur (${maj}) : ${bqT.source}`}
            colonnes={["Enveloppe ou support", "Entrée", "Gestion annuelle", "Supports (frais courants)", "Arbitrage / transaction"]}
            lignes={[
              [
                "PER ou assurance-vie, contrat bancaire traditionnel",
                `${pct(bqT.entree.min)} à ${pct(bqT.entree.max)}`,
                `${pct(bqT.gestionAnnuelle.min)} à ${pct(bqT.gestionAnnuelle.max)}`,
                `${pct(bqT.fraisSupports.min)} à ${pct(bqT.fraisSupports.max)}`,
                `${pct(bqT.arbitrage.min)} à ${pct(bqT.arbitrage.max)} par arbitrage`,
              ],
              [
                "PER ou assurance-vie, contrat en ligne (supports ETF)",
                `${pct(ligneT.entree.min)}`,
                `${pct(ligneT.gestionAnnuelle.min)} à ${pct(ligneT.gestionAnnuelle.max)}`,
                `${pct(ligneT.fraisSupports.min)} à ${pct(ligneT.fraisSupports.max)}`,
                "en général nuls",
              ],
              [
                "PEA (compte-titres à enveloppe fiscale)",
                "aucun frais d'entrée de contrat",
                `droits de garde : ${pct(pea.grilleBasse.droitsGardePct)} à ${pct(pea.grilleHaute.droitsGardePct)} de la valeur du plan`,
                `ETF : ${pct(FRAIS_TYPES.etf.fraisCourants.min)} à ${pct(FRAIS_TYPES.etf.fraisCourants.max)}`,
                `courtage : ${pct(pea.grilleBasse.courtagePct)} à ${pct(pea.grilleHaute.courtagePct)} par ordre`,
              ],
              [
                "Fonds actions de gestion active (dans un contrat ou un PEA)",
                "selon l'enveloppe",
                "selon l'enveloppe",
                `${pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.min)} à ${pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.max)}`,
                "selon l'enveloppe",
              ],
              [
                "SCPI (parts achetées en direct ou via un contrat)",
                `${pct(FRAIS_TYPES.scpiEntree.min)} à ${pct(FRAIS_TYPES.scpiEntree.max)} (SCPI classiques)`,
                "variable : voir la note d'information de chaque SCPI",
                "inclus dans les frais de la société",
                "frais de cession ou délai de retrait",
              ],
              [
                "Gestion pilotée (mandat)",
                "selon l'enveloppe",
                `surcoût de ${pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} à ${pct(FRAIS_TYPES.gestionPiloteeSurcout.max)} par an`,
                "s'ajoutent aux frais des fonds sous-jacents",
                "inclus dans le mandat",
              ],
            ]}
          />
          <p>
            Deux lectures s'imposent. D'abord, le poste le plus lourd n'est presque jamais celui
            que l'on regarde : les frais des supports ({pct(bqT.fraisSupports.min)} à{" "}
            {pct(bqT.fraisSupports.max)} dans un contrat bancaire) dépassent souvent les frais de
            gestion du contrat. Ensuite, un PER n'a pas de grille propre : il porte les mêmes
            postes qu'une assurance-vie, comme nous l'expliquons dans{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie : comparatif</a> et{" "}
            <a href="/guide/per-bancaire-frais-gestion-horizon">PER bancaire : ce qu'il faut vérifier</a>.
            Pour le choix entre ETF et fonds actifs, voir{" "}
            <a href="/guide/etf-ou-fonds-actifs">ETF ou fonds actifs</a>.
          </p>
          <ARetenir
            points={[
              `Total annuel d'un contrat bancaire traditionnel (gestion plus supports) : de l'ordre de ${pct(fraisAnBq)} au milieu des fourchettes ; contrat en ligne : de l'ordre de ${pct(fraisAnLigne)}.`,
              "Les frais d'entrée se paient une fois, mais sur chaque versement : un plan mensuel les paie chaque mois.",
              "Une SCPI ne se compare pas ligne à ligne à un ETF : l'horizon de sortie, la liquidité et la fiscalité diffèrent.",
            ]}
          />

          <h2 id="montages">Que donnent deux montages composites sur {N} ans ?</h2>
          <Reponse>
            Pour {euros(V)} par mois pendant {N} ans (soit {euros(verse)} versés) et un rendement
            brut d'école de {pct(BRUT)}, un contrat bancaire traditionnel laisse environ{" "}
            {euros(capBq)}, un contrat en ligne environ {euros(capLigne)}. L'écart de{" "}
            {euros(ecartMontages)} vient uniquement des frais, à rendement brut identique.
          </Reponse>
          <p>
            Hypothèses affichées. Les frais de chaque montage sont le milieu des fourchettes du
            tableau précédent. Le rendement brut de {pct(BRUT)} est une hypothèse d'école, pas une
            prévision. Les frais d'entrée sont prélevés sur chaque versement ; les frais annuels
            sont déduits du rendement (approximation additive). Les arbitrages ne sont pas inclus :
            le coût du montage bancaire est donc un minimum.
          </p>
          <Tableau
            legende={`Calcul à ${euros(V)} par mois pendant ${N} ans, rendement brut ${pct(BRUT)} (hypothèse d'école, ${maj})`}
            colonnes={["Poste", "Contrat bancaire traditionnel", "Contrat en ligne"]}
            lignes={[
              ["Frais d'entrée retenus", pct(bq.entree), pct(ligne.entree)],
              ["Frais annuels (gestion plus supports)", pct(fraisAnBq), pct(fraisAnLigne)],
              ["Rendement net de frais annuels", pct(tauxNetFrais(BRUT, fraisAnBq)), pct(tauxNetFrais(BRUT, fraisAnLigne))],
              ["Total versé", euros(verse), euros(verse)],
              ["Capital sans aucun frais (repère)", euros(capSansFrais), euros(capSansFrais)],
              ["Capital après frais", euros(capBq), euros(capLigne)],
              ["Frais cumulés (écart avec le repère)", euros(coutBq), euros(coutLigne)],
              ["Frais en % du capital sans frais", `${fmt((coutBq / capSansFrais) * 100)} %`, `${fmt((coutLigne / capSansFrais) * 100)} %`],
            ]}
          />
          <p>
            Dans ce cas composite, les frais absorbent {fmt((coutBq / capSansFrais) * 100)} % du
            capital théorique avec le contrat bancaire, contre {fmt((coutLigne / capSansFrais) * 100)} %
            avec le contrat en ligne. Attention : les deux montages ne sont comparables que si le
            rendement brut est le même. Or une gestion active, plus chère, peut en théorie faire
            mieux ou moins bien qu'un ETF : nous ne le savons pas à l'avance, et les écarts passés
            ne se répètent pas à l'identique. C'est un exercice de sensibilité, pas une prévision.
          </p>

          <h3>Sensibilité au rendement brut</h3>
          <Tableau
            legende={`Capital final selon le rendement brut, mêmes frais, ${N} ans à ${euros(V)} par mois`}
            colonnes={["Hypothèse de rendement brut", "Contrat bancaire", "Contrat en ligne", "Écart"]}
            lignes={sensibilite}
          />
          <p>
            L'écart en euros grandit avec le rendement, parce que les frais prélevés sur l'encours
            grandissent avec lui. En pourcentage du capital, il reste du même ordre : les frais ne
            disparaissent pas dans un scénario favorable. Dans le scénario défavorable, ils pèsent
            proportionnellement davantage, puisque le rendement brut ne les couvre qu'à peine.
          </p>

          <h3>Les étapes pour refaire ce calcul avec vos propres frais</h3>
          <ol>
            <li>Relevez les frais d'entrée du contrat (document d'information clé ou conditions générales).</li>
            <li>Additionnez les frais de gestion annuels du contrat et les frais courants de chaque support.</li>
            <li>Pondérez les frais des supports par la part de chaque support dans votre allocation.</li>
            <li>Soustrayez ce total d'un rendement brut hypothétique, sans l'inventer : testez trois valeurs.</li>
            <li>Comparez le capital final aux mêmes hypothèses, puis passez au simulateur ci-dessous.</li>
          </ol>
          <p>
            Pour tester vos paramètres, utilisez notre <a href="/simulateur-retraite">simulateur retraite</a>.
          </p>

          <h2 id="conseil">Combien coûte le conseil : honoraires ou rétrocessions ?</h2>
          <Reponse>
            Un conseil se paie de deux manières : une rétrocession, prélevée chaque année sur
            l'encours et incluse dans les frais (de l'ordre de {pct(CONSEIL.retrocessionAnnuelleTypique.min)} à{" "}
            {pct(CONSEIL.retrocessionAnnuelleTypique.max)}), ou des honoraires facturés
            directement (de l'ordre de {euros(CONSEIL.honorairesBilanPatrimonial.min)} à{" "}
            {euros(CONSEIL.honorairesBilanPatrimonial.max)} pour un bilan). Les deux sont
            comparables sur {N} ans.
          </Reponse>
          <Definition terme="Rétrocession">
            part des frais de gestion ou d'entrée qu'un producteur (assureur, société de gestion)
            reverse au distributeur ou au conseiller. Elle est incluse dans les frais du contrat
            ou du fonds : vous ne recevez pas de facture séparée.
          </Definition>
          <Tableau
            legende={`Deux manières de payer le conseil, sur ${N} ans (hypothèses ${maj})`}
            colonnes={["", "Rétrocessions", "Honoraires"]}
            lignes={[
              ["Hypothèse retenue", `${pct(retro)} par an de l'encours`, `un bilan initial (${euros(bilanInitial)}) puis une mise à jour de ${euros(V6_COUT_CAPI.bilanMiseAJourEuros)} tous les ${V6_COUT_CAPI.intervalleMiseAJourAns} ans`],
              [`Coût cumulé sur ${N} ans (illustration)`, euros(coutRetro), euros(coutHonoraires)],
              ["Visibilité", "incluse dans les frais, peu visible", "facture séparée, explicite"],
              ["Dépend de l'encours ?", "oui : croît avec le capital", "non, sauf si le barème l'indique"],
              ["Point d'attention", "incitation à placer sur les produits qui rétrocèdent", "incitation à facturer des missions, pas à suivre dans la durée"],
            ]}
          />
          <p>
            Ce tableau ne dit pas quel modèle est « meilleur » : il montre que les deux ont un
            coût réel, et que la rétrocession augmente mécaniquement avec le capital, alors que
            l'honoraire dépend de la mission. Les honoraires de suivi annuel, s'ils existent, ne
            sont pas inclus dans notre hypothèse. Notre guide{" "}
            <a href="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">combien coûte un conseiller en gestion de patrimoine</a>{" "}
            détaille les modèles de rémunération. Précision de transparence : ce site est édité par
            EXP Capital, cabinet de conseil en gestion de patrimoine (CIF), dont un accompagnement
            peut être rémunéré (honoraires et/ou commissions selon la mission, communiqués avant
            tout engagement). C'est un conflit d'intérêts potentiel que nous signalons.
          </p>

          <h2 id="fiscalite">Que coûte la fiscalité à la sortie, distincte des frais ?</h2>
          <Reponse>
            La fiscalité n'est pas un frais : elle ne dépend pas du contrat mais de l'enveloppe et
            de la durée de détention, et ne se paie qu'au retrait, sur la part de gains. Sur un
            rachat total d'assurance-vie après {AV_RACHAT.dureeTauxReduitAnnees} ans, l'impôt de
            notre exemple est de {euros(fLigne.total)} pour le montage en ligne.
          </Reponse>
          <p>
            Hypothèses : rachat total en une seule année d'un contrat de plus de{" "}
            {AV_RACHAT.dureeTauxReduitAnnees} ans, primes cumulées inférieures à{" "}
            {euros(AV_RACHAT.seuilPrimesTauxReduit)}, personne seule (abattement annuel de{" "}
            {euros(FISCALITE.avAbattementAnnuelSeul)} sur les gains), taux de {pct(FISCALITE.avTauxReduitApres8Ans)}{" "}
            sur les gains au-delà de l'abattement, prélèvements sociaux de {pct(ps)}.
          </p>
          <Tableau
            legende={`Coût fiscal d'un rachat total après ${N} ans (illustration ${maj})`}
            colonnes={["", "Contrat bancaire", "Contrat en ligne"]}
            lignes={[
              ["Capital avant impôt", euros(capBq), euros(capLigne)],
              ["Gains (capital moins versements)", euros(fBq.gains), euros(fLigne.gains)],
              ["Impôt sur le revenu", euros(fBq.ir), euros(fLigne.ir)],
              ["Prélèvements sociaux", euros(fBq.prel), euros(fLigne.prel)],
              ["Total fiscal", euros(fBq.total), euros(fLigne.total)],
              ["Capital net après impôt", euros(netBq), euros(netLigne)],
            ]}
          />
          <p>
            Point à ne pas manquer : le montage à frais réduits paie plus d'impôt en valeur
            absolue ({euros(fLigne.total)} contre {euros(fBq.total)}), parce qu'il a plus de gains
            à taxer. Il laisse pourtant {euros(netLigne - netBq)} de plus en capital net. Ne jamais
            invoquer l'impôt pour justifier des frais élevés : l'impôt est proportionnel aux
            gains, les frais les amputent d'abord.
          </p>
          <Tableau
            legende="Repères fiscaux de sortie par enveloppe (taux lus dans nos hypothèses)"
            colonnes={["Enveloppe", "Ce qui est imposé à la sortie", "Taux repères"]}
            lignes={[
              ["Assurance-vie (plus de 8 ans)", "les gains d'un rachat, après abattement annuel", `${pct(FISCALITE.avTauxReduitApres8Ans)} d'impôt (sous conditions) plus ${pct(FISCALITE.prelevementsSociaux.assuranceVie)} de prélèvements sociaux`],
              ["PEA (plus de 5 ans)", "les gains, hors impôt sur le revenu", `${pct(FISCALITE.prelevementsSociaux.pea)} de prélèvements sociaux`],
              ["PER (sortie en capital)", "les versements déduits au barème, les gains au prélèvement forfaitaire", `barème selon votre TMI (de ${pct(FISCALITE.tmiOptions[0])} à ${pct(FISCALITE.tmiOptions[FISCALITE.tmiOptions.length - 1])}) ; gains : ${pct(FISCALITE.pfuIR)} plus ${pct(FISCALITE.prelevementsSociaux.per)}`],
              ["Compte-titres ordinaire", "les plus-values", `${pct(FISCALITE.pfuIR)} plus ${pct(FISCALITE.prelevementsSociaux.cto)}`],
            ]}
          />
          <p>
            La fiscalité dépend de votre situation, de votre tranche marginale à la sortie et de la
            législation en vigueur : nous la détaillons dans{" "}
            <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge et la TMI</a>{" "}
            et dans <a href="/guide/ordre-de-decaissement-retraite">ordre de décaissement à la retraite</a>.
            Une règle peut changer entre aujourd'hui et votre départ : c'est un risque en soi.
          </p>

          <h2 id="caches">Quels coûts cachés : inflation, transfert, arbitrages ?</h2>
          <Reponse>
            Trois coûts échappent souvent au calcul : l'inflation, qui réduit la valeur d'achat du
            capital ; les frais de transfert lors d'un changement d'établissement ; et les frais
            d'arbitrage répétés. Aucun n'apparaît dans la ligne « frais » d'un contrat, tous
            pèsent sur le résultat réel.
          </Reponse>
          <Tableau
            legende={`Valeur du capital à ${INFLATION} % d'inflation par an (hypothèse d'illustration, ${maj})`}
            colonnes={["", "Contrat bancaire", "Contrat en ligne"]}
            lignes={[
              [`Capital nominal dans ${N} ans`, euros(capBq), euros(capLigne)],
              [`Pouvoir d'achat en euros d'aujourd'hui (${pct(INFLATION)} d'inflation)`, euros(reelBq), euros(reelLigne)],
              ["Part de pouvoir d'achat perdue", `${fmt((1 - reelBq / capBq) * 100)} %`, `${fmt((1 - reelLigne / capLigne) * 100)} %`],
            ]}
          />
          <ul>
            <li>
              <strong>Inflation :</strong> un capital nominal ne dit rien du niveau de vie qu'il
              permettra. Une inflation de {pct(INFLATION)} par an (cible de la Banque centrale
              européenne) ôte {fmt((1 - reelLigne / capLigne) * 100)} % de pouvoir d'achat en {N}{" "}
              ans. Le rendement annuel moyen des fonds en euros, de l'ordre de {pct(RENDEMENTS.fondsEuros.moyen)}{" "}
              selon nos hypothèses, laisse peu de marge face à elle.
            </li>
            <li>
              <strong>Frais de transfert :</strong> changer de contrat ou de courtier peut coûter. Pour
              le PEA, la loi encadre les frais de transfert de titres ; nos références sont de{" "}
              {euros(ENVELOPPES_NOV2026.peaFraisTransfertMax.parLigne)} par ligne et{" "}
              {euros(ENVELOPPES_NOV2026.peaFraisTransfertMax.total)} au total. Pour
              une assurance-vie, un transfert à date d'ancienneté conservée peut exister, mais les
              conditions varient selon le contrat et l'assureur : demandez-les par écrit.
            </li>
            <li>
              <strong>Arbitrages :</strong> chaque changement d'allocation peut coûter de{" "}
              {pct(bqT.arbitrage.min)} à {pct(bqT.arbitrage.max)} dans un contrat bancaire
              traditionnel. Un plan de {N} ans avec un rééquilibrage annuel en cumule vingt.
            </li>
            <li>
              <strong>Perte d'opportunité :</strong> des frais élevés conservés par inertie
              coûtent plus que la décision de changer, même si changer a un coût ponctuel.
            </li>
          </ul>
          <p>
            Ces coûts ne se chiffrent pas tous à l'avance : nous ne donnons donc de valeur que
            pour l'inflation, qui découle d'une hypothèse affichée.
          </p>

          <h2 id="reduire">Comment faire baisser le coût sans prendre plus de risque ?</h2>
          <Reponse>
            Quatre leviers n'ajoutent pas de risque : comparer le total annuel des frais, éviter
            les frais d'entrée quand il existe une alternative, limiter les arbitrages et choisir
            en connaissance de cause le mode de rémunération du conseil. Ils ne garantissent
            aucun rendement.
          </Reponse>
          <ol>
            <li>Additionnez gestion et supports : comparez des totaux annuels, pas des lignes isolées.</li>
            <li>Demandez le détail des frais des supports avant de souscrire (document d'information clé).</li>
            <li>Interrogez les frais d'entrée : leur intérêt dépend de ce qu'ils rémunèrent.</li>
            <li>Définissez une règle de rééquilibrage (une fois par an) pour limiter les arbitrages.</li>
            <li>Si vous êtes accompagné, demandez par écrit le mode de rémunération et son montant.</li>
            <li>Relisez vos frais chaque année : un contrat souscrit il y a 15 ans peut être hors marché.</li>
          </ol>
          <p>
            Pour choisir une enveloppe en fonction de ces critères, voir{" "}
            <a href="/guide/meilleure-enveloppe-retraite">quelle enveloppe pour sa retraite</a>,{" "}
            <a href="/guide/pea-ou-assurance-vie">PEA ou assurance-vie</a> et{" "}
            <a href="/guide/gestion-pilotee-ou-gestion-libre">gestion pilotée ou gestion libre</a>. Pour les
            conséquences d'une mauvaise lecture, voir notre guide{" "}
            <a href="/guide/sept-erreurs-plan-capitalisation-retraite">les 7 erreurs d'un plan de capitalisation</a>.
          </p>

          <h2 id="pour-qui">Quand le coût se justifie-t-il, quand le questionner ?</h2>
          <PourQui
            titrePour="Un coût plus élevé peut se justifier si"
            titrePasPour="À questionner dans ces cas"
            pour={[
              "le service est identifiable (bilan, allocation, suivi, transmission) et vous en avez réellement besoin",
              "le coût est écrit, chiffré et comparable à une alternative",
              "la protection contre vos propres erreurs (vendre au pire moment) vous est utile",
              "l'enveloppe a un avantage fiscal ou successoral que vous utilisez",
            ]}
            pasPour={[
              "les frais d'entrée s'ajoutent à des frais de supports élevés sans service associé",
              "vous n'avez jamais reçu le détail des frais des supports",
              "vous changez de support sans raison et chaque arbitrage est facturé",
              "le conseil se limite à la vente d'un produit sans suivi ni explication",
            ]}
          />

          <h3>Trois scénarios, sans promesse</h3>
          <p>
            Reprenons le montage en ligne avec le rendement brut de la grille : à{" "}
            {pct(V6_BIG5.rendementsGrille[0])} (défavorable), {pct(V6_BIG5.rendementsGrille[1])} (médian) et{" "}
            {pct(V6_BIG5.rendementsGrille[2])} (favorable), le capital final est de{" "}
            {euros(montage(ligne, V6_BIG5.rendementsGrille[0]))}, {euros(montage(ligne, V6_BIG5.rendementsGrille[1]))} et{" "}
            {euros(montage(ligne, V6_BIG5.rendementsGrille[2]))}. Ce sont des sensibilités
            d'hypothèses, pas des prévisions.
          </p>

          <h2 id="limites">Que ne savons-nous pas ?</h2>
          <ul>
            <li>Les frais exacts de votre contrat : seuls ses documents contractuels font foi.</li>
            <li>Le rendement brut futur de vos supports, qui peut être inférieur comme supérieur aux hypothèses.</li>
            <li>La fiscalité qui s'appliquera à vos retraits dans {N} ans.</li>
            <li>La part de chaque service que vous utiliserez réellement dans un accompagnement.</li>
          </ul>

          <h3>Erreurs fréquentes quand on compare des coûts</h3>
          <ul>
            <li>Comparer les frais de contrat sans additionner ceux des supports.</li>
            <li>Comparer deux contrats sur des allocations différentes sans le dire.</li>
            <li>Confondre frais et fiscalité, ou les additionner sans les distinguer.</li>
            <li>Ignorer l'inflation en comparant des capitaux nominaux.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Que retenir de notre analyse ?</h2>
          <p>
            Le coût d'une retraite par capitalisation tient à peu de chiffres : le total annuel
            des frais (de l'ordre de {pct(fraisAnLigne)} à {pct(fraisAnBq)} dans nos exemples), le
            coût éventuel du conseil et la fiscalité de sortie. Sur {euros(V)} par mois pendant{" "}
            {N} ans, l'écart entre les deux montages est de {euros(ecartMontages)}, à rendement
            brut identique. C'est un ordre de grandeur, pas une prévision. Les frais élevés ne
            sont pas condamnables en soi s'ils rémunèrent un service que vous utilisez ; ils le
            sont s'ils sont invisibles. Chaque situation appelle une analyse cas par cas : le{" "}
            <a href="/bilan-retraite">bilan retraite</a> permet de chiffrer la vôtre.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/combien-coute-un-per", "Combien coûte un PER : frais détaillés"],
              ["/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite", "Frais de gestion : leur effet sur 20 ans"],
              ["/guide/combien-coute-une-assurance-vie", "Combien coûte une assurance-vie"],
              ["/guide/pourquoi-votre-assurance-vie-rapporte-peu", "Pourquoi votre assurance-vie rapporte peu"],
              ["/guide/sept-erreurs-plan-capitalisation-retraite", "Les 7 erreurs d'un plan de capitalisation"],
            ]}
          />

          <Sources
            sources={pickSources("spPerCotisations", "spAvRachat", "spAvFonctionnement", "spPea", "spPrelevementsSociaux", "impotsRevenusMobiliers", "amfEpargnants", "orias")}
          />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle se
              limite à une piste de réflexion à examiner cas par cas. Les règles, plafonds et
              taux cités sont ceux en vigueur en {maj} et peuvent évoluer. Les montages sont des
              composites pédagogiques, sans lien avec un cas réel ; les frais sont des ordres de
              grandeur et aucun rendement n'est promis. Tout investissement comporte un risque de
              perte en capital ; les performances passées ne préjugent pas des performances
              futures. Retrouvez la page de référence : <a href="/retraite-par-capitalisation">retraite par capitalisation</a>.
            </p>
          </div>
          <p>
            Pour prolonger cette lecture : les espaces dédiés aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>. Ces outils et pages sont informatifs et ne constituent pas un conseil personnalisé.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Pour chiffrer le coût réel de votre plan, un bilan retraite compare vos frais et votre fiscalité, sans engagement." />
    </>
  );
}
