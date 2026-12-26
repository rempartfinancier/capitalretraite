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
      "Au-delà du plafond, le solde n'est pas garanti. Les comptes joints, les dépôts temporaires et les banques étrangères suivent des règles particulières.",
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
      "Aucun fonds de garantie ne couvre une baisse de valeur : la perte est pour vous. Sur une assurance-vie, le capital du fonds en euros est garanti par l'assureur, dans la limite de sa solvabilité ; celui des unités de compte ne l'est pas.",
      `Le rendement moyen des fonds en euros 2025 est de ${pct(V.fondsEurosRendement2025)} selon l'ACPR, net de frais de gestion et avant impôts. Il ne dit rien des années suivantes.`,
    ],
    liens: [G_FONDS, "/guide/krach-avant-la-retraite-que-faire", "/guide/risques-retraite-par-capitalisation-inflation-krach-longevite"],
  },
  {
    id: "inflation",
    titre: "L'inflation grignote mon épargne",
    texte: [
      `Selon l'INSEE, l'inflation a été de ${pct(V.inflation[2025])} en moyenne en 2025, de ${pct(V.inflation.octobre2026)} sur un an en octobre 2026 et de ${pct(V.inflation.novembre2026Provisoire)} en novembre 2026 (résultat provisoire).`,
      `Le Livret A rémunère ${pct(V.livretATaux)} jusqu'au 31 janvier 2027. Aucun support ne garantit un rendement supérieur à l'inflation.`,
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
      "Une baisse juste avant le départ fait plus mal : il reste peu de temps pour la compenser, et vous commencez peut-être déjà à retirer de l'argent.",
      "On peut réduire peu à peu la part exposée aux marchés et garder une réserve disponible. Le risque diminue, sans disparaître.",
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
    texte: "La garantie du FGAP joue si l'assureur fait défaut. Le reste dépend de ce que contient le contrat, fonds en euros ou unités de compte, et de règles fiscales qui peuvent changer.",
    liens: [G_AV, G_FONDS, "/guide/risques-assurance-vie", "/strategies/assurance-vie-retraite"],
  },
  {
    id: "pea",
    titre: "PEA et compte-titres",
    texte: "La garantie des titres du FGDR joue si l'établissement fait défaut. Les baisses de marché restent à votre charge.",
    liens: [G_TITRES, "/guide/pea-banque-ou-courtier", "/guide/inconvenients-du-pea", "/strategies/pea-retraite"],
  },
  {
    id: "per",
    titre: "PER",
    texte: "Le capital est en principe bloqué jusqu'à la retraite : n'y mettez que l'argent dont vous pouvez vous passer. Le traitement par le FGAP d'un PER assurantiel n'est pas confirmé par les sources consultées.",
    liens: ["/strategies/per", "/guide/per-vs-assurance-vie-retraite"],
  },
  {
    id: "immobilier",
    titre: "Immobilier et SCPI",
    texte: "Aucun fonds ne garantit le capital. Les prix peuvent baisser, un logement rester vide et la revente prendre du temps, plus ou moins selon qu'il s'agit d'un bien ou de parts de SCPI.",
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
  ["/retraite-par-capitalisation", "tous nos guides, étape par étape."],
  ["/guide/retraite-par-capitalisation-guide-complet", "définitions, placements possibles, coûts et limites."],
  ["/guide/risques-retraite-par-capitalisation-inflation-krach-longevite", "ce qui peut réduire votre capital ou l'épuiser trop tôt."],
  ["/guide/krach-avant-la-retraite-que-faire", "l'effet d'une baisse selon le moment où elle arrive."],
  ["/guide/risques-assurance-vie", "ce qui est garanti dans le contrat et ce qui ne l'est pas."],
  ["/simulateur-retraite", "une première estimation, avec des hypothèses que vous pouvez modifier."],
  ["/bilan-retraite", "15 minutes d'échange pour faire le point sur ce que vous avez déjà."],
];

const sources = [V.sources.fgdrAccueil, V.sources.fgapAccueil, V.sources.amfEpargnants, V.sources.inseeInflation, V.sources.spAv, V.sources.legifrance];

export default function ProtegerEpargne() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Protéger son épargne</span>
          <h1>Protéger son épargne : garanties, risques et réflexes utiles</h1>
          <p className="sub">
            Que se passe-t-il si votre banque, votre assureur ou votre courtier fait faillite ? Ce qui est garanti, jusqu'à quel montant, et ce qui ne l'est pas. Règles connues au {V.maj} et susceptibles d'évoluer.
          </p>
          <nav className="hub-sommaire" aria-label="Sommaire de la page">
            <a href="#risques">Par risque</a>
            <a href="#enveloppes">Par placement</a>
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
            une baisse de marché, l'inflation ou un changement de règles.
          </EnBref>
          <p>
            Les faillites d'établissements financiers sont rares et encadrées. Votre épargne court plus souvent d'autres risques : une baisse des marchés, l'inflation, un argent bloqué au mauvais moment ou un changement de fiscalité. Pour vérifier vos propres contrats point par point, commencez par la{" "}
            <Link to={G_CHECKLIST}>{libelle(G_CHECKLIST)}</Link>.
          </p>
          <Sommaire
            items={[
              ["risques", "Quel risque vous inquiète ?"],
              ["enveloppes", "Ce qui protège chaque placement : comptes, assurance-vie, PEA, PER, immobilier"],
              ["garanties", "Quels plafonds et quels délais pour chaque garantie ?"],
              ["retraite", "Protéger l'épargne destinée à la retraite"],
              ["faq", "Questions fréquentes"],
            ]}
          />
        </div>
      </section>

      <section className="section section-ivoire" id="risques">
        <div className="container">
          <h2>Quel risque vous inquiète ?</h2>
          <p style={{ maxWidth: "640px" }}>
            Les garanties, leurs plafonds et leurs limites changent d'un cas à l'autre.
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
          <h2>Ce qui protège chaque placement</h2>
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
            Pour répartir votre épargne entre plusieurs contrats et établissements, voyez{" "}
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
            ceux annoncés par les fonds, chacun avec son point de départ. Pour faire le tour de vos établissements un par un, prenez la{" "}
            <Link to={G_CHECKLIST}>check-list en 12 points</Link>.
          </p>
        </div>
      </section>

      <section className="section" id="retraite">
        <div className="container prose">
          <h2>Protéger l'épargne destinée à la retraite</h2>
          <p>
            Quand on épargne pour la retraite, les plus gros risques échappent aux garanties : une
            baisse des marchés, l'inflation, une vie plus longue que prévu, un changement de règles
            fiscales. Répartir son épargne et réduire la part risquée à l'approche du départ limite une partie de ces risques. Voyez{" "}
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
              plafonnées et soumises à conditions. Les règles sont celles connues au {V.maj}.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>

      <BlocLiberaux />

      <CtaBanner title="Votre épargne est-elle bien protégée ? Faites le point avec nous." />
    </>
  );
}
