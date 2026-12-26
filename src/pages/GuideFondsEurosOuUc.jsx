import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { VIDEOS, VideoRempart } from "../components/VideoRempart.jsx";
import {
  ARetenir,
  Definition,
  EnBref,
  FaqSection,
  LiensConnexes,
  PourQui,
  Reponse,
  Sommaire,
  Sources,
  Tableau,
} from "../components/Contenu.jsx";
import { FISCALITE, V7_PROTEGER as V, euros, pct } from "../components/hypotheses.js";
import { FAQ } from "../lib/proteger-faq/fonds-euros.js";

// ---- Paramètres et calculs (aucun chiffre en dur : tout vient de hypotheses.js) ----
const { capital: CAP, annees: ANS, inflationsPct: INFLS } = V.exempleInflation;
const RDT = V.fondsEurosRendement2025;
const BAISSE = V.exempleSecurisation.baissePct;
const capitalNominal = CAP * Math.pow(1 + RDT / 100, ANS);
const reel = (infl) => capitalNominal / Math.pow(1 + infl / 100, ANS);
const rendementReel = (infl) => ((1 + RDT / 100) / (1 + infl / 100) - 1) * 100;
const dec = (n, d = 1) => n.toLocaleString("fr-FR", { maximumFractionDigits: d });
const rebond = (1 / (1 - BAISSE / 100) - 1) * 100;

const lignesReel = INFLS.map((i) => [
  pct(i),
  euros(capitalNominal),
  euros(reel(i)),
  `${rendementReel(i) >= 0 ? "+" : ""}${dec(rendementReel(i))} %`,
]);

const sources = [
  V.sources.spAv,
  V.sources.fgapFaq,
  V.sources.fgapAccueil,
  V.sources.franceAssureurs,
  V.sources.inseeIpcNov2026,
  V.sources.amfEpargnants,
];

