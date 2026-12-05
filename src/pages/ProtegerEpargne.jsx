import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import BlocLiberaux from "../components/BlocLiberaux.jsx";
import { EnBref, FaqSection, Sommaire, Sources, Tableau } from "../components/Contenu.jsx";
import { FISCALITE, V7_PROTEGER as V, euros, pct } from "../components/hypotheses.js";
import { routesMeta } from "../routes.jsx";
import { FAQ } from "../lib/proteger-faq/hub.js";

// Libellé court d'une page : dernier élément du fil d'Ariane de routes.jsx.
function libelle(path) {
  const m = routesMeta.find((r) => r.path === path);
  if (m?.breadcrumb) return m.breadcrumb[m.breadcrumb.length - 1][0];
  return m?.title || path;
}

function ListeLiens({ liens }) {
  return (
    <ul className="hub-liens">
      {liens.map((p) => (
        <li key={p}>
          <Link to={p}>{libelle(p)}</Link>
        </li>
      ))}
    </ul>
  );
}

const PS = FISCALITE.prelevementsSociaux;
const G_DEPOTS = "/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite";
const G_AV = "/guide/garantie-assurance-vie-fgap-faillite-assureur";
const G_TITRES = "/guide/garantie-des-titres-pea-compte-titres-faillite-courtier";
const G_FONDS = "/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque";
const G_INFLATION = "/guide/proteger-son-epargne-de-l-inflation";
const G_DIVERS = "/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition";
const G_FISCAL = "/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie";
const G_SECURISER = "/guide/securiser-son-capital-avant-la-retraite-glissement-progressif";
const G_CHECKLIST = "/guide/mon-epargne-est-elle-protegee-checklist";

