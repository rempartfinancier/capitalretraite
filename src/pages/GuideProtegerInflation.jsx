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
          <span className="eyebrow">Guide</span>
          <h1>Protéger son épargne de l'inflation : ce qui joue sur le pouvoir d'achat</h1>
          <p className="sub">
            Publié le {V.maj} · mis à jour le {V.maj}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            regardez le rendement réel de votre épargne, c'est-à-dire le rendement moins l'inflation. À {pct(INFLS[1])} d'inflation par an, {euros(CAP)} ne valent plus que{" "}
            {euros(pouvoirAchat(INFLS[1]))} d'aujourd'hui après {ANS} ans. Aucun placement ne protège à coup sûr : livrets et fonds en euros suivent parfois mal la hausse des prix,
            actions et immobilier peuvent la compenser à long terme, mais leur valeur varie.
            En France, l'inflation sur un an est provisoirement de {pct(INFL.novembre2026Provisoire)} en novembre 2026.
          </EnBref>

          <p>
            Après une année 2025 d'inflation faible, les prix ont accéléré en 2026. Votre relevé peut donc afficher un gain en
            euros alors que votre épargne achète moins de choses qu'avant. Nous calculons ici l'effet sur {ANS} ans, puis nous
            regardons ce que chaque type de placement peut faire contre la hausse des prix. Pour les autres dangers, voyez la
            page <a href="/proteger-son-epargne">Protéger son épargne</a> et le guide sur{" "}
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
              ["tableau", "Quels placements résistent à l'inflation, et avec quelles limites ?"],
              ["crise", "Où mettre son argent en cas de crise ou de krach ?"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre avis"],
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
            {pct(INFL[2025])} en 2025 et de {pct(INFL[2024])} en 2024. Personne ne connaît le chiffre des prochaines
            années.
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
            Il s'agit de l'indice des prix à la consommation. Votre propre inflation peut être différente, selon ce que vous
            dépensez en énergie, en logement ou en alimentation.
          </p>

          <h2 id="rendement-reel">Qu'est-ce que le rendement réel ?</h2>
          <Reponse>
            Le rendement réel est le rendement nominal d'un placement diminué de l'inflation, c'est-à-dire la variation
            du pouvoir d'achat de l'épargne. Rendement réel ≈ rendement nominal − inflation. Négatif, il signifie que le
            pouvoir d'achat recule, même quand le capital en euros progresse.
          </Reponse>
          <p>
            La formule exacte est (1 + rendement) ÷ (1 + inflation) − 1. Le tableau l'applique au Livret A et aux fonds en
            euros pour trois valeurs d'inflation, avant toute fiscalité et tous frais non déjà déduits. Le taux du Livret A est
            celui en vigueur du 1er août 2026 au 31 janvier 2027, celui du fonds en euros est le rendement moyen de 2025.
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
            Les taux et l'inflation comparés ici ne portent pas toujours sur la même période. Le tableau sert à voir combien
            quelques points d'inflation changent le résultat, sans annoncer ce que rapportera votre épargne.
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
            Le second tableau place ce même capital pendant {ANS} ans à un taux nominal constant et donne sa valeur en euros
            d'aujourd'hui. Nous avons retenu {pct(RDTS[0])} (Livret A actuel) et {pct(RDTS[1])} (fonds en euros 2025), avant
            impôts. C'est une hypothèse de calcul : aucun taux n'est garanti sur {ANS} ans.
          </p>
          <Tableau
            legende={`${euros(CAP)} placés ${ANS} ans à un taux constant : valeur en euros d'aujourd'hui`}
            colonnes={["Rendement nominal annuel", "Inflation annuelle", "Valeur finale en euros d'aujourd'hui", "Rendement réel annuel"]}
            lignes={lignesVingtAns}
          />
          <p>
            Tout se joue sur l'écart entre les deux taux. Dans la vraie vie, cet écart varie chaque année.
          </p>

          <h2 id="livrets">Les livrets réglementés suivent-ils l'inflation ?</h2>
          <Reponse>
            Le taux du Livret A est révisé périodiquement selon une règle de calcul qui tient compte de l'inflation,
            mais il ne la compense pas toujours. Il est de {pct(V.livretATaux)} du 1er août 2026 au 31 janvier 2027, pour
            un plafond de {euros(V.livretAPlafond)}, selon Service-Public.
          </Reponse>
          <p>
            Le Livret A est disponible immédiatement, et son capital est garanti par l'État et couvert par la garantie des dépôts.
            Le LEP est à {pct(V.lepTaux)} et le CEL à{" "}
            {pct(V.celTaux)} sur la même période, selon Service-Public. Ces livrets conviennent à l'argent dont vous pourriez
            avoir besoin vite. Notre page sur{" "}
            <a href="/guide/trop-d-argent-livrets-a-60-ans">l'argent des livrets à 60 ans</a> aide à fixer le montant à garder. Pour une épargne longue, leur plafond et un taux parfois inférieur à l'inflation les limitent. Le
            cas d'une banque en défaut est traité dans le guide{" "}
            <a href="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite">garantie des dépôts : 100 000 € par banque</a>.
          </p>
          {/* À VÉRIFIER : plafonds LDDS (12 000 €) et LEP (10 000 €) non confirmés en source primaire : non cités. */}

          <h2 id="fonds-euros">Les fonds en euros battent-ils l'inflation ?</h2>
          <Reponse>
            En 2025, oui : leur rendement moyen a été de {pct(V.fondsEurosRendement2025)}, net de frais de gestion et avant
            impôts, pour une inflation moyenne de {pct(INFL[2025])}. Rien ne garantit que ce sera encore le cas. Les taux
            futurs sont inconnus, et l'inflation peut les dépasser.
          </Reponse>
          <p>
            L'assureur garantit le nombre d'euros, mais rien ne garantit ce qu'ils permettront d'acheter. Le taux de chaque
            année n'est connu qu'après coup. Les autres risques (assureur, rendement, frais) sont expliqués dans{" "}
            <a href="/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque">fonds en euros ou unités de compte</a>.
          </p>

          <h2 id="actions-immo">Actions et immobilier protègent-ils de l'inflation ?</h2>
          <Reponse>
            Ils peuvent la compenser à long terme, sans garantie. Les actions représentent une part d'entreprises dont
            les prix et les bénéfices peuvent suivre l'inflation, mais leur valeur varie fortement. L'immobilier
            peut offrir des loyers révisables, avec des risques de vacance, de travaux et de liquidité.
          </Reponse>
          <p>
            À court terme, ni l'une ni l'autre ne protège : les marchés ou les prix de l'immobilier peuvent baisser en pleine
            période d'inflation, et les frais comme l'impôt réduisent le rendement. Côté immobilier, nous avons détaillé{" "}
            <a href="/guide/scpi-preparer-sa-retraite">SCPI et préparation de la retraite</a> et{" "}
            <a href="/guide/lmnp-risques">les risques du LMNP</a>. Pour comparer les supports entre eux, lisez{" "}
            <a href="/guide/avis-fonds-euros-etf-monde-scpi-retraite">fonds euros, ETF monde, SCPI</a>.
          </p>

          <h2 id="tableau">Quels placements résistent à l'inflation, et avec quelles limites ?</h2>
          <Reponse>
            À long terme, les actions et l'immobilier peuvent suivre les prix, au risque de fortes variations et de pertes. Le
            taux des livrets tient compte de l'inflation sans toujours la compenser, et ils sont plafonnés. Le fonds en euros protège le montant en euros, sans
            garantir son pouvoir d'achat. Aucun de ces placements n'offre de protection certaine.
          </Reponse>
          <Tableau
            legende="Les placements face à l'inflation : mécanisme possible et limites"
            colonnes={["Placement", "Mécanisme possible", "Limites"]}
            lignes={[
              [
                "Livrets réglementés",
                `Taux révisé selon une règle qui tient compte de l'inflation ; capital disponible. Livret A : ${pct(V.livretATaux)}, plafond ${euros(V.livretAPlafond)}.`,
                "Taux parfois inférieur à l'inflation ; plafond de dépôt.",
              ],
              [
                "Fonds en euros",
                `Capital garanti en euros par l'assureur ; rendement moyen 2025 : ${pct(V.fondsEurosRendement2025)}, résultat passé.`,
                "Pouvoir d'achat non garanti ; taux variable ; frais du contrat.",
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
            L'argent dont vous aurez besoin bientôt a sa place sur un livret, disponible et garanti par le FGDR ou l'État
            dans certaines limites, ou sur un fonds en euros, garanti par l'assureur. Les actions peuvent baisser fortement :
            réservez-les à l'argent que vous pouvez laisser placé longtemps.
          </Reponse>
          <p>
            Une crise peut combiner une baisse des marchés, une inflation plus forte et des tensions sur les taux, et ces
            chocs ne touchent pas tous les placements de la même façon. Pour savoir qui garantit quoi, et jusqu'à quel
            montant, servez-vous de{" "}
            <a href="/guide/mon-epargne-est-elle-protegee-checklist">la check-list de protection de l'épargne</a>. Pour
            répartir entre plusieurs contrats, voyez{" "}
            <a href="/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition">la diversification</a>.
          </p>
          <p>
            Si les marchés baissent peu avant votre départ, un guide explique ce que les règles permettent ou non de faire :{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">krach avant la retraite : que faire ?</a>
          </p>

          <ARetenir
            points={[
              "Le rendement réel (rendement moins inflation) mesure l'évolution du pouvoir d'achat.",
              `À ${pct(INFLS[1])} d'inflation constante, ${euros(CAP)} ne valent plus que ${euros(pouvoirAchat(INFLS[1]))} d'aujourd'hui après ${ANS} ans, sans rendement.`,
              `Inflation : ${pct(INFL.octobre2026)} sur un an en octobre 2026, ${pct(INFL.novembre2026Provisoire)} en novembre 2026 (provisoire).`,
              "Ni les livrets, ni les fonds en euros, ni les actions, ni l'immobilier ne garantissent le pouvoir d'achat.",
            ]}
          />

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre avis</h2>
          <p>
            Sur {ANS} ans, quelques points d'écart par an changent nettement ce que votre épargne permettra d'acheter.
            Gardez sur des livrets ou un fonds en euros l'argent des prochaines années. Pour celui dont vous n'aurez pas besoin
            avant longtemps, tout laisser sur ces supports vous expose à l'inflation : une part en actions ou en immobilier
            peut se justifier si vous acceptez de voir sa valeur baisser, et parfois d'y perdre.
          </p>
          <p>
            Votre pension aussi est concernée. Les pensions de base sont en principe revalorisées chaque année selon des règles
            fixées par la loi, sans garantie de suivre exactement l'évolution des prix. Le reste dépend de votre statut : voyez
            les espaces <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>
          <p>
            Testez vos hypothèses dans le <a href="/simulateur-retraite">simulateur de retraite</a>, ou parlons-en lors d'un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>. Si vous découvrez le sujet, commencez par la
            page <a href="/retraite-par-capitalisation">retraite par capitalisation</a>{" "}
            ou le <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet</a>. Nos hypothèses chiffrées
            datent du {V.maj}.
          </p>

          <LiensConnexes
            liens={[
              ["/proteger-son-epargne", "Protéger son épargne : tous nos guides"],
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
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont fictifs et calculés à taux
              constants. Les rendements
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
