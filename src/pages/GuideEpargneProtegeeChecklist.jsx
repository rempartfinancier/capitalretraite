import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  ARetenir,
  EnBref,
  FaqSection,
  LiensConnexes,
  Reponse,
  Sommaire,
  Sources,
  Tableau,
} from "../components/Contenu.jsx";
import { FISCALITE, V7_PROTEGER as V, euros, pct } from "../components/hypotheses.js";
import { FAQ } from "../lib/proteger-faq/checklist.js";

const S = V.sources;
const PS = FISCALITE.prelevementsSociaux;
const sources = [
  S.fgdrDepots,
  S.fgdrTitres,
  S.fgdrProcedure,
  S.fgapFaq,
  S.amfTitres,
  S.spAv,
  S.spTauxRegl,
  S.inseeIpcNov2026,
  S.legifrance,
];

// ---- Exemple chiffré : un patrimoine de dépôts réparti de trois façons (calcul recalculable) ----
const EX = V.exempleDiversification;
const somme = (t) => t.reduce((a, x) => a + x, 0);
const nonCouvert = (soldes) => soldes.reduce((a, x) => a + Math.max(0, x - V.depotsPlafond), 0);
const scenarios = [
  ["Un seul établissement", [EX.banqueUnique]],
  ["Deux établissements", EX.deuxBanques],
  ["Trois établissements", EX.troisEtablissements],
];

const lignesRecap = [
  [
    "Banque : comptes, livrets",
    `${euros(V.depotsPlafond)} par client et par établissement`,
    "FGDR (garantie des dépôts)",
    `${V.depotsDelaiJoursOuvrables} jours ouvrables à compter de l'indisponibilité`,
    "Solde au-delà du plafond ; assurance-vie ; contenu de coffre ; monnaie électronique ; crypto",
  ],
  [
    "Banque : titres (PEA, compte-titres)",
    `${euros(V.titresPlafond)} par client et par établissement`,
    "FGDR (garantie des titres)",
    `${V.titresDelaiMois} mois après l'établissement de l'éligibilité et du montant`,
    "Baisse de valeur des titres ; litiges de gestion",
  ],
  [
    "Courtier ou entreprise d'investissement",
    `${euros(V.titresPlafond)} pour les titres, ${euros(V.titresEspecesEntrepriseInvestissement)} pour les espèces associées`,
    "FGDR ; courtier étranger : garantie du pays du siège, à vérifier",
    `${V.titresDelaiMois} mois (titres)`,
    "Baisse de valeur ; montants au-delà des plafonds",
  ],
  [
    "Assureur : assurance-vie, contrat de capitalisation",
    `${euros(V.fgapPlafond)} par personne et par assureur, tous contrats confondus`,
    "FGAP (assurances de personnes)",
    `${V.fgapDelaiMois} mois pour le versement au liquidateur après sa demande`,
    "Au-delà du plafond ; risque de marché des unités de compte ; assureur dont le siège est dans un autre État de l'UE",
  ],
  [
    "Assurance-vie souscrite via une banque",
    "Plafond du FGAP, pas celui des dépôts",
    "FGAP (l'assureur est le débiteur)",
    "Idem assureur",
    "La faillite de la banque ne modifie pas le contrat",
  ],
];

export default function GuideEpargneProtegeeChecklist() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Protéger son épargne</span>
          <h1>Mon épargne est-elle protégée ? La check-list en 12 points</h1>
          <p className="sub">
            Publié le {V.maj} · mis à jour le {V.maj}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            si un établissement fait défaut, des fonds de garantie couvrent {euros(V.depotsPlafond)} de dépôts, {euros(V.titresPlafond)} de titres et{" "}
{euros(V.fgapPlafond)} d'assurance-vie, selon les sites du FGDR et du FGAP consultés en décembre 2026. Ces plafonds valent par personne et par établissement. Aucun ne couvre une baisse de marché. Les 12 points ci-dessous vous aident à repérer ce qui est couvert chez vous, et ce qui ne l'est pas.
          </EnBref>

          <p>
            Prenez vos derniers relevés : le nom de l'établissement qui détient votre argent n'est pas toujours celui que vous croyez, et c'est lui qui détermine le plafond. Une assurance-vie souscrite à la banque, par exemple, dépend d'un assureur. La défaillance d'une banque, d'un assureur ou d'un courtier est rare et encadrée, mais ses conséquences changent selon l'établissement et le placement. Nos autres guides sur le sujet sont dans l'espace{" "}
