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
  ENVELOPPES_NOV2026,
  FRAIS_TYPES,
  GARANTIES,
  PEA_LIGNE_NOV2026,
  RENDEMENTS,
  V6_BIG5,
  V6_GRILLE,
  euros,
} from "../components/hypotheses.js";
import { capitalConstitue, fmt, tauxNetFrais } from "../lib/big5-calculs.js";
import { pickSources } from "../lib/big5-sources.js";

// ---- Seuils lus dans FRAIS_TYPES / RENDEMENTS / PEA_LIGNE_NOV2026 (ordres de grandeur, À VÉRIFIER) ----
const B = V6_BIG5;
const G = V6_GRILLE;
const bq = FRAIS_TYPES.contratBancaireTraditionnel;
const net = FRAIS_TYPES.contratInternet;
const p1 = (n) => fmt(n, 1);

const seuils = {
  entree: { vert: net.entree.max, orange: bq.entree.min },
  gestion: { vert: net.gestionAnnuelle.max, orange: bq.gestionAnnuelle.max },
  supports: { vert: net.fraisSupports.max, orange: bq.fraisSupports.min },
};
const niveau = (v, s) => (v <= s.vert ? "vert" : v <= s.orange ? "orange" : "rouge");
const pts = (poids, n) => (n === "vert" ? poids : n === "orange" ? (poids * G.pointsOrange) / 100 : 0);

// Grille assurance-vie (100 points) : 3 critères chiffrés, 5 critères qualitatifs
const poidsNum = { entree: 10, gestion: 15, supports: 20 };
const critQualAv = [
  ["Étendue et qualité des supports", 15],
  ["Clarté des documents (notice, DIC, relevé)", 10],
  ["Solidité de l'assureur et garanties", 10],
  ["Options de sortie (rachats, rente, transmission)", 10],
  ["Absence de pièges (UC imposées, conditions cachées)", 10],
];
const noter = (c) => {
  const n = {
    entree: niveau(c.entreePct, seuils.entree),
    gestion: niveau(c.gestionPct, seuils.gestion),
    supports: niveau(c.supportsPct, seuils.supports),
  };
  const num = ["entree", "gestion", "supports"].map((k) => pts(poidsNum[k], n[k]));
  const qual = c.niveauxQualitatifs.map((nv, i) => pts(critQualAv[i][1], nv));
  const total = [...num, ...qual].reduce((a, b) => a + b, 0);
  return { n, num, qual, total };
};
const A = noter(G.contratA);
const Bc = noter(G.contratB);
const fraisTotA = G.contratA.gestionPct + G.contratA.supportsPct;
const fraisTotB = G.contratB.gestionPct + G.contratB.supportsPct;
// Coût des frais = capital sans frais − capital après frais d'entrée (sur chaque versement) et frais annuels
const capSansFrais = capitalConstitue(G.versementMensuel, B.rendementBrutIllustratif, G.dureeAnnees);
const coutContrat = (c, fraisTot) =>
  capSansFrais -
  capitalConstitue(G.versementMensuel * (1 - c.entreePct / 100), tauxNetFrais(B.rendementBrutIllustratif, fraisTot), G.dureeAnnees);
const coutA = coutContrat(G.contratA, fraisTotA);
const coutB = coutContrat(G.contratB, fraisTotB);
const ecartFrais = coutA - coutB;
const lib = { vert: "vert", orange: "orange", rouge: "rouge" };

const peaH = PEA_LIGNE_NOV2026.grilleHaute;
const peaB = PEA_LIGNE_NOV2026.grilleBasse;
const etf = FRAIS_TYPES.etf.fraisCourants;
const actifs = FRAIS_TYPES.fondsActionsClassiques.fraisCourants;
const scpiE = FRAIS_TYPES.scpiEntree;
const sc = RENDEMENTS.scpi;
const pil = FRAIS_TYPES.gestionPiloteeSurcout;
const tr = ENVELOPPES_NOV2026.peaFraisTransfertMax;
const aOrdre = "ordre de grandeur";

