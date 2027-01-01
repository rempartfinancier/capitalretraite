import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FaqSection, Sommaire, Sources, Tableau } from "../components/Contenu.jsx";
import { euros, pct, REGIME_GENERAL as R } from "../components/hypotheses.js";
import { eurosCts, INVALIDITE as I, INVALIDITE_EXEMPLE as X } from "../components/hypotheses-articles.js";
import { FAQ_INVALIDITE as FAQ } from "../lib/articles-janv27-faq.js";

const SP = "https://www.service-public.gouv.fr/particuliers/vosdroits/";
const sources = [
  { label: "Service-Public, indemnités journalières du salarié malade (F3053, vérifiée le 1er janvier 2027)", url: SP + "F3053" },
  { label: "Service-Public, pension d'invalidité du salarié (F672, vérifiée le 1er avril 2026)", url: SP + "F672" },
  { label: "Service-Public, cumul de la pension d'invalidité avec d'autres revenus (F15973, vérifiée le 1er janvier 2026)", url: SP + "F15973" },
  { label: "Service-Public, différence entre invalidité et inaptitude (F13093, vérifiée le 3 février 2025)", url: SP + "F13093" },
  { label: "Service-Public, retraite pour handicap, incapacité ou inaptitude (F16337, vérifiée le 21 août 2025)", url: SP + "F16337" },
  { label: "Service-Public, trimestres de retraite (F1761, vérifiée le 1er janvier 2026)", url: SP + "F1761" },
  { label: "Service-Public, plan d'épargne retraite (F34982, vérifiée le 12 octobre 2026)", url: SP + "F34982" },
  { label: "Info Retraite, « Je perçois une pension d'invalidité »", url: "https://www.info-retraite.fr/portail-info/fiches/pension-invalidite" },
];

const pension = (taux, trimestres) => (X.salaireMoyen * (taux / 100) * (trimestres / X.requis)) / 12;
const trimestres64 = X.trimestres62 + (X.ageLegal - I.ageInaptitude) * 4;
const taux64 = 50 * (1 - (X.trimestresManquants64 * R.decoteParTrimestre) / 100);
const a62 = pension(50, X.trimestres62);
const a64 = pension(taux64, trimestres64);

