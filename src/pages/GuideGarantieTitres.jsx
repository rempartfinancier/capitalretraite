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
          <span className="eyebrow">Guide · Protéger son épargne · Garantie des titres</span>
          <h1>Garantie des titres : PEA, compte-titres et faillite du courtier</h1>
          <p className="sub">
            Publié le {V.maj} · mis à jour le {V.maj}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            en France, les titres financiers d'un client (actions, obligations, parts de fonds) restent sa
            propriété et ne figurent pas au bilan de son courtier ou de sa banque, selon l'AMF. Si l'établissement
            ne peut plus les restituer, le FGDR indemnise dans la limite de {euros(PLAFOND_TITRES)} par client et par
            établissement, avec un délai affiché de {V.titresDelaiMois} mois, selon son site consulté en décembre 2026.
            Cette garantie ne couvre jamais une baisse de valeur : elle répond à la défaillance de l'établissement, pas à
            la performance des marchés.
          </EnBref>

          <p>
            Dans un cas fictif, une épargnante a ouvert un PEA et un compte-titres auprès d'un courtier en ligne, pour
            investir une partie de son capital retraite. Elle se demande ce qui arriverait si ce courtier disparaissait :
            ses actions disparaîtraient-elles avec lui ? Ce guide explique la différence entre la propriété des titres et
            la garantie, ce que couvrent les plafonds, et ce qui reste hors de toute garantie. Il s'inscrit dans l'espace{" "}
            <a href="/proteger-son-epargne">protéger son épargne</a> et complète la réflexion sur les{" "}
            <a href="/retraite-par-capitalisation">risques de la retraite par capitalisation</a> (voir le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet</a>).
          </p>

          <Sommaire
            items={[
              ["proprietaire", "Mes titres sont-ils perdus si mon courtier fait faillite ?"],
              ["garantie", "Quel est le plafond de la garantie des titres ?"],
              ["especes", "Et les espèces du compte-titres ?"],
              ["non-couvert", "Qu'est-ce qui n'est pas couvert ?"],
              ["delai", "En combien de temps la garantie est-elle versée ?"],
              ["enveloppes", "PEA, compte-titres, PER : quelle protection ?"],
              ["etranger", "Et si le courtier est établi à l'étranger ?"],
              ["exemple", "Exemple chiffré : un portefeuille et le plafond"],
              ["pour-qui", "Pour qui ces règles comptent le plus"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
            ]}
          />

          <h2 id="proprietaire">Mes titres sont-ils perdus si mon courtier ou ma banque fait faillite ?</h2>
          <Reponse>
            Non, pas par principe : selon l'AMF, le client reste propriétaire de ses titres, qui n'entrent pas dans le
            bilan de l'établissement et n'ont pas vocation à payer ses créanciers. Si l'établissement ne peut plus les
            restituer, la garantie des titres du FGDR joue, dans la limite d'un plafond. Un incident de ce type est rare.
          </Reponse>
          <Definition terme="Garantie des titres">
            mécanisme du fonds de garantie des dépôts et de résolution (FGDR) qui indemnise les clients d'un établissement
            teneur de compte lorsque celui-ci est dans l'incapacité de leur restituer leurs titres. Il se déclenche après un
            constat d'indisponibilité par l'ACPR, après avis de l'AMF.
          </Definition>
          <p>
            Cette protection tient à deux niveaux : la séparation juridique entre les titres de la clientèle et les actifs
            propres de l'établissement, puis, en dernier recours, le fonds de garantie. La séparation est le premier rempart,
            la garantie le second. Les modalités exactes de conservation varient selon les établissements, et le détail se
            trouve dans leurs conditions générales et dans la page de l'AMF sur{" "}
            <a href={V.sources.amfTitres.url} target="_blank" rel="noopener noreferrer">la protection des titres en cas de
            faillite de l'intermédiaire</a>.
            {/* À VÉRIFIER : ségrégation des actifs / teneur de compte-conservateur non détaillés en source primaire dans cette session ; formulation volontairement générale. */}
          </p>

          <h2 id="garantie">Quel est le plafond de la garantie des titres ?</h2>
          <Reponse>
            Le FGDR indique {euros(PLAFOND_TITRES)} par client et par établissement, toutes devises confondues, selon son
            site consulté en décembre 2026. La garantie ne s'applique que si l'établissement ne peut plus restituer les
            titres, et elle est distincte de la garantie des dépôts de {euros(PLAFOND_DEPOTS)}.
          </Reponse>
          <p>
            Le plafond s'apprécie par personne et par établissement, tous titres confondus : une personne qui détient des
            actions et des parts de fonds chez le même teneur de compte n'a qu'un seul plafond. Détenir des titres dans
            deux établissements distincts donne deux plafonds, sans que cela soit en soi une recommandation. Les titres en
            devises sont convertis à la date de l'indisponibilité.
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
            Cela dépend du type d'établissement. Chez une entreprise d'investissement, les espèces associées au
            compte-titres sont couvertes dans la limite de {euros(V.titresEspecesEntrepriseInvestissement)}. Chez une
            banque, elles comptent dans le plafond de {euros(PLAFOND_DEPOTS)} de la garantie des dépôts, avec les autres
            comptes du client.
          </Reponse>
          <p>
            Concrètement, un compte-titres adossé à une banque additionne ses espèces aux autres dépôts du client dans
            cette banque pour le calcul du plafond de dépôts. Les titres, eux, relèvent de leur propre plafond. Pour la
            garantie des dépôts, voir le guide{" "}
            <a href="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite">garantie des dépôts : que se passe-t-il si
            la banque fait faillite</a>. Cette distinction est utile à connaître avant de laisser des liquidités
            importantes sur un compte-titres.
          </p>

          <h2 id="non-couvert">Qu'est-ce que la garantie des titres ne couvre pas ?</h2>
          <Reponse>
            Elle ne couvre ni la baisse de valeur des titres, ni une mauvaise décision d'investissement, ni un litige sur la
            gestion ou sur le conseil reçu. Elle intervient seulement quand l'établissement est dans l'incapacité de
            restituer les titres. Le risque de marché reste entièrement supporté par l'épargnant.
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
            Ces risques sont ceux de tout investissement en bourse : ils sont traités dans{" "}
            <a href="/guide/inconvenients-du-pea">les inconvénients du PEA</a> et dans{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">krach avant la retraite : que faire</a>.
          </p>
          <ARetenir
            points={[
              "La garantie répond à la défaillance de l'établissement, jamais à la performance.",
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
            Pendant ce temps, l'accès aux titres peut être limité. Le délai court après l'établissement du dossier, qui
            suppose lui-même les informations nécessaires sur les avoirs de chaque client. Les étapes sont décrites sur{" "}
            <a href={V.sources.fgdrTitresProcedure.url} target="_blank" rel="noopener noreferrer">la page du FGDR consacrée à
            la procédure d'indemnisation des titres</a>.
          </p>

          <h2 id="enveloppes">Un PEA, un compte-titres ou un PER compte-titres sont-ils protégés de la même façon ?</h2>
          <Reponse>
            La logique est la même : le compte espèces relève de la garantie des dépôts s'il est tenu en banque, les titres
            de la garantie des titres. Le FGDR ne cite pas nommément PEA, PEA-PME ou PER compte-titres sur sa page dédiée :
            confirmez le régime applicable auprès de votre établissement.
          </Reponse>
          <Tableau
            legende="Enveloppes d'épargne en titres : lecture prudente de la protection"
            colonnes={["Enveloppe", "Espèces", "Titres", "Point de prudence"]}
            lignes={[
              ["PEA", "Garantie des dépôts si le compte est en banque", "Garantie des titres, selon la logique de la page FGDR et de l'AMF", "Mention explicite du PEA à confirmer auprès de l'établissement"],
              ["PEA-PME", "Idem PEA", "Même logique que le PEA, sans affirmation", "Non cité nommément sur la page FGDR consultée"],
              ["Compte-titres ordinaire", "Selon l'établissement (banque ou entreprise d'investissement)", "Garantie des titres", "Plafond espèces différent selon le type d'établissement"],
              ["PER compte-titres", "Selon l'établissement", "Même logique que le PEA, sans affirmation", "À confirmer auprès du gestionnaire du plan"],
              ["PER assurantiel", "Sans objet", "Sans objet", "Régime des contrats d'assurance : voir le guide FGAP"],
            ]}
          />
          {/* À VÉRIFIER : PEA-PME et PER compte-titres non cités nommément en source primaire ; mention explicite du PEA confirmée seulement en source secondaire. PER assurantiel et FGAP : non confirmé, ne pas affirmer. */}
          <p>
            La différence entre un PEA tenu en banque et chez un courtier est détaillée dans{" "}
            <a href="/guide/pea-banque-ou-courtier">PEA : banque ou courtier</a>. Pour comparer les enveloppes, voir{" "}
            <a href="/guide/pea-ou-assurance-vie">PEA ou assurance-vie</a> et{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie pour la retraite</a>. Pour le cadre du{" "}
            <a href="/strategies/pea-retraite">PEA dans une stratégie de retraite</a> et du{" "}
            <a href="/strategies/per">PER</a>, voir les pages stratégie correspondantes.
          </p>

          <h2 id="etranger">Un courtier établi à l'étranger est-il couvert par le FGDR ?</h2>
          <Reponse>
            Pas nécessairement. Pour un établissement dont le siège est dans un autre pays, c'est en principe le système de
            garantie de ce pays qui s'applique, avec ses propres plafonds et délais. Il convient de lire les conditions du
            courtier pour savoir lequel vous protège, contrat par contrat.
          </Reponse>
          <p>
            Le pays du siège, le statut de l'entité qui tient votre compte et la juridiction des conditions générales
            déterminent la garantie. Un site accessible en français n'est pas nécessairement rattaché au système
            français. Hors de l'Union européenne, la protection peut être très différente. Selon votre situation, ces
            éléments figurent dans les documents d'ouverture de compte, et l'AMF fournit des repères sur son{" "}
            <a href={V.sources.amfEpargnants.url} target="_blank" rel="noopener noreferrer">espace épargnants</a>.
            {/* À VÉRIFIER : courtier étranger = garantie du pays du siège, non confirmé en source primaire ; formulé comme principe général à confirmer au cas par cas. */}
          </p>

          <h2 id="exemple">Que couvre la garantie des titres pour un portefeuille de {euros(PORTEFEUILLE)} ?</h2>
          <Reponse>
            Dans un cas fictif où un établissement ne pourrait plus restituer un portefeuille de {euros(PORTEFEUILLE)},
            l'indemnisation serait plafonnée à {euros(PLAFOND_TITRES)}, soit {euros(auDessus(PORTEFEUILLE))} au-dessus du
            plafond. Réparti en deux établissements à parts égales, le plafond s'appliquerait à chacun.
          </Reponse>
          <p>
            <strong>Exemple illustratif, sans lien avec un cas réel.</strong> Hypothèses : un seul titulaire, des titres
            éligibles, aucune espèce, une indisponibilité constatée, plafond de {euros(PLAFOND_TITRES)} par établissement.
            Calcul : montant indemnisé = minimum (valeur des titres ; {euros(PLAFOND_TITRES)}), par établissement. Ce cas est
            volontairement extrême : la défaillance d'un teneur de compte est rare, et les titres sont, en principe, la
            propriété du client, donc distincts de l'actif de l'établissement.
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
            Ce tableau ne constitue pas une recommandation : il illustre l'effet du plafond. Une répartition entre
            établissements a aussi ses contraintes (frais, suivi, succession) et ne protège pas contre la baisse des marchés. Pour
            la réflexion d'ensemble, voir{" "}
            <a href="/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition">diversifier son épargne : combien de contrats, quelle répartition</a>.
          </p>

          <h2 id="pour-qui">Pour qui la garantie des titres compte-t-elle le plus ?</h2>
          <Reponse>
            Elle compte surtout pour les épargnants dont les titres détenus chez un même teneur de compte dépassent{" "}
            {euros(PLAFOND_TITRES)}, ou qui conservent des liquidités importantes sur un compte-titres. Pour les petits
            portefeuilles, le risque de marché pèse en général bien plus que celui du teneur de compte.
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

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            La protection des titres repose sur deux niveaux : la propriété du client, distincte du bilan de
            l'établissement, et une garantie plafonnée à {euros(PLAFOND_TITRES)} par client et par établissement, versée
            dans un délai affiché de {V.titresDelaiMois} mois, selon le FGDR consulté en décembre 2026. Elle ne couvre ni
            la baisse des marchés, ni les litiges de gestion. Selon votre situation, les points à regarder sont le
            statut de l'établissement, le pays de son siège et la répartition des liquidités. Aucune de ces garanties
            ne remplace le jugement porté sur le risque de marché lui-même.
          </p>
          <p>
            Pour situer vos placements en titres dans votre projet de retraite, vous pouvez utiliser notre{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> puis, si vous le souhaitez, en parler lors du{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>. Pour une vue d'ensemble de l'espace, voir la{" "}
            <a href="/guide/mon-epargne-est-elle-protegee-checklist">check-list : mon épargne est-elle protégée ?</a>
          </p>

          <LiensConnexes
            liens={[
              ["/proteger-son-epargne", "Protéger son épargne : le hub"],
              ["/retraite-par-capitalisation", "Retraite par capitalisation : le hub"],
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
      <CtaBanner title="Faire le point sur la protection de votre épargne : un point de départ pour votre bilan retraite." />
    </>
  );
}