// Par peur ou par risque : [id, titre, lignes factuelles, liens]
const RISQUES = [
  {
    id: "banque",
    titre: "Ma banque fait faillite",
    texte: [
      `Les dépôts (comptes, livrets) sont garantis par le FGDR jusqu'à ${euros(V.depotsPlafond)} par client et par établissement, avec une indemnisation sous ${V.depotsDelaiJoursOuvrables} jours ouvrables à compter de l'indisponibilité.`,
      "Les comptes joints, les dépôts temporaires et les banques étrangères obéissent à des règles particulières. Le solde au-delà du plafond n'est pas garanti.",
    ],
    liens: [G_DEPOTS, G_CHECKLIST],
  },
  {
    id: "assureur",
    titre: "Mon assureur fait faillite",
    texte: [
      `Le FGAP intervient jusqu'à ${euros(V.fgapPlafond)} par personne et par assureur défaillant, tous contrats confondus, sur la base de la valeur de rachat.`,
      "Une assurance-vie souscrite via une banque reste un contrat avec l'assureur. Les assureurs dont le siège est dans un autre État de l'Union européenne ne sont pas couverts par le FGAP.",
    ],
    liens: [G_AV, "/guide/assurance-vie-garantie-repartir-plusieurs-contrats", "/guide/assurance-vie-luxembourgeoise"],
  },
  {
    id: "courtier",
    titre: "Mon courtier ou ma banque en ligne fait faillite",
    texte: [
      `Vous restez propriétaire de vos titres, qui ne figurent pas au bilan de l'établissement. Si l'établissement ne peut plus les restituer, la garantie des titres joue jusqu'à ${euros(V.titresPlafond)} par client et par établissement.`,
      "La baisse de valeur des titres n'est pas couverte. Pour un courtier étranger, la garantie dépend du pays du siège.",
    ],
    liens: [G_TITRES, "/guide/pea-banque-ou-courtier"],
  },
  {
    id: "marches",
    titre: "Les marchés s'effondrent",
    texte: [
      "Aucun fonds de garantie ne couvre une baisse de valeur : le risque de marché est porté par l'épargnant. Sur une assurance-vie, le capital du fonds en euros est garanti par l'assureur, dans la limite de sa solvabilité ; celui des unités de compte ne l'est pas.",
      `Le rendement moyen des fonds en euros 2025 est de ${pct(V.fondsEurosRendement2025)} selon l'ACPR, net de frais de gestion et avant impôts : un constat passé, pas un taux futur.`,
    ],
    liens: [G_FONDS, "/guide/krach-avant-la-retraite-que-faire", "/guide/risques-retraite-par-capitalisation-inflation-krach-longevite"],
  },
  {
    id: "inflation",
    titre: "L'inflation grignote mon épargne",
    texte: [
      `Selon l'INSEE, l'inflation a été de ${pct(V.inflation[2025])} en moyenne en 2025, de ${pct(V.inflation.octobre2026)} sur un an en octobre 2026 et de ${pct(V.inflation.novembre2026Provisoire)} en novembre 2026 (résultat provisoire).`,
      `Le Livret A rémunère ${pct(V.livretATaux)} jusqu'au 31 janvier 2027 : aucun support ne garantit un rendement supérieur à l'inflation.`,
    ],
    liens: [G_INFLATION, "/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite"],
  },
  {
    id: "regles",
    titre: "Une nouvelle taxe ou un blocage de l'assurance-vie",
    texte: [
      `Les règles fiscales peuvent changer par une loi de finances. Les prélèvements sociaux sont de ${pct(PS.assuranceVie)} sur les gains d'assurance-vie et de ${pct(PS.cto)} sur la plupart des autres revenus du capital. Pour la suite, ${V.plf2027Statut}.`,
      // À VÉRIFIER : durée exacte du blocage Sapin 2 (CMF L. 631-2-1) et absence de décision à ce jour (source secondaire du 8 nov. 2026).
      "Une loi de 2016 permet de limiter temporairement les rachats en cas de menace grave pour le système financier, pour une durée limitée et renouvelable, avec recours possible devant le Conseil d'État. À notre connaissance, aucune décision de ce type n'a été prise depuis.",
    ],
    liens: [G_FISCAL, "/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea", "/guide/assurance-vie-apres-8-ans-fiscalite-et-rente"],
  },
  {
    id: "retraite",
    titre: "La retraite approche et je crains une baisse",
    texte: [
      "Une baisse des marchés proche du départ pèse davantage, car il reste moins de temps pour la compenser et des retraits peuvent commencer.",
      "Les approches courantes consistent à réduire progressivement la part exposée aux marchés et à garder une réserve de liquidités : elles réduisent le risque sans le supprimer.",
    ],
    liens: [G_SECURISER, "/guide/krach-avant-la-retraite-que-faire", "/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans"],
  },
];

// Par enveloppe
const ENVELOPPES = [
  {
    id: "comptes",
    titre: "Comptes et livrets",
    texte: `Garantie des dépôts jusqu'à ${euros(V.depotsPlafond)} par établissement. Le Livret A est plafonné à ${euros(V.livretAPlafond)} pour les particuliers.`,
    liens: [G_DEPOTS, G_INFLATION],
  },
  {
    id: "av",
    titre: "Assurance-vie",
    texte: "Garantie du FGAP, fonds en euros ou unités de compte, clause bénéficiaire, règles fiscales évolutives.",
    liens: [G_AV, G_FONDS, "/guide/risques-assurance-vie", "/strategies/assurance-vie-retraite"],
  },
  {
    id: "pea",
    titre: "PEA et compte-titres",
    texte: "Garantie des titres du FGDR en cas de défaillance de l'établissement ; le risque de marché reste à la charge de l'épargnant.",
    liens: [G_TITRES, "/guide/pea-banque-ou-courtier", "/guide/inconvenients-du-pea", "/strategies/pea-retraite"],
  },
  {
    id: "per",
    titre: "PER",
    texte: "Capital en principe bloqué jusqu'à la retraite : la liquidité compte autant que la garantie. Le traitement par le FGAP d'un PER assurantiel n'est pas confirmé par les sources consultées.",
    liens: ["/strategies/per", "/guide/per-vs-assurance-vie-retraite"],
  },
  {
    id: "immobilier",
    titre: "Immobilier et SCPI",
    texte: "Pas de fonds de garantie du capital : risques de marché, de vacance locative et de liquidité propres à chaque véhicule.",
    liens: ["/guide/scpi-preparer-sa-retraite", "/guide/lmnp-risques", "/strategies/immobilier-retraite"],
  },
];