<a href="/proteger-son-epargne">Protéger son épargne</a>. Pour l'épargne retraite en général, voyez les pages{" "}
<a href="/retraite-par-capitalisation">retraite par capitalisation</a> et leur{" "}
<a href="/guide/retraite-par-capitalisation-guide-complet">guide complet</a>. Les règles citées sont celles connues au{" "}
{V.maj}.
          </p>

          <Sommaire
            items={[
              ["garanties", "Quelles garanties s'appliquent à chaque établissement ? (points 1 à 6)"],
              ["tableau", "Que devient mon argent si ma banque, mon assureur ou mon courtier est défaillant ?"],
              ["limites", "Quels risques les garanties ne couvrent-elles pas ? (points 7 à 10)"],
              ["structure", "Clause bénéficiaire et concentration : que vérifier ? (points 11 et 12)"],
              ["exemple", "Quelle part de mes dépôts serait couverte selon leur répartition ?"],
              ["non-dit", "Que ne dit pas cette check-list ?"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Et ensuite ?"],
            ]}
          />

          <h2 id="garanties">Quelles garanties s'appliquent à chaque établissement ?</h2>
          <Reponse>
            Le FGDR couvre les dépôts et les titres, le FGAP couvre l'assurance-vie. Chacun a son plafond, son délai et ses exclusions, et le plafond se calcule par client et par établissement (ou par assureur). Les six premiers points servent à savoir quelle garantie s'applique à chacune de vos sommes.
          </Reponse>

          <h3>1. Quel est l'établissement qui détient chaque somme, et où est son siège ?</h3>
          <p>
            Listez vos comptes, contrats et portefeuilles, avec pour chacun le nom de la banque, de l'assureur ou du courtier. Une banque ou un assureur dont le siège est dans un autre pays de
            l'Union européenne relève en principe des protections prévues par son pays d'origine.{" "}
            {/* À VÉRIFIER : courtier étranger, garantie du pays du siège, contrat par contrat. */}
            Pour un courtier étranger, la garantie dépend aussi du pays du siège et se vérifie contrat par contrat. En assurance-vie, le FGAP ne couvre pas les compagnies établies dans un autre État de l'UE ; voyez notre guide sur{" "}
            <a href="/guide/assurance-vie-luxembourgeoise">l'assurance-vie luxembourgeoise</a>.
          </p>

          <h3>2. Les dépôts : le plafond de {euros(V.depotsPlafond)} est-il respecté, banque par banque ?</h3>
          <p>
            Le FGDR garantit les dépôts jusqu'à {euros(V.depotsPlafond)} par client et par établissement
            : comptes courants, livrets (Livret A, LDDS, LEP), comptes à terme, CEL, PEL. Tous vos comptes dans un même établissement s'additionnent. L'assurance-vie n'entre pas dans ce total. Les règles complètes sont dans notre guide sur la{" "}
            <a href="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite">garantie des dépôts</a>.
          </p>

          <h3>3. Comptes joints et dépôts temporaires : lesquels s'appliquent ?</h3>
          <p>
            Un compte joint est partagé à parts égales entre cotitulaires, sauf clause contraire, et chaque part rejoint les dépôts personnels de son titulaire. Une somme exceptionnelle
            arrivée depuis moins de {V.depotsTemporairesMois} mois (vente, succession, capital de départ en retraite) relève le
            plafond, jusqu'à {euros(V.depotsTemporairesMax)} de plus par événement, mais pour un temps seulement. Voyez, dans le guide sur les dépôts, les sections{" "}
            <a href="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite#joint">compte joint</a> et{" "}
            <a href="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite#temporaires">dépôts temporaires</a>.
          </p>

          <h3>4. Les titres : à quel plafond, et que devient le compte espèces ?</h3>
          <p>
            Pour les titres (actions, obligations, parts de fonds détenus sur un PEA ou un compte-titres), la
            garantie des titres du FGDR joue jusqu'à {euros(V.titresPlafond)} par client et par établissement, si
            l'établissement ne peut plus les restituer. Vous restez propriétaire des titres, qui ne figurent pas au
            bilan de l'établissement, selon l'AMF. Les espèces du compte-titres sont garanties jusqu'à{" "}
            {euros(V.titresEspecesEntrepriseInvestissement)} chez une entreprise d'investissement ; chez une
            banque, elles comptent dans le plafond des dépôts. {/* À VÉRIFIER : PEA-PME et PER compte-titres, même logique que le PEA, non confirmée nommément par les sources lues. */}
            Le même raisonnement peut s'appliquer à un PEA-PME ou à un PER investi en compte-titres : demandez confirmation à l'établissement. Pour en savoir plus :{" "}
            <a href="/guide/garantie-des-titres-pea-compte-titres-faillite-courtier">garantie des titres</a> et{" "}
            <a href="/guide/pea-banque-ou-courtier">PEA : banque ou courtier</a>.
          </p>

          <h3>5. L'assurance-vie : quel plafond par assureur ?</h3>
          <p>
            Le FGAP intervient jusqu'à {euros(V.fgapPlafond)} par personne et par assureur défaillant, tous contrats
            confondus, selon son site consulté en décembre 2026. Ce plafond est relevé à {euros(V.fgapPlafondRentes)} pour
            certaines rentes d'incapacité, d'invalidité et de décès seulement. L'indemnisation se calcule sur la valeur de rachat. {/* À VÉRIFIER : couverture du PER assurantiel par le FGAP, non confirmée par la FAQ du FGAP. */}
            Pour un PER assurantiel, les sources que nous avons consultées ne confirment pas la couverture : posez la question à l'assureur. À lire :{" "}
            <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">garantie de l'assurance-vie</a> et{" "}
            <a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">répartir sur plusieurs contrats</a>.
          </p>

          <h3>6. Quels délais d'indemnisation faut-il connaître ?</h3>
          <p>
            Selon les sites officiels consultés en décembre 2026 : {V.depotsDelaiJoursOuvrables} jours ouvrables
            pour les dépôts, {V.titresDelaiMois} mois pour les titres une fois le montant dû établi, {V.fgapDelaiMois} mois pour le FGAP, qui
            verse au liquidateur après réception de sa demande. Ces délais ne courent qu'une fois la procédure déclenchée par les autorités. Gardez donc de quoi payer vos dépenses dans un autre établissement pendant l'attente.
          </p>

          <h2 id="tableau">Que devient mon argent si ma banque, mon assureur ou mon courtier est défaillant ?</h2>
          <Reponse>
            Vous êtes indemnisé jusqu'à un plafond qui change selon qu'il s'agit de dépôts, de titres ou d'assurance-vie. L'organisme et le délai changent aussi. Ce qui dépasse le plafond n'est pas indemnisé, et une baisse de marché ne l'est jamais. Le tableau reprend les règles affichées par le FGDR et le FGAP.
          </Reponse>
          <Tableau
            colonnes={["Situation", "Plafond", "Organisme", "Délai", "Ce qui n'est pas couvert"]}
            lignes={lignesRecap}
            legende={`Garanties selon les sites du FGDR et du FGAP consultés en décembre 2026 (règles connues au ${V.maj}).`}
          />

          <h2 id="limites">Quels risques les garanties ne couvrent-elles pas ?</h2>
          <Reponse>
            Les garanties ne jouent qu'en cas de défaillance d'un établissement. Elles ne couvrent ni la baisse des
            marchés, ni l'inflation, ni un changement fiscal, ni le blocage d'un contrat ou d'un support. Pour limiter ces risques, on joue sur la répartition, la durée de placement et la part d'argent disponible, sans pouvoir les supprimer.
          </Reponse>

          <h3>7. Quelles pertes ne sont jamais garanties ?</h3>
          <p>
            Une garantie de dépôts ou de titres couvre la restitution des sommes, pas leur valeur de marché. Sur une
            assurance-vie, le capital du fonds en euros est garanti par l'assureur, alors que sur les unités de
            compte, seul le nombre de parts l'est : la valeur peut baisser. Les UC pesaient{" "}
            {pct(V.ucPartProvisions2025)} des provisions mathématiques fin 2025, selon France Assureurs. Notre comparatif explique où se trouve le risque :{" "}
            <a href="/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque">fonds en euros ou unités de compte</a>.
          </p>

          <h3>8. Mon argent est-il disponible quand j'en aurai besoin ?</h3>
          <p>
            Un placement garanti peut très bien être indisponible. Un PER est en principe bloqué jusqu'à la retraite,
            des parts de SCPI ne se revendent pas à volonté, et une assurance-vie peut voir ses rachats encadrés dans
            des circonstances exceptionnelles. {/* À VÉRIFIER : durée exacte du blocage prévu par la loi Sapin 2 (CMF L. 631-2-1), non confirmée en source primaire ; « aucune décision à ce jour » issu d'une source secondaire. */}
            Ce dernier cas est prévu par la loi Sapin 2 de 2016, jamais appliquée à notre connaissance. Nous expliquons qui décide, pour combien de temps et avec quels recours dans{" "}
            <a href="/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie">nouvelle taxe, blocage de l'assurance-vie : ce qui peut changer</a>.
          </p>

          <h3>9. Quel effet l'inflation a-t-elle sur le pouvoir d'achat ?</h3>
          <p>
            Comparez le rendement de chaque support à la hausse des prix. Ceux-ci ont augmenté de{" "}
            {pct(V.inflation.novembre2026Provisoire)} sur un an en novembre 2026 (estimation provisoire de l'INSEE),
            après {pct(V.inflation.octobre2026)} en octobre, {pct(V.inflation[2025])} en moyenne en 2025 et{" "}
            {pct(V.inflation[2024])} en 2024. Avec un taux de {pct(V.livretATaux)} (jusqu'au 31 janvier 2027), le Livret A fait donc perdre du pouvoir d'achat sur un an. Les fonds en euros ont servi{" "}
            {pct(V.fondsEurosRendement2025)} en moyenne en 2025 selon l'ACPR, net de frais de gestion et avant impôts, sans que cela préjuge des taux futurs. Voyez{" "}
            <a href="/guide/proteger-son-epargne-de-l-inflation">protéger son épargne de l'inflation</a>.
          </p>

          <h3>10. Quelle fiscalité s'applique, et peut-elle changer ?</h3>
          <p>
            Notez, pour chaque placement, le taux qui s'applique aujourd'hui : {pct(PS.assuranceVie)} de
            prélèvements sociaux sur les gains d'assurance-vie, {pct(PS.cto)} sur la plupart des autres revenus du
            capital. Une loi de finances peut modifier ces règles, en principe pour l'avenir. À ce jour,{" "}
{V.plf2027Statut}, et nous ne présumons pas de son contenu final. Pour comparer les impôts placement par placement, voyez la{" "}
<a href="/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea">fiscalité du PER, de l'assurance-vie et du PEA</a>
{" "}; pour ce qui pourrait changer, les{" "}
            <a href="/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie">risques fiscaux et réglementaires</a>.
          </p>

          <h2 id="structure">Clause bénéficiaire et concentration : que vérifier ?</h2>
          <Reponse>
            Relisez d'abord votre clause bénéficiaire, qui dit qui recevra le capital de l'assurance-vie à votre décès. Regardez ensuite la concentration : quelle part de votre épargne se trouve dans un même établissement, sur un même support ou un même marché ? Aucune garantie publique ne couvre ces deux risques.
          </Reponse>

          <h3>11. Ma clause bénéficiaire est-elle à jour ?</h3>
          <p>
            Relisez-la après un mariage, une naissance, un divorce ou un décès. Tant que vous ne la modifiez pas, une clause périmée peut désigner quelqu'un que vous n'auriez plus choisi. À savoir aussi : le plafond du FGAP s'apprécie par personne, y compris côté bénéficiaire. Notre guide explique{" "}
            <a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">comment rédiger sa clause bénéficiaire</a>.
          </p>

          <h3>12. Mon épargne est-elle concentrée ?</h3>
          <p>
            Regardez la répartition par établissement, par assureur, par type de support et par marché. Avec plusieurs établissements distincts, vous avez plusieurs plafonds de garantie, mais les risques de marché et d'inflation restent les mêmes. Chaque contrat supplémentaire a aussi ses frais, sa fiscalité et son suivi. À lire :{" "}
            <a href="/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition">
              diversifier son épargne : combien de contrats, quelle répartition
            </a>
            .
          </p>

          <h2 id="exemple">Quelle part de mes dépôts serait couverte selon leur répartition ?</h2>
          <Reponse>
            Pour un patrimoine de {euros(EX.patrimoine)} placé uniquement en dépôts bancaires, la part couverte
            par le FGDR varie de {euros(somme(scenarios[0][1]) - nonCouvert(scenarios[0][1]))} à{" "}
            {euros(somme(scenarios[2][1]) - nonCouvert(scenarios[2][1]))} selon qu'il est réparti sur un, deux
            ou trois établissements, sans dépôt temporaire. Le calcul applique simplement un plafond par établissement.
          </Reponse>
          <p>
            Le calcul détaillé, avec ses hypothèses et la comparaison avec le plafond du FGAP, figure dans le guide{" "}
            <a href="/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition#exemple">diversifier son
            épargne : l'exemple chiffré par établissement</a> ; le guide{" "}
            <a href="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite#exemple">garantie des dépôts</a> le
            refait pour les seuls comptes et livrets. Attention aux banques d'un même groupe : elles peuvent ne former qu'une seule entité agréée, donc un seul plafond. Vérifiez-le avant de répartir.
          </p>

          <h2 id="non-dit">Que ne dit pas cette check-list ?</h2>
          <Reponse>
            Elle ne vous dit pas quel établissement choisir ni comment répartir votre argent, parce qu'elle ignore ce que vous possédez et à quelle date vous en aurez besoin. Avant de déplacer une somme importante, confirmez les montants sur les sites du FGDR et du FGAP et dans vos contrats.
          </Reponse>
          <ul>
            <li>Elle ne prédit aucune défaillance : ces événements sont rares et encadrés, sans qu'on puisse les exclure.</li>
<li>Elle ne remplace ni votre contrat, ni un professionnel agréé.</li>
<li>Elle ne donne pas la date d'entrée en vigueur des montants : les sites officiels n'en affichent pas, d'où la mention « consultés en décembre 2026 ».</li>
<li>Elle ne présume pas du contenu des futures lois de finances ni de l'inflation à venir.</li>
          </ul>
          <ARetenir
            points={[
              "Un plafond de garantie s'applique par établissement, quel que soit le total de votre patrimoine.",
              "Dépôts, titres et assurance-vie relèvent de mécanismes distincts, aux plafonds et délais différents.",
              "Aucune garantie ne couvre une baisse de marché ni l'inflation.",
              "Les règles changent : vérifiez-les sur les sites officiels avant de déplacer votre argent.",
            ]}
          />

          <FaqSection items={FAQ} />

          <h2 id="synthese">Et ensuite ?</h2>
<p>
Une fois la liste remplie, regardez d'abord les sommes qui dépassent un plafond, puis le reste. Pour la plupart des épargnes, l'inflation, l'impôt, les marchés et l'argent bloqué pèsent souvent plus que le risque de voir un établissement disparaître. Si vous approchez du départ, lisez{" "}
<a href="/guide/krach-avant-la-retraite-que-faire">krach avant la retraite : que faire</a> et{" "}
<a href="/guide/securiser-son-capital-avant-la-retraite-glissement-progressif">comment sécuriser son capital progressivement</a>.
Le <a href="/simulateur-retraite">simulateur de retraite</a> vous permet de tester vos hypothèses, et vous pouvez nous en parler lors du{" "}
<a href="/bilan-retraite">bilan retraite de 15 minutes</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/proteger-son-epargne", "Protéger son épargne : tous les guides"],
              ["/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite", "Garantie des dépôts : 100 000 € par banque"],
              ["/guide/garantie-assurance-vie-fgap-faillite-assureur", "Assurance-vie : faillite de l'assureur (FGAP)"],
              ["/guide/garantie-des-titres-pea-compte-titres-faillite-courtier", "Garantie des titres : PEA, compte-titres et courtier"],
              ["/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition", "Diversifier son épargne"],
              ["/guide/risques-assurance-vie", "Les risques de l'assurance-vie"],
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
            ]}
          />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de votre
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont des illustrations
              pédagogiques sur hypothèses affichées, sans lien avec un cas réel. Tout placement comporte un risque de
              perte en capital, et les garanties citées sont plafonnées et soumises à conditions. Les règles citées sont
              celles connues au {V.maj} et susceptibles d'évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Faire le point sur la protection de votre épargne" />
    </>
  );
}
