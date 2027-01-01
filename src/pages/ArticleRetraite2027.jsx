import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FaqSection, Sommaire, Sources, Tableau } from "../components/Contenu.jsx";
import { euros, pct, RETRAITE_PROGRESSIVE_CUMUL as C, V4_CSG_RETRAITE } from "../components/hypotheses.js";
import { AN_2027 as N, AN_2027_EXEMPLE as X, eurosCts } from "../components/hypotheses-articles.js";
import { FAQ_2027 as FAQ } from "../lib/articles-janv27-faq.js";

const SP = "https://www.service-public.gouv.fr/particuliers/";
const sources = [
  { label: "Service-Public, nouvelles règles du cumul emploi-retraite (mise à jour du 10 novembre 2026)", url: SP + "actualites/A18914" },
  { label: "Service-Public, cumul emploi-retraite du salarié (F13243, vérifiée le 12 novembre 2026)", url: SP + "vosdroits/F13243" },
  { label: "Service-Public, suspension de la réforme des retraites (27 février 2026)", url: SP + "actualites/A18825" },
  { label: "Service-Public, plafond de la Sécurité sociale en 2027 (mise à jour du 2 décembre 2026)", url: SP + "actualites/A15386" },
  { label: "Service-Public, retraites complémentaires Agirc-Arrco (15 octobre 2026)", url: SP + "actualites/A17790" },
  { label: "Service-Public, Smic au 1er décembre 2026 (26 novembre 2026)", url: SP + "actualites/A17008" },
  { label: "Service-Public, calendrier des paiements en 2027 (11 décembre 2026)", url: SP + "actualites/A18602" },
  { label: "Assurance retraite, votre retraite en 2027", url: "https://www.lassuranceretraite.fr/portail-info/hors-menu/actualites-nationales/retraite/2026/votre-retraite-en-2027-revaloris.html" },
  { label: "Légifrance, loi n° 2026-1330 du 30 décembre 2026 de finances pour 2027", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055398620" },
  { label: "Conseil constitutionnel, décision n° 2026-919 DC du 30 décembre 2026", url: "https://www.conseil-constitutionnel.fr/decision/2026/2026919DC.htm" },
  { label: "Ministère de l'Économie, ce qui change au 1er janvier 2027", url: "https://www.economie.gouv.fr/particuliers/impots-et-fiscalite/particuliers-ce-qui-change-au-1er-janvier-2027" },
];

const depassement = X.salaireCumul - C.seuilCumul2027;
const reduction = (depassement * C.tauxReductionAuDela) / 100;
const abattement = (pensions, max) => Math.min(pensions * 0.1, max);
const hausse = (pensions) =>
  abattement(pensions, N.abattementPensionsMaxAvant) - abattement(pensions, N.abattementPensionsMax);
const ligneAbattement = (qui, pensions) => [
  `${qui}, ${euros(pensions)} de pensions`,
  euros(abattement(pensions, N.abattementPensionsMaxAvant)),
  euros(abattement(pensions, N.abattementPensionsMax)),
  `${euros(hausse(pensions) * 0.11)} à 11 %, ${euros(hausse(pensions) * 0.3)} à 30 %`,
];
const [debutReduit, debutMedian, debutNormal] = N.csgSeuils;

export default function ArticleRetraite2027() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Ce qui change pour votre retraite en 2027</h1>
          <p>Cumul emploi-retraite, impôt sur les pensions, revalorisation : les règles applicables depuis le 1er janvier.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            Deux nouveautés peuvent vous coûter de l'argent cette année. Si vous prenez votre retraite en 2027 et
            comptez continuer à travailler, votre pension sera réduite au-delà de {euros(C.seuilCumul2027)} de revenus
            par an, jusqu'à vos {C.ageCumulLibre} ans. Et si vous êtes déjà retraité, la déduction de 10 % sur vos
            pensions est désormais limitée à {euros(N.abattementPensionsMax)} par foyer.
          </p>
          <p>
            Le reste est plus calme. L'âge de départ ne bouge pas cette année, et les pensions de base augmentent
            de {pct(N.revalorisationBase)}.
          </p>
          <Sommaire
            items={[
              ["cumul", "Travailler après la retraite, la règle dépend de votre âge"],
              ["deja-retraite", "Votre première pension date d'avant 2027"],
              ["impot", "Les pensions seront davantage imposées"],
              ["montants", "Pensions, CSG, plafond : les montants de 2027"],
              ["age", "L'âge de départ reste le même"],
              ["decider", "Ce que cela change dans vos décisions"],
              ["faq", "Questions fréquentes"],
            ]}
          />

          <h2 id="cumul">Travailler après la retraite, la règle dépend de votre âge</h2>
          <p>
            Jusqu'ici, une carrière complète permettait de toucher sa pension et un salaire sans limite. Pour ceux qui
            obtiennent leur première retraite à partir du 1er janvier 2027, c'est fini. Le nombre de trimestres ne
            compte plus. On regarde seulement l'âge.
          </p>
          <Tableau
            legende="Première pension obtenue à partir du 1er janvier 2027"
            colonnes={["Votre âge", "Effet du travail sur la pension"]}
            lignes={[
              ["Avant l'âge légal (carrière longue, par exemple)", "Les revenus du travail sont déduits de la pension dès le premier euro"],
              [`De l'âge légal à ${C.ageCumulLibre} ans`, `Rien jusqu'à ${euros(C.seuilCumul2027)} par an, puis la pension baisse de la moitié du dépassement`],
              [`À partir de ${C.ageCumulLibre} ans`, "Aucune réduction, et les cotisations ouvrent de nouveaux droits"],
            ]}
          />
          <p>
            Prenons un exemple fictif. Vous partez à 64 ans et gardez une mission à temps partiel payée{" "}
            {euros(X.salaireCumul)} brut sur l'année. Vous dépassez le seuil de {euros(depassement)}, et vos pensions diminuent de la moitié de ce dépassement, soit {euros(reduction)}. Travailler rapporte encore, mais bien moins que prévu,
            surtout après cotisations et impôt.
          </p>
          <p>
            La réduction est étalée et ne peut pas prendre plus d'un tiers d'un versement de pension. Les allocations
            chômage et les indemnités journalières comptent comme des revenus. Quelques métiers et activités y
            échappent : les assistants maternels, les élus locaux ou la garde d'enfants, entre autres. La liste
            complète est dans la fiche officielle.
          </p>

          <h2 id="deja-retraite">Votre première pension date d'avant 2027</h2>
          <p>
            Vous gardez les anciennes règles, y compris si vous reprenez un travail cette année. Avec le taux plein et
            toutes vos pensions demandées, le cumul reste sans plafond. Sinon, le total de vos pensions et de votre
            salaire reste limité. Notre page sur le{" "}
            <a href="/guide/cumul-emploi-retraite-comment-ca-marche">cumul emploi-retraite</a> reprend les deux régimes.
          </p>

          <h2 id="impot">Les pensions seront davantage imposées</h2>
          <p>
            C'est le changement qui touchera le plus de monde. Les retraités
            déduisent 10 % de leurs pensions avant le calcul de l'impôt. Cette déduction pouvait atteindre{" "}
            {euros(N.abattementPensionsMaxAvant)} par foyer. La loi de finances pour 2027 la limite
            à {euros(N.abattementPensionsMax)} pour les pensions de retraite, dès les revenus de 2026, ceux que vous
            déclarerez au printemps. Le Conseil constitutionnel a validé la mesure le 30 décembre.
          </p>
          <Tableau
            legende="Exemples fictifs, sans autre revenu ni effet de décote"
            colonnes={["Foyer", "Déduction avant", "Déduction en 2027", "Impôt en plus selon la tranche"]}
            lignes={[ligneAbattement("Personne seule", X.pensionsSeul), ligneAbattement("Couple", X.pensionsCouple)]}
          />
          <p>
            Le plafond est atteint dès 10 000 € de pensions par an pour le foyer. Presque tous les retraités imposables
            sont donc concernés. Le barème de l'impôt, lui, est relevé de 2,2 %, ce qui compense une petite partie de la
            hausse. Les foyers dont l'impôt était presque nul l'an dernier pourraient conserver l'ancien plafond à
            titre transitoire : attendez la notice officielle du printemps avant de conclure.
          </p>
          <p>
            Il y a un effet moins visible. Votre revenu fiscal de référence grimpe lui aussi, et c'est lui qui fixe
            votre taux de CSG. Un retraité proche d'un seuil peut changer de taux plus tard sans avoir gagné un euro
            de plus.
          </p>

          <h2 id="montants">Pensions, CSG, plafond : les montants de 2027</h2>
          <ul>
            <li>
              Retraite de base : +{pct(N.revalorisationBase)} au 1er janvier, visible sur le paiement du 9 février.
            </li>
            <li>
              Retraite complémentaire Agirc-Arrco : +{pct(N.revalorisationAgircArrco)} depuis le 1er novembre 2026.
              {" "}Le prix d'achat du point pour 2027 n'était pas fixé en octobre.
            </li>
            <li>
              Plafond annuel de la Sécurité sociale : {euros(N.pass)}, contre {euros(C.pass2026)} en 2026.
            </li>
            <li>
              Smic mensuel brut : {eurosCts(N.smicMensuelBrut)} depuis le 1er décembre 2026.
            </li>
            <li>
              CSG des retraités, pour une part en métropole : {pct(V4_CSG_RETRAITE.reduit.csg)} à partir
              de {euros(debutReduit)} de revenu fiscal de référence, {pct(V4_CSG_RETRAITE.median.csg)} à partir
              de {euros(debutMedian)}, {pct(V4_CSG_RETRAITE.normal.csg)} à partir de {euros(debutNormal)}. On regarde
              l'avis d'impôt reçu en 2026.
            </li>
          </ul>

          <h2 id="age">L'âge de départ reste le même</h2>
          <p>
            Le relèvement de l'âge légal est suspendu jusqu'en 2028. Atteignent l'âge légal en 2027 les personnes
            nées entre avril 1964 et mars 1965 : 62 ans et 9 mois, avec 170 trimestres pour le taux plein. La règle des
            64 ans s'applique à partir de la génération 1969. Votre ligne est dans notre page sur{" "}
            <a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ et les trimestres</a>.
          </p>

          <h2 id="decider">Ce que cela change dans vos décisions</h2>
          <p>
            Si vous vouliez partir tôt et compléter par un vrai mi-temps, refaites le calcul. La{" "}
            <a href="/guide/retraite-progressive-ou-cumul-emploi-retraite">retraite progressive</a> nous paraît souvent
            mieux adaptée désormais : vous touchez une partie de la pension, vous continuez à cotiser, et la pension
            définitive est recalculée à la fin. Retarder la retraite complète peut aussi rapporter davantage que la
            demander pour la voir réduite.
          </p>
          <p>
            Si vous êtes déjà retraité, mettez de côté de quoi payer un peu plus d'impôt cet été. Et regardez votre
            épargne : un retrait sur une{" "}
            <a href="/guide/assurance-vie-retraite-impot-sur-les-rachats-cas-chiffres">assurance-vie de plus de huit ans</a>{" "}
            ne pèse pas sur l'impôt comme un complément de pension.
          </p>
          <p>
            Nous n'avons repris ici que les mesures dont nous avons trouvé la trace dans un texte ou sur un site
            officiel. D'autres ont été discutées à l'automne, notamment sur la réversion. Nous compléterons cette page
            quand leur version définitive sera vérifiée.
          </p>

          <FaqSection items={FAQ} />
          <Sources sources={sources} consultees="janvier 2027" />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Vous partez en 2027 ? Regardons ce que les nouvelles règles changent pour vous." />
    </>
  );
}
