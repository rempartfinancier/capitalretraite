import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  AGE_DEPART_TRIMESTRES_EXEMPLE_NOV2026,
  AGIRC_ARRCO,
  AGIRC_ARRCO_EXEMPLES,
  ESTIMATION_PENSION_NOV2026,
  REGIME_GENERAL,
  RETRAITE_PROGRESSIVE_CUMUL,
} from "../components/hypotheses.js";

// ---- Paramètres : tout vient de hypotheses.js ----
const R = RETRAITE_PROGRESSIVE_CUMUL;
const G = REGIME_GENERAL;
const P = ESTIMATION_PENSION_NOV2026;
const X = AGE_DEPART_TRIMESTRES_EXEMPLE_NOV2026;
const A = AGIRC_ARRCO;

const dureeRequise = P.dureeReferenceTrimestres;
const dureeAnnees = AGIRC_ARRCO_EXEMPLES.dureeCarriereAnnees;

// ---- Exemple : décompte de trimestres d'une carrière type ----
const trimestresCotises = X.anneesCotisees * P.trimestresMaxParAn;
const trimestresMajoration = X.nombreEnfants * (P.majorationEnfantTrimestres.maternite + P.majorationEnfantTrimestres.education);
const totalTrimestres = trimestresCotises + X.trimestresAssimiles + trimestresMajoration;
const trimestresManquants = Math.max(dureeRequise - totalTrimestres, 0);
const trimestresDecoteRetenus = Math.min(trimestresManquants, G.decotePlafondTrimestres);
const decoteTotale = trimestresDecoteRetenus * G.decoteParTrimestre;
const nb = (n, d = 2) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

const sources = [
  {
    label:
      "Service-Public.gouv.fr — À partir de quel âge un salarié peut-il partir en retraite ?, fiche F14043, vérifiée le 14 août 2026",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14043",
  },
  {
    label: "L'Assurance retraite — Trimestres : validation, périodes assimilées et majorations",
    url: "https://www.lassuranceretraite.fr",
  },
  {
    label: "Info-retraite.fr — Relevé de carrière et estimation indicative globale",
    url: "https://www.info-retraite.fr",
  },
  {
    label:
      "Service-Public.gouv.fr — Retraite complémentaire du salarié du secteur privé (Agirc-Arrco), fiche F15396, vérifiée le 1er novembre 2026",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F15396",
  },
  {
    label: "Agirc-Arrco — Âge de départ et coefficients de minoration de la retraite complémentaire",
    url: "https://www.agirc-arrco.fr",
  },
];

