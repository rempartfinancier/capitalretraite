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
          <span className="eyebrow">Protéger son épargne</span>
          <h1>Assurance-vie : que se passe-t-il si l'assureur fait faillite ? (FGAP)</h1>
          <p className="sub">
            Publié le {V7.maj} · mis à jour le {V7.maj}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            si votre assureur ne peut plus payer, le fonds de garantie des assurances de personnes (FGAP)
            intervient dans la limite de {euros(PLAFOND)} par personne et par assureur, tous contrats confondus
            (site du FGAP consulté en décembre 2026). Pour {euros(PATRIMOINE)} détenus chez un seul
            assureur, {euros(unAssureur.couvert)} entrent dans ce plafond ; répartis à parts égales chez deux
            assureurs, {euros(deuxAssureurs.couvert)}. La baisse de valeur des unités de compte n'est jamais
            couverte. Les défaillances d'assureurs sont rares et encadrées, sans être impossibles.
          </EnBref>

          <p>
            Vous avez 58 ans, presque toute votre épargne est sur une assurance-vie, et vous lisez qu'un assureur a
            connu des difficultés dans un autre pays. Que deviendrait votre contrat ? Il faut savoir qui vous doit
            l'argent, jusqu'où va la garantie et ce qu'elle laisse de côté. Pour les autres protections (comptes
            bancaires, titres), voyez nos guides pour{" "}
            <a href="/proteger-son-epargne">protéger son épargne</a> ; pour les frais, les marchés et l'inflation,{" "}
            <a href="/guide/risques-assurance-vie">les risques de l'assurance-vie</a>.
          </p>

          <Sommaire
            items={[
              ["debiteur", "Qui doit payer mon assurance-vie : la banque ou l'assureur ?"],
              ["fgap", "Que couvre le FGAP, et jusqu'à quel montant ?"],
              ["exemple", "Un exemple chiffré : un ou deux assureurs"],
              ["couple", "Contrat à deux souscripteurs : quel plafond ?"],
              ["procedure", "Comment se déroule l'indemnisation : valeur de rachat et délai"],
              ["europe", "Assureur européen hors de France : quelle garantie ?"],
              ["actifs", "Les actifs de l'assureur sont-ils protégés ?"],
              ["uc", "Les unités de compte sont-elles garanties ?"],
              ["sure", "Mon assurance-vie est-elle sûre ?"],
              ["tableau", "Récapitulatif : ce que le FGAP couvre ou non"],
              ["pour-qui", "Pour qui ces mécanismes comptent le plus"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Que faire en pratique ?"],
            ]}
          />

          <h2 id="debiteur">Qui doit payer mon assurance-vie : la banque ou l'assureur ?</h2>
          <Reponse>
            C'est l'assureur, même si vous avez signé dans une banque ou chez un courtier. Eux distribuent le
            contrat, ils ne vous doivent pas l'argent. Si la banque tombe, le contrat reste inchangé, selon le
            FGDR. Ce que vous pouvez récupérer dépend de la situation de l'assureur, contrôlé par l'ACPR.
          </Reponse>
          <Definition terme="Débiteur">
            personne qui doit payer une somme à une autre. Pour une assurance-vie, l'assureur s'engage à verser la
            valeur du contrat au souscripteur (rachat) ou au bénéficiaire (décès).
          </Definition>
          <p>
            La protection change selon le débiteur. Vos comptes bancaires relèvent de la{" "}
            <a href="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite">garantie des dépôts</a> du FGDR.
            L'assurance-vie et la capitalisation n'y ont pas droit, le FGDR le précise lui-même : elles relèvent
            de la garantie des assurances de personnes (FGAP).
          </p>

          <h2 id="fgap">Que couvre le FGAP, et jusqu'à quel montant ?</h2>
          <Reponse>
            Le FGAP indemnise les assurés d'un assureur défaillant dans la limite de {euros(PLAFOND)} par personne
            et par assureur, tous contrats confondus, selon son site consulté en décembre 2026. Il couvre
            notamment l'assurance-vie et la capitalisation. Ce qui dépasse le plafond n'est pas indemnisé par le
            fonds.
          </Reponse>
          <p>
            Deux contrats chez le même assureur s'additionnent : en ouvrir un second au même endroit n'augmente pas
            la garantie. Vous lirez parfois un plafond plus élevé, de {euros(PLAFOND_RENTES)}. Il ne vise que
            certaines rentes d'incapacité ou d'invalidité et certaines rentes issues de contrats décès, et ne
            concerne pas une assurance-vie classique. Le site du FGAP n'affiche pas de date d'entrée en vigueur
            pour ces montants, c'est pourquoi nous indiquons la date à laquelle nous l'avons consulté.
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
            {" "}entrent dans les plafonds. Ce qui dépasse n'est pas forcément perdu, mais n'est pas garanti par le fonds.
          </Reponse>
          <p>
            <strong>Hypothèses :</strong> une personne seule, des valeurs de rachat égales à {euros(PATRIMOINE)} au
            total, un plafond de {euros(PLAFOND)} par assureur, et tous les assureurs défaillants en même temps, ce
            qui est une hypothèse d'école. Le montant couvert est le plus petit des deux : la valeur détenue chez
            l'assureur ou le plafond.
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
            Le sort de la partie au-delà du plafond dépend de la procédure de liquidation et des actifs de l'assureur
            (voir plus bas). Avant de répartir votre épargne, pesez aussi les inconvénients : plusieurs contrats
            chez des assureurs différents peuvent compliquer la gestion, la fiscalité ou la transmission. Pour
            décider, lisez{" "}
            <a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">la garantie et la répartition sur plusieurs contrats</a>{" "}
            et{" "}
            <a href="/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition">la diversification de l'épargne</a>.
          </p>

          <h2 id="couple">Contrat à deux souscripteurs : quel plafond ?</h2>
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
            plafond individuel est déjà partiellement utilisé. Le partage à parts égales est notre hypothèse :
            demandez au FGAP comment il répartit les droits entre cotitulaires.
          </p>

          <h2 id="procedure">Comment se déroule l'indemnisation : valeur de rachat et délai de {DELAI} mois ?</h2>
          <Reponse>
            Le FGAP calcule l'indemnité sur la valeur de rachat du contrat au jour où il cesse, pour les fonds en euros
            comme pour les unités de compte. Selon sa FAQ, il verse les sommes au liquidateur sous {DELAI} mois après la
            demande de celui-ci. Les assurés sont ensuite payés par le liquidateur.
          </Reponse>
          <p>
            Attendez-vous à patienter plus de {DELAI} mois après la défaillance. L'ACPR, l'autorité de contrôle, décide
            d'abord de saisir le FGAP après consultation, puis le liquidateur désigné dépose la demande. Le délai ne
            court qu'à partir de cette demande, et le calendrier exact dépend de la procédure. Les autorités peuvent
            aussi préférer une autre solution que la liquidation, comme le transfert des contrats à un autre assureur.
          </p>
          {/* À VÉRIFIER : rôle exact de l'ACPR (résolution, transfert de portefeuille, liquidation, C. assur. L. 326-1 s.) non confirmé en source primaire ; décrit à grands traits. */}

          <h2 id="europe">Assureur européen hors de France : quelle garantie ? (contrats luxembourgeois)</h2>
          <Reponse>
            Selon le FGAP, les assureurs dont le siège est dans un autre pays de l'Union européenne ne relèvent pas de
            sa garantie, même s'ils vendent en France. C'est le cas d'un assureur luxembourgeois. Les contrats sont alors
            protégés par un autre dispositif, propre à ce pays, à lire contrat par contrat.
          </Reponse>
          <p>
            À l'inverse, les assureurs agréés en France relèvent du FGAP, y compris pour leur activité dans d'autres pays
            de l'Union européenne. Les contrats luxembourgeois reposent sur un mécanisme dit « de sécurité » : les actifs qui
            représentent les contrats sont placés chez un dépositaire (une banque) sous le contrôle du superviseur
            local. Nous nous en tenons à cette description, celle des distributeurs, car nous n'avons pas consulté le
            texte officiel. Le guide sur{" "}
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
            L'assureur doit détenir des actifs en face de ce qu'il vous doit, et ces actifs servent à payer les assurés
            avant d'autres créanciers. Nous restons ici à grands traits : les règles de cantonnement et de rang des
            créanciers sont techniques, et leur application varie d'un dossier à l'autre. Pour le texte, consultez{" "}
            <a href={V7.sources.legifrance.url} target="_blank" rel="noopener noreferrer">Légifrance</a> (Code des assurances) et la FAQ du{" "}
            <a href={V7.sources.fgapFaq.url} target="_blank" rel="noopener noreferrer">FGAP</a>.
          </p>
          {/* À VÉRIFIER : cantonnement / privilège des assurés (C. assur. L. 327-2 s.), texte Légifrance non lu (403). Formulation volontairement générale. */}

          <h2 id="uc">Les unités de compte sont-elles garanties en cas de faillite de l'assureur ?</h2>
          <Reponse>
            Oui pour leur valeur de rachat, dans la limite du plafond, comme pour un fonds en euros. Mais si cette
            valeur a baissé avec les marchés, personne ne compense la perte, ni le FGAP ni l'assureur. Ce risque
            existe même quand l'assureur va bien.
          </Reponse>
          <p>
            Un assureur peut faire faillite alors que vos fonds se portent bien, et vos fonds peuvent chuter chez un
            assureur très solide. Le FGAP ne traite que le premier cas. La part des unités de
            compte dans les provisions des assureurs représentait {pct(V7.ucPartProvisions2025)} fin 2025, selon France
            Assureurs. Ce que garantit chaque support (capital, nombre de parts, euro-croissance) est comparé dans le guide{" "}
            <a href="/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque">fonds en euros ou unités de compte : où est le risque ?</a>
          </p>

          <h2 id="sure">Mon assurance-vie est-elle sûre ?</h2>
          <Reponse>
            Elle est protégée à plusieurs niveaux (contrôle de l'ACPR, actifs affectés aux engagements, FGAP), mais aucune
            de ces protections n'est absolue. La faillite de l'assureur est rarement le risque principal : vous
            risquez plus souvent de perdre de l'argent à cause des marchés, de l'inflation ou des frais.
          </Reponse>
          <p>
            Commencez par repérer quel assureur se trouve derrière chacun de vos contrats, puis additionnez ce que vous
            détenez chez lui. Si le total reste sous le plafond, vous n'avez rien à changer pour cette raison. S'il le
            dépasse nettement, demandez-vous si un second assureur vaut la peine, sans précipitation : les défaillances
            d'assureurs-vie sont rares et encadrées. La{" "}
            <a href="/guide/mon-epargne-est-elle-protegee-checklist">check-list « mon épargne est-elle protégée ? »</a>{" "}
            reprend ce point parmi douze.
          </p>

          <h2 id="tableau">Récapitulatif : ce que le FGAP couvre ou non</h2>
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
            Ces règles pèsent davantage quand une grande part de l'épargne est concentrée chez un seul assureur.
          </p>
          <PourQui
            pour={[
              "Votre assurance-vie dépasse nettement le plafond du FGAP chez un même assureur.",
              "Vous êtes en couple et vous avez, ou envisagez, un contrat à deux.",
              "Votre contrat est chez un assureur de siège européen hors de France, luxembourgeois par exemple.",
            ]}
            pasPour={[
              "Vos contrats restent sous le plafond chez chaque assureur : la question du dépassement se pose moins.",
              "Vous cherchez une garantie contre la baisse des marchés : le FGAP ne la fournit pas.",
              "Vous voulez changer de contrat par crainte : les défaillances sont rares, et fermer un contrat a un coût (frais, fiscalité, perte de l'antériorité).",
            ]}
          />

          <FaqSection items={FAQ} />

          <h2 id="synthese">Que faire en pratique ?</h2>
          <p>
            Cherchez le nom de l'assureur sur votre relevé annuel : il diffère souvent de celui de la banque qui vous a
            vendu le contrat. Regardez aussi où se trouve son siège, puisque le FGAP ne couvre pas les assureurs européens
            hors de France. Si vous dépassez le plafond, comparez le coût d'une répartition avec le risque, faible, d'une
            défaillance. Pour vos autres placements, lisez les guides{" "}
            <a href="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite">garantie des dépôts</a>,{" "}
            <a href="/guide/garantie-des-titres-pea-compte-titres-faillite-courtier">garantie des titres</a> et{" "}
            <a href="/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie">risques fiscaux et réglementaires</a>.
          </p>
          <p>
            Si vous préparez votre retraite, voyez aussi{" "}
            <a href="/retraite-par-capitalisation">nos guides sur la retraite par capitalisation</a>, le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet</a> et la page{" "}
            <a href="/strategies/assurance-vie-retraite">assurance-vie et retraite</a>. Vous pouvez aussi nous en parler lors
            du <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/proteger-son-epargne", "Protéger son épargne : tous les guides"],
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
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont fictifs. Les montants de garantie sont ceux affichés sur le site du FGAP consulté en décembre 2026. Tout placement
              comporte un risque, notamment de perte en capital pour les unités de compte. Les règles citées sont celles connues
              au {V7.maj} et susceptibles d'évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Votre épargne est-elle bien protégée ? Faisons le point." />
    </>
  );
}
