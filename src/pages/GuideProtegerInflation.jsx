import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  ARetenir,
  Definition,
  EnBref,
  FaqSection,
  LiensConnexes,
  Reponse,
  Sommaire,
  Sources,
  Tableau,
} from "../components/Contenu.jsx";
import { V7_PROTEGER as V, euros, pct } from "../components/hypotheses.js";
import { FAQ } from "../lib/proteger-faq/inflation.js";

// ---- Paramètres et calculs (aucun chiffre en dur : tout vient de hypotheses.js) ----
const { capital: CAP, annees: ANS, inflationsPct: INFLS, rendementsNominauxPct: RDTS } = V.exempleInflation;
const INFL = V.inflation;
const dec = (n, d = 1) => n.toLocaleString("fr-FR", { maximumFractionDigits: d });
const signe = (n) => `${n > 0 ? "+" : ""}${dec(n)} %`;
const pouvoirAchat = (infl) => CAP / Math.pow(1 + infl / 100, ANS);
const perte = (infl) => (1 - 1 / Math.pow(1 + infl / 100, ANS)) * 100;
const rendementReel = (r, i) => ((1 + r / 100) / (1 + i / 100) - 1) * 100;
const valeurReelle = (r, i) => CAP * Math.pow((1 + r / 100) / (1 + i / 100), ANS);

const lignesPouvoir = INFLS.map((i) => [pct(i), euros(pouvoirAchat(i)), euros(CAP - pouvoirAchat(i)), `${dec(perte(i))} %`]);

const lignesReelles = [
  ["Livret A (taux du 1er août 2026 au 31 janvier 2027)", V.livretATaux],
  ["Fonds en euros (rendement moyen 2025, résultat passé)", V.fondsEurosRendement2025],
].map(([nom, r]) => [
  nom,
  pct(r),
  signe(rendementReel(r, INFL[2025])),
  signe(rendementReel(r, INFL.octobre2026)),
  signe(rendementReel(r, INFL.novembre2026Provisoire)),
]);

const lignesVingtAns = RDTS.flatMap((r) =>
  INFLS.map((i) => [pct(r), pct(i), euros(valeurReelle(r, i)), signe(rendementReel(r, i))]),
);

const sources = [
  V.sources.inseeIpcNov2026,
  V.sources.inseeIpcOct2026,
  V.sources.inseeIpc2025,
  V.sources.inseeInflation,
  V.sources.spTauxRegl,
  V.sources.spLivretA,
  V.sources.franceAssureurs,
  V.sources.amfEpargnants,
];