export const FAQ = [
  {
    q: "Comment choisir un PER ?",
    a: `Notez-le sur 100 points : frais sur versements et de gestion (de l'ordre de ${p1(net.gestionAnnuelle.min)} à ${p1(bq.gestionAnnuelle.max)} % par an selon le type de contrat), frais des supports, gestion pilotée, souplesse de sortie, transférabilité et clarté des documents. Comparez ensuite deux ou trois contrats sur la même grille, avec le même profil de risque.`,
  },
  {
    q: "Comment choisir une assurance-vie pour la retraite ?",
    a: `Comparez les frais d'entrée (de ${p1(net.entree.max)} à ${p1(bq.entree.max)} % selon les contrats), de gestion et des supports, puis l'étendue des supports, la solidité de l'assureur et les options de sortie. Dans notre exemple fictif, deux contrats obtiennent ${fmt(A.total, 1)} et ${fmt(Bc.total, 1)} points sur 100 : l'écart vient surtout des frais.`,
  },
  {
    q: "Comment choisir un courtier pour son PEA ?",
    a: `Comparez d'abord les coûts : courtage par ordre (de ${p1(peaB.courtagePct)} à ${p1(peaH.courtagePct)} % dans nos grilles types), droits de garde, frais de transfert sortant (plafonnés). Regardez ensuite le choix d'ETF éligibles, la protection des titres et le sérieux de l'établissement. Vérifiez son agrément sur les registres officiels avant d'ouvrir.`,
  },
  {
    q: "Comment choisir une SCPI ?",
    a: `Comparez les frais de souscription (de l'ordre de ${p1(scpiE.min)} à ${p1(scpiE.max)} % des fonds versés), le taux de distribution par rapport à la fourchette observée de ${p1(sc.min)} à ${p1(sc.max)} %, le taux d'occupation, la diversification, l'endettement et la liquidité des parts. Aucun revenu n'est garanti.`,
  },
  {
    q: "Où trouver les frais réels d'un contrat ou d'un courtier ?",
    a: "Dans le document d'informations clés (DIC) ou le document d'informations clés pour l'investisseur, la notice ou les conditions générales du contrat, et la grille tarifaire publique de l'établissement. Pour une SCPI, ajoutez la note d'information et le bulletin trimestriel. Si un chiffre manque, demandez-le par écrit avant de signer.",
  },
  {
    q: "Comment vérifier qu'un intermédiaire est autorisé ?",
    a: "Consultez le registre unique de l'ORIAS (intermédiaires en assurance, banque et finance) et, pour les sociétés de gestion et les produits, les listes et alertes publiées par l'AMF. Une absence d'immatriculation ou une alerte est un signal rouge : ne transmettez ni pièce d'identité ni versement.",
  },
  {
    q: "Une note sur 100 suffit-elle pour choisir ?",
    a: "Non. Elle ne dit rien de la performance future, de votre tranche d'imposition ni de votre horizon. Elle sert à écarter les offres chères ou opaques et à comparer sur la même base. Une fois ce tri fait, choisissez selon votre impôt et la date à laquelle vous aurez besoin de l'argent.",
  },
];

const Pastille = ({ n }) => <strong>{lib[n]}</strong>;

