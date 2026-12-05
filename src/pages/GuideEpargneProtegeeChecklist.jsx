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
const lignesExemple = scenarios.map(([nom, soldes]) => [
  nom,
  soldes.map((x) => euros(x)).join(" + "),
  euros(somme(soldes) - nonCouvert(soldes)),
  euros(nonCouvert(soldes)),
]);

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
          <span className="eyebrow">Guide · Protéger son épargne · Check-list</span>
          <h1>Mon épargne est-elle protégée ? La check-list en 12 points</h1>
          <p className="sub">
            Publié le 5 décembre 2026 · mis à jour le 5 décembre 2026
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            une épargne est protégée à trois niveaux différents : les garanties publiques en cas de défaillance
            d'un établissement ({euros(V.depotsPlafond)} pour les dépôts, {euros(V.titresPlafond)} pour les titres,{" "}
            {euros(V.fgapPlafond)} pour l'assurance-vie, selon les sites du FGDR et du FGAP consultés en décembre
            2026), les règles de chaque contrat, et vos propres choix de répartition. Aucune de ces garanties ne
            couvre une baisse de marché. Cette liste en 12 points aide à repérer, établissement par
            établissement, ce qui est couvert et ce qui ne l'est pas.
          </EnBref>

          <p>
            Beaucoup d'épargnants ne savent pas quelle structure détient réellement leur argent, ni quel plafond
            s'applique. La défaillance d'une banque, d'un assureur ou d'un courtier est un événement rare et encadré,
            mais ses conséquences dépendent de la nature de l'établissement et du placement. Cette check-list est
            un outil de repérage, sans conseil personnalisé. Elle prolonge le{" "}
            <a href="/proteger-son-epargne">hub « Protéger son épargne »</a> et s'inscrit dans la démarche de la{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> (voir le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet</a>). Règles connues au{" "}
            {V.maj} et susceptibles d'évoluer.
          </p>

          <Sommaire
            items={[
              ["garanties", "Quelles garanties s'appliquent à chaque établissement ? (points 1 à 6)"],
              ["tableau", "Que devient mon argent si ma banque, mon assureur ou mon courtier est défaillant ?"],
              ["limites", "Quels risques les garanties ne couvrent-elles pas ? (points 7 à 10)"],
              ["structure", "Clause bénéficiaire et concentration : que vérifier ? (points 11 et 12)"],
              ["exemple", "Exemple chiffré : un même patrimoine réparti de trois façons"],
              ["non-dit", "Ce que cette liste ne dit pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
            ]}
          />

          <h2 id="garanties">Quelles garanties s'appliquent à chaque établissement ?</h2>
          <Reponse>
            Chaque établissement relève d'un mécanisme précis : le FGDR pour les dépôts et les titres, le FGAP
            pour l'assurance-vie, chacun avec son plafond, son délai et ses exclusions. Le plafond s'apprécie par
            client et par établissement (ou par assureur). Six points à vérifier d'abord pour savoir lequel
            s'applique à chaque somme.
          </Reponse>

          <h3>1. Quel est l'établissement qui détient chaque somme, et où est son siège ?</h3>
          <p>
            Dressez la liste de vos comptes, contrats et portefeuilles avec, pour chacun, le nom de la banque,
            de l'assureur ou du courtier. Une banque ou un assureur dont le siège est dans un autre pays de
            l'Union européenne relève en principe du système de garantie de son pays d'origine.{" "}
            {/* À VÉRIFIER : courtier étranger, garantie du pays du siège, contrat par contrat. */}
            Pour un courtier étranger, la garantie dépend aussi du pays du siège : elle se vérifie contrat par
            contrat. Selon le FGAP, les assureurs dont le siège est dans un autre État de l'UE ne sont pas
            couverts par ce fonds. Sur ce point, voir aussi{" "}
            <a href="/guide/assurance-vie-luxembourgeoise">l'assurance-vie luxembourgeoise</a>.
          </p>

          <h3>2. Les dépôts : le plafond de {euros(V.depotsPlafond)} est-il respecté, banque par banque ?</h3>
          <p>
            Le FGDR garantit les dépôts jusqu'à {euros(V.depotsPlafond)} par client et par établissement
            : comptes courants, livrets (Livret A, LDDS, LEP), comptes à terme, CEL, PEL. Tous vos comptes dans un
            même établissement s'additionnent. L'assurance-vie n'en fait pas partie. Le détail figure dans notre
            guide sur la{" "}
            <a href="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite">garantie des dépôts</a>.
          </p>

          <h3>3. Comptes joints et dépôts temporaires : lesquels s'appliquent ?</h3>
          <p>
            Sur un compte joint, les dépôts sont répartis à parts égales entre cotitulaires, sauf clause
            contraire, et la part de chacun s'ajoute à ses dépôts personnels. Les sommes reçues moins de{" "}
            {V.depotsTemporairesMois} mois avant la défaillance (vente d'un logement, héritage, capital de
            retraite, indemnité de rupture de contrat de travail) bénéficient d'un plafond relevé du montant de
            l'opération, jusqu'à {euros(V.depotsTemporairesMax)} supplémentaires par événement. Ce relèvement est
            limité dans le temps : il ne remplace pas une répartition réfléchie.
          </p>

          <h3>4. Les titres : à quel plafond, et que devient le compte espèces ?</h3>
          <p>
            Pour les titres (actions, obligations, parts de fonds détenus sur un PEA ou un compte-titres), la
            garantie des titres du FGDR joue jusqu'à {euros(V.titresPlafond)} par client et par établissement, si
            l'établissement ne peut plus les restituer. Vous restez propriétaire des titres, qui ne figurent pas au
            bilan de l'établissement, selon l'AMF. Les espèces du compte-titres sont garanties jusqu'à{" "}
            {euros(V.titresEspecesEntrepriseInvestissement)} chez une entreprise d'investissement ; chez une
            banque, elles comptent dans le plafond des dépôts. {/* À VÉRIFIER : PEA-PME et PER compte-titres, même logique que le PEA, non confirmée nommément par les sources lues. */}
            Pour un PEA-PME ou un PER investi en compte-titres, le même raisonnement peut s'appliquer ; il se
            vérifie auprès de l'établissement. Voir la{" "}
            <a href="/guide/garantie-des-titres-pea-compte-titres-faillite-courtier">garantie des titres</a> et{" "}
            <a href="/guide/pea-banque-ou-courtier">PEA : banque ou courtier</a>.
          </p>

          <h3>5. L'assurance-vie : quel plafond par assureur ?</h3>
          <p>
            Le FGAP intervient jusqu'à {euros(V.fgapPlafond)} par personne et par assureur défaillant, tous contrats
            confondus, selon son site consulté en décembre 2026. Ce plafond est relevé à {euros(V.fgapPlafondRentes)} pour
            certaines rentes d'incapacité, d'invalidité et de décès seulement : il ne vaut pas pour l'ensemble des
            contrats. L'indemnisation se calcule sur la valeur de rachat. {/* À VÉRIFIER : couverture du PER assurantiel par le FGAP, non confirmée par la FAQ du FGAP. */}
            Pour un PER assurantiel, la couverture n'est pas confirmée par les sources consultées : renseignez-vous
            auprès de l'assureur. Voir la{" "}
            <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">garantie de l'assurance-vie</a> et{" "}
            <a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">répartir sur plusieurs contrats</a>.
          </p>

          <h3>6. Quels délais d'indemnisation faut-il connaître ?</h3>
          <p>
            Selon les sites officiels consultés en décembre 2026 : {V.depotsDelaiJoursOuvrables} jours ouvrables
            pour les dépôts, {V.titresDelaiMois} mois pour les titres, {V.fgapDelaiMois} mois pour le FGAP, qui
            verse au liquidateur après réception de sa demande. Ce sont des délais maximaux annoncés. Ils supposent
            que la procédure ait été déclenchée par les autorités, ce qui laisse une période d'indisponibilité à
            anticiper dans votre trésorerie.
          </p>

          <h2 id="tableau">Que devient mon argent si ma banque, mon assureur ou mon courtier est défaillant ?</h2>
          <Reponse>
            Cela dépend du type de somme : dépôts, titres ou assurance-vie n'ont ni le même organisme, ni le même
            plafond, ni le même délai. Le tableau ci-dessous les rassemble selon les sites du FGDR et du FGAP
            consultés en décembre 2026. Un plafond dépassé n'est pas indemnisé, et une baisse de marché ne l'est
            jamais.
          </Reponse>
          <Tableau
            colonnes={["Situation", "Plafond", "Organisme", "Délai", "Ce qui n'est pas couvert"]}
            lignes={lignesRecap}
            legende={`Garanties selon les sites du FGDR et du FGAP consultés en décembre 2026 (règles connues au ${V.maj}).`}
          />

          <h2 id="limites">Quels risques les garanties ne couvrent-elles pas ?</h2>
          <Reponse>
            Les garanties ne jouent qu'en cas de défaillance d'un établissement. Elles ne couvrent ni la baisse des
            marchés, ni l'inflation, ni un changement fiscal, ni le blocage d'un contrat ou d'un support. Ces
            risques-là se gèrent par la répartition, l'horizon et la liquidité, sans jamais disparaître.
          </Reponse>

          <h3>7. Quelles pertes ne sont jamais garanties ?</h3>
          <p>
            Une garantie de dépôts ou de titres couvre la restitution des sommes, pas leur valeur de marché. Sur une
            assurance-vie, le capital du fonds en euros est garanti par l'assureur, alors que sur les unités de
            compte, seul le nombre de parts l'est : la valeur peut baisser. Les UC pesaient{" "}
            {pct(V.ucPartProvisions2025)} des provisions mathématiques fin 2025, selon France Assureurs. Pour
            comprendre où se loge le risque, voir{" "}
            <a href="/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque">fonds en euros ou unités de compte</a>.
          </p>

          <h3>8. Mon argent est-il disponible quand j'en aurai besoin ?</h3>
          <p>
            Disponibilité et protection sont deux sujets distincts. Un PER est en principe bloqué jusqu'à la retraite,
            des parts de SCPI ne se revendent pas à volonté, et une assurance-vie peut voir ses rachats encadrés dans
            des circonstances exceptionnelles. {/* À VÉRIFIER : durée exacte du blocage prévu par la loi Sapin 2 (CMF L. 631-2-1), non confirmée en source primaire ; « aucune décision à ce jour » issu d'une source secondaire. */}
            Une loi de 2016 permet en effet de limiter temporairement les rachats en cas de menace grave pour le
            système financier, pour une durée limitée et renouvelable, avec recours possible devant le Conseil
            d'État ; à notre connaissance, aucune décision de ce type n'a été prise depuis. Voir{" "}
            <a href="/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie">ce qui peut changer, ce qui protège</a>.
          </p>

          <h3>9. Quel effet l'inflation a-t-elle sur le pouvoir d'achat ?</h3>
          <p>
            Selon l'INSEE, l'inflation a été de {pct(V.inflation[2025])} en moyenne en 2025 (après {pct(V.inflation[2024])} en
            2024), puis de {pct(V.inflation.octobre2026)} sur un an en octobre 2026 et de{" "}
            {pct(V.inflation.novembre2026Provisoire)} sur un an en novembre 2026 (résultat provisoire). Le Livret A
            rémunère {pct(V.livretATaux)} jusqu'au 31 janvier 2027, et le rendement moyen des fonds en euros 2025
            est de {pct(V.fondsEurosRendement2025)} selon l'ACPR, net de frais de gestion et avant impôts : un
            constat passé, pas un taux futur. Comparés à une inflation de {pct(V.inflation.novembre2026Provisoire)}, ces taux
            laissent apparaître un rendement réel négatif sur un an pour le Livret A. Détails dans le guide{" "}
            <a href="/guide/proteger-son-epargne-de-l-inflation">protéger son épargne de l'inflation</a>.
          </p>

          <h3>10. Quelle fiscalité s'applique, et peut-elle changer ?</h3>
          <p>
            Les prélèvements sociaux sont de {pct(PS.assuranceVie)} sur les gains d'assurance-vie et de{" "}
            {pct(PS.cto)} sur la plupart des autres revenus du capital. Les règles fiscales peuvent être modifiées
            par une loi de finances, en principe pour l'avenir. Pour le projet de loi de finances pour 2027,{" "}
            {V.plf2027Statut} : nous ne présumons pas de son contenu final. Voir la{" "}
            <a href="/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea">fiscalité par enveloppe</a>
            {" "}et, pour le contexte, les{" "}
            <a href="/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie">risques fiscaux et réglementaires</a>.
          </p>

          <h2 id="structure">Clause bénéficiaire et concentration : que vérifier ?</h2>
          <Reponse>
            Deux vérifications portent sur la structure de l'épargne : la clause bénéficiaire, qui désigne qui reçoit
            le capital d'une assurance-vie au décès, et la concentration, c'est-à-dire la part de votre épargne
            placée sur un même établissement, support ou marché. Ni l'une ni l'autre n'est couverte par une garantie
            publique.
          </Reponse>

          <h3>11. Ma clause bénéficiaire est-elle à jour ?</h3>
          <p>
            La clause désigne le ou les bénéficiaires du capital en cas de décès. Elle se relit après un mariage,
            une naissance, un divorce ou un décès. Une clause obsolète ne relève d'aucune garantie : seule sa mise à
            jour la corrige. Le plafond du FGAP s'apprécie par personne, y compris côté bénéficiaire. Voir{" "}
            <a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">comment rédiger sa clause bénéficiaire</a>.
          </p>

          <h3>12. Mon épargne est-elle concentrée ?</h3>
          <p>
            Regardez la répartition par établissement, par assureur, par type de support et par marché. Plusieurs
            établissements distincts offrent plusieurs plafonds de garantie, sans réduire les risques de marché ni
            d'inflation. Chaque contrat supplémentaire a aussi ses frais, sa fiscalité et son suivi. Voir{" "}
            <a href="/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition">
              diversifier son épargne : combien de contrats, quelle répartition
            </a>
            . Le tableau suivant illustre l'effet sur les plafonds.
          </p>

          <h2 id="exemple">Exemple chiffré : un même patrimoine réparti de trois façons</h2>
          <Reponse>
            Pour un patrimoine de {euros(EX.patrimoine)} placé uniquement en dépôts bancaires, la part couverte
            par le FGDR varie de {euros(somme(scenarios[0][1]) - nonCouvert(scenarios[0][1]))} à{" "}
            {euros(somme(scenarios[2][1]) - nonCouvert(scenarios[2][1]))} selon qu'il est réparti sur un, deux
            ou trois établissements, dépôts seuls, sans dépôt temporaire. Illustration du principe « un plafond par établissement », pas une recommandation.
          </Reponse>
          <Tableau
            colonnes={["Répartition", "Soldes par établissement", "Part couverte", "Part au-delà du plafond"]}
            lignes={lignesExemple}
            legende="Illustration fictive : dépôts seuls, comptes individuels, établissements distincts, aucun dépôt temporaire."
          />
          <p>
            Hypothèses : plafond de {euros(V.depotsPlafond)} par client et par établissement, appliqué à chaque
            solde ; calcul : part couverte = somme des soldes, plafonnés chacun à {euros(V.depotsPlafond)} ; part
            non couverte = patrimoine moins part couverte. Des établissements appartenant à un même groupe peuvent
            ne former qu'une seule entité agréée : cela se vérifie. Ce calcul ne tient compte ni des frais, ni de la
            fiscalité, ni de l'inflation, ni des dépôts temporaires, et ne dit pas quelle répartition convient.
          </p>

          <h2 id="non-dit">Ce que cette liste ne dit pas</h2>
          <ul>
            <li>Elle ne prédit aucune défaillance : ces événements sont rares et encadrés, sans qu'on puisse en exclure.</li>
            <li>Elle ne tient pas compte de votre situation, de vos objectifs, ni de votre tolérance au risque.</li>
            <li>Elle ne dit pas quelle répartition ou quel établissement choisir : aucune recommandation de produit.</li>
            <li>Elle ne remplace ni les sites officiels du FGDR et du FGAP, ni votre contrat, ni un professionnel agréé.</li>
            <li>Elle n'a pas de date d'entrée en vigueur des montants : les sites officiels n'en affichent pas, d'où la mention « consultés en décembre 2026 ».</li>
            <li>Elle ne présume pas du contenu des futures lois de finances ni de l'inflation à venir.</li>
          </ul>
          <ARetenir
            points={[
              "Un plafond de garantie s'applique par établissement, jamais « par patrimoine ».",
              "Dépôts, titres et assurance-vie relèvent de mécanismes distincts, aux plafonds et délais différents.",
              "Aucune garantie ne couvre une baisse de marché ni l'inflation.",
              "Les règles changent : vérifier sur les sites officiels avant toute décision.",
            ]}
          />

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Cette check-list sert à savoir qui détient quoi, sous quelle garantie, dans quelles limites et avec quels
            délais. Elle montre aussi que la protection contre la défaillance d'un établissement, celle qui est
            encadrée par des fonds de garantie, n'est qu'une partie du sujet : liquidité, inflation, fiscalité et
            marchés pèsent souvent davantage sur la valeur de l'épargne. Pour situer ces points dans votre démarche
            de retraite, vous pouvez tester vos hypothèses dans le <a href="/simulateur-retraite">simulateur de retraite</a>{" "}
            ou, si vous le souhaitez, en discuter lors du <a href="/bilan-retraite">bilan retraite de 15 minutes</a>.
            En cas de krach proche du départ, voir aussi{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">krach avant la retraite : que faire</a>, et{" "}
            <a href="/guide/securiser-son-capital-avant-la-retraite-glissement-progressif">le glissement progressif</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/proteger-son-epargne", "Protéger son épargne : le hub"],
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
      <CtaBanner title="Faire le point sur la protection de votre épargne : un point de départ pour votre bilan retraite." />
    </>
  );
}