export default function GuideFondsEurosOuUc() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide · Protéger son épargne · Assurance-vie</span>
          <h1>Fonds en euros ou unités de compte : où est vraiment le risque ?</h1>
          <p className="sub">
            Publié le {V.maj} · mis à jour le {V.maj}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            sur un fonds en euros, le capital est garanti par l'assureur, pas par l'État ; sur une unité de compte,
            seul le nombre de parts l'est et la valeur peut baisser. Le risque ne disparaît donc pas : il change de
            nature (assureur, marché, pouvoir d'achat). Le rendement moyen des fonds en euros a été de {pct(RDT)} en
            2025 selon l'ACPR, un résultat passé qui ne préjuge pas de l'avenir. À {pct(INFLS[1])} d'inflation par an,{" "}
            {euros(CAP)} ne valent plus que {euros(CAP / Math.pow(1 + INFLS[1] / 100, ANS))} d'aujourd'hui après {ANS} ans, avant tout rendement.
          </EnBref>

          <p>
            Le fonds en euros est souvent présenté comme le support « sûr » de l'assurance-vie, et l'unité de compte
            comme le support « risqué ». La réalité est plus nuancée : chacun comporte des risques de natures
            différentes, et aucun n'est exempt de limites. Ce guide indique qui garantit quoi, où se situe le risque
            et ce qu'il en coûte, avec un exemple recalculé après inflation. Il complète la page{" "}
            <a href="/proteger-son-epargne">Protéger son épargne</a>, les{" "}
            <a href="/guide/risques-assurance-vie">risques de l'assurance-vie</a> et le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>.
          </p>

          <Sommaire
            items={[
              ["garantie", "Qui garantit le capital d'un fonds en euros ?"],
              ["assureur", "Que se passe-t-il si l'assureur défaille ?"],
              ["pouvoir-achat", "Le fonds en euros protège-t-il le pouvoir d'achat ?"],
              ["uc", "Quel est le risque des unités de compte ?"],
              ["euro-croissance", "Que garantit l'euro-croissance ?"],
              ["tableau", "Tableau comparatif : qui garantit quoi ?"],
              ["frais", "Quel est l'effet des frais ?"],
              ["pour-qui", "Quel support selon quelle situation ?"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
            ]}
          />

          <h2 id="garantie">Qui garantit le capital d'un fonds en euros ?</h2>
          <Reponse>
            C'est l'assureur qui garantit le capital d'un fonds en euros, selon les conditions de son contrat.
            L'État ne garantit pas ce capital. Cette garantie repose donc sur la solidité de l'assureur ; si celui-ci
            défaille, le Fonds de garantie des assurances de personnes (FGAP) indemnise dans une limite par personne et par
            assureur.
          </Reponse>
          <p>
            Concrètement, chaque année, l'assureur inscrit les gains au contrat : ils sont alors acquis et ne peuvent
            plus être repris, d'où l'effet « cliquet ». Le taux, lui, change chaque année et n'est pas promis à
            l'avance. Les investissements sous-jacents sont surtout des obligations et d'autres actifs gérés par
            l'assureur, qui constitue aussi des réserves pour lisser les rendements.
          </p>
          <Definition terme="Fonds en euros">
            support d'assurance-vie dont le capital investi est garanti par l'assureur, dans les conditions du contrat.
            Le rendement est annoncé après la fin de l'année et peut varier d'un contrat à l'autre.
          </Definition>

          <h2 id="assureur">Que se passe-t-il si l'assureur défaille ?</h2>
          <Reponse>
            Une procédure est conduite sous le contrôle de l'ACPR, et le FGAP peut indemniser les assurés sur la base de la valeur
            de rachat, dans la limite de {euros(V.fgapPlafond)} par personne et par assureur défaillant, tous contrats
            confondus, selon son site consulté en décembre 2026. Ces défaillances sont rares et encadrées.
          </Reponse>
          <p>
            Pour le détail du mécanisme et des délais ({V.fgapDelaiMois} mois pour le versement au liquidateur après
            sa demande), voir le guide{" "}
            <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">assurance-vie et faillite de l'assureur</a>.
            L'indemnisation porte sur la valeur de rachat, qu'il s'agisse du fonds en euros ou des unités de compte.
            Pour une épargne répartie entre plusieurs assureurs, chacun dispose de son propre plafond :{" "}
            <a href="/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition">diversifier son épargne</a>.
          </p>
          {/* À VÉRIFIER : PER assurantiel et FGAP non confirmé en source primaire ; non affirmé ici. */}
          {/* À VÉRIFIER : cantonnement des actifs et rôle de l'ACPR non détaillés ; renvoi au guide FGAP. */}

          <h2 id="pouvoir-achat">Le fonds en euros protège-t-il le pouvoir d'achat ?</h2>
          <Reponse>
            Pas nécessairement. Le capital est garanti en euros, pas en pouvoir d'achat : si l'inflation dépasse le
            rendement, ce que l'on peut acheter avec le capital diminue. En 2025, le rendement moyen de {pct(RDT)}{" "}
            dépassait l'inflation moyenne de {pct(V.inflation[2025])} ; en novembre 2026, l'inflation sur un an est
            provisoirement de {pct(V.inflation.novembre2026Provisoire)}.
          </Reponse>
          <p>
            Le rendement de {pct(RDT)} est le rendement moyen 2025 publié par l'ACPR, net de frais de gestion et avant
            prélèvements fiscaux et sociaux ; l'inflation 2025 est une moyenne annuelle de l'INSEE. Ce sont des
            données passées : elles ne disent rien des taux ni de l'inflation à venir.
          </p>
          <p>
            <strong>Exemple illustratif, sans lien avec un cas réel.</strong> Un capital de {euros(CAP)} placé {ANS}{" "}
            ans à {pct(RDT)} par an, constant et net de frais de gestion (hypothèse d'école, avant fiscalité), atteint{" "}
            {euros(capitalNominal)}. Rapporté en euros d'aujourd'hui selon l'inflation moyenne :
          </p>
          <Tableau
            legende={`${euros(CAP)} à ${pct(RDT)} par an pendant ${ANS} ans : valeur finale en euros courants et en euros d'aujourd'hui`}
            colonnes={["Inflation annuelle moyenne", "Capital final nominal", "Capital final en euros d'aujourd'hui", "Rendement réel annuel"]}
            lignes={lignesReel}
          />
          <p>
            Selon l'inflation, le capital progresse ou perd en pouvoir d'achat. Ce calcul ne tient compte ni de la
            fiscalité (prélèvements sociaux de {pct(FISCALITE.prelevementsSociaux.assuranceVie)} sur les gains d'assurance-vie, impôt
            éventuel), ni des frais du contrat qui varient, ni du fait que le taux change chaque année. Pour
            approfondir l'inflation, voir{" "}
            <a href="/guide/proteger-son-epargne-de-l-inflation">protéger son épargne de l'inflation</a>.
          </p>

          <VideoRempart video={VIDEOS.prudents} />

          <h2 id="uc">Quel est le risque des unités de compte ?</h2>
          <Reponse>
            Avec une unité de compte, la garantie de l'assureur porte sur la quantité de parts détenues, non sur leur
            prix : celui-ci suit les marchés et peut baisser, d'où un risque de perte en capital. En contrepartie, le potentiel de
            rendement est plus élevé à long terme, sans que rien ne soit garanti.
          </Reponse>
          <p>
            Une baisse de {pct(BAISSE)} ramène {euros(CAP)} à {euros(CAP * (1 - BAISSE / 100))}. Pour revenir au point
            de départ, il faut ensuite une hausse d'environ {pct(Math.round(rebond * 10) / 10)} : le calcul est
            asymétrique. Les unités de compte représentaient {pct(V.ucPartProvisions2025)} des provisions
            mathématiques de l'assurance-vie fin 2025, selon France Assureurs. Le risque diffère selon le support
            (actions, obligations, immobilier, fonds diversifiés) : les documents d'informations clés les précisent.
            Voir aussi{" "}
            <a href="/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans">fonds euros ou UC à 55 ans</a> et{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">le cas d'un krach avant la retraite</a>.
          </p>

          <h2 id="euro-croissance">Que garantit l'euro-croissance ?</h2>
          <Reponse>
            L'euro-croissance combine une garantie partielle du capital et une part investie sur les marchés. Selon
            Service-Public, le capital est garanti à 100 % ou à 80 % lorsque le support est détenu au moins huit ans,
            selon les conditions du contrat. Avant cette durée, la garantie peut ne pas s'appliquer.
          </Reponse>
          <p>
            L'euro-croissance n'a pas la même mécanique que le fonds en euros classique : la garantie dépend de la durée
            de détention choisie et du taux de garantie fixé. Son rendement n'est pas garanti. D'autres appellations
            commerciales existent : lisez les conditions du contrat et le document d'informations clés.
          </p>
          {/* À VÉRIFIER : seul Service-Public (F15274) lu pour l'euro-croissance ; mécanisme décrit à grands traits, appellations commerciales non documentées. */}

          <h2 id="tableau">Tableau comparatif : qui garantit quoi, quel risque, quelle limite ?</h2>
          <Reponse>
            Le fonds en euros est garanti en capital par l'assureur, l'unité de compte n'est garantie qu'en nombre de
            parts, l'euro-croissance l'est partiellement selon la durée. Aucun des trois n'est garanti en pouvoir
            d'achat ni en rendement, et en cas de défaillance de l'assureur le FGAP indemnise dans son plafond.
          </Reponse>
          <Tableau
            legende="Fonds en euros, unités de compte et euro-croissance : comparaison générale (les conditions varient selon les contrats)"
            colonnes={["Support", "Qui garantit quoi", "Principal risque", "Limite à connaître"]}
            lignes={[
              [
                "Fonds en euros",
                "L'assureur garantit le capital, dans les conditions du contrat. Pas de garantie de l'État.",
                "Solvabilité de l'assureur ; rendement inférieur à l'inflation.",
                `Rendement variable chaque année (${pct(RDT)} en moyenne en 2025, résultat passé). En cas de défaillance : FGAP, ${euros(V.fgapPlafond)} par personne et par assureur.`,
              ],
              [
                "Unités de compte",
                "L'assureur garantit le nombre de parts, pas leur valeur.",
                "Variation des marchés : perte en capital possible.",
                "Aucune garantie sur la valeur. Risque variable selon le support.",
              ],
              [
                "Euro-croissance",
                "Garantie du capital à 100 % ou 80 % selon la durée (au moins 8 ans selon Service-Public), conditions du contrat.",
                "Garantie partielle ; part exposée aux marchés.",
                "La garantie dépend de la durée de détention et du taux choisi.",
              ],
            ]}
          />

          <h2 id="frais">Quel est l'effet des frais ?</h2>
          <Reponse>
            Les frais réduisent le capital réellement acquis : frais sur versements, frais de gestion annuels du
            contrat, frais de gestion des supports en unités de compte et frais d'arbitrage éventuels. Le rendement
            moyen de {pct(RDT)} publié par l'ACPR est net de frais de gestion, mais pas des frais sur versements.
          </Reponse>
          {/* À VÉRIFIER : formulation « net de frais de gestion » reprise de l'analyse ACPR AS 180 ; ne pas parler de « brut de frais » (non confirmé). */}
          <p>
            Sur longue durée, l'écart de frais compte autant que celui de rendement : voir{" "}
            <a href="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite">l'effet des frais de gestion sur 20 ans</a>.
            Les conditions générales et le document d'informations clés du contrat précisent les frais applicables.
          </p>

          <h2 id="pour-qui">Quel support selon quelle situation ?</h2>
          <Reponse>
            Il n'existe pas de bonne réponse générale : le choix dépend de l'horizon, de la capacité à supporter une
            baisse et des besoins de liquidité. Les situations ci-dessous sont des cas composites fictifs destinés à
            illustrer le raisonnement, pas des recommandations.
          </Reponse>
          <PourQui
            pour={[
              "Fonds en euros : un horizon court ou une faible tolérance aux variations, à condition d'accepter un rendement incertain et inférieur à l'inflation certaines années.",
              "Unités de compte : un horizon long et une capacité à supporter des baisses temporaires, avec le risque d'une perte en capital.",
            ]}
            pasPour={[
              "Fonds en euros : qui compte sur lui pour battre l'inflation chaque année, rien ne le garantit.",
              "Unités de compte : qui devra récupérer son capital à une date fixe, en cas de baisse peu avant l'échéance.",
            ]}
          />
          <p>
            Selon votre situation, une répartition entre supports peut être envisagée ; voir les cas d'illustration du
            guide <a href="/guide/securiser-son-capital-avant-la-retraite-glissement-progressif">sécuriser son capital avant la retraite</a>{" "}
            et la <a href="/guide/mon-epargne-est-elle-protegee-checklist">check-list de protection de l'épargne</a>.
          </p>

          <ARetenir
            points={[
              "Fonds en euros : capital garanti par l'assureur, pas par l'État ; rendement non garanti.",
              `Unités de compte : seule la quantité de parts est garantie ; la valeur peut baisser (perte en capital).`,
              `Euro-croissance : garantie à 100 % ou 80 % selon la durée, selon le contrat.`,
              `En cas de défaillance de l'assureur : FGAP, ${euros(V.fgapPlafond)} par personne et par assureur, selon son site consulté en décembre 2026.`,
              `Le rendement de ${pct(RDT)} de 2025 est un résultat passé, pas une promesse.`,
            ]}
          />

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Le fonds en euros réduit le risque de marché, mais déplace le risque vers l'assureur et vers le pouvoir
            d'achat. L'unité de compte porte le risque de marché en contrepartie d'un potentiel de rendement plus
            élevé, sans promesse. L'euro-croissance se situe entre les deux, avec une garantie dépendant de la durée. Le
            plus utile est de savoir, pour chaque somme, qui garantit quoi et sur quel délai, plutôt que de
            chercher un support sans risque, qui n'existe pas.
          </p>
          <p>
            Pour situer ces notions dans votre situation, vous pouvez utiliser le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>, puis, si vous le souhaitez, un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>. La page{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> replace ces supports dans l'ensemble
            des enveloppes, et les espaces <a href="/salaries">salariés</a>,{" "}
            <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a> en détaillent les usages
            selon le statut.
          </p>

          <LiensConnexes
            liens={[
              ["/proteger-son-epargne", "Protéger son épargne : le point d'entrée"],
              ["/guide/garantie-assurance-vie-fgap-faillite-assureur", "Assurance-vie : que se passe-t-il si l'assureur fait faillite ?"],
              ["/guide/proteger-son-epargne-de-l-inflation", "Protéger son épargne de l'inflation"],
              ["/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans", "Assurance-vie à 55 ans : fonds euros ou UC"],
              ["/guide/avis-fonds-euros-etf-monde-scpi-retraite", "Avis fonds euros, ETF monde, SCPI"],
              ["/guide/risques-assurance-vie", "Les risques de l'assurance-vie"],
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
            ]}
          />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de votre
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont des illustrations
              pédagogiques sur hypothèses affichées, sans lien avec un cas réel. Les rendements passés ne préjugent pas
              des rendements futurs, et les unités de compte comportent un risque de perte en capital. Les règles citées
              sont celles connues au {V.maj} et susceptibles d'évoluer.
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
