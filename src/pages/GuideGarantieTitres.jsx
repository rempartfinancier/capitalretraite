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
import { V7_PROTEGER as V, euros } from "../components/hypotheses.js";
import { FAQ } from "../lib/proteger-faq/titres.js";

// ---- Calculs (fonctions pures ; tous les montants viennent de V7_PROTEGER) ----
const PLAFOND_TITRES = V.titresPlafond;
const PLAFOND_DEPOTS = V.depotsPlafond;
const indemnise = (valeur) => Math.min(valeur, PLAFOND_TITRES);
const auDessus = (valeur) => Math.max(0, valeur - PLAFOND_TITRES);

// Portefeuille fictif : on réutilise le patrimoine de l'exemple de diversification du cluster
const PORTEFEUILLE = V.exempleDiversification.patrimoine;
const deuxEtablissements = V.exempleDiversification.deuxBanques;
const ligneUn = [euros(PORTEFEUILLE), euros(indemnise(PORTEFEUILLE)), euros(auDessus(PORTEFEUILLE))];
const indemniseDeux = deuxEtablissements.reduce((a, v) => a + indemnise(v), 0);
const auDessusDeux = deuxEtablissements.reduce((a, v) => a + auDessus(v), 0);

const sources = [
  V.sources.fgdrTitres,
  V.sources.fgdrTitresProcedure,
  V.sources.fgdrDepots,
  V.sources.amfTitres,
  V.sources.fgdrAccueil,
  V.sources.legifrance,
];

export default function GuideGarantieTitres() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Protéger son épargne</span>
          <h1>Garantie des titres : PEA, compte-titres et faillite du courtier</h1>
          <p className="sub">
            Publié le {V.maj} · mis à jour le {V.maj}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            en France, vos actions, obligations et parts de fonds restent à vous si votre courtier ou votre banque fait faillite. Selon l'AMF, elles ne figurent pas au bilan de l'établissement. S'il ne peut plus les restituer, le FGDR indemnise dans la limite de {euros(PLAFOND_TITRES)} par client et par
            établissement, avec un délai affiché de {V.titresDelaiMois} mois, selon son site consulté en décembre 2026.
            Une baisse des cours n'est jamais couverte.
          </EnBref>

          <p>
            Vous investissez pour votre retraite avec un PEA et un compte-titres ouverts chez un courtier en ligne. Si ce courtier disparaissait, vos actions partiraient-elles avec lui ? La réponse tient en deux temps : à qui appartiennent les titres, puis qui paie s'ils manquent à l'appel. Pour les autres placements, voyez l'espace{" "}
