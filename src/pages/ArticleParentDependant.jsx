import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FaqSection, Sommaire, Sources, Tableau } from "../components/Contenu.jsx";
import { AGIRC_ARRCO as AA, euros, pct } from "../components/hypotheses.js";
import { AIDANT as A, AIDANT_EXEMPLE as X, eurosCts } from "../components/hypotheses-articles.js";
import { FAQ_AIDANT as FAQ } from "../lib/articles-janv27-faq.js";

const SP = "https://www.service-public.gouv.fr/particuliers/";
const sources = [
  { label: "Service-Public, congé de proche aidant et allocation journalière (F16920, vérifiée le 1er janvier 2027)", url: SP + "vosdroits/F16920" },
  { label: "Service-Public, assurance vieillesse des aidants (actualité du 20 octobre 2026)", url: SP + "actualites/A19097" },
  { label: "Service-Public, trimestres de retraite (F1761, vérifiée le 1er janvier 2026)", url: SP + "vosdroits/F1761" },
  { label: "Service-Public, allocation personnalisée d'autonomie (F10009, vérifiée le 1er décembre 2026)", url: SP + "vosdroits/F10009" },
  { label: "Service-Public, aide sociale à l'hébergement (F2444, vérifiée le 1er janvier 2027)", url: SP + "vosdroits/F2444" },
  { label: "Service-Public, obligation d'aider ses parents (F2009, vérifiée le 12 décembre 2025)", url: SP + "vosdroits/F2009" },
  { label: "Service-Public, déduction d'une pension versée à un parent (F444, vérifiée le 1er janvier 2027)", url: SP + "vosdroits/F444" },
  { label: "Service-Public, déblocage anticipé de l'épargne salariale (F31622, vérifiée le 27 novembre 2026)", url: SP + "vosdroits/F31622" },
];

const salairePartiel = (X.salaire * X.partTravaillee) / 100;
const perteAnnuelle = X.salaire - salairePartiel;
const perteTotale = perteAnnuelle * X.annees;
const perteBase = ((perteTotale / X.anneesMoyenne) * 0.5) / 12;
const perteCompl = (((perteTotale * AA.tauxCalculPointsT1) / 100 / AA.valeurAchatPoint2026) * AA.valeurServicePoint) / 12;