const lignesGaranties = [
  ["Comptes, livrets", "FGDR", `${euros(V.depotsPlafond)} par client et par établissement`, `${V.depotsDelaiJoursOuvrables} jours ouvrables`, "Le solde au-delà du plafond ; l'assurance-vie"],
  ["Titres (PEA, compte-titres)", "FGDR", `${euros(V.titresPlafond)} par client et par établissement`, `${V.titresDelaiMois} mois après l'établissement du montant dû`, "Baisse de valeur des titres ; litiges de gestion"],
  ["Espèces d'un compte-titres chez une entreprise d'investissement", "FGDR", euros(V.titresEspecesEntrepriseInvestissement), `${V.titresDelaiMois} mois après l'établissement du montant dû`, "Au-delà du plafond"],
  ["Assurance-vie, contrat de capitalisation", "FGAP", `${euros(V.fgapPlafond)} par personne et par assureur`, `${V.fgapDelaiMois} mois (versement au liquidateur)`, "Risque de marché des UC ; assureur dont le siège est hors de France dans l'UE"],
];

const PARCOURS = [
  ["/retraite-par-capitalisation", "Le hub retraite par capitalisation : la démarche, étape par étape."],
  ["/guide/retraite-par-capitalisation-guide-complet", "Le guide complet : définitions, enveloppes, coûts et limites."],
  ["/guide/risques-retraite-par-capitalisation-inflation-krach-longevite", "Les risques de la retraite par capitalisation : inflation, krach, longévité."],
  ["/guide/krach-avant-la-retraite-que-faire", "Krach avant la retraite : ce qui joue sur le résultat."],
  ["/guide/risques-assurance-vie", "Les risques de l'assurance-vie, en clair."],
  ["/simulateur-retraite", "Le simulateur retraite : ordre de grandeur, hypothèses affichées."],
  ["/bilan-retraite", "Le bilan retraite : un échange de 15 minutes pour situer votre dispositif."],
];

const sources = [V.sources.fgdrAccueil, V.sources.fgapAccueil, V.sources.amfEpargnants, V.sources.inseeInflation, V.sources.spAv, V.sources.legifrance];