export default function ArticleInvaliditeRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Invalidité ou longue maladie avant la retraite : âge, taux, pension</h1>
          <p>La maladie vous a éloigné du travail. Voici à quel âge vous pourrez partir, et avec combien.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            Vous êtes en arrêt depuis des mois, ou déjà en invalidité, et la retraite approche. Vous craignez sans doute
            d'avoir perdu des trimestres et de devoir attendre 64 ans.
          </p>
          <p>
            Dans la plupart des cas, c'est plutôt l'inverse. Une personne reconnue invalide peut prendre sa retraite à{" "}
            <strong>{I.ageInaptitude} ans, au taux plein</strong>, même s'il lui manque des trimestres. Sa pension peut malgré tout
            être modeste, et nous verrons pourquoi. Cette page concerne les salariés du privé.
          </p>
          <Sommaire
            items={[
              ["arret", "Pendant l'arrêt maladie"],
              ["invalidite", "Quand l'arrêt devient une invalidité"],
              ["soixante-deux", "À 62 ans, la retraite remplace la pension d'invalidité"],
              ["montant", "Taux plein ne veut pas dire pension complète"],
              ["travail", "Vous travaillez encore un peu"],
              ["epargne", "Votre épargne peut se débloquer"],
              ["faq", "Questions fréquentes"],
            ]}
          />

          <h2 id="arret">Pendant l'arrêt maladie, vos trimestres continuent</h2>
          <p>
            Chaque période de {I.joursParTrimestre} jours indemnisés par la Sécurité sociale donne un trimestre, dans la limite de quatre par
            an. Un an d'arrêt ne crée donc pas de trou dans votre durée d'assurance. Les jours de carence comptent aussi.
          </p>
          <p>
            Le revenu, lui, baisse fortement. L'indemnité journalière représente la moitié du salaire, mais elle est
            plafonnée à {eurosCts(I.ijMaxJour)} bruts par jour. Avec {euros(X.brutMensuelArret)} bruts par mois, vous
            touchez environ {euros(I.ijMaxJour * 30)} pour trente jours, avant le complément éventuel de l'employeur ou de la prévoyance.
            Le versement s'arrête au bout de {I.ijMoisMax} mois d'indemnités sur trois ans, ou de {I.ijAldAnnees} ans pour une affection de longue durée.
          </p>
          <p>
            Cherchez donc dès maintenant le contrat de prévoyance de votre entreprise et demandez la notice à votre
            employeur. Certains contrats complètent les indemnités puis la pension d'invalidité.
          </p>

          <h2 id="invalidite">Quand l'arrêt devient une invalidité</h2>
          <p>
            La pension d'invalidité suppose que votre capacité de travail ou de gain ait baissé d'au moins{" "}
            {I.reductionCapacite}. Le médecin-conseil de la caisse vous classe dans l'une des trois catégories, et la
            pension se calcule sur vos dix meilleures années de salaire.
          </p>
          <Tableau
            legende="Pension d'invalidité par mois, montants de la fiche officielle d'avril 2026"
            colonnes={["Catégorie", "Part du salaire moyen", "Minimum", "Maximum"]}
            lignes={[
              ["1re : vous pouvez encore travailler", pct(I.taux[0]), eurosCts(I.min), eurosCts(I.max[0])],
              ["2e : vous ne pouvez plus exercer de profession", pct(I.taux[1]), eurosCts(I.min), eurosCts(I.max[1])],
              ["3e : vous avez aussi besoin d'une aide au quotidien", `${pct(I.taux[2])} et une majoration`, eurosCts(I.minTiercePersonne), eurosCts(I.maxTiercePersonne)],
            ]}
          />
          <p>
            La caisse peut vous proposer l'invalidité d'elle-même. Si elle ne le fait pas, demandez-la dans les douze mois
            qui suivent la fin de vos indemnités ou la constatation de votre état. Sans réponse au bout de deux mois, la
            demande est considérée comme refusée, et vous pouvez contester.
          </p>
          <p>
            Ne confondez pas avec l'inaptitude prononcée par le médecin du travail, qui porte sur votre poste. On peut être
            déclaré inapte à son poste sans être invalide, et l'inverse existe aussi.
          </p>

          <h2 id="soixante-deux">À {I.ageInaptitude} ans, la retraite remplace la pension d'invalidité</h2>
          <p>
            Si vous ne travaillez plus, le passage est automatique. La pension d'invalidité s'arrête et la retraite pour
            inaptitude prend la suite, au premier jour du mois suivant vos {I.ageInaptitude} ans. Le relèvement de l'âge de
            départ à 64 ans ne s'applique pas à vous.
          </p>
          <p>
            Contrôlez tout de même votre relevé de carrière vers 60 ans. Les périodes de maladie et d'invalidité sont de celles qui
            manquent parfois, et une <a href="/guide/reconstitution-de-carriere-demande-justificatifs">régularisation</a> prend
            des mois. Gardez vos relevés d'indemnités et vos notifications de pension.
          </p>
          <p>
            Vous n'êtes pas reconnu invalide, mais votre santé ne vous permet plus de travailler ? Vous pouvez demander la
            retraite pour inaptitude à {I.ageInaptitude} ans. Il faut une incapacité définitive d'au moins {pct(I.tauxInaptitude)}, appréciée
            par le médecin-conseil. Avec un handicap ancien, un départ dès 55 ans est parfois possible. Après un accident du travail ou une maladie professionnelle,
            il existe aussi un départ dès 60 ans. Chacun a ses conditions propres.
          </p>

          <h2 id="montant">Taux plein ne veut pas dire pension complète</h2>
          <p>
            Le taux plein supprime la décote. Il n'ajoute pas les trimestres manquants. Prenons une personne
            fictive née en 1969, avec un salaire annuel moyen de {euros(X.salaireMoyen)} et {X.trimestres62} trimestres
            à {I.ageInaptitude} ans, alors qu'il en faut {X.requis}.
          </p>
          <Tableau
            legende="Retraite de base brute par mois, hors complémentaire"
            colonnes={["Situation", "Trimestres", "Taux", "Pension"]}
            lignes={[
              [`Départ à ${I.ageInaptitude} ans pour inaptitude`, `${X.trimestres62} sur ${X.requis}`, pct(50), euros(a62)],
              [`Départ à ${X.ageLegal} ans sans inaptitude`, `${trimestres64} sur ${X.requis}`, pct(taux64), euros(a64)],
            ]}
          />
          <p>
            La reconnaissance de l'inaptitude lui permet de partir deux ans plus tôt avec {euros(Math.round(a62) - Math.round(a64))} de plus par mois.
            Mais avec une carrière complète, elle aurait touché {euros(pension(50, X.requis))}. L'écart vient des trimestres
            manquants.
          </p>
          <p>
            Il y a un second effet, moins visible. Les trimestres de maladie et d'invalidité comptent dans la durée, sans
            apporter de salaire au calcul des vingt-cinq meilleures années. Si vous n'avez pas vingt-cinq bonnes
            années derrière vous, la moyenne baisse. Côté complémentaire, l'Agirc-Arrco attribue des points, sous
            conditions, pour les périodes d'invalidité et les arrêts de plus de soixante jours. Vérifiez qu'ils figurent sur votre relevé.
          </p>

          <h2 id="travail">Vous travaillez encore un peu</h2>
          <p>
            Cumuler un salaire et une pension d'invalidité est permis. Quand le total dépasse un seuil calculé à partir de
            votre ancien revenu, la caisse réduit la pension de la moitié du dépassement. Déclarez vos revenus à temps, car
            les trop-versés sont réclamés.
          </p>
          <p>
            À {I.ageInaptitude} ans, si vous travaillez toujours, rien n'est automatique. Vous pouvez garder votre pension
            d'invalidité avec votre salaire, jusqu'à {I.ageMaxCumul} ans au plus tard, et demander la retraite quand vous le voulez. Si
            vous êtes au chômage à cet âge, la pension d'invalidité peut se poursuivre {I.moisChomage} mois, sous conditions.
          </p>
          <p>
            Faut-il continuer ? Si votre santé le permet, quelques trimestres cotisés de plus augmentent la
            retraite. Demandez à votre caisse une estimation pour deux dates avant de choisir.
          </p>

          <h2 id="epargne">Votre épargne peut se débloquer</h2>
          <p>
            Une invalidité de 2e ou 3e catégorie permet de récupérer son PER avant la retraite. La
            1re catégorie ne suffit pas. Le détail des justificatifs est dans{" "}
            <a href="/guide/deblocage-anticipe-per">le déblocage anticipé du PER</a>.
          </p>
          <p>
            Ne videz pas ce plan par réflexe. Cet argent sera peut-être plus utile à {I.ageInaptitude} ans, quand la
            retraite remplacera un revenu d'invalidité complété par la prévoyance. Commencez par écrire ce que vous
            toucherez avant et après cette date. Relisez aussi l'assurance de votre crédit immobilier : selon le contrat,
            elle peut prendre en charge une partie des mensualités.
          </p>

          <FaqSection items={FAQ} />
          <Sources sources={sources} consultees="janvier 2027" />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Combien toucherez-vous après 62 ans ? Faisons le calcul." />
    </>
  );
}