export default function ArticleParentDependant() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Aider un parent dépendant : quels trimestres, quel effet sur votre retraite</h1>
          <p>Avant de réduire votre temps de travail, regardez ce qui est compensé et ce qui ne l'est pas.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            Votre mère ne peut plus rester seule. Vous avez 57 ans, un emploi, et vous vous demandez si vous ne devriez
            pas passer à mi-temps, ou arrêter quelque temps.
          </p>
          <p>
            Côté retraite, un passage à temps partiel abîme moins votre pension qu'on ne le croit. Un arrêt complet et long sans
            statut officiel coûte beaucoup plus cher. Si vous devez vous arrêter, faites-le dans le
            cadre du <strong>congé de proche aidant</strong>, qui protège votre emploi et peut vous ouvrir des droits à la retraite.
          </p>
          <Sommaire
            items={[
              ["mi-temps", "Passer à mi-temps : le calcul"],
              ["conge", "Le congé de proche aidant"],
              ["trimestres", "Les deux façons d'obtenir des trimestres"],
              ["parent", "Faire payer d'abord les droits de votre parent"],
              ["ehpad", "Si l'Ehpad devient nécessaire"],
              ["limites", "La limite à vous fixer"],
              ["faq", "Questions fréquentes"],
            ]}
          />

          <h2 id="mi-temps">Passer à mi-temps : le calcul</h2>
          <p>
            Un trimestre s'obtient avec un salaire, pas avec un nombre d'heures. En 2026, il fallait {euros(A.trimestre2026)} bruts par trimestre, soit{" "}
            {euros(A.trimestre2026 * 4)} pour l'année entière. Un mi-temps au Smic suffit donc à valider quatre trimestres.
          </p>
          <p>
            C'est le montant de la pension qui baisse. Exemple fictif : un salarié payé {euros(X.salaire)} bruts par an
            travaille à {pct(X.partTravaillee)} pendant {X.annees} ans, puis reprend à temps plein. Il part ensuite au taux plein, avec tous ses trimestres.
          </p>
          <Tableau
            legende="Effet de deux ans à mi-temps, montants bruts"
            colonnes={["Poste", "Perte"]}
            lignes={[
              ["Salaire, sur les deux ans", euros(perteTotale)],
              ["Retraite de base, au maximum", `${euros(perteBase)} par mois`],
              ["Retraite complémentaire", `${euros(perteCompl)} par mois`],
            ]}
          />
          <p>
            La perte de retraite de base n'atteint ce montant que si ces deux années devaient compter parmi les
            vingt-cinq meilleures. Dans le cas contraire, elle est plus faible ou nulle. Le vrai coût, ici, c'est le salaire
            perdu, avec l'épargne que vous ne ferez pas pendant ce temps.
          </p>

          <h2 id="conge">Le congé de proche aidant</h2>
          <p>
            Tout salarié y a droit pour s'occuper d'un parent, d'un beau-parent ou d'un proche en perte
            d'autonomie. Il dure {A.congeMois} mois au plus si aucun accord collectif ne prévoit mieux, et se renouvelle dans
            la limite d'un an sur toute la carrière. Prévenez votre employeur un mois avant, par un moyen qui laisse une
            trace. En cas d'urgence médicale, le congé démarre tout de suite.
          </p>
          <p>
            L'employeur ne vous paie pas, sauf accord plus favorable. La Caf ou la MSA peut verser l'allocation journalière du proche
            aidant : {eurosCts(A.ajpaJour)} par jour, {eurosCts(A.ajpaDemiJournee)} la demi-journée,{" "}
            {A.ajpaJoursMois} jours par mois au maximum. Un mois complet donne donc {euros(A.ajpaJour * A.ajpaJoursMois)}. Le droit
            est limité à {A.ajpaJours} jours par personne aidée, soit trois mois pleins.
          </p>
          <p>
            Avec l'accord de l'employeur, vous pouvez prendre ce congé par demi-journées ou en temps
            partiel. Pour beaucoup de familles, un ou deux jours par semaine étalés sur un an servent mieux que trois mois
            d'affilée. Posez la question avant de tout arrêter.
          </p>

          <h2 id="trimestres">Les deux façons d'obtenir des trimestres</h2>
          <h3>L'assurance vieillesse des aidants</h3>
          <p>
            Pendant le congé, des cotisations de retraite sont prises en charge pour vous. Si vous touchez l'allocation journalière,
            l'affiliation est automatique. Si vous ne la touchez pas, il faut la demander à votre Caf ou à votre
            MSA avec une attestation de l'employeur. C'est l'oubli à éviter. Ce droit est limité à {A.avaJours} jours sur la carrière.
          </p>
          <p>
            Quand votre parent a un taux d'incapacité d'au moins {pct(A.incapacite)}, une affiliation est aussi possible en dehors
            du congé, avec une notification de la maison départementale des personnes handicapées. La demande passe aussi par la
            Caf ou la MSA. Les fonctionnaires suivent leurs propres règles.
          </p>
          <h3>La majoration pour prise en charge permanente</h3>
          <p>
            Vous accueillez chez vous un parent dont l'incapacité atteint {pct(A.incapacite)} ? Vous pouvez recevoir un trimestre par période de{" "}
            {A.moisParTrimestre} mois, avec un maximum de {A.trimestresMax}. Faites le compte : deux ans et demi d'aide
            quotidienne pour un seul trimestre. C'est peu, mais ne le laissez pas perdre. Conservez la décision qui fixe le taux
            d'incapacité et les preuves de la vie commune, on vous les demandera des années plus tard.
          </p>

          <h2 id="parent">Faire payer d'abord les droits de votre parent</h2>
          <p>
            Votre parent a souvent droit à une aide que personne n'a demandée. L'allocation personnalisée
            d'autonomie est ouverte dès {A.apaAge} ans, après une évaluation de la perte d'autonomie. À domicile, elle peut
            atteindre {eurosCts(A.apaMaxGir4)} par mois pour le degré le plus léger qui y donne droit, et {eurosCts(A.apaMaxGir1)} pour le plus
            lourd. Une participation est demandée selon les revenus. Elle n'est pas reprise sur la succession.
          </p>
          <p>
            Beaucoup d'enfants n'osent pas toucher à l'épargne de leur parent. C'est pourtant par là
            qu'il faut commencer. Un livret de 40 000 € gardé « pour l'héritage » pendant que sa fille renonce à son salaire, c'est
            un mauvais calcul pour toute la famille.
          </p>

          <h2 id="ehpad">Si l'Ehpad devient nécessaire</h2>
          <p>
            Quand les revenus de votre parent ne suffisent pas, le département peut régler la différence par l'aide sociale
            à l'hébergement, dans les établissements qui ont des places prévues pour cela. Il peut demander une participation aux
            enfants et à leurs époux. Il peut aussi récupérer les sommes versées, du vivant de votre parent ou à son décès. Déposez la
            demande dans les deux mois qui suivent l'entrée.
          </p>
          <p>
            Ce que vous payez vous-même se déduit de vos revenus imposables si votre parent est dans le besoin, avec des
            justificatifs et dans une mesure proportionnée à vos moyens. S'il vit chez vous, vous
            pouvez déduire un forfait de {euros(A.forfaitHebergement)}, sous conditions. La déduction
            n'est pas possible si vous prenez déjà le crédit d'impôt pour un salarié employé chez lui.
          </p>

          <h2 id="limites">La limite à vous fixer</h2>
          <p>
            Personne ne sait combien de temps durera l'aide. Écrivez une date de révision, dans six mois par exemple, et
            le montant mensuel que vous pouvez verser sans puiser dans votre épargne de retraite. Parlez-en avec vos frères et
            sœurs tant que tout va bien, et gardez une trace de ce que chacun paie.
          </p>
          <p>
            Si vous avez 60 ans et assez de trimestres, regardez aussi la{" "}
            <a href="/guide/retraite-progressive-demarche-delais-employeur">retraite progressive</a> : une partie de
            votre pension compense alors la baisse du salaire. Et avant toute décision, comparez deux estimations de
            pension, l'une à temps plein et l'autre à temps réduit. Notre page sur{" "}
            <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">l'estimation de la pension</a> explique comment les obtenir.
          </p>

          <FaqSection items={FAQ} />
          <Sources sources={sources} consultees="janvier 2027" />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Réduire son activité sans fragiliser sa retraite, cela se chiffre." />
    </>
  );
}