export default function ProtegerEpargne() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Hub — protéger son épargne</span>
          <h1>Protéger son épargne : garanties, risques et réflexes utiles</h1>
          <p className="sub">
            Banque, assureur, courtier, marchés, inflation, impôts : ce qui protège votre épargne, jusqu'où, et
            les guides pour aller plus loin. Règles connues au {V.maj} et susceptibles d'évoluer.
          </p>
          <nav className="hub-sommaire" aria-label="Sommaire du hub">
            <a href="#risques">Par peur ou par risque</a>
            <a href="#enveloppes">Par enveloppe</a>
            <a href="#garanties">Tableau des garanties</a>
            <a href="#retraite">Protection et retraite</a>
            <a href="#faq">Questions fréquentes</a>
          </nav>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            trois mécanismes distincts protègent l'épargne en cas de défaillance d'un établissement : le FGDR pour
            les dépôts ({euros(V.depotsPlafond)}) et les titres ({euros(V.titresPlafond)}), le FGAP pour
            l'assurance-vie ({euros(V.fgapPlafond)}), selon leurs sites consultés en décembre 2026. Aucun ne couvre
            une baisse de marché, l'inflation ou un changement de règles. Cette page oriente vers les guides selon
            la crainte ou l'enveloppe.
          </EnBref>
          <p>
            Les défaillances d'établissements sont rares et encadrées, mais leurs conséquences dépendent de la
            nature du placement. D'autres risques pèsent davantage au quotidien : marchés, inflation, liquidité,
            règles fiscales. Ce hub les distingue sans les dramatiser et ne formule aucun conseil personnalisé. Pour
            une vue d'ensemble pas à pas, commencez par la{" "}
            <Link to={G_CHECKLIST}>{libelle(G_CHECKLIST)}</Link>.
          </p>
          <Sommaire
            items={[
              ["risques", "Par peur ou par risque : où chercher la réponse ?"],
              ["enveloppes", "Par enveloppe : qu'est-ce qui change entre comptes, assurance-vie, PEA, PER et immobilier ?"],
              ["garanties", "Quels plafonds et quels délais pour chaque garantie ?"],
              ["retraite", "Comment relier protection et retraite par capitalisation ?"],
              ["faq", "Questions fréquentes"],
            ]}
          />
        </div>
      </section>

      <section className="section section-ivoire" id="risques">
        <div className="container">
          <h2>Par peur ou par risque : où chercher la réponse ?</h2>
          <p style={{ maxWidth: "640px" }}>
            Chaque inquiétude renvoie à un mécanisme précis, avec ses plafonds, ses délais et ses limites.
          </p>
          <div className="card-grid">
            {RISQUES.map((r) => (
              <div key={r.id} className="card" id={`risque-${r.id}`}>
                <h3>{r.titre}</h3>
                {r.texte.map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
                <ListeLiens liens={r.liens} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="enveloppes">
        <div className="container">
          <h2>Par enveloppe : qu'est-ce qui change selon le support ?</h2>
          <div className="card-grid">
            {ENVELOPPES.map((e) => (
              <div key={e.id} className="card" id={`enveloppe-${e.id}`}>
                <h3>{e.titre}</h3>
                <p>{e.texte}</p>
                <ListeLiens liens={e.liens} />
              </div>
            ))}
          </div>
          <p style={{ marginTop: "1.2rem" }}>
            Pour répartir entre contrats et établissements, voir{" "}
            <Link to={G_DIVERS}>{libelle(G_DIVERS)}</Link>.
          </p>
        </div>
      </section>

      <section className="section section-ivoire" id="garanties">
        <div className="container prose">
          <h2>Quels plafonds et quels délais pour chaque garantie ?</h2>
          <Tableau
            colonnes={["Placement", "Organisme", "Plafond", "Délai", "Ce qui n'est pas couvert"]}
            lignes={lignesGaranties}
            legende={`Selon les sites du FGDR et du FGAP consultés en décembre 2026 (règles connues au ${V.maj}).`}
          />
          <p>
            Le plafond de {euros(V.fgapPlafondRentes)} du FGAP ne concerne que certaines rentes d'incapacité,
            d'invalidité et de décès : il ne s'applique pas à l'assurance-vie en général. Les délais indiqués sont
            ceux annoncés par les fonds, chacun avec son point de départ. Pour le détail établissement par établissement, voir la{" "}
            <Link to={G_CHECKLIST}>check-list en 12 points</Link>.
          </p>
        </div>
      </section>

      <section className="section" id="retraite">
        <div className="container prose">
          <h2>Comment relier protection et retraite par capitalisation ?</h2>
          <p>
            Constituer un capital pour la retraite expose à des risques que les garanties ne couvrent pas :
            marchés, inflation, longévité, règles fiscales. La protection se pense donc avec la démarche
            d'ensemble. Voir aussi{" "}
            <Link to={G_SECURISER}>{libelle(G_SECURISER)}</Link>.
          </p>
          <ul>
            {PARCOURS.map(([to, texte]) => (
              <li key={to}>
                <Link to={to}>{libelle(to)}</Link> : {texte}
              </li>
            ))}
          </ul>

          <FaqSection items={FAQ} />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette page est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de
              votre situation, de vos objectifs ni de votre tolérance au risque. Les garanties citées sont
              plafonnées et soumises à conditions, tout placement comporte un risque de perte en capital, et les
              rendements passés ne préjugent pas des rendements futurs. Les règles citées sont celles connues au{" "}
              {V.maj} et susceptibles d'évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>

      <BlocLiberaux />

      <CtaBanner title="Faire le point sur la protection de votre épargne : un point de départ pour votre bilan retraite." />
    </>
  );
}