<a href="/proteger-son-epargne">Protéger son épargne</a>. Pour la place de la bourse dans une épargne retraite, voyez{" "}
<a href="/retraite-par-capitalisation">la retraite par capitalisation</a> et son{" "}
<a href="/guide/retraite-par-capitalisation-guide-complet">guide complet</a>.
          </p>

          <Sommaire
            items={[
              ["proprietaire", "Mes titres sont-ils perdus si mon courtier fait faillite ?"],
              ["garantie", "Quel est le plafond de la garantie des titres ?"],
              ["especes", "Et les espèces du compte-titres ?"],
              ["non-couvert", "Qu'est-ce qui n'est pas couvert ?"],
              ["delai", "En combien de temps la garantie est-elle versée ?"],
              ["enveloppes", "PEA, compte-titres, PER : la même protection ?"],
              ["etranger", "Et si le courtier est établi à l'étranger ?"],
              ["exemple", "Exemple chiffré : un portefeuille et le plafond"],
              ["pour-qui", "Pour qui ces règles comptent le plus"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Ce qu'il faut regarder chez votre courtier"],
            ]}
          />

          <h2 id="proprietaire">Mes titres sont-ils perdus si mon courtier ou ma banque fait faillite ?</h2>
          <Reponse>
            En principe, non. Selon l'AMF, vous restez propriétaire de vos titres : ils n'entrent pas dans le bilan de l'établissement et n'ont pas vocation à payer ses créanciers. S'il ne peut plus vous les restituer, ce qui est rare, la garantie des titres du FGDR vous indemnise dans la limite d'un plafond.
          </Reponse>
          <Definition terme="Garantie des titres">
            mécanisme du fonds de garantie des dépôts et de résolution (FGDR) qui indemnise les clients d'un établissement
            teneur de compte lorsque celui-ci est dans l'incapacité de leur restituer leurs titres. Il se déclenche après un
            constat d'indisponibilité par l'ACPR, après avis de l'AMF.
          </Definition>
          <p>
            Vous êtes donc protégé d'abord par la séparation juridique entre les titres des clients et les actifs propres de l'établissement, puis, en dernier recours, par le fonds de garantie. Les modalités de conservation varient d'un établissement à l'autre. Elles figurent dans les conditions générales, et l'AMF publie une page sur{" "}
            <a href={V.sources.amfTitres.url} target="_blank" rel="noopener noreferrer">la protection des titres en cas de
            faillite de l'intermédiaire</a>.
            {/* À VÉRIFIER : ségrégation des actifs / teneur de compte-conservateur non détaillés en source primaire dans cette session ; formulation volontairement générale. */}
          </p>

          <h2 id="garantie">Quel est le plafond de la garantie des titres ?</h2>
          <Reponse>
            Le FGDR indique {euros(PLAFOND_TITRES)} par client et par établissement, toutes devises confondues, selon son
            site consulté en décembre 2026. Ce plafond ne joue que si l'établissement ne peut plus restituer les titres. La garantie des dépôts, de {euros(PLAFOND_DEPOTS)}, est distincte.
          </Reponse>
          <p>
            Tous vos titres chez un même teneur de compte s'additionnent : actions et parts de fonds partagent un seul plafond. Avec deux établissements distincts, vous avez deux plafonds. Les titres en devises sont convertis à la date de l'indisponibilité.
          </p>
          <Tableau
            legende="Garantie des titres et garanties voisines (selon le site du FGDR consulté en décembre 2026)"
            colonnes={["Type d'avoir", "Garantie", "Plafond affiché"]}
            lignes={[
              ["Titres (actions, obligations, parts de fonds)", "Garantie des titres (FGDR)", `${euros(PLAFOND_TITRES)} par client et par établissement`],
              ["Espèces d'un compte-titres chez une entreprise d'investissement", "Garantie des titres (FGDR)", `${euros(V.titresEspecesEntrepriseInvestissement)}`],
              ["Espèces d'un compte-titres ou d'un PEA chez une banque", "Garantie des dépôts (FGDR)", `Comptent dans les ${euros(PLAFOND_DEPOTS)} de dépôts du client dans cette banque`],
              ["Sociétés de gestion de portefeuille", "Régime distinct (FGDR)", `${euros(V.sgpPlafond)} par client et par établissement`],
              ["Assurance-vie et contrats de capitalisation", "FGAP (autre fonds)", "Voir le guide dédié"],
            ]}
          />

          <h2 id="especes">Les espèces d'un compte-titres sont-elles garanties ?</h2>
          <Reponse>
            Oui, mais le plafond change selon l'établissement. Chez une entreprise d'investissement, les espèces associées au compte-titres sont couvertes dans la limite de {euros(V.titresEspecesEntrepriseInvestissement)}. Chez une banque, elles entrent dans le plafond de {euros(PLAFOND_DEPOTS)} de la garantie des dépôts, avec vos autres comptes.
          </Reponse>
          <p>
            Si votre compte-titres est ouvert dans votre banque, les liquidités qui y dorment s'ajoutent donc à votre compte courant et à vos livrets pour le calcul du plafond. Les titres, eux, ont le leur. Pensez-y avant de laisser une grosse somme en attente sur un compte-titres. Tout est détaillé dans le guide{" "}
            <a href="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite">garantie des dépôts : que se passe-t-il si
            la banque fait faillite</a>.
          </p>

          <h2 id="non-couvert">Qu'est-ce que la garantie des titres ne couvre pas ?</h2>
          <Reponse>
            Elle ne couvre ni la baisse de valeur des titres, ni une mauvaise décision d'investissement, ni un litige sur la
            gestion ou sur le conseil reçu. Elle intervient seulement quand l'établissement est dans l'incapacité de restituer les titres. Si vos actions baissent, la perte est entièrement pour vous.
          </Reponse>
          <Tableau
            legende="Risques de l'investisseur en titres : ce que la garantie couvre ou non"
            colonnes={["Situation", "Couverte par la garantie des titres ?"]}
            lignes={[
              ["L'établissement ne peut pas restituer les titres (indisponibilité constatée)", "Oui, dans la limite du plafond"],
              ["Les cours baissent, la valeur du portefeuille diminue", "Non"],
              ["Un titre est radié ou l'émetteur fait défaut", "Non : c'est un risque lié à l'émetteur, pas à l'établissement"],
              ["Un litige sur la gestion ou le conseil rendu", "Non"],
              ["Une erreur de saisie ou de choix de l'investisseur", "Non"],
            ]}
          />
          <p>
            Ces risques accompagnent tout investissement en bourse. Nous les détaillons dans{" "}
            <a href="/guide/inconvenients-du-pea">les inconvénients du PEA</a> et dans{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">krach avant la retraite : que faire</a>.
          </p>
          <ARetenir
            points={[
              "La garantie joue si l'établissement est défaillant, jamais si les cours baissent.",
              "Le plafond des titres et celui des dépôts sont distincts.",
              "Les titres restent la propriété du client : la garantie est le dernier recours.",
            ]}
          />

          <h2 id="delai">En combien de temps la garantie des titres est-elle versée ?</h2>
          <Reponse>
            Selon la page procédure du FGDR, le délai est de {V.titresDelaiMois} mois à compter de la date à laquelle le
            fonds a établi l'éligibilité du client et le montant à indemniser. Ce point de départ n'est pas la date de la
            défaillance : le calendrier réel peut donc être plus long.
          </Reponse>
          <p>
            Pendant ce temps, l'accès aux titres peut être limité. Pour établir votre dossier, le fonds a besoin des informations sur les avoirs de chaque client, ce qui prend du temps. Les étapes sont décrites sur{" "}
            <a href={V.sources.fgdrTitresProcedure.url} target="_blank" rel="noopener noreferrer">la page du FGDR consacrée à
            la procédure d'indemnisation des titres</a>.
          </p>

          <h2 id="enveloppes">Un PEA, un compte-titres ou un PER compte-titres sont-ils protégés de la même façon ?</h2>
          <Reponse>
            La logique est la même : si le compte est tenu en banque, les espèces relèvent de la garantie des dépôts, et les titres de la garantie des titres. Le FGDR ne cite toutefois pas nommément le PEA, le PEA-PME ou le PER compte-titres sur sa page dédiée : faites confirmer le régime applicable par votre établissement.
          </Reponse>
          <Tableau
            legende="Protection selon le compte où sont logés les titres"
colonnes={["Compte ou plan", "Espèces", "Titres", "Point à vérifier"]}
            lignes={[
              ["PEA", "Garantie des dépôts si le compte est en banque", "Garantie des titres, selon la logique de la page FGDR et de l'AMF", "Mention explicite du PEA à confirmer auprès de l'établissement"],
              ["PEA-PME", "Idem PEA", "Même logique que le PEA, à confirmer", "Non cité nommément sur la page FGDR consultée"],
              ["Compte-titres ordinaire", "Selon l'établissement (banque ou entreprise d'investissement)", "Garantie des titres", "Plafond espèces différent selon le type d'établissement"],
              ["PER compte-titres", "Selon l'établissement", "Même logique que le PEA, à confirmer", "À confirmer auprès du gestionnaire du plan"],
              ["PER assurantiel", "Sans objet", "Sans objet", "Régime des contrats d'assurance : voir le guide FGAP"],
            ]}
          />
          {/* À VÉRIFIER : PEA-PME et PER compte-titres non cités nommément en source primaire ; mention explicite du PEA confirmée seulement en source secondaire. PER assurantiel et FGAP : non confirmé, ne pas affirmer. */}
          <p>
            Vous hésitez entre une banque et un courtier ? Voyez{" "}
<a href="/guide/pea-banque-ou-courtier">PEA : banque ou courtier</a>. Nous comparons aussi{" "}
<a href="/guide/pea-ou-assurance-vie">PEA et assurance-vie</a>, puis{" "}
<a href="/guide/per-vs-assurance-vie-retraite">PER et assurance-vie pour la retraite</a>. Les règles de chaque plan sont expliquées sur nos pages{" "}
<a href="/strategies/pea-retraite">PEA et retraite</a> et{" "}
<a href="/strategies/per">PER</a>.
          </p>

          <h2 id="etranger">Un courtier établi à l'étranger est-il couvert par le FGDR ?</h2>
          <Reponse>
            Pas nécessairement. Pour un établissement dont le siège est dans un autre pays, c'est en principe le système de
            garantie de ce pays qui s'applique, avec ses propres plafonds et délais. Lisez les conditions du courtier, contrat par contrat, pour savoir lequel vous protège.
          </Reponse>
          <p>
            Le pays du siège, le statut de l'entité qui tient votre compte et la juridiction des conditions générales
            déterminent la garantie. Un site en français n'est pas nécessairement rattaché au système français, et hors de l'Union européenne la protection peut être très différente. Cherchez ces informations dans vos documents d'ouverture de compte. L'AMF donne aussi des repères sur son{" "}
            <a href={V.sources.amfEpargnants.url} target="_blank" rel="noopener noreferrer">espace épargnants</a>.
            {/* À VÉRIFIER : courtier étranger = garantie du pays du siège, non confirmé en source primaire ; formulé comme principe général à confirmer au cas par cas. */}
          </p>

          <h2 id="exemple">Que couvre la garantie des titres pour un portefeuille de {euros(PORTEFEUILLE)} ?</h2>
          <Reponse>
            Dans un cas fictif où un établissement ne pourrait plus restituer un portefeuille de {euros(PORTEFEUILLE)},
            l'indemnisation serait plafonnée à {euros(PLAFOND_TITRES)}, soit {euros(auDessus(PORTEFEUILLE))} au-dessus du
            plafond. Si le portefeuille était réparti à parts égales entre deux établissements, chacun aurait son propre plafond.
          </Reponse>
          <p>
            <strong>Exemple illustratif, sans lien avec un cas réel.</strong> Hypothèses : un seul titulaire, des titres
            éligibles, aucune espèce, une indisponibilité constatée, plafond de {euros(PLAFOND_TITRES)} par établissement.
            Calcul : montant indemnisé = minimum (valeur des titres ; {euros(PLAFOND_TITRES)}), par établissement. Nous avons volontairement pris un cas extrême, où aucun titre ne pourrait être rendu.
          </p>
          <Tableau
            legende={`Portefeuille de titres de ${euros(PORTEFEUILLE)} (plafond : ${euros(PLAFOND_TITRES)} par établissement)`}
            colonnes={["Scénario", "Valeur des titres", "Indemnisation maximale", "Au-dessus du plafond"]}
            lignes={[
              ["Un seul établissement", ...ligneUn],
              ["Deux établissements", deuxEtablissements.map((v) => euros(v)).join(" + "), euros(indemniseDeux), euros(auDessusDeux)],
            ]}
          />
          <p>
            Répartir entre plusieurs établissements a aussi ses contraintes (frais, suivi, succession) et ne protège pas contre la baisse des marchés. Pour décider du nombre de contrats, lisez{" "}
            <a href="/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition">diversifier son épargne : combien de contrats, quelle répartition</a>.
          </p>

          <h2 id="pour-qui">Pour qui la garantie des titres compte-t-elle le plus ?</h2>
          <Reponse>
            Elle compte surtout pour les épargnants dont les titres détenus chez un même teneur de compte dépassent{" "}
            {euros(PLAFOND_TITRES)}, ou qui conservent des liquidités importantes sur un compte-titres. Avec un petit portefeuille, vous risquez en général bien plus d'une baisse des marchés que d'une faillite du teneur de compte.
          </Reponse>
          <PourQui
            pour={[
              "Les portefeuilles de titres dont la valeur dépasse nettement le plafond chez un même teneur de compte.",
              "Les épargnants qui utilisent un courtier étranger ou une plateforme dont le statut est mal connu.",
              "Ceux qui laissent des liquidités importantes sur un compte-titres.",
            ]}
            pasPour={[
              "Les portefeuilles modestes, bien inférieurs au plafond, pour lesquels le risque de marché domine.",
              "Les personnes dont l'épargne est surtout en assurance-vie, qui relève du FGAP.",
            ]}
          />

          <FaqSection items={FAQ} />

          <h2 id="synthese">Ce qu'il faut regarder chez votre courtier</h2>
<p>
Vérifiez trois choses : son statut (banque ou entreprise d'investissement), le pays de son siège et le montant des liquidités que vous y laissez. Si vos titres chez lui valent moins de {euros(PLAFOND_TITRES)} et qu'il est établi en France, votre principal risque est celui des marchés, et c'est la répartition de vos placements qui mérite votre attention. Notre{" "}
<a href="/guide/mon-epargne-est-elle-protegee-checklist">check-list : mon épargne est-elle protégée ?</a>{" "}
permet de passer en revue tous vos établissements.
</p>
<p>
Pour voir ce que votre PEA et votre compte-titres peuvent ajouter à votre pension, essayez le{" "}
<a href="/simulateur-retraite">simulateur de retraite</a>. Vous pouvez aussi nous en parler lors du{" "}
<a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/proteger-son-epargne", "Protéger son épargne : tous les guides"],
              ["/retraite-par-capitalisation", "Retraite par capitalisation : tous les guides"],
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite", "Garantie des dépôts : 100 000 € par banque, que se passe-t-il si elle fait faillite ?"],
              ["/guide/garantie-assurance-vie-fgap-faillite-assureur", "Assurance-vie : que se passe-t-il si l'assureur fait faillite ?"],
              ["/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition", "Diversifier son épargne : combien de contrats, quelle répartition ?"],
              ["/guide/pea-banque-ou-courtier", "PEA : banque ou courtier ?"],
              ["/guide/inconvenients-du-pea", "Les inconvénients du PEA"],
              ["/guide/pea-ou-assurance-vie", "PEA ou assurance-vie ?"],
            ]}
          />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de votre
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont des illustrations
              pédagogiques sur hypothèses affichées, sans lien avec un cas réel. Les montants de garantie sont ceux affichés
              par le FGDR et consultés en décembre 2026 ; aucune garantie ne protège contre la perte de valeur d'un placement,
              et tout investissement en titres comporte un risque de perte en capital. Les règles citées sont connues au{" "}
              {V.maj} et susceptibles d'évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Faire le point sur la protection de vos titres" />
    </>
  );
}