export default function GuideProtegerInflation() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide · Protéger son épargne · Inflation</span>
          <h1>Protéger son épargne de l'inflation : ce qui joue sur le pouvoir d'achat</h1>
          <p className="sub">
            Publié le {V.maj} · mis à jour le {V.maj}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            l'inflation réduit ce que l'on peut acheter avec son épargne ; ce qui compte est le rendement réel, soit
            le rendement moins l'inflation. À {pct(INFLS[1])} d'inflation par an, {euros(CAP)} ne valent plus que{" "}
            {euros(pouvoirAchat(INFLS[1]))} d'aujourd'hui après {ANS} ans. Aucun placement ne protège à coup sûr :
            livrets, fonds en euros, actions et immobilier réagissent de façon différente, avec des limites propres.
            En France, l'inflation sur un an est provisoirement de {pct(INFL.novembre2026Provisoire)} en novembre 2026.
          </EnBref>

          <p>
            Après une année 2025 d'inflation faible, les prix ont accéléré en 2026. Cet épisode rappelle qu'une épargne
            peut progresser en euros tout en perdant en pouvoir d'achat. Ce guide explique le mécanisme, calcule
            l'effet sur {ANS} ans et décrit, sans prédire, ce que chaque famille de placements peut ou ne peut pas
            faire. Il complète la page <a href="/proteger-son-epargne">Protéger son épargne</a> et le guide sur{" "}
            <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">les risques de la retraite par capitalisation</a>.
          </p>

          <Sommaire
            items={[
              ["pouvoir-achat", "Que fait l'inflation à l'épargne ?"],
              ["chiffres", "Quelles sont les valeurs récentes de l'inflation ?"],
              ["rendement-reel", "Qu'est-ce que le rendement réel ?"],
              ["exemple", "Que devient 100 000 € en 20 ans ?"],
              ["livrets", "Les livrets réglementés suivent-ils l'inflation ?"],
              ["fonds-euros", "Les fonds en euros battent-ils l'inflation ?"],
              ["actions-immo", "Actions et immobilier : quelle protection ?"],
              ["tableau", "Quels placements résistent à l'inflation, avec quelles limites ?"],
              ["crise", "Où mettre son argent en cas de crise ou de krach ?"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
            ]}
          />

          <h2 id="pouvoir-achat">Que fait l'inflation à l'épargne ?</h2>
          <Reponse>
            L'inflation est la hausse générale des prix : avec la même somme, on achète moins de biens et de services
            au fil du temps. Une épargne dont le rendement est inférieur à l'inflation perd du pouvoir d'achat, même
            si le montant affiché en euros augmente. L'effet se cumule sur longue durée.
          </Reponse>
          <Definition terme="Pouvoir d'achat">
            quantité de biens et de services que l'on peut acheter avec une somme donnée. Il diminue quand les prix
            augmentent plus vite que la somme.
          </Definition>

          <h2 id="chiffres">Quelles sont les valeurs récentes de l'inflation ?</h2>
          <Reponse>
            Selon l'INSEE, l'inflation sur un an était de {pct(INFL.octobre2026)} en octobre 2026 et, selon le résultat
            provisoire, de {pct(INFL.novembre2026Provisoire)} en novembre 2026. La moyenne annuelle était de{" "}
            {pct(INFL[2025])} en 2025 et de {pct(INFL[2024])} en 2024. Ces chiffres passés ne préjugent pas de
            l'avenir.
          </Reponse>
          <Tableau
            legende="Inflation en France (indice des prix à la consommation, INSEE)"
            colonnes={["Période", "Valeur", "Nature de la donnée"]}
            lignes={[
              ["Année 2024", pct(INFL[2024]), "Moyenne annuelle"],
              ["Année 2025", pct(INFL[2025]), "Moyenne annuelle"],
              ["Octobre 2026", pct(INFL.octobre2026), "Glissement sur un an"],
              ["Novembre 2026", pct(INFL.novembre2026Provisoire), "Glissement sur un an, résultat provisoire (définitif attendu le 11 décembre 2026)"],
            ]}
          />
          <p>
            Ces valeurs concernent l'indice des prix à la consommation : l'inflation vécue par chaque ménage peut
            différer selon sa consommation (énergie, logement, alimentation).
          </p>

          <h2 id="rendement-reel">Qu'est-ce que le rendement réel ?</h2>
          <Reponse>
            Le rendement réel est le rendement nominal d'un placement diminué de l'inflation, c'est-à-dire la variation
            du pouvoir d'achat de l'épargne. Rendement réel ≈ rendement nominal − inflation. Négatif, il signifie que le
            pouvoir d'achat recule, même quand le capital en euros progresse.
          </Reponse>
          <p>
            Calcul exact : (1 + rendement) ÷ (1 + inflation) − 1. Avant toute fiscalité et tous frais non déjà déduits,
            voici le rendement réel du Livret A et des fonds en euros pour trois valeurs d'inflation. Les taux ne sont
            pas des projections : le Livret A est celui en vigueur du 1er août 2026 au 31 janvier 2027, le fonds en euros
            est le rendement moyen de 2025.
          </p>
          <Tableau
            legende="Rendement réel annuel selon l'inflation retenue (avant impôts et prélèvements sociaux)"
            colonnes={[
              "Support",
              "Rendement nominal",
              `Avec ${pct(INFL[2025])} (moyenne 2025)`,
              `Avec ${pct(INFL.octobre2026)} (octobre 2026)`,
              `Avec ${pct(INFL.novembre2026Provisoire)} (novembre 2026, provisoire)`,
            ]}
            lignes={lignesReelles}
          />
          <p>
            Rapprocher un taux passé ou en vigueur d'une inflation d'une autre période est un exercice d'illustration :
            il montre l'ordre de grandeur de l'écart, pas un résultat à attendre.
          </p>

          <h2 id="exemple">Que devient {euros(CAP)} en {ANS} ans selon l'inflation ?</h2>
          <Reponse>
            Avec une inflation constante, le pouvoir d'achat de {euros(CAP)} qui ne rapporteraient rien tombe à{" "}
            {euros(pouvoirAchat(INFLS[0]))} après {ANS} ans à {pct(INFLS[0])}, {euros(pouvoirAchat(INFLS[1]))} à{" "}
            {pct(INFLS[1])} et {euros(pouvoirAchat(INFLS[2]))} à {pct(INFLS[2])}. Le rendement du capital peut
            compenser tout ou partie de cette érosion.
          </Reponse>
          <Tableau
            legende={`Pouvoir d'achat résiduel de ${euros(CAP)} sans rendement après ${ANS} ans (en euros d'aujourd'hui)`}
            colonnes={["Inflation annuelle constante", "Pouvoir d'achat résiduel", "Perte de pouvoir d'achat", "Perte en %"]}
            lignes={lignesPouvoir}
          />
          <p>
            Maintenant, avec un rendement : le même capital placé {ANS} ans à un taux nominal constant, exprimé en euros
            d'aujourd'hui. Les taux de {pct(RDTS[0])} (Livret A actuel) et de {pct(RDTS[1])} (fonds en euros 2025) sont
            des hypothèses d'école, constantes et avant impôts : aucun taux n'est garanti sur {ANS} ans.
          </p>
          <Tableau
            legende={`${euros(CAP)} placés ${ANS} ans à un taux constant : valeur en euros d'aujourd'hui`}
            colonnes={["Rendement nominal annuel", "Inflation annuelle", "Valeur finale en euros d'aujourd'hui", "Rendement réel annuel"]}
            lignes={lignesVingtAns}
          />
          <p>
            Exemple illustratif, sans lien avec un cas réel. Le résultat dépend entièrement de l'écart entre les deux
            taux, qui varie chaque année dans la réalité.
          </p>

          <h2 id="livrets">Les livrets réglementés suivent-ils l'inflation ?</h2>
          <Reponse>
            Le taux du Livret A est révisé périodiquement selon une règle de calcul qui tient compte de l'inflation,
            mais il ne la compense pas toujours. Il est de {pct(V.livretATaux)} du 1er août 2026 au 31 janvier 2027, pour
            un plafond de {euros(V.livretAPlafond)}, selon Service-Public.
          </Reponse>
          <p>
            Le Livret A offre une disponibilité immédiate et un capital garanti par l'État et couvert par la garantie des dépôts. Le taux
            évolue au rythme des révisions. Le LEP est à {pct(V.lepTaux)} et le CEL à{" "}
            {pct(V.celTaux)} sur la même période, selon Service-Public. La limite est double : le plafond de dépôt,
            et un taux qui peut rester sous l'inflation. Ce qui se passe si la banque fait défaut est détaillé dans le guide{" "}
            <a href="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite">garantie des dépôts : 100 000 € par banque</a>.
          </p>
          {/* À VÉRIFIER : plafonds LDDS (12 000 €) et LEP (10 000 €) non confirmés en source primaire : non cités. */}

          <h2 id="fonds-euros">Les fonds en euros battent-ils l'inflation ?</h2>
          <Reponse>
            Cela dépend de l'année. Le rendement moyen des fonds en euros a été de {pct(V.fondsEurosRendement2025)} en
            2025, net de frais de gestion et avant impôts, alors que l'inflation moyenne était de {pct(INFL[2025])}.
            Rien ne garantit un taux futur, et l'inflation peut le dépasser.
          </Reponse>
          <p>
            Le capital d'un fonds en euros est garanti en euros par l'assureur, pas en pouvoir d'achat. Les taux de
            chaque année ne sont connus qu'après coup. Pour la nature du risque (assureur, rendement, frais), voir{" "}
            <a href="/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque">fonds en euros ou unités de compte</a>.
          </p>

          <h2 id="actions-immo">Actions et immobilier protègent-ils de l'inflation ?</h2>
          <Reponse>
            Ils peuvent la compenser à long terme, sans garantie. Les actions représentent une part d'entreprises dont
            les prix et les bénéfices peuvent suivre l'inflation, mais leur valeur varie fortement. L'immobilier
            peut offrir des loyers révisables, avec des risques de vacance, de travaux et de liquidité.
          </Reponse>
          <p>
            Ces deux classes d'actifs ne protègent pas à court terme : une baisse des marchés ou des prix peut survenir
            en période d'inflation, et les frais ou la fiscalité réduisent le rendement. Pour l'immobilier détenu via
            des parts, voir <a href="/guide/scpi-preparer-sa-retraite">SCPI et préparation de la retraite</a>, et{" "}
            <a href="/guide/lmnp-risques">les risques du LMNP</a>. Pour une approche globale, voir{" "}
            <a href="/guide/avis-fonds-euros-etf-monde-scpi-retraite">fonds euros, ETF monde, SCPI</a>.
          </p>

          <h2 id="tableau">Quels placements résistent à l'inflation, et avec quelles limites ?</h2>
          <Reponse>
            Aucune famille de placements ne protège à coup sûr le pouvoir d'achat. Les livrets ont un taux révisé selon
            une règle liée à l'inflation, sans toujours la compenser, et restent plafonnés ; le fonds en euros garantit
            des euros, pas des prix ; actions et immobilier peuvent suivre l'inflation à long terme, avec de fortes
            variations et des risques propres.
          </Reponse>
          <Tableau
            legende="Familles de placements face à l'inflation : mécanisme possible et limites (sans prédiction)"
            colonnes={["Placement", "Mécanisme possible", "Limites"]}
            lignes={[
              [
                "Livrets réglementés",
                `Taux révisé selon une règle qui tient compte de l'inflation ; capital disponible. Livret A : ${pct(V.livretATaux)}, plafond ${euros(V.livretAPlafond)}.`,
                "Taux possiblement inférieur à l'inflation ; plafond de dépôt ; capital limité par le plafond.",
              ],
              [
                "Fonds en euros",
                `Capital garanti en euros par l'assureur ; rendement moyen 2025 : ${pct(V.fondsEurosRendement2025)}, résultat passé.`,
                "Garantie en euros, pas en pouvoir d'achat ; taux variable ; frais du contrat.",
              ],
              [
                "Actions (via UC, PEA, compte-titres)",
                "Participation à des entreprises dont les résultats peuvent suivre les prix.",
                "Valeur très variable, perte en capital possible, horizon long nécessaire.",
              ],
              [
                "Immobilier (direct, SCPI)",
                "Loyers et valeurs pouvant suivre les prix, selon les baux et le marché.",
                "Vacance, travaux, frais, faible liquidité, fiscalité.",
              ],
            ]}
          />

          <h2 id="crise">Où mettre son argent en cas de crise ou de krach ?</h2>
          <Reponse>
            Aucun support n'est sans risque en toutes circonstances. En cas de crise, les liquidités sur livrets restent
            disponibles, avec la garantie du FGDR ou de l'État dans leurs limites ; le capital des fonds en euros est
            garanti par l'assureur ; les actions peuvent baisser. Le choix dépend de l'horizon et de la capacité à
            supporter une perte.
          </Reponse>
          <p>
            Une crise peut combiner une baisse des marchés, une inflation plus forte et des tensions sur les taux :
            chaque risque touche les supports différemment. Ce qui reste utile est de distinguer l'argent dont on aura
            besoin à court terme, de celui qui peut attendre, et de savoir, pour chaque support, qui garantit quoi et
            dans quelle limite. Voir{" "}
            <a href="/guide/mon-epargne-est-elle-protegee-checklist">la check-list de protection de l'épargne</a> et{" "}
            <a href="/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition">la diversification</a>.
          </p>
          <p>
            Pour le cas particulier d'une baisse des marchés peu avant le départ en retraite, et ce que les règles
            permettent ou non de faire, lisez{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">krach avant la retraite : que faire ?</a>. Cette page
            reste générale : elle ne remplace pas une analyse de votre situation.
          </p>

          <ARetenir
            points={[
              "Le rendement réel (rendement moins inflation) mesure l'évolution du pouvoir d'achat.",
              `À ${pct(INFLS[1])} d'inflation constante, ${euros(CAP)} ne valent plus que ${euros(pouvoirAchat(INFLS[1]))} d'aujourd'hui après ${ANS} ans, sans rendement.`,
              `Inflation : ${pct(INFL.octobre2026)} sur un an en octobre 2026, ${pct(INFL.novembre2026Provisoire)} en novembre 2026 (provisoire).`,
              "Livrets, fonds en euros, actions et immobilier ont chacun des mécanismes et des limites ; aucun ne garantit le pouvoir d'achat.",
              "Les exemples sont des illustrations à taux constants, pas des prévisions.",
            ]}
          />

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            L'inflation agit lentement mais se cumule : sur {ANS} ans, un écart de quelques points par an change
            nettement le pouvoir d'achat final. Aucun support ne règle seul la question : les livrets et les fonds en
            euros offrent un capital garanti en euros, les actions et l'immobilier un potentiel de long terme avec des
            risques propres. L'enjeu est de connaître, pour chaque somme, son rôle, son horizon et ses limites.
          </p>
          <p>
            Pour tester vos hypothèses, utilisez le <a href="/simulateur-retraite">simulateur de retraite</a> ou, si vous
            le souhaitez, le <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>. Pour replacer ces
            notions dans l'ensemble, voir la page <a href="/retraite-par-capitalisation">retraite par capitalisation</a>{" "}
            et le <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet</a>. L'effet de
            l'inflation sur le niveau de vie à la retraite dépend aussi du statut : voir les espaces{" "}
            <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>. Les pensions de base sont en principe
            revalorisées chaque année selon des règles fixées par la loi, sans garantie de suivre exactement l'évolution
            des prix ; les hypothèses chiffrées du site sont datées de {V.maj} et à réviser régulièrement.
          </p>

          <LiensConnexes
            liens={[
              ["/proteger-son-epargne", "Protéger son épargne : le point d'entrée"],
              ["/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque", "Fonds en euros ou unités de compte : où est le risque ?"],
              ["/guide/krach-avant-la-retraite-que-faire", "Krach avant la retraite : que faire ?"],
              ["/guide/risques-retraite-par-capitalisation-inflation-krach-longevite", "Risques de la capitalisation : inflation, krach, longévité"],
              ["/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite", "Frais de gestion : l'effet sur 20 ans"],
              ["/guide/securiser-son-capital-avant-la-retraite-glissement-progressif", "Sécuriser son capital avant la retraite"],
              ["/guide/mon-epargne-est-elle-protegee-checklist", "Mon épargne est-elle protégée ? La check-list"],
            ]}
          />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de votre
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont des illustrations
              pédagogiques à taux constants, sans lien avec un cas réel ; ils ne sont pas des prévisions. Les rendements
              et l'inflation passés ne préjugent pas des valeurs futures, et les placements en actions ou en
              unités de compte comportent un risque de perte en capital. Les règles citées sont celles connues au {V.maj} et
              susceptibles d'évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Faire le point sur la protection de votre épargne : un point de départ pour votre bilan retraite." />
    </>
  );
}