export default function GuideGrilleChoix() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide pratique</span>
          <h1>Comment choisir un PER, une assurance-vie, un courtier PEA, une SCPI : grille de notation</h1>
          <p className="sub">
            Une grille de 100 points par instrument, des seuils rouge, orange et vert, deux exemples
            fictifs et une fiche à remplir. Mis à jour en {B.maj}.
          </p>
          <DatesPage publie={B.publie} modifie={B.modifie} />
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <ArticleJsonLd
            path="/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation"
            titre="Comment choisir un PER, une assurance-vie, un courtier PEA, une SCPI : grille de notation"
            description="Grille de 100 points pour noter un PER, une assurance-vie, un courtier PEA ou une SCPI : critères, où trouver les données, seuils et exemples fictifs."
            publie={B.publie}
            modifie={B.modifie}
            faq={FAQ}
          />

          <EnBref>
            notez chaque offre sur 100 points, avec les mêmes critères et les mêmes poids : frais, étendue
            des supports, souplesse de sortie, solidité, clarté des documents. Dans notre exemple fictif, deux contrats d'assurance-vie obtiennent {fmt(A.total, 1)} et{" "}
            {fmt(Bc.total, 1)} points, soit un écart de frais d'environ {euros(ecartFrais)} sur {G.dureeAnnees} ans pour{" "}
            {euros(G.versementMensuel)} par mois.
          </EnBref>

          <p>
            « Quel est le meilleur PER ? » n'a pas de réponse universelle (voir{" "}
            <a href="/guide/quel-est-le-meilleur-per">pourquoi nous ne publions pas de classement</a>).
            Vous pouvez en revanche noter vous-même une offre, documents en main. Cette page réunit
            dans une seule grille chiffrée les critères de nos autres guides. Elle ne cite aucun
            produit. Pour le contexte, lisez le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>{" "}
            ou parcourez <a href="/retraite-par-capitalisation">tous nos guides sur la retraite par capitalisation</a>.
          </p>

          <Sommaire
            items={[
              ["principe", "Comment fonctionne la grille de 100 points ?"],
              ["per", "Grille PER"],
              ["av", "Grille assurance-vie"],
              ["pea", "Grille courtier et PEA"],
              ["scpi", "Grille SCPI"],
              ["exemples", "Deux exemples de notation fictifs"],
              ["pieges", "Pièges de démarchage"],
              ["verifier", "ORIAS et AMF : que vérifier ?"],
              ["fiche", "Fiche à remplir"],
              ["methode", "Quelle méthode, et quelles limites ?"],
              ["independance", "Quels conflits d'intérêts devez-vous connaître ?"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Que retenir de notre analyse ?"],
            ]}
          />

          <h2 id="principe">Comment fonctionne la grille de 100 points ?</h2>
          <Reponse>
            Chaque placement est noté sur 100 points, répartis entre des critères plus ou moins lourds. Un
            critère vert rapporte tous ses points, un orange la moitié, un rouge zéro. Les seuils
            viennent des fourchettes de frais et de rendement de nos hypothèses de {B.maj}. Ce sont
            des ordres de grandeur, à confronter à chaque contrat.
          </Reponse>
          <Definition terme="Grille de notation">
            un outil de comparaison qui donne à chaque critère un poids sur 100, des seuils et l'endroit où
            trouver l'information. Elle mesure la qualité d'une offre selon des critères affichés et ne
            prédit aucun rendement.
          </Definition>
          <ol>
            <li>Rassemblez les documents officiels de l'offre (voir la colonne « où trouver »).</li>
            <li>Relevez chaque donnée et classez-la en rouge, orange ou vert.</li>
            <li>Additionnez les points : au-delà de 75, l'offre est solide sur ces critères ; entre 50 et 75, à discuter ; en dessous de 50, à examiner de près ou à renégocier (repères de lecture, pas une norme).</li>
            <li>Comparez deux ou trois offres sur la même grille, avec les mêmes hypothèses.</li>
          </ol>
          <p>
            Pour voir ce que les frais retirent au capital avec le temps, lisez{" "}
            <a href="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite">l'effet des frais sur vingt ans</a>.
          </p>

          <h2 id="per">Comment noter un PER sur 100 points ?</h2>
          <Reponse>
            Pour un PER, les frais pèsent 40 points sur 100 (versement, gestion, supports), la gestion
            pilotée 10, la souplesse de sortie et la transférabilité 25, la clarté documentaire 10, la
            solidité de l'émetteur 5 et l'adéquation fiscale 10. Un PER peut être bien noté et ne pas
            convenir à votre TMI.
          </Reponse>
          <Tableau
            legende={`Grille PER (100 points), seuils en % (${aOrdre})`}
            colonnes={["Critère", "Pts", "Où trouver", "Rouge", "Orange", "Vert"]}
            lignes={[
              ["Frais sur versements", 10, "Notice, grille tarifaire", `plus de ${p1(bq.entree.min)} %`, `jusqu'à ${p1(bq.entree.min)} %`, `${p1(net.entree.max)} %`],
              ["Frais de gestion annuels", 15, "Notice, DIC", `plus de ${p1(bq.gestionAnnuelle.max)} %`, `de ${p1(net.gestionAnnuelle.max)} à ${p1(bq.gestionAnnuelle.max)} %`, `${p1(net.gestionAnnuelle.max)} % ou moins`],
              ["Frais courants des supports", 15, "DIC / DICI de chaque fonds", `plus de ${p1(bq.fraisSupports.min)} %`, `de ${p1(net.fraisSupports.max)} à ${p1(bq.fraisSupports.min)} %`, `${p1(net.fraisSupports.max)} % ou moins`],
              ["Surcoût de la gestion pilotée", 10, "Notice, mandat", `plus de ${p1(pil.max)} %`, `de ${p1(pil.min)} à ${p1(pil.max)} %`, "sans surcoût ou option libre"],
              ["Sorties (capital, rente, déblocage anticipé)", 15, "Conditions générales", "une seule forme de sortie", "sorties limitées", "capital et rente, cas de déblocage décrits"],
              ["Transfert et frais de sortie", 10, "Notice, grille tarifaire", "frais élevés ou flous", "frais encadrés mais non gratuits", "transfert sans frais après la période légale"],
              ["Clarté des documents", 10, "DIC, relevé annuel", "documents introuvables", "partiels", "complets et lisibles"],
              ["Solidité de l'émetteur", 5, "Rapport de solvabilité, ORIAS", "non vérifiable", "difficile à lire", "agréé, publication régulière"],
              ["Adéquation à votre TMI et horizon", 10, "Votre avis d'imposition", "TMI basse et horizon court", "cas intermédiaire", "TMI élevée, horizon long"],
            ]}
          />
          <p>
            Pour aller au-delà de la note, voyez <a href="/guide/combien-coute-un-per">combien coûte un PER</a>
            {" "}et <a href="/guide/avis-per-retraite-ce-que-disent-les-chiffres">ce que disent les chiffres sur le PER</a>.
          </p>

          <h2 id="av">Comment noter une assurance-vie sur 100 points ?</h2>
          <Reponse>
            Pour une assurance-vie, les frais pèsent 45 points (entrée 10, gestion 15, supports 20),
            l'étendue des supports 15, la clarté des documents 10, la solidité de l'assureur 10, les
            options de sortie 10 et l'absence de pièges 10. Les frais des supports sont le critère le
            plus lourd, car ils s'appliquent chaque année à tout l'encours.
          </Reponse>
          <Tableau
            legende={`Grille assurance-vie (100 points), seuils en % (${aOrdre})`}
            colonnes={["Critère", "Pts", "Où trouver", "Rouge", "Orange", "Vert"]}
            lignes={[
              ["Frais d'entrée sur versements", poidsNum.entree, "Notice, grille tarifaire", `plus de ${p1(seuils.entree.orange)} %`, `plus de ${p1(seuils.entree.vert)} % et jusqu'à ${p1(seuils.entree.orange)} %`, `${p1(seuils.entree.vert)} %`],
              ["Frais de gestion annuels", poidsNum.gestion, "Notice, conditions générales", `plus de ${p1(seuils.gestion.orange)} %`, `de ${p1(seuils.gestion.vert)} à ${p1(seuils.gestion.orange)} %`, `${p1(seuils.gestion.vert)} % ou moins`],
              ["Frais courants des supports", poidsNum.supports, "DIC / DICI de chaque support", `plus de ${p1(seuils.supports.orange)} %`, `de ${p1(seuils.supports.vert)} à ${p1(seuils.supports.orange)} %`, `${p1(seuils.supports.vert)} % ou moins`],
              [critQualAv[0][0], critQualAv[0][1], "Liste des supports de la notice", "choix étroit, fonds maison", "choix moyen", "fonds euros, UC variées, ETF"],
              [critQualAv[1][0], critQualAv[1][1], "Notice, DIC, relevé annuel", "informations manquantes", "lisibles mais partielles", "complètes, chiffrées"],
              [critQualAv[2][0], critQualAv[2][1], `Rapport de solvabilité ; garantie en cas de défaillance (${euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assuré et par assureur)`, "non vérifiable", "difficile à lire", "assureur agréé, publication claire"],
              [critQualAv[3][0], critQualAv[3][1], "Conditions générales", "rachat limité ou lourd", "rente ou rachats programmés absents", "rachats, rente, clause bénéficiaire souple"],
              [critQualAv[4][0], critQualAv[4][1], "Notice, tarif de chaque option", "UC imposées, frais cachés", "options coûteuses", "aucune obligation"],
            ]}
          />
          <p>
            Pour le détail par type de contrat, voyez <a href="/guide/meilleure-assurance-vie-retraite">notre comparatif d'assurance-vie par profil</a>,{" "}
            <a href="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</a> et{" "}
            <a href="/guide/avis-assurance-vie-retraite-ce-que-disent-les-chiffres">ce que disent les chiffres</a>.
          </p>

          <h2 id="pea">Comment noter un courtier et un PEA sur 100 points ?</h2>
          <Reponse>
            Pour un PEA, le courtage par ordre pèse 20 points, les droits de garde 15, les frais de
            transfert sortant 10, les frais des ETF ou fonds disponibles 15, l'univers
            d'investissement 10, les versements programmés 10, la protection de l'établissement 10 et la
            clarté tarifaire et le service 10.
          </Reponse>
          <Tableau
            legende={`Grille courtier / PEA (100 points), seuils (${aOrdre})`}
            colonnes={["Critère", "Pts", "Où trouver", "Rouge", "Orange", "Vert"]}
            lignes={[
              ["Courtage par ordre", 20, "Grille tarifaire publique", `plus de ${p1(peaH.courtagePct)} %`, `de ${p1(peaB.courtagePct)} à ${p1(peaH.courtagePct)} %`, `${p1(peaB.courtagePct)} % ou moins`],
              ["Droits de garde annuels", 15, "Grille tarifaire", `plus de ${p1(peaH.droitsGardePct)} %`, `plus de ${p1(peaB.droitsGardePct)} % et jusqu'à ${p1(peaH.droitsGardePct)} %`, `${p1(peaB.droitsGardePct)} %`],
              ["Frais de transfert sortant", 10, "Grille tarifaire", `au-delà de ${euros(tr.parLigne)} par ligne ou ${euros(tr.total)} au total`, "à la limite", "gratuit ou très en deçà"],
              ["Frais courants des ETF ou fonds proposés", 15, "DIC / DICI", `plus de ${p1(actifs.min)} %`, `de ${p1(etf.max)} à ${p1(actifs.min)} %`, `${p1(etf.max)} % ou moins`],
              ["Univers d'investissement", 10, "Catalogue de l'établissement", "peu d'ETF éligibles au PEA", "choix moyen", "large choix d'ETF éligibles"],
              ["Versements programmés, fractionnement", 10, "Conditions de l'offre", "indisponible", "avec frais fixes", "sans frais pénalisants"],
              ["Protection et solidité de l'établissement", 10, "Registres officiels, garantie des titres en vigueur", "non vérifiable", "difficile à lire", "agréé, garanties décrites"],
              ["Clarté tarifaire et service", 10, "Site, conditions générales", "tarifs dispersés", "partiels", "page unique, complète"],
            ]}
          />
          <p>
            Les versements sur un PEA sont plafonnés à {euros(ENVELOPPES_NOV2026.peaPlafondVersements)}. À mesure
            que le plan grossit, les frais proportionnels comptent davantage que les frais fixes. À lire
            avant de choisir :{" "}
            <a href="/guide/pea-banque-ou-courtier">PEA : banque ou courtier</a>,{" "}
            <a href="/guide/pea-en-ligne-comment-choisir-pour-la-retraite">PEA en ligne pour la retraite</a> et{" "}
            <a href="/guide/etf-ou-fonds-actifs">ETF ou fonds actifs</a>.
          </p>

          <h2 id="scpi">Comment noter une SCPI sur 100 points ?</h2>
          <Reponse>
            Pour une SCPI, la diversification et la liquidité des parts pèsent 15 points chacune, les
            frais de souscription 15, puis la gestion, la distribution, le taux d'occupation,
            l'endettement et la gouvernance 10 chacun, la lisibilité des documents 5. Aucun revenu ni
            capital n'est garanti, quelle que soit la note.
          </Reponse>
          <Tableau
            legende={`Grille SCPI (100 points), seuils (${aOrdre})`}
            colonnes={["Critère", "Pts", "Où trouver", "Rouge", "Orange", "Vert"]}
            lignes={[
              ["Frais de souscription", 15, "Note d'information", `plus de ${p1(scpiE.max)} % ou non détaillés`, `de ${p1(scpiE.min)} à ${p1(scpiE.max)} %`, `${p1(scpiE.min)} % ou moins, gestion lisible`],
              ["Frais de gestion annuels", 10, "Note d'information", "flous ou cumulés sans détail", "lisibles mais élevés", "détaillés et comparables"],
              ["Taux de distribution", 10, "Bulletin trimestriel, rapport annuel", `au-dessus de ${p1(sc.max)} % sans explication`, `de ${p1(sc.min)} à ${p1(sc.max)} % avec reprise de réserves`, `de ${p1(sc.min)} à ${p1(sc.max)} % couvert par les loyers`],
              ["Taux d'occupation financier", 10, "Bulletin trimestriel", "en baisse non expliquée", "stable mais bas", "stable et expliqué"],
              ["Diversification (secteurs, zones, locataires)", 15, "Rapport annuel", "concentrée", "moyenne", "large"],
              ["Endettement", 10, "Rapport annuel", "élevé ou coût non indiqué", "modéré", "faible ou nul, coût indiqué"],
              ["Liquidité des parts", 15, "Bulletin : parts en attente, délai de retrait", "parts en attente durables", "délai long", "marché fluide, historique lisible"],
              ["Gouvernance et société de gestion", 10, "Agrément AMF, rapport", "non vérifiable", "peu transparente", "agréée, transparente"],
              ["Lisibilité des documents", 5, "DIC, note, bulletin", "introuvables", "partiels", "complets"],
            ]}
          />
          <p>
            Sur le même sujet : <a href="/guide/comment-choisir-une-scpi-checklist">la check-list pour choisir une SCPI</a>,{" "}
            <a href="/guide/scpi-preparer-sa-retraite">les SCPI pour la retraite</a> et{" "}
            <a href="/guide/avis-fonds-euros-etf-monde-scpi-retraite">ce que disent les chiffres sur fonds euros, ETF et SCPI</a>.
          </p>

          <h2 id="exemples">À quoi ressemble la notation de deux contrats fictifs ?</h2>
          <Reponse>
            Pour deux contrats d'assurance-vie fictifs, le contrat A (frais d'entrée de {p1(G.contratA.entreePct)} %,
            supports à {p1(G.contratA.supportsPct)} %) obtient {fmt(A.total, 1)} points sur 100 et le contrat B
            ({p1(G.contratB.entreePct)} % d'entrée, supports à {p1(G.contratB.supportsPct)} %) {fmt(Bc.total, 1)}. Ils ne décrivent aucun contrat réel.
          </Reponse>
          <Tableau
            legende="Notation de deux contrats fictifs (contrat A, contrat B), grille assurance-vie"
            colonnes={["Critère", "Poids", "Contrat A", "Points A", "Contrat B", "Points B"]}
            lignes={[
              ["Frais d'entrée", poidsNum.entree, `${p1(G.contratA.entreePct)} % (${lib[A.n.entree]})`, fmt(A.num[0], 1), `${p1(G.contratB.entreePct)} % (${lib[Bc.n.entree]})`, fmt(Bc.num[0], 1)],
              ["Frais de gestion annuels", poidsNum.gestion, `${p1(G.contratA.gestionPct)} % (${lib[A.n.gestion]})`, fmt(A.num[1], 1), `${p1(G.contratB.gestionPct)} % (${lib[Bc.n.gestion]})`, fmt(Bc.num[1], 1)],
              ["Frais des supports", poidsNum.supports, `${p1(G.contratA.supportsPct)} % (${lib[A.n.supports]})`, fmt(A.num[2], 1), `${p1(G.contratB.supportsPct)} % (${lib[Bc.n.supports]})`, fmt(Bc.num[2], 1)],
              ...critQualAv.map(([nom, poids], i) => [nom, poids, lib[G.contratA.niveauxQualitatifs[i]], fmt(A.qual[i], 1), lib[G.contratB.niveauxQualitatifs[i]], fmt(Bc.qual[i], 1)]),
              [<strong key="t">Total</strong>, 100, "", <strong key="a">{fmt(A.total, 1)}</strong>, "", <strong key="b">{fmt(Bc.total, 1)}</strong>],
            ]}
          />
          <p>
            <strong>Effet sur le capital :</strong> avec {euros(G.versementMensuel)} par mois pendant {G.dureeAnnees} ans et un rendement
            brut illustratif de {p1(B.rendementBrutIllustratif)} % par an (hypothèse d'école, ni prévision ni garantie),
            des frais d'entrée de {p1(G.contratA.entreePct)} % et des frais annuels totaux de {p1(fraisTotA)} % (contrat A) retirent de l'ordre de {euros(coutA)} au capital final,
            contre {euros(coutB)} pour {p1(G.contratB.entreePct)} % d'entrée et {p1(fraisTotB)} % par an (contrat B) : un écart d'environ {euros(ecartFrais)}. Le contrat A peut rester défendable si
            sa solidité ou un service auquel vous tenez justifient ce surcoût. La grille vous permet au
            moins de savoir combien vous les payez.
          </p>
          <p>
            Les {fmt(Bc.total - A.total, 1)} points d'écart proviennent surtout des trois critères de frais ({fmt(A.num[0] + A.num[1] + A.num[2], 1)} points
            pour A contre {fmt(Bc.num[0] + Bc.num[1] + Bc.num[2], 1)} pour B sur 45 possibles). Le contrat B perd des points sur l'étendue
            des supports et les options de sortie : même le mieux noté des deux a des faiblesses.
          </p>

          <ARetenir
            points={[
              "La grille note ce qui se mesure aujourd'hui. Elle ne prédit aucun rendement.",
              "Les frais récurrents des supports pèsent plus lourd que les frais d'entrée sur longue durée.",
              "Comparez toujours sur la même grille, avec le même profil de risque et le même horizon.",
              "Un document manquant est un signal : demandez-le par écrit avant de signer.",
            ]}
          />

          <h2 id="pieges">Quels pièges de démarchage faut-il connaître ?</h2>
          <Reponse>
            Les pièges les plus courants sont la promesse de rendement garanti, l'urgence artificielle,
            l'avantage fiscal mis en avant seul, la comparaison d'un produit avec un autre qui n'est
            pas comparable et l'absence de document écrit sur les frais. Tout démarchage non sollicité mérite
            une vérification préalable.
          </Reponse>
          <ul>
            <li>« Rendement garanti » ou « sans risque » sur un support de marché ou immobilier.</li>
            <li>Offre « limitée dans le temps » ou « dernière place » : un bon contrat sera encore là la semaine prochaine.</li>
            <li>Argument fiscal seul : la déduction d'un PER reporte l'impôt à la sortie (voir <a href="/guide/pea-ou-assurance-vie">PEA ou assurance-vie</a>).</li>
            <li>Frais présentés « à partir de » ou en euros par mois, sans taux annuel sur l'encours.</li>
            <li>Classements des « meilleurs » produits sans méthode, sans date et sans mention de rémunération.</li>
          </ul>

          <h2 id="verifier">Que vérifier sur l'ORIAS et l'AMF avant de signer ?</h2>
          <Reponse>
            Avant toute signature, vérifiez que l'intermédiaire figure au registre de l'ORIAS avec la
            catégorie adaptée (courtier ou conseiller en investissements financiers, par exemple), et consultez
            les listes et alertes de l'AMF sur l'émetteur ou la société de gestion. Une absence d'immatriculation est un motif de refus.
          </Reponse>
          <ol>
            <li>Rechercher le nom ou le numéro d'immatriculation sur le <a href="https://www.orias.fr/" target="_blank" rel="noopener noreferrer">registre de l'ORIAS</a>.</li>
            <li>Contrôler les catégories autorisées et les dates d'immatriculation.</li>
            <li>Consulter l'<a href="https://www.amf-france.org/fr/espace-epargnants" target="_blank" rel="noopener noreferrer">espace épargnants de l'AMF</a> (listes noires, mises en garde, agréments).</li>
            <li>Faire figurer par écrit le mode de rémunération de l'intermédiaire avant tout engagement.</li>
          </ol>

          <h2 id="fiche">Quelle fiche remplir pour comparer deux offres ?</h2>
          <Reponse>
            Reportez pour chaque offre le type de placement, chaque donnée de frais, la couleur attribuée, le
            total sur 100 et les documents consultés. Remplissez toutes les fiches le même jour et de la même façon, sinon la comparaison est trompeuse.
          </Reponse>
          <Tableau
            legende="Fiche de notation à recopier (une colonne par offre comparée)"
            colonnes={["Rubrique", "Offre 1", "Offre 2", "Offre 3"]}
            lignes={[
              ["Instrument (PER, assurance-vie, courtier PEA, SCPI)", "", "", ""],
              ["Date de relevé des données", "", "", ""],
              ["Documents consultés (DIC, notice, grille, bulletin)", "", "", ""],
              ["Frais d'entrée / courtage (%)", "", "", ""],
              ["Frais annuels de gestion ou de garde (%)", "", "", ""],
              ["Frais des supports (%)", "", "", ""],
              ["Critères qualitatifs (couleur)", "", "", ""],
              ["Vérification ORIAS / AMF effectuée (oui / non)", "", "", ""],
              ["Total sur 100", "", "", ""],
              ["Points à clarifier avant signature", "", "", ""],
            ]}
          />

          <PourQui
            titrePour="Quand la grille est utile"
            titrePasPour="Quand elle ne suffit pas"
            pour={[
              "Vous hésitez entre deux ou trois offres équivalentes en apparence.",
              "Vous voulez repérer un frais caché ou un document manquant.",
              "Vous préparez un échange avec un conseiller et cherchez les bonnes questions.",
            ]}
            pasPour={[
              "Le choix dépend surtout de votre fiscalité ou de votre horizon, que la grille ne note pas.",
              "Vous comparez des instruments de nature différente (un PER avec une SCPI).",
              "Vous attendez d'une note qu'elle prévoie la performance.",
            ]}
          />

          <h2 id="methode">Quelle méthode, et quelles limites ?</h2>
          <Reponse>
            Les pondérations sont le choix éditorial de l'auteur, fondé sur le poids des frais récurrents
            sur longue durée et sur la qualité des documents. Elles n'ont rien d'une norme. Les seuils
            viennent des fourchettes de frais de nos hypothèses de {B.maj}. La grille ignore
            volontairement les avis et notes de satisfaction des clients.
          </Reponse>
          <ul>
            <li><strong>Ce que la note mesure :</strong> le coût, la lisibilité, l'étendue et la souplesse d'une offre d'après ses documents officiels.</li>
            <li><strong>Ce qu'elle ne mesure pas :</strong> la performance future, la qualité du service rendu, la satisfaction des clients, l'adéquation à votre situation.</li>
            <li><strong>Limites :</strong> les seuils sont des ordres de grandeur, la pondération est discutable, les contrats A et B sont fictifs, les frais réels varient selon le contrat, le support et la période. Les règles fiscales et les plafonds changent.</li>
            <li><strong>Date de l'analyse :</strong> {B.maj}. Aucun produit, société, courtier, assureur ou SCPI n'est nommé ; aucun avis de client n'est cité.</li>
          </ul>

          <h2 id="independance">Quels conflits d'intérêts devez-vous connaître ?</h2>
          <p>
            Ce site est édité par EXP Capital, mandataire d'intermédiaire d'assurance (ORIAS n° 25005915) : un
            accompagnement peut être rémunéré (honoraires et/ou commissions selon la mission,
            communiqués avant tout engagement). C'est un conflit d'intérêts potentiel que nous
            signalons ; cette page décrit des catégories, pas des produits à vendre. Pour situer le
            coût d'un accompagnement, voir <a href="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">le coût d'un conseiller en gestion de patrimoine</a>.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Que retenir de notre analyse ?</h2>
          <p>
            Vous pouvez choisir sans classement, en notant des critères plutôt que des marques. Les frais
            récurrents et la clarté des documents pèsent le plus : les uns s'appliquent chaque année,
            l'autre se vérifie avant de signer. Dans nos exemples fictifs, le contrat noté {fmt(Bc.total, 1)} coûte
            environ {euros(ecartFrais)} de frais de moins sur {G.dureeAnnees} ans que celui
            noté {fmt(A.total, 1)}. Commencez toutefois par votre TMI
            et votre horizon : ils décident s'il vous faut un PER, une assurance-vie, un PEA ou une
            SCPI. La grille sert ensuite à choisir l'offre. Pour en combiner plusieurs, voyez la{" "}
            <a href="/guide/meilleures-facons-de-capitaliser-pour-sa-retraite-selon-son-profil">page par profil</a>.
          </p>
          <p>
            Une fois deux ou trois offres notées, le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> permet d'estimer l'effort d'épargne
            à prévoir. Vous pouvez aussi en discuter lors du{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>, sans engagement. Les
            contraintes changent selon votre statut : voyez les espaces <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/retraite-par-capitalisation", "Tous les guides sur la retraite par capitalisation"],
              ["/guide/meilleures-facons-de-capitaliser-pour-sa-retraite-selon-son-profil", "Meilleures façons de capitaliser selon son profil"],
              ["/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision", "Matrice de décision PER, assurance-vie, PEA, SCPI"],
              ["/guide/combien-coute-une-retraite-par-capitalisation", "Combien coûte une retraite par capitalisation ?"],
              ["/simulateur-retraite", "Simuler votre capital retraite"],
            ]}
          />

          <Sources sources={pickSources("orias", "amfEpargnants", "spPerCotisations", "spAvFonctionnement", "spPea", "aspim", "franceAssureurs")} />

          <div className="note">
            <p>
              Contenu pédagogique et général : il ne constitue ni un conseil personnalisé ni une
              recommandation d'investissement. Les contrats A et B sont fictifs. Les seuils (décembre 2026)
              sont des ordres de grandeur indicatifs. Les rendements passés ne préjugent pas des
              rendements futurs ; tout placement comporte un risque de perte en capital, et la SCPI une
              liquidité limitée.
            </p>
          </div>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Un second avis sur votre fiche de notation, sans engagement" />
    </>
  );
}