export default function GuideAgeDepartTrimestres() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide</span>
          <h1>Âge de départ à la retraite, trimestres et durée d'assurance : les repères</h1>
          <p className="sub">
            À quel âge vous pouvez partir, combien de trimestres il vous faut et lesquels sont
            comptés. Mis à jour le {R.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> votre date de départ dépend de deux choses. D'abord l'âge
              légal, fixé selon l'année de naissance : de 62 ans et 9 mois à 64 ans pour les
              générations 1964 et suivantes. Ensuite la durée d'assurance : {dureeRequise}{" "}
              trimestres, soit {dureeAnnees} ans, pour les générations nées à partir de 1966. Si
              vous partez à l'âge légal sans cette durée, votre pension subit une décote. À{" "}
              {G.ageTauxPleinAutomatique} ans, il n'y a plus de décote, quel que soit le nombre de
              trimestres. Le chômage indemnisé, la maladie et les enfants peuvent aussi en
              donner.
            </p>
          </div>

          <p>
            Marc, personnage fictif, est né en 1968. Il a commencé à travailler à la fin de ses
            études, a connu une période de chômage indemnisé et a un enfant. Il lit tantôt
            « 64 ans », tantôt « 172 trimestres », tantôt « 67 ans », sans savoir lequel de ces
            chiffres vaut pour lui.
          </p>
          <p>
            Nous reprenons ici chaque repère : l'âge légal selon la génération, la durée requise,
            l'âge du taux plein automatique et les catégories de trimestres. Le calcul de la
            décote et de la surcote, le rachat de trimestres et la vérification du relevé ont
            chacun leur guide, avec un lien au bon endroit.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#age-legal">Quel est l'âge légal de départ selon votre génération ?</a></li>
              <li><a href="#duree">Combien de trimestres faut-il pour le taux plein ?</a></li>
              <li><a href="#age-taux-plein">À quel âge le taux plein est-il automatique ?</a></li>
              <li><a href="#trimestres">Quels trimestres comptent : cotisés, assimilés, majorations ?</a></li>
              <li><a href="#exemple">Exemple : décompter les trimestres d'une carrière type</a></li>
              <li><a href="#carriere-longue">Partir plus tôt grâce à une carrière longue</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Avant de décider</a></li>
              <li><a href="#aller-plus-loin">Pour aller plus loin</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <h2 id="age-legal">Quel est l'âge légal de départ selon votre génération ?</h2>
          <p>
            C'est l'âge à partir duquel vous pouvez demander votre retraite, sauf départ anticipé. Il
            augmente avec l'année de naissance, comme le montre ce tableau tiré de la fiche F14043
            de Service-Public (vérifiée le 14 août 2026).
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Génération</th>
                  <th>Âge légal</th>
                </tr>
              </thead>
              <tbody>
                {R.ageLegalParGeneration.map((l) => (
                  <tr key={l.generation}>
                    <td>{l.generation}</td>
                    <td>{l.age}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Ces âges concernent les salariés du privé affiliés au régime général. Les
            fonctionnaires, certains régimes spéciaux et les situations de carrière longue,
            d'invalidité ou d'incapacité suivent d'autres règles. Celles de la fonction publique sont
            présentées dans notre guide sur{" "}
            <a href="/guide/retraite-fonctionnaires-completer">la retraite des fonctionnaires</a>, et celles de
            l'invalidité dans{" "}
            <a href="/guide/invalidite-longue-maladie-avant-retraite">invalidité ou longue maladie avant la retraite</a>.
          </p>

          <h2 id="duree">Combien de trimestres faut-il pour le taux plein ?</h2>
          <p>
            Il faut {dureeRequise} trimestres, soit {dureeAnnees} ans, pour les générations nées à
            partir de 1966. Pour les plus anciennes, la durée augmente par paliers selon l'année
            de naissance. Celle qui vous concerne figure sur votre relevé de carrière et sur le
            simulateur officiel.
          </p>
          <p>
            Vous pouvez partir sans l'avoir atteinte, dès l'âge légal. Mais avec moins de
            trimestres, la pension est calculée au prorata et peut en plus être minorée
            de {G.decoteParTrimestre.toLocaleString("fr-FR")} % par trimestre manquant, dans la
            limite de {G.decotePlafondTrimestres} trimestres. Le calcul complet, y compris la
            surcote quand on dépasse la durée, est dans notre guide{" "}
            <a href="/guide/surcote-decote-retraite">surcote et décote</a>.
          </p>

          <h2 id="age-taux-plein">À quel âge le taux plein est-il automatique ?</h2>
          <p>
            À {G.ageTauxPleinAutomatique} ans, la décote du régime général disparaît, quelle que soit
            la durée d'assurance. La retraite complémentaire Agirc-Arrco est elle aussi versée
            sans minoration à partir de {A.ageSansMinoration} ans. Personne n'a besoin d'attendre
            plus longtemps pour obtenir le taux plein.
          </p>
          <div className="note">
            <p>
              Trois âges se confondent facilement : l'âge légal, celui où vous réunissez la durée
              requise et celui du taux plein automatique. Pour Marc, né en 1968, la retraite peut
              être demandée à 63 ans et 9 mois. Sans la durée requise, il lui faudrait attendre{" "}
              {G.ageTauxPleinAutomatique} ans pour l'obtenir à taux plein.
            </p>
          </div>

          <h2 id="trimestres">Quels trimestres comptent : cotisés, assimilés, majorations ?</h2>
          <p>
            Le relevé de carrière distingue plusieurs catégories de trimestres, qui n'ont pas toutes
            la même valeur, notamment pour un départ anticipé.
          </p>
          <ul>
            <li>
              <strong>Les trimestres cotisés</strong> sont validés par vos salaires : un trimestre
              s'obtient avec une rémunération équivalente à {P.heuresSmicParTrimestre} heures de
              Smic, dans la limite de {P.trimestresMaxParAn} par an. Si vous avez peu travaillé une
              année, elle peut en valider moins de quatre.
            </li>
            <li>
              <strong>Les trimestres assimilés</strong> correspondent à des périodes sans
              cotisation que la retraite reconnaît quand même, comme le chômage indemnisé, la
              maladie, la maternité, l'invalidité ou le service national. Ils comptent dans la durée d'assurance, mais pas
              toujours dans la durée « cotisée » exigée pour une carrière longue.
            </li>
            <li>
              <strong>Les majorations de durée d'assurance</strong> pour enfants : jusqu'à{" "}
              {P.majorationEnfantTrimestres.maternite} trimestres au titre de la maternité et{" "}
              {P.majorationEnfantTrimestres.education} au titre de l'éducation par enfant, selon
              la situation et la répartition entre les parents. Les règles varient selon les
              régimes.
            </li>
            <li>
              <strong>Les trimestres rachetés ou validés ailleurs</strong> (versement pour la
              retraite, autres régimes, étranger) s'ajoutent sous conditions.
            </li>
          </ul>
          <p>
            Si vous avez travaillé à l'étranger ou cotisé à plusieurs régimes, ne faites pas
            l'addition vous-même : partez du relevé de carrière. Notre guide{" "}
            <a href="/guide/verifier-releve-de-carriere-retraite">
              vérifier son relevé de carrière
            </a>{" "}
            explique comment le lire et le faire corriger.
          </p>

          <h2 id="exemple">Exemple : décompter les trimestres d'une carrière type</h2>
          <div className="note">
            <p>
              Exemple fictif. Hypothèses :{" "}
              {X.anneesCotisees} années d'activité à {P.trimestresMaxParAn} trimestres,{" "}
              {X.trimestresAssimiles} trimestres assimilés, {X.nombreEnfants} enfant avec
              l'ensemble des majorations ci-dessus. En pratique, leur nombre dépend de la répartition
              entre les parents.
            </p>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Catégorie</th>
                  <th>Trimestres</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Cotisés ({X.anneesCotisees} × {P.trimestresMaxParAn})</td>
                  <td>{trimestresCotises}</td>
                </tr>
                <tr>
                  <td>Assimilés</td>
                  <td>{X.trimestresAssimiles}</td>
                </tr>
                <tr>
                  <td>Majorations enfant</td>
                  <td>{trimestresMajoration}</td>
                </tr>
                <tr>
                  <td><strong>Total</strong></td>
                  <td><strong>{totalTrimestres}</strong></td>
                </tr>
                <tr>
                  <td>Durée requise</td>
                  <td>{dureeRequise}</td>
                </tr>
                <tr>
                  <td>Trimestres manquants</td>
                  <td>{trimestresManquants}</td>
                </tr>
              </tbody>
            </table>
          </div>
          {trimestresManquants > 0 ? (
            <p>
              Il manquerait {trimestresManquants} trimestre{trimestresManquants > 1 ? "s" : ""}. Un
              départ à l'âge légal entraînerait une décote d'environ{" "}
              {trimestresDecoteRetenus} × {nb(G.decoteParTrimestre)} % ={" "}
              {nb(decoteTotale)} points de taux, à faire confirmer par la caisse. Pour réduire cet
              écart, on peut travailler quelques trimestres de plus, en racheter ou partir
              à {G.ageTauxPleinAutomatique} ans : voyez nos guides sur{" "}
              <a href="/guide/surcote-decote-retraite">la décote</a> et sur{" "}
              <a href="/guide/combien-coute-rachat-trimestres-retraite">le rachat de trimestres</a>.
            </p>
          ) : (
            <p>
              La durée requise est atteinte dans cet exemple : aucune décote ne s'appliquerait à
              l'âge légal, et les trimestres supplémentaires ouvriraient droit à une surcote selon
              les conditions détaillées dans notre guide sur{" "}
              <a href="/guide/surcote-decote-retraite">la surcote et la décote</a>.
            </p>
          )}

          <h2 id="carriere-longue">Partir plus tôt grâce à une carrière longue</h2>
          <p>
            Si vous avez commencé à travailler très jeune, le dispositif « carrière longue »
            permet, sous conditions, de partir avant l'âge légal. Il faut une durée suffisante de
            trimestres cotisés : les trimestres simplement assimilés ne suffisent pas. Les âges de
            début d'activité et de départ, comme la durée exigée, varient selon l'année de
            naissance. Comme ces seuils évoluent, nous ne les recopions pas ici : la
            fiche F14043 de Service-Public et l'estimation de votre caisse vous diront si vous
            êtes concerné. Faites la demande avant de liquider votre retraite, car l'accord de la
            caisse est nécessaire.
          </p>
          <p>
            Si vous préférez réduire votre activité sans tout arrêter, lisez notre comparaison de{" "}
            <a href="/guide/retraite-progressive-ou-cumul-emploi-retraite">
              la retraite progressive et du cumul emploi-retraite
            </a>
            .
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>À quel âge peut-on partir à la retraite si l'on est né en 1969 ?</h3>
          <p>
            L'âge légal est de 64 ans pour la génération 1969 et les suivantes, d'après la fiche
            F14043 de Service-Public. Des dispositifs particuliers (carrière longue,
            invalidité, incapacité) peuvent modifier cette date.
          </p>
          <h3>Combien de trimestres faut-il pour partir à taux plein ?</h3>
          <p>
            {dureeRequise} trimestres pour les générations nées à partir de 1966. Sans cette
            durée, le taux plein est obtenu automatiquement à {G.ageTauxPleinAutomatique} ans.
          </p>
          <h3>Un trimestre de chômage compte-t-il pour la retraite ?</h3>
          <p>
            Les périodes de chômage indemnisé sont en général assimilées et comptent dans la
            durée d'assurance. Elles ne sont pas toujours prises en compte pour la durée cotisée
            exigée en carrière longue. Vérifiez le détail sur votre relevé.
          </p>
          <h3>Combien de trimestres valide-t-on par an ?</h3>
          <p>
            Au plus {P.trimestresMaxParAn} : chaque trimestre exige une rémunération équivalente
            à {P.heuresSmicParTrimestre} heures de Smic. Un salaire faible ou une année
            incomplète peut valider moins de {P.trimestresMaxParAn} trimestres.
          </p>
          <h3>Les enfants donnent-ils des trimestres ?</h3>
          <p>
            Oui, sous conditions : jusqu'à {P.majorationEnfantTrimestres.maternite} trimestres par
            enfant pour la maternité, et jusqu'à {P.majorationEnfantTrimestres.education} pour
            l'éducation. Le nombre obtenu dépend de la répartition entre les parents ; il figure
            sur le relevé de carrière.
          </p>
          <h3>Peut-on partir à l'âge légal sans avoir tous ses trimestres ?</h3>
          <p>
            Oui, mais avec une décote sur la retraite de base, et parfois une minoration de la
            complémentaire avant {A.ageSansMinoration} ans. L'estimation de la caisse donne le montant
            exact.
          </p>
          <h3>Où connaître son nombre de trimestres ?</h3>
          <p>
            Sur info-retraite.fr, dans le relevé de carrière : trimestres cotisés, assimilés et
            majorations y sont distingués. En cas d'erreur, la rectification passe par la caisse
            concernée.
          </p>

          <h2 id="synthese">Avant de décider</h2>
          <p>
            Commencez par votre relevé de carrière : c'est lui qui fait foi, et un ou deux
            trimestres oubliés peuvent décaler la date du taux plein. Une fois votre nombre
            de trimestres établi, vous pourrez comparer trois possibilités : travailler plus
            longtemps, racheter des trimestres ou épargner davantage.
          </p>
          <p>
            Le <a href="/simulateur-retraite">simulateur de retraite</a> vous donnera une première
            idée de ce qui manquera. Le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> sert à en discuter
            avec nous. Si vous choisissez d'épargner, gardez en tête qu'un placement peut perdre
            de la valeur.
          </p>

          <h2 id="aller-plus-loin">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">Estimer sa pension et son taux de remplacement</a></li>
            <li><a href="/guide/surcote-decote-retraite">Surcote et décote : le calcul détaillé</a></li>
            <li><a href="/guide/combien-coute-rachat-trimestres-retraite">Combien coûte le rachat de trimestres ?</a></li>
            <li><a href="/guide/verifier-releve-de-carriere-retraite">Vérifier son relevé de carrière</a></li>
          </ul>

          <h2 id="sources">Sources officielles</h2>
          <p>Sources consultées en novembre 2026 :</p>
          <ul>
            {sources.map((src) => (
              <li key={src.url}>
                <a href={src.url} target="_blank" rel="noopener noreferrer">
                  {src.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : seules vos
              caisses de retraite peuvent confirmer votre âge de départ, vos trimestres et vos
              droits. Les règles citées sont celles publiées en novembre 2026.
            </p>
          </div>
          <p>
            À lire aussi : le <a href="/retraite-par-capitalisation">guide de la retraite par capitalisation</a> et l'<a href="/salaries">espace salariés</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Vous connaissez votre âge de départ et vos trimestres ? Parlons de la suite." />
    </>
  );
}
