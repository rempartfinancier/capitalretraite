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
import { V7_PROTEGER, euros, pct } from "../components/hypotheses.js";
import { CALC, FAQ } from "../lib/proteger-faq/diversifier.js";

// ---- Paramètres et calculs (aucun chiffre en dur : tout vient de hypotheses.js) ----
const V = V7_PROTEGER;
const { D, PD, PA, SCENARIOS } = CALC;
const [unique, deux, trois] = SCENARIOS;
const REPARTITIONS = V.exempleRepartitions;

const sources = [
  V.sources.fgdrDepots,
  V.sources.fgdrTitres,
  V.sources.fgapFaq,
  V.sources.amfEpargnants,
  V.sources.spAv,
];

export default function GuideDiversifierEpargne() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide · Protéger son épargne · Diversification</span>
          <h1>Diversifier son épargne : combien de contrats, quelle répartition ?</h1>
          <p className="sub">
            Publié le {V.maj} · mis à jour le {V.maj}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            diversifier se joue à plusieurs niveaux : les établissements (qui déterminent les plafonds de garantie), les
            enveloppes, les classes d'actifs et les marchés. Selon les sites du FGDR et du FGAP consultés en décembre 2026, la
            garantie des dépôts est de {euros(PD)} par client et par établissement, celle des assurances de personnes de{" "}
            {euros(PA)} par assureur. Dans notre exemple de {euros(D.patrimoine)}, {euros(unique.auDessusDepots)} dépassent le
            plafond de dépôts en cas d'établissement unique, contre {euros(trois.auDessusDepots)} avec trois établissements.
            Multiplier les contrats a un coût et ne protège pas des pertes de marché.
          </EnBref>

          <p>
            « Ne pas mettre tous ses œufs dans le même panier » : le conseil est connu, mais il laisse trois questions
            ouvertes. Combien de contrats ? Chez qui ? Et dans quelles proportions ? Ce guide les traite dans l'ordre, avec un
            exemple chiffré sur hypothèses affichées. Il ne recommande ni répartition ni établissement. Pour le cas particulier
            des contrats d'assurance-vie, voir aussi{" "}
            <a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">assurance-vie : répartir sur plusieurs contrats
            pour la garantie</a>. Ce guide s'inscrit dans l'espace <a href="/proteger-son-epargne">protéger son épargne</a> et
            complète le <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>.
          </p>

          <Sommaire
            items={[
              ["niveaux", "Diversifier, cela veut dire quoi ?"],
              ["etablissements", "Quels plafonds de garantie par établissement ?"],
              ["exemple", "Que change la répartition entre établissements ? Un exemple chiffré"],
              ["nombre", "Combien de contrats peut-on avoir ?"],
              ["classes", "Comment répartir entre classes d'actifs ?"],
              ["cas-ecole", "Trois cas d'école de répartition"],
              ["erreurs", "Erreurs fréquentes"],
              ["pour-qui", "Pour qui, et dans quels cas moins ?"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
            ]}
          />

          <h2 id="niveaux">Diversifier son épargne, cela veut dire quoi ?</h2>
          <Reponse>
            Diversifier, c'est répartir son épargne pour ne pas dépendre d'un seul risque. Quatre niveaux existent :
            les établissements, les enveloppes (assurance-vie, PEA, PER, livrets), les classes d'actifs et les marchés.
            Chaque niveau répond à un risque différent, et aucun ne les couvre tous.
          </Reponse>
          <Definition terme="Diversification">
            répartition de l'épargne entre plusieurs établissements, enveloppes, classes d'actifs ou zones géographiques, afin
            de réduire la dépendance à un seul facteur de risque. Elle réduit l'impact d'un événement isolé ; elle ne supprime
            pas le risque de perte en capital.
          </Definition>
          <Tableau
            legende="Les quatre niveaux de diversification : contre quel risque, avec quelle limite"
            colonnes={["Niveau", "Risque visé", "Limite"]}
            lignes={[
              ["Établissements (banques, assureurs, courtiers)", "Défaillance d'un établissement au-delà des plafonds de garantie", "Coûts, suivi, documents à multiplier"],
              ["Enveloppes (assurance-vie, PEA, PER, livrets)", "Règles fiscales, disponibilité et plafonds propres à chaque enveloppe", "Chaque enveloppe a ses frais et ses conditions"],
              ["Classes d'actifs (liquidités, fonds en euros, actions, immobilier)", "Baisse d'une classe d'actifs en particulier", "Une baisse générale peut toucher plusieurs classes"],
              ["Marchés et zones géographiques", "Dépendance à un seul pays ou secteur", "Corrélations en période de stress"],
            ]}
          />

          <h2 id="etablissements">Quels plafonds de garantie s'appliquent par établissement ?</h2>
          <Reponse>
            Selon les sites du FGDR et du FGAP consultés en décembre 2026 : {euros(PD)} par client et par établissement pour
            les dépôts, {euros(V.titresPlafond)} pour les titres, et {euros(PA)} par personne et par assureur pour
            l'assurance-vie, tous contrats confondus. Ces plafonds sont distincts et se cumulent, chacun pour sa catégorie.
          </Reponse>
          <Tableau
            legende={`Plafonds de garantie (selon les sites du FGDR et du FGAP, consultés en décembre 2026)`}
            colonnes={["Type d'épargne", "Mécanisme", "Plafond", "Notion d'établissement"]}
            lignes={[
              ["Dépôts (comptes, livrets)", "Garantie des dépôts (FGDR)", `${euros(PD)} par client et par établissement`, "Par établissement agréé"],
              ["Titres (PEA, compte-titres)", "Garantie des titres (FGDR)", `${euros(V.titresPlafond)} par client et par établissement`, "Par établissement conservateur"],
              ["Assurance-vie, capitalisation", "Garantie des assurances de personnes (FGAP)", `${euros(PA)} par personne et par assureur`, "Par assureur, tous contrats confondus"],
            ]}
          />
          <p>
            Deux règles pratiques découlent de ce tableau. Les plafonds s'apprécient par établissement : plusieurs contrats
            chez un même assureur partagent un seul plafond FGAP, quand plusieurs assureurs ont chacun le leur. Ensuite,
            l'assurance-vie souscrite via une banque reste un contrat de l'assureur, relevant du FGAP et non du FGDR. Les
            détails figurent dans nos guides sur la{" "}
            <a href="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite">garantie des dépôts</a>, la{" "}
            <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">garantie de l'assurance-vie</a> et la{" "}
            <a href="/guide/garantie-des-titres-pea-compte-titres-faillite-courtier">garantie des titres</a>. Les défaillances
            sont rares et encadrées ; les plafonds fixent simplement la part de l'épargne couverte si l'une survient.
          </p>
          {/* À VÉRIFIER : plusieurs établissements d'un même groupe = un seul plafond ou plusieurs ? (par entité agréée, non vérifié en source primaire). Formulé de façon prudente dans la FAQ. */}

          <h2 id="exemple">Que change la répartition entre établissements ? Un exemple chiffré</h2>
          <Reponse>
            Pour {euros(D.patrimoine)} de dépôts détenus par une seule personne, {euros(unique.auDessusDepots)} dépassent le
            plafond de {euros(PD)} dans un seul établissement, contre {euros(deux.auDessusDepots)} dans deux et{" "}
            {euros(trois.auDessusDepots)} dans trois établissements. L'exemple est illustratif et sans lien avec un cas réel.
          </Reponse>
          <Tableau
            legende={`Montant au-dessus du plafond pour ${euros(D.patrimoine)} répartis (hypothèse : tout au même nom, dans la même catégorie)`}
            colonnes={["Répartition", "Montants par établissement", `Au-dessus de ${euros(PD)} (dépôts)`, `Au-dessus de ${euros(PA)} (assurance-vie)`]}
            lignes={SCENARIOS.map((s) => [
              s.nom,
              s.montants.map(euros).join(" + "),
              euros(s.auDessusDepots),
              euros(s.auDessusAssureur),
            ])}
          />
          <p>
            <strong>Hypothèses affichées.</strong> Un seul titulaire, aucun compte joint, aucun dépôt temporaire relevé
            (le FGDR prévoit un relèvement pour certains dépôts reçus peu avant une défaillance, par exemple la vente d'un
            logement), tout le patrimoine dans une même catégorie. Le calcul est simple : pour chaque établissement, la part
            qui dépasse le plafond. Il ne dit rien de la probabilité d'une défaillance, qui est faible, ni du rendement ou du
            coût de chaque solution. Un montant au-dessus du plafond n'est pas perdu pour autant : il passe par la procédure
            de liquidation de l'établissement, dont l'issue dépend de sa situation.
          </p>
          <p>
            Dans la vie réelle, les situations sont plus variées : comptes joints (la part de chaque cotitulaire s'ajoute à
            ses dépôts personnels), contrats à deux souscripteurs, enveloppes mélangées. Selon votre situation, il peut être
            utile de reprendre le calcul avec vos propres chiffres, à l'aide de la{" "}
            <a href="/guide/mon-epargne-est-elle-protegee-checklist">check-list de protection de l'épargne</a>.
          </p>

          <h2 id="nombre">Combien de contrats peut-on avoir, et combien est-ce raisonnable ?</h2>
          <Reponse>
            À notre connaissance, aucune règle générale ne limite le nombre de contrats d'assurance-vie. Les limites sont
            pratiques : frais propres à chaque contrat, suivi, clauses bénéficiaires à tenir à jour, arbitrages à gérer. Le
            nombre pertinent dépend du montant épargné et de la complexité que l'on accepte.
          </Reponse>
          {/* À VÉRIFIER : « aucune limite légale au nombre de contrats » non écrit expressément sur service-public F15274 ; formulé « à notre connaissance ». */}
          <ul>
            <li><strong>Coûts.</strong> Un contrat supplémentaire peut ajouter des frais de gestion, des frais sur versement ou des seuils de versement minimal. Voir <a href="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite">frais de gestion : effet sur 20 ans</a>.</li>
            <li><strong>Complexité.</strong> Plus de contrats, c'est plus de relevés, de fiscalité à suivre et de risques d'oubli, notamment pour les bénéficiaires (<a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">clause bénéficiaire</a>).</li>
            <li><strong>Utilité réelle.</strong> Plusieurs contrats chez le même assureur n'ajoutent rien côté garantie ; ils servent parfois d'autres objectifs (enveloppes distinctes, transmission, supports différents).</li>
            <li><strong>Seuils.</strong> En dessous du plafond de garantie, multiplier les établissements apporte surtout de la complexité.</li>
          </ul>
          <p>
            Le cas des assureurs étrangers et des contrats luxembourgeois suit d'autres mécanismes de protection :
            voir <a href="/guide/assurance-vie-luxembourgeoise">assurance-vie luxembourgeoise</a>. Pour choisir entre
            enveloppes, voir la <a href="/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision">matrice PER, assurance-vie, PEA, SCPI</a>{" "}
            et <a href="/guide/pea-ou-assurance-vie">PEA ou assurance-vie</a>.
          </p>

          <h2 id="classes">Comment répartir son épargne entre classes d'actifs ?</h2>
          <Reponse>
            Il n'existe pas de répartition qui convienne à tous : elle dépend de l'horizon, des besoins de liquidité et de la
            capacité à supporter une baisse. On distingue en général les liquidités, les fonds en euros, les unités de compte
            diversifiées et d'autres supports. Chaque classe porte un risque différent.
          </Reponse>
          <p>
            Le risque ne se situe pas au même endroit : les liquidités gardent leur valeur nominale mais perdent du pouvoir
            d'achat si l'inflation dépasse leur rendement ; les fonds en euros garantissent le capital par l'assureur, dans les
            limites de sa solvabilité et du plafond FGAP ; les unités de compte peuvent perdre en capital. Voir{" "}
            <a href="/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque">fonds en euros ou unités de compte : où est le risque</a>{" "}
            et <a href="/guide/proteger-son-epargne-de-l-inflation">protéger son épargne de l'inflation</a>.
          </p>

          <h2 id="cas-ecole">Quels sont les trois cas d'école de répartition ?</h2>
          <Reponse>
            Trois répartitions d'illustration, à exposition faible, intermédiaire et élevée aux marchés, montrent l'écart de
            risque sur {euros(D.patrimoine)}. Ce sont des cas d'école pour comprendre des ordres de grandeur, ni une allocation
            recommandée ni un profil d'investisseur : la répartition adaptée dépend de chaque situation.
          </Reponse>
          <Tableau
            legende={`Trois répartitions d'illustration d'un patrimoine financier de ${euros(D.patrimoine)} (cas d'école, pas une recommandation)`}
            colonnes={["Cas d'école", "Liquidités", "Fonds en euros", "UC diversifiées", "Autres supports"]}
            lignes={REPARTITIONS.map((r) => [
              r.nom,
              `${pct(r.liquidites)} (${euros((D.patrimoine * r.liquidites) / 100)})`,
              `${pct(r.fondsEuros)} (${euros((D.patrimoine * r.fondsEuros) / 100)})`,
              `${pct(r.ucDiversifiees)} (${euros((D.patrimoine * r.ucDiversifiees) / 100)})`,
              `${pct(r.autres)} (${euros((D.patrimoine * r.autres) / 100)})`,
            ])}
          />
          <p>
            <strong>Comment lire ce tableau.</strong> Plus la part d'unités de compte et d'autres supports est élevée, plus
            l'épargne est exposée aux fluctuations des marchés, avec une possibilité de perte en capital et de rendement plus
            élevé en cas de hausse : rien n'est garanti. À l'inverse, une part élevée de liquidités ou de fonds en euros réduit
            les variations mais laisse l'inflation jouer. Ces trois cas ne tiennent compte ni de l'âge, ni des revenus, ni des
            besoins : ils ne constituent pas une préconisation. Pour l'effet du moment de départ en retraite sur le choix de
            la part en actions, voir{" "}
            <a href="/guide/securiser-son-capital-avant-la-retraite-glissement-progressif">sécuriser son capital avant la retraite</a>{" "}
            et <a href="/guide/krach-avant-la-retraite-que-faire">krach juste avant la retraite</a>.
          </p>

          <h2 id="erreurs">Quelles erreurs fréquentes éviter ?</h2>
          <Reponse>
            La plus répandue consiste à croire que plusieurs contrats chez un même assureur multiplient la garantie.
            Suivent la confusion entre diversification et protection contre les baisses de marché, l'oubli des frais
            cumulés et le manque de suivi : contrats délaissés, clauses bénéficiaires périmées, règles fiscales qui
            évoluent.
          </Reponse>
          <ul>
            <li>Croire que plusieurs contrats chez le même assureur multiplient la garantie.</li>
            <li>Confondre diversification et protection contre la perte de marché : les plafonds de garantie ne couvrent pas les baisses de valeur.</li>
            <li>Ouvrir des établissements « par principe » sans regarder les montants réellement au-dessus des plafonds.</li>
            <li>Ignorer les frais cumulés de plusieurs contrats et l'effet sur la durée.</li>
            <li>Oublier que des supports différents peuvent baisser en même temps lors d'une crise générale.</li>
            <li>Diversifier sans suivre : un contrat oublié, une clause bénéficiaire périmée ou des relevés non lus.</li>
            <li>Négliger les règles fiscales propres à chaque enveloppe et leur possible évolution (voir <a href="/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie">ce qui peut changer, ce qui protège</a>).</li>
          </ul>

          <h2 id="pour-qui">Pour qui diversifier par établissement est utile, et dans quels cas moins ?</h2>
          <PourQui
            pour={[
              "L'épargne détenue dans un même établissement dépasse nettement le plafond de garantie applicable.",
              "On souhaite limiter la dépendance à un seul établissement, sans vouloir changer de profil de risque.",
              "On accepte le suivi supplémentaire (relevés, fiscalité, clauses bénéficiaires).",
              "Les enveloppes répondent à des objectifs distincts (retraite, transmission, projet).",
            ]}
            pasPour={[
              "Le patrimoine est inférieur ou proche des plafonds : ouvrir plusieurs contrats ajoute surtout des frais et de la complexité.",
              "Le suivi est difficile et le risque d'oubli (contrats, bénéficiaires) est réel.",
              "L'objectif est de se protéger d'une baisse de marché : c'est la répartition entre classes d'actifs qui joue, pas le nombre d'établissements.",
              "Les contrats envisagés sont chez le même assureur : le plafond reste unique.",
            ]}
          />

          <ARetenir
            points={[
              `Les plafonds de garantie s'appliquent par établissement : ${euros(PD)} pour les dépôts, ${euros(V.titresPlafond)} pour les titres, ${euros(PA)} pour l'assurance-vie (selon le FGDR et le FGAP, décembre 2026).`,
              `Dans l'exemple de ${euros(D.patrimoine)}, le montant au-dessus du plafond de dépôts va de ${euros(unique.auDessusDepots)} (un établissement) à ${euros(trois.auDessusDepots)} (trois).`,
              "Aucune règle générale à notre connaissance ne limite le nombre de contrats ; les limites sont les coûts et la complexité.",
              "Les trois répartitions présentées sont des cas d'école, pas une allocation recommandée.",
            ]}
          />

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Diversifier son épargne, c'est d'abord se demander contre quel risque on veut se protéger. La répartition par
            établissement agit sur la part de l'épargne couverte par les garanties en cas de défaillance, qui est un
            événement rare et encadré. La répartition entre classes d'actifs agit sur les variations de valeur. Les deux
            niveaux sont indépendants, et chacun a un coût en frais, en suivi et en complexité.
          </p>
          <p>
            Pour situer ces questions dans votre cas, vous pouvez tester vos hypothèses dans notre{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> puis, si vous le souhaitez, en discuter lors du{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>. Pour la vue d'ensemble, voir le{" "}
            <a href="/retraite-par-capitalisation">hub retraite par capitalisation</a> et{" "}
            <a href="/guide/risques-assurance-vie">les risques de l'assurance-vie</a>. Selon votre statut,
            les espaces <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a> détaillent les enveloppes
            disponibles.
          </p>

          <LiensConnexes
            liens={[
              ["/proteger-son-epargne", "Protéger son épargne : le hub"],
              ["/guide/assurance-vie-garantie-repartir-plusieurs-contrats", "Assurance-vie : répartir sur plusieurs contrats"],
              ["/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite", "Garantie des dépôts : 100 000 € par banque"],
              ["/guide/garantie-assurance-vie-fgap-faillite-assureur", "Assurance-vie : que se passe-t-il si l'assureur fait faillite ?"],
              ["/guide/garantie-des-titres-pea-compte-titres-faillite-courtier", "Garantie des titres : PEA, compte-titres et faillite du courtier"],
              ["/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque", "Fonds en euros ou unités de compte : où est le risque ?"],
              ["/guide/securiser-son-capital-avant-la-retraite-glissement-progressif", "Sécuriser son capital avant la retraite"],
              ["/guide/mon-epargne-est-elle-protegee-checklist", "Mon épargne est-elle protégée ? La check-list"],
              ["/guide/assurance-vie-luxembourgeoise", "Assurance-vie luxembourgeoise"],
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
            ]}
          />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de votre
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés et les trois répartitions
              sont des illustrations pédagogiques sur hypothèses affichées, sans lien avec un cas réel, et ne constituent
              ni une allocation recommandée ni une recommandation d'établissement. Les rendements passés ne préjugent pas
              des rendements futurs, et tout placement comporte un risque de perte en capital. Les garanties citées ont des
              plafonds et des conditions. Les règles citées sont celles connues au {V.maj} et susceptibles d'évoluer.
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
