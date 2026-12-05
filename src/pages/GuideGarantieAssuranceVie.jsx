import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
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
import { V7_PROTEGER as V7, euros, pct } from "../components/hypotheses.js";
import { FAQ } from "../lib/proteger-faq/av.js";

// ---- Paramètres et calculs (aucun chiffre en dur : tout vient de hypotheses.js) ----
const PLAFOND = V7.fgapPlafond;
const PLAFOND_RENTES = V7.fgapPlafondRentes;
const DELAI = V7.fgapDelaiMois;
const PATRIMOINE = V7.exempleDiversification.patrimoine;
const [PART_A, PART_B] = V7.exempleDiversification.deuxBanques;

// Montant couvert par le FGAP pour une personne ayant `montant` chez un même assureur (fonction pure).
const couvert = (montant) => Math.min(montant, PLAFOND);
const horsPlafond = (montant) => Math.max(montant - PLAFOND, 0);

const unAssureur = { couvert: couvert(PATRIMOINE), reste: horsPlafond(PATRIMOINE) };
const deuxAssureurs = {
  couvert: couvert(PART_A) + couvert(PART_B),
  reste: horsPlafond(PART_A) + horsPlafond(PART_B),
};
// Contrat à deux souscripteurs, valeur répartie à parts égales entre les deux personnes (hypothèse d'illustration).
const demi = PATRIMOINE / 2;
const deuxSouscripteurs = { couvert: 2 * couvert(demi), reste: 2 * horsPlafond(demi) };
const plafondCouple = 2 * PLAFOND;
const partCouverte = (c) => (c / PATRIMOINE) * 100;
const arrondi = (n) => Math.round(n * 10) / 10;

const sources = [
  V7.sources.fgapAccueil,
  V7.sources.fgapFaq,
  V7.sources.spAv,
  V7.sources.franceAssureurs,
  V7.sources.legifrance,
];

export default function GuideGarantieAssuranceVie() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide · Protéger son épargne · Assurance-vie</span>
          <h1>Assurance-vie : que se passe-t-il si l'assureur fait faillite ? (FGAP)</h1>
          <p className="sub">
            Publié le {V7.maj} · mis à jour le {V7.maj}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            en assurance-vie, le débiteur est l'assureur. S'il ne peut plus payer, le fonds de garantie des
            assurances de personnes (FGAP) intervient, selon son site consulté en décembre 2026, dans la limite de{" "}
            {euros(PLAFOND)} par personne et par assureur, tous contrats confondus. Pour {euros(PATRIMOINE)}{" "}
            détenus chez un seul assureur, {euros(unAssureur.couvert)} entrent dans ce plafond ; répartis à parts
            égales chez deux assureurs, {euros(deuxAssureurs.couvert)}. La baisse de valeur des unités de compte
            n'est jamais couverte. Les défaillances d'assureurs sont rares et encadrées, sans être impossibles.
          </EnBref>

          <p>
            Une personne de 58 ans possède une assurance-vie qui représente l'essentiel de son épargne. Elle lit
            qu'une banque ou un assureur a connu des difficultés dans un autre pays et se demande ce qui
            arriverait à son contrat. Cette page répond à cette question de façon factuelle : qui doit payer, ce que
            couvre le FGAP, comment se déroule une indemnisation, et ce qui reste hors garantie. Pour une vue d'ensemble
            des protections de l'épargne, consultez le hub{" "}
            <a href="/proteger-son-epargne">protéger son épargne</a> ; pour les risques propres au contrat, voir{" "}
            <a href="/guide/risques-assurance-vie">les risques de l'assurance-vie</a>.
          </p>

          <Sommaire
            items={[
              ["debiteur", "Qui doit payer mon assurance-vie : la banque ou l'assureur ?"],
              ["fgap", "Que couvre le FGAP, et jusqu'à quel montant ?"],
              ["exemple", "Un exemple chiffré : un ou deux assureurs"],
              ["couple", "Et pour un contrat à deux souscripteurs ?"],
              ["procedure", "Comment se déroule l'indemnisation : valeur de rachat et délai"],
              ["europe", "Et si l'assureur est européen, hors de France ?"],
              ["actifs", "Les actifs de l'assureur sont-ils protégés ?"],
              ["uc", "Les unités de compte sont-elles garanties ?"],
              ["sure", "Mon assurance-vie est-elle sûre ?"],
              ["tableau", "Tableau : ce qui est couvert, ce qui ne l'est pas"],
              ["pour-qui", "Pour qui ces mécanismes comptent le plus"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
            ]}
          />

          <h2 id="debiteur">Qui doit payer mon assurance-vie : la banque ou l'assureur ?</h2>
          <Reponse>
            C'est l'assureur, même si le contrat a été souscrit auprès d'une banque ou d'un courtier. La banque ou
            l'intermédiaire distribue le contrat, mais ne le doit pas. Si la banque tombe, le contrat reste
            inchangé, selon le FGDR ; seule la situation de l'assureur, contrôlé par l'ACPR, détermine ce que vous
            pouvez récupérer.
          </Reponse>
          <Definition terme="Débiteur">
            personne qui doit payer une somme à une autre. Pour une assurance-vie, l'assureur s'engage à verser la
            valeur du contrat au souscripteur (rachat) ou au bénéficiaire (décès).
          </Definition>
          <p>
            Cette distinction compte, car la protection n'est pas la même. Les comptes bancaires relèvent de la
            garantie des dépôts du FGDR, détaillée dans le guide sur la{" "}
            <a href="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite">garantie des dépôts</a>. L'assurance-vie
            relève, elle, de la garantie des assurances de personnes (FGAP). Selon le FGDR, l'assurance-vie et la
            capitalisation ne sont pas couvertes par la garantie des dépôts.
          </p>

          <h2 id="fgap">Que couvre le FGAP, et jusqu'à quel montant ?</h2>
          <Reponse>
            Le FGAP indemnise les assurés d'un assureur défaillant dans la limite de {euros(PLAFOND)} par personne
            et par assureur, tous contrats confondus, selon son site consulté en décembre 2026. Il couvre
            notamment l'assurance-vie et la capitalisation. Au-delà du plafond, la somme n'est pas indemnisée par le
            fonds.
          </Reponse>
          <p>
            Trois précisions utiles. D'abord, le plafond s'apprécie par personne et par assureur, pas par contrat :
            deux contrats chez le même assureur s'additionnent. Ensuite, un plafond plus élevé de{" "}
            {euros(PLAFOND_RENTES)} existe, mais il ne vise que certaines rentes d'incapacité ou d'invalidité et
            certaines rentes issues de contrats décès : il ne concerne pas une assurance-vie classique. Enfin, ces
            montants n'affichent pas de date d'entrée en vigueur sur le site du FGAP ; nous indiquons donc la
            date de consultation.
          </p>
          {/* À VÉRIFIER : le FGAP couvre-t-il un PER assurantiel ? Non mentionné dans la FAQ lue, ne pas affirmer. */}
          <Tableau
            legende="Plafonds du FGAP, selon le site du FGAP consulté en décembre 2026"
            colonnes={["Situation", "Plafond", "Remarque"]}
            lignes={[
              ["Assurance-vie ou capitalisation, une personne", `${euros(PLAFOND)}`, "Par assureur défaillant, tous contrats confondus"],
              ["Contrat à deux souscripteurs", `Jusqu'à ${euros(plafondCouple)} au total`, `${euros(PLAFOND)} par personne`],
              ["Certaines rentes d'incapacité, d'invalidité ou de contrats décès", `${euros(PLAFOND_RENTES)}`, "Ne s'applique pas à l'assurance-vie classique"],
            ]}
          />

          <h2 id="exemple">Un exemple chiffré : que couvre le FGAP avec un ou deux assureurs ?</h2>
          <Reponse>
            Pour {euros(PATRIMOINE)} chez un seul assureur, {euros(unAssureur.couvert)} entrent dans le plafond du
            FGAP et {euros(unAssureur.reste)} le dépassent. Répartis à parts égales chez deux assureurs, {euros(deuxAssureurs.couvert)}
            {" "}entrent dans les plafonds. Le calcul est simple, mais il ne dit rien de ce qui serait récupéré au-delà.
          </Reponse>
          <p>
            <strong>Exemple illustratif, sans lien avec un cas réel.</strong> Hypothèses : une personne seule, des
            valeurs de rachat égales à {euros(PATRIMOINE)} au total, un plafond de {euros(PLAFOND)} par assureur
            (site du FGAP consulté en décembre 2026), et le cas où chacun des assureurs serait défaillant, ce qui est
            une hypothèse d'école et non une prévision. Montant couvert = plus petit montant entre la valeur chez l'assureur
            et le plafond.
          </p>
          <Tableau
            legende={`Montant entrant dans le plafond du FGAP pour ${euros(PATRIMOINE)} d'assurance-vie`}
            colonnes={["Répartition", "Montant entrant dans le plafond", "Part du patrimoine", "Au-delà du plafond"]}
            lignes={[
              [`Un assureur : ${euros(PATRIMOINE)}`, euros(unAssureur.couvert), pct(arrondi(partCouverte(unAssureur.couvert))), euros(unAssureur.reste)],
              [`Deux assureurs : ${euros(PART_A)} et ${euros(PART_B)}`, euros(deuxAssureurs.couvert), pct(arrondi(partCouverte(deuxAssureurs.couvert))), euros(deuxAssureurs.reste)],
            ]}
          />
          <p>
            Ce que le tableau ne dit pas : la partie au-delà du plafond n'est pas forcément perdue. Elle dépend de
            la procédure de liquidation et des actifs de l'assureur (voir plus bas). Il ne dit pas non plus
            qu'il faille répartir : plusieurs contrats chez des assureurs différents peuvent compliquer la
            gestion, la fiscalité ou la transmission. Le guide sur{" "}
            <a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">la garantie et la répartition sur plusieurs contrats</a>{" "}
            et celui sur{" "}
            <a href="/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition">la diversification de l'épargne</a>{" "}
            détaillent ces arbitrages.
          </p>

          <h2 id="couple">Et pour un contrat à deux souscripteurs ?</h2>
          <Reponse>
            Le plafond du FGAP s'apprécie par personne. Selon le FGAP, un contrat à deux souscripteurs peut donc
            être couvert jusqu'à {euros(plafondCouple)}, soit {euros(PLAFOND)} pour chacun. Cela suppose que chacun n'ait pas
            déjà d'autres contrats chez le même assureur, car tous les contrats d'une même personne s'additionnent.
          </Reponse>
          <p>
            Reprenons l'exemple avec {euros(PATRIMOINE)} sur un contrat commun, réparti à parts égales entre les
            deux personnes à titre d'hypothèse, soit {euros(demi)} chacune. Chaque personne entre dans le plafond
            à hauteur de {euros(couvert(demi))}, donc {euros(deuxSouscripteurs.couvert)} au total, et {euros(deuxSouscripteurs.reste)}
            {" "}dépassent. Si l'une des deux personnes a aussi un contrat personnel chez le même assureur, son
            plafond individuel est déjà partiellement utilisé. La manière dont le fonds répartit les droits
            entre cotitulaires se vérifie auprès du FGAP.
          </p>

          <h2 id="procedure">Comment se déroule l'indemnisation : valeur de rachat et délai de {DELAI} mois ?</h2>
          <Reponse>
            Le FGAP calcule l'indemnité sur la valeur de rachat du contrat au jour où il cesse, pour les fonds en euros
            comme pour les unités de compte. Selon sa FAQ, il verse les sommes au liquidateur sous {DELAI} mois après la
            demande de celui-ci. Les assurés sont ensuite payés par le liquidateur.
          </Reponse>
          <p>
            Le déclenchement n'est pas automatique. L'ACPR, l'autorité de contrôle, décide de saisir le FGAP après
            consultation, puis le liquidateur désigné dépose la demande. Le délai de {DELAI} mois court donc à partir de
            cette demande, pas de la date de défaillance. En pratique, plusieurs étapes précèdent le paiement, et le calendrier
            exact dépend de la procédure. Les autorités peuvent aussi privilégier d'autres solutions que la liquidation, comme
            le transfert du portefeuille de contrats à un autre assureur, sans qu'il soit possible de préjuger du cas
            d'espèce.
          </p>
          {/* À VÉRIFIER : rôle exact de l'ACPR (résolution, transfert de portefeuille, liquidation, C. assur. L. 326-1 s.) non confirmé en source primaire ; décrit à grands traits. */}

          <h2 id="europe">Et si l'assureur est européen, hors de France ? (contrats luxembourgeois)</h2>
          <Reponse>
            Selon le FGAP, les assureurs dont le siège est dans un autre pays de l'Union européenne ne relèvent pas de
            sa garantie, même s'ils vendent en France. C'est le cas d'un assureur luxembourgeois. Les contrats sont alors
            protégés par un autre dispositif, propre à ce pays, qui mérite d'être lu contrat par contrat.
          </Reponse>
          <p>
            À l'inverse, les assureurs agréés en France relèvent du FGAP, y compris pour leur activité dans d'autres pays
            de l'Union européenne. Les contrats luxembourgeois reposent sur un mécanisme dit « de sécurité » : les actifs qui
            représentent les contrats sont placés chez un dépositaire (une banque) sous le contrôle du superviseur
            local. Ce mécanisme est décrit de manière générale par les distributeurs ; nous ne le détaillons pas ici
            faute de texte officiel consulté. Le guide sur{" "}
            <a href="/guide/assurance-vie-luxembourgeoise">l'assurance-vie luxembourgeoise</a> présente ses
            caractéristiques et ses limites.
          </p>
          {/* À VÉRIFIER : triangle de sécurité luxembourgeois décrit sans superprivilège (sources commerciales seulement, divergence sur son application aux fonds euros). */}

          <h2 id="actifs">Les actifs de l'assureur sont-ils protégés en cas de difficulté ?</h2>
          <Reponse>
            Le Code des assurances prévoit que les engagements envers les assurés sont représentés par des actifs
            identifiés, sur lesquels les assurés bénéficient d'un rang prioritaire. Cette protection s'ajoute au FGAP, ne le
            remplace pas, et son effet dépend de la valeur de ces actifs au moment de la procédure.
          </Reponse>
          <p>
            Autrement dit, un assureur doit détenir des actifs en face de ses engagements, et ces actifs sont affectés au
            paiement des assurés avant d'autres créanciers. Cette description est volontairement générale : les règles de
            cantonnement et de rang des créanciers sont précises et techniques, et leur application dépend de chaque
            situation. Pour le texte, consultez{" "}
            <a href={V7.sources.legifrance.url} target="_blank" rel="noopener noreferrer">Légifrance</a> (Code des assurances) et la FAQ du{" "}
            <a href={V7.sources.fgapFaq.url} target="_blank" rel="noopener noreferrer">FGAP</a>.
          </p>
          {/* À VÉRIFIER : cantonnement / privilège des assurés (C. assur. L. 327-2 s.), texte Légifrance non lu (403). Formulation volontairement générale. */}

          <h2 id="uc">Les unités de compte sont-elles garanties en cas de faillite de l'assureur ?</h2>
          <Reponse>
            La garantie du FGAP s'applique à la valeur de rachat, que le contrat soit en fonds euros ou en unités
            de compte, dans la limite du plafond. En revanche, la baisse de valeur des supports en unités de compte,
            liée aux marchés, n'est jamais garantie : elle existe même si l'assureur va bien.
          </Reponse>
          <p>
            Il faut séparer deux risques. Le risque de l'assureur concerne sa capacité à payer. Le risque de marché
            concerne la valeur des supports, qui peut baisser sans qu'aucun assureur soit en cause. Sur un fonds en euros, le
            capital est garanti par l'assureur ; sur une unité de compte, seul le nombre de parts est conservé, et la
            valeur de la part peut baisser, selon Service-Public. La part des unités de compte dans les provisions des
            assureurs représentait {pct(V7.ucPartProvisions2025)} fin 2025, selon France Assureurs. Pour comparer les deux
            supports, voir le guide{" "}
            <a href="/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque">fonds en euros ou unités de compte : où est le risque ?</a>
          </p>

          <h2 id="sure">Mon assurance-vie est-elle sûre ?</h2>
          <Reponse>
            Elle repose sur plusieurs protections (contrôle de l'ACPR, actifs affectés aux engagements, FGAP), mais aucune
            n'est absolue. Le risque principal pour l'épargnant est rarement la faillite de l'assureur : il tient plus
            souvent à la baisse des marchés, à l'inflation ou aux frais. Chaque risque se comprend séparément.
          </Reponse>
          <p>
            Les défaillances d'assureurs-vie sont rares et encadrées. Cela ne veut pas dire qu'elles soient impossibles, ni
            qu'une garantie plafonnée suffise pour tous les montants. Les pistes habituelles sont de connaître le plafond, de
            savoir quel assureur est le débiteur de chaque contrat, et de décider, selon votre situation, s'il y a lieu
            d'avoir plusieurs assureurs. Elles n'ont rien d'urgent : le sujet est un point de vigilance, pas une raison d'agir
            dans la précipitation. La{" "}
            <a href="/guide/mon-epargne-est-elle-protegee-checklist">check-list « mon épargne est-elle protégée ? »</a>{" "}
            en fait un point parmi douze.
          </p>

          <h2 id="tableau">Tableau : ce qui est couvert, ce qui ne l'est pas</h2>
          <Reponse>
            Le FGAP couvre la valeur de rachat d'un contrat d'assurance de personnes dans la limite du plafond, si l'assureur
            est agréé en France. Il ne couvre ni la baisse de valeur des unités de compte, ni les assureurs de siège européen hors
            de France, ni la part qui dépasse le plafond.
          </Reponse>
          <Tableau
            colonnes={["Élément", "Couvert par le FGAP ?", "Précision"]}
            lignes={[
              ["Valeur de rachat d'un fonds en euros", "Oui, dans la limite du plafond", `${euros(PLAFOND)} par personne et par assureur`],
              ["Valeur de rachat des unités de compte à la date où le contrat cesse", "Oui, dans la limite du plafond", "Valeur à ce jour, après la baisse éventuelle"],
              ["Baisse de valeur des unités de compte liée aux marchés", "Non", "Risque de perte en capital, présent même si l'assureur est solide"],
              ["Part au-delà du plafond", "Non, par le FGAP", "Dépend de la procédure de liquidation et des actifs de l'assureur"],
              ["Assureur dont le siège est dans un autre pays de l'Union européenne (dont le Luxembourg)", "Non", "Mécanisme de protection du pays du siège"],
              ["Contrat souscrit via une banque", "Oui, si l'assureur relève du FGAP", "La banque n'est pas le débiteur"],
              ["PER assurantiel", "À examiner contrat par contrat", "Non mentionné dans la FAQ du FGAP lue en décembre 2026"],
            ]}
          />
          <ARetenir
            points={[
              "En assurance-vie, le débiteur est l'assureur, pas la banque qui a distribué le contrat.",
              `Selon le site du FGAP consulté en décembre 2026 : ${euros(PLAFOND)} par personne et par assureur, tous contrats confondus ; ${euros(PLAFOND_RENTES)} ne vise que certaines rentes.`,
              `Dans l'exemple, ${euros(PATRIMOINE)} chez un assureur : ${euros(unAssureur.couvert)} dans le plafond ; chez deux assureurs à parts égales : ${euros(deuxAssureurs.couvert)}.`,
              `Indemnisation sur la valeur de rachat, versée au liquidateur sous ${DELAI} mois après sa demande.`,
              "La baisse de valeur des unités de compte n'est jamais garantie, ni par l'assureur ni par le FGAP.",
              "Les assureurs de siège européen hors de France ne relèvent pas du FGAP.",
            ]}
          />

          <h2 id="pour-qui">Pour qui ces mécanismes comptent-ils le plus ?</h2>
          <p>
            Ces règles pèsent davantage quand une grande part de l'épargne est concentrée chez un seul assureur. Le bloc
            ci-dessous décrit des situations où le sujet mérite d'être regardé de plus près et d'autres où il est secondaire.
          </p>
          <PourQui
            pour={[
              "Une personne dont l'assurance-vie dépasse nettement le plafond du FGAP chez un même assureur.",
              "Un couple qui souhaite savoir comment le plafond s'apprécie pour un contrat à deux.",
              "Un épargnant qui détient un contrat auprès d'un assureur de siège européen hors de France et veut en comprendre le mécanisme.",
            ]}
            pasPour={[
              "Une personne dont les contrats restent sous le plafond chez chaque assureur : la question du dépassement se pose moins.",
              "Quelqu'un qui cherche une garantie contre la baisse des marchés : le FGAP ne la fournit pas.",
              "Une personne qui voudrait changer de contrat par crainte : les défaillances sont rares, et un arbitrage mérite d'être pesé (frais, fiscalité, antériorité).",
            ]}
          />

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            En assurance-vie, la solidité de l'assureur compte plus que celle de la banque qui a distribué le contrat. Plusieurs
            protections coexistent : le contrôle de l'ACPR, des actifs affectés aux engagements et le FGAP, plafonné. Ce
            plafond se lit par personne et par assureur. Il ne protège pas de la baisse des marchés, et il ne s'applique pas aux
            assureurs de siège européen hors de France. Connaître ces limites suffit déjà à se situer ; une éventuelle
            répartition entre assureurs reste un choix personnel, à peser avec ses coûts. La garantie des comptes bancaires, celle
            des titres, et les règles fiscales à venir sont traitées dans les guides{" "}
            <a href="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite">garantie des dépôts</a>,{" "}
            <a href="/guide/garantie-des-titres-pea-compte-titres-faillite-courtier">garantie des titres</a> et{" "}
            <a href="/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie">risques fiscaux et réglementaires</a>.
          </p>
          <p>
            Pour replacer ce point dans une stratégie de retraite, voir le{" "}
            <a href="/retraite-par-capitalisation">hub de la retraite par capitalisation</a>, le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet</a> et la page{" "}
            <a href="/strategies/assurance-vie-retraite">assurance-vie et retraite</a>. Vous pouvez aussi, si vous le souhaitez,
            en discuter lors du <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/proteger-son-epargne", "Protéger son épargne : le hub"],
              ["/guide/risques-assurance-vie", "Les risques de l'assurance-vie"],
              ["/guide/assurance-vie-garantie-repartir-plusieurs-contrats", "Garantie et répartition sur plusieurs contrats"],
              ["/guide/assurance-vie-luxembourgeoise", "L'assurance-vie luxembourgeoise"],
              ["/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque", "Fonds en euros ou unités de compte : où est le risque ?"],
              ["/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite", "Garantie des dépôts : 100 000 € par banque"],
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
            ]}
          />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de votre
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont des illustrations
              pédagogiques sur hypothèses affichées, sans lien avec un cas réel ; ils ne préjugent pas des résultats futurs.
              Les montants de garantie sont ceux affichés sur le site du FGAP consulté en décembre 2026. Tout placement
              comporte un risque, notamment de perte en capital pour les unités de compte. Les règles citées sont celles connues
              au {V7.maj} et susceptibles d'évoluer.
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
