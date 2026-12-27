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
          <span className="eyebrow">Protéger son épargne</span>
          <h1>Diversifier son épargne : combien de contrats, quelle répartition ?</h1>
          <p className="sub">
            Publié le {V.maj} · mis à jour le {V.maj}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            on peut diversifier les établissements (dont dépendent les plafonds de garantie), les types de contrats, les
            classes d'actifs et les marchés. Selon les sites du FGDR et du FGAP consultés en décembre 2026, la
            garantie des dépôts est de {euros(PD)} par client et par établissement, celle des assurances de personnes de{" "}
            {euros(PA)} par assureur. Dans notre exemple de {euros(D.patrimoine)}, {euros(unique.auDessusDepots)} dépassent le
            plafond de dépôts en cas d'établissement unique, contre {euros(trois.auDessusDepots)} avec trois établissements.
            Multiplier les contrats a un coût et ne protège pas des pertes de marché.
          </EnBref>

          <p>
            Vous savez qu'il ne faut pas tout mettre au même endroit. Reste à savoir combien de contrats ouvrir, chez qui, et
            comment répartir l'argent entre eux. Nous commençons par les plafonds de garantie, avec un exemple chiffré, puis
            nous passons au nombre de contrats et aux classes d'actifs. Si votre question porte seulement sur l'assurance-vie,
            lisez plutôt{" "}
            <a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">assurance-vie : répartir sur plusieurs contrats
            pour la garantie</a>. Nos autres guides sur le sujet sont réunis dans l'espace{" "}
            <a href="/proteger-son-epargne">protéger son épargne</a>, et le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a> donne
            le cadre général.
          </p>

          <Sommaire
            items={[
              ["niveaux", "Diversifier, cela veut dire quoi ?"],
              ["etablissements", "Les plafonds de garantie par établissement"],
              ["exemple", "Un, deux ou trois établissements : exemple chiffré"],
              ["nombre", "Combien de contrats peut-on avoir ?"],
              ["classes", "Comment répartir entre classes d'actifs ?"],
              ["cas-ecole", "Trois exemples de répartition"],
              ["erreurs", "Les erreurs fréquentes"],
              ["pour-qui", "Quand faut-il plusieurs établissements ?"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre avis"],
            ]}
          />

          <h2 id="niveaux">Diversifier son épargne, cela veut dire quoi ?</h2>
          <Reponse>
            Diversifier, c'est répartir son épargne pour ne pas dépendre d'un seul risque. On peut le faire à quatre
            niveaux : les établissements, les contrats (assurance-vie, PEA, PER, livrets), les classes d'actifs et les
            marchés. Chacun répond à un risque différent, et aucun ne les couvre tous.
          </Reponse>
          <Definition terme="Diversification">
            répartition de l'épargne entre plusieurs établissements, contrats, classes d'actifs ou zones géographiques, pour ne
            pas dépendre d'un seul facteur de risque. Elle réduit l'effet d'un événement isolé, sans supprimer le risque de
            perte en capital.
          </Definition>
          <Tableau
            legende="Les quatre niveaux de diversification : contre quel risque, avec quelle limite"
            colonnes={["Niveau", "Risque visé", "Limite"]}
            lignes={[
              ["Établissements (banques, assureurs, courtiers)", "Défaillance d'un établissement au-delà des plafonds de garantie", "Coûts, suivi, documents à multiplier"],
              ["Contrats et comptes (assurance-vie, PEA, PER, livrets)", "Règles fiscales, disponibilité et plafonds propres à chacun", "Chacun a ses frais et ses conditions"],
              ["Classes d'actifs (liquidités, fonds en euros, actions, immobilier)", "Baisse d'une classe d'actifs en particulier", "Une baisse générale peut toucher plusieurs classes"],
              ["Marchés et zones géographiques", "Dépendance à un seul pays ou secteur", "En période de crise, les marchés peuvent baisser ensemble"],
            ]}
          />

          <h2 id="etablissements">Les plafonds de garantie par établissement</h2>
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
            Si vous avez trois contrats chez le même assureur, ils partagent un seul plafond FGAP. Chez trois assureurs, vous
            avez trois plafonds. Et même vendue par votre banque, une assurance-vie reste un contrat d'assureur : elle relève
            du FGAP et non du FGDR. Pour le détail, voyez nos guides sur la{" "}
            <a href="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite">garantie des dépôts</a>, la{" "}
            <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">garantie de l'assurance-vie</a> et la{" "}
            <a href="/guide/garantie-des-titres-pea-compte-titres-faillite-courtier">garantie des titres</a>. Les défaillances
            sont rares et encadrées. Le plafond indique ce qui serait couvert si l'une survenait.
          </p>
          {/* À VÉRIFIER : plusieurs établissements d'un même groupe = un seul plafond ou plusieurs ? (par entité agréée, non vérifié en source primaire). Formulé de façon prudente dans la FAQ. */}

          <h2 id="exemple">Un, deux ou trois établissements : exemple chiffré</h2>
          <Reponse>
            Pour {euros(D.patrimoine)} de dépôts détenus par une seule personne, {euros(unique.auDessusDepots)} dépassent le
            plafond de {euros(PD)} dans un seul établissement, contre {euros(deux.auDessusDepots)} dans deux et{" "}
            {euros(trois.auDessusDepots)} dans trois établissements. L'exemple est fictif.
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
            <strong>Nos hypothèses.</strong> Un seul titulaire, aucun compte joint, tout le patrimoine dans une même
            catégorie. Nous laissons aussi de côté le relèvement temporaire que le FGDR prévoit pour certains dépôts reçus peu
            avant une défaillance, par exemple après la vente d'un logement. Pour chaque établissement, nous comptons la part
            qui dépasse le plafond, sans tenir compte du rendement ni du coût de chaque solution. La probabilité d'une
            défaillance est faible. Et si elle survenait, l'argent au-dessus du plafond ne serait pas forcément perdu :
            il passerait par la procédure de liquidation de l'établissement, dont l'issue dépend de sa situation.
          </p>
          <p>
            Votre cas est sans doute moins simple. Sur un compte joint, la part de chaque cotitulaire s'ajoute à ses dépôts
            personnels ; un contrat peut avoir deux souscripteurs ; vous avez peut-être à la fois des livrets, un PEA et une
            assurance-vie. Pour refaire le calcul avec vos chiffres, servez-vous de la{" "}
            <a href="/guide/mon-epargne-est-elle-protegee-checklist">check-list de protection de l'épargne</a>.
          </p>

          <h2 id="nombre">Combien de contrats peut-on avoir, et combien est-ce raisonnable ?</h2>
          <Reponse>
            À notre connaissance, aucune règle générale ne limite le nombre de contrats d'assurance-vie. Mais chacun a ses
            frais, demande un suivi et comporte une clause bénéficiaire à tenir à jour. Tant que votre épargne reste sous le
            plafond de garantie, en ouvrir un de plus pour la seule sécurité apporte peu.
          </Reponse>
          {/* À VÉRIFIER : « aucune limite légale au nombre de contrats » non écrit expressément sur service-public F15274 ; formulé « à notre connaissance ». */}
          <ul>
            <li><strong>Coûts.</strong> Un contrat supplémentaire peut ajouter des frais de gestion, des frais sur versement ou des seuils de versement minimal. Voir <a href="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite">frais de gestion : effet sur 20 ans</a>.</li>
            <li><strong>Suivi.</strong> Avec plusieurs contrats, vous recevez plus de relevés, vous suivez plusieurs fiscalités et vous risquez davantage d'oublier quelque chose, notamment les bénéficiaires (<a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">clause bénéficiaire</a>).</li>
            <li><strong>Garantie.</strong> Plusieurs contrats chez le même assureur n'ajoutent rien de ce côté. Ils peuvent servir à autre chose : séparer deux projets, transmettre, accéder à d'autres supports.</li>
            <li><strong>Montant.</strong> En dessous du plafond de garantie, multiplier les établissements complique surtout la gestion.</li>
          </ul>
          <p>
            Les assureurs étrangers et les contrats luxembourgeois relèvent d'autres mécanismes de protection :
            voir <a href="/guide/assurance-vie-luxembourgeoise">assurance-vie luxembourgeoise</a>. Pour choisir entre
            plusieurs types de placements, voir la <a href="/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision">matrice PER, assurance-vie, PEA, SCPI</a>{" "}
            et <a href="/guide/pea-ou-assurance-vie">PEA ou assurance-vie</a>.
          </p>

          <h2 id="classes">Comment répartir son épargne entre classes d'actifs ?</h2>
          <Reponse>
            Regardez d'abord quand vous aurez besoin de l'argent, puis quelle baisse vous pourriez supporter sans vendre. On
            distingue en général les liquidités, les fonds en euros, les unités de compte diversifiées et d'autres supports.
            Chaque classe porte un risque différent, et aucune répartition ne convient à tous.
          </Reponse>
          <p>
            Les liquidités gardent leur valeur nominale, mais perdent du pouvoir d'achat si l'inflation dépasse leur
            rendement. Sur les fonds en euros, le capital est garanti par l'assureur, dans les limites de sa solvabilité et du
            plafond FGAP. Les unités de compte, elles, peuvent perdre en capital. Voir{" "}
            <a href="/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque">fonds en euros ou unités de compte : où est le risque</a>{" "}
            et <a href="/guide/proteger-son-epargne-de-l-inflation">protéger son épargne de l'inflation</a>.
          </p>

          <h2 id="cas-ecole">Trois exemples de répartition</h2>
          <Reponse>
            Nous avons réparti {euros(D.patrimoine)} de trois façons, avec une exposition faible, intermédiaire puis élevée aux
            marchés, pour montrer combien d'argent se trouve exposé à une baisse dans chaque cas. Ces exemples ne sont ni une
            allocation recommandée ni un profil d'investisseur : ils servent à comparer des ordres de grandeur.
          </Reponse>
          <Tableau
            legende={`Trois répartitions possibles d'un patrimoine financier de ${euros(D.patrimoine)} (exemples sans valeur de recommandation)`}
            colonnes={["Exemple", "Liquidités", "Fonds en euros", "UC diversifiées", "Autres supports"]}
            lignes={REPARTITIONS.map((r) => [
              r.nom,
              `${pct(r.liquidites)} (${euros((D.patrimoine * r.liquidites) / 100)})`,
              `${pct(r.fondsEuros)} (${euros((D.patrimoine * r.fondsEuros) / 100)})`,
              `${pct(r.ucDiversifiees)} (${euros((D.patrimoine * r.ucDiversifiees) / 100)})`,
              `${pct(r.autres)} (${euros((D.patrimoine * r.autres) / 100)})`,
            ])}
          />
          <p>
            Plus la part d'unités de compte et d'autres supports est élevée, plus l'épargne suit les marchés : elle peut
            rapporter davantage s'ils montent et perdre en capital s'ils baissent. Avec beaucoup de liquidités ou de fonds en
            euros, les variations sont réduites, mais l'inflation continue de jouer. Ces trois cas ne tiennent compte ni de
            l'âge, ni des revenus, ni des besoins. Si vous approchez du départ, la part en actions se discute autrement :
            voir{" "}
            <a href="/guide/securiser-son-capital-avant-la-retraite-glissement-progressif">sécuriser son capital avant la retraite</a>{" "}
            et <a href="/guide/krach-avant-la-retraite-que-faire">krach juste avant la retraite</a>.
          </p>

          <h2 id="erreurs">Les erreurs fréquentes</h2>
          <Reponse>
            La plus répandue consiste à croire que plusieurs contrats chez un même assureur multiplient la garantie : ils
            partagent un seul plafond. Beaucoup d'épargnants pensent aussi que diversifier protège des baisses de marché, ou
            ouvrent des contrats dont ils ne regardent plus ensuite ni les frais, ni les relevés, ni la clause bénéficiaire.
          </Reponse>
          <ul>
            <li>Compter sur les plafonds de garantie en cas de baisse des marchés : ils ne couvrent pas les pertes de valeur.</li>
            <li>Ouvrir des comptes « par principe » dans plusieurs établissements, sans regarder ce qui dépasse réellement les plafonds.</li>
            <li>Ignorer les frais cumulés de plusieurs contrats et leur effet sur la durée.</li>
            <li>Oublier que des supports différents peuvent baisser en même temps lors d'une crise générale.</li>
            <li>Laisser dormir un contrat, une clause bénéficiaire périmée ou des relevés non lus.</li>
            <li>Négliger les règles fiscales propres à chaque placement, et le fait qu'elles peuvent changer (voir <a href="/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie">ce qui peut changer, ce qui protège</a>).</li>
          </ul>

          <h2 id="pour-qui">Quand faut-il plusieurs établissements ?</h2>
          <PourQui
            pour={[
              "Votre épargne dans un même établissement dépasse nettement le plafond de garantie.",
              "Vous voulez moins dépendre d'un seul établissement, sans changer de profil de risque.",
              "Vous acceptez le suivi supplémentaire (relevés, fiscalité, clauses bénéficiaires).",
              "Vos contrats répondent à des objectifs distincts (retraite, transmission, projet).",
            ]}
            pasPour={[
              "Votre patrimoine est inférieur ou proche des plafonds : plusieurs contrats ajouteraient surtout des frais et du suivi.",
              "Vous avez du mal à suivre vos contrats et risquez d'en oublier un, ou d'oublier un bénéficiaire.",
              "Vous craignez une baisse des marchés : seule la répartition entre classes d'actifs joue sur ce risque.",
              "Les contrats envisagés sont chez le même assureur : le plafond reste unique.",
            ]}
          />

          <ARetenir
            points={[
              `Les plafonds de garantie s'appliquent par établissement : ${euros(PD)} pour les dépôts, ${euros(V.titresPlafond)} pour les titres, ${euros(PA)} pour l'assurance-vie (selon le FGDR et le FGAP, décembre 2026).`,
              `Dans l'exemple de ${euros(D.patrimoine)}, le montant au-dessus du plafond de dépôts va de ${euros(unique.auDessusDepots)} (un établissement) à ${euros(trois.auDessusDepots)} (trois).`,
              "À notre connaissance, aucune règle générale ne limite le nombre de contrats, mais chacun ajoute des frais et du suivi.",
              "Contre une baisse des marchés, regardez la répartition entre liquidités, fonds en euros et unités de compte.",
            ]}
          />

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre avis</h2>
          <p>
            Si vos dépôts et vos contrats restent sous les plafonds, un établissement de plus vous apportera peu. Au-dessus,
            la répartition augmente la part couverte en cas de défaillance, un événement rare et encadré. Les
            variations de valeur, elles, dépendent de la répartition entre classes d'actifs, et c'est à ce choix qu'il faut
            consacrer le plus de temps.
          </p>
          <p>
            Vous pouvez tester vos hypothèses dans notre{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> puis, si vous le souhaitez, en discuter lors du{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>. Sur les sujets voisins, voir{" "}
            <a href="/retraite-par-capitalisation">nos guides sur la retraite par capitalisation</a> et{" "}
            <a href="/guide/risques-assurance-vie">les risques de l'assurance-vie</a>. Les espaces{" "}
            <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a> détaillent les placements disponibles selon votre
            statut.
          </p>

          <LiensConnexes
            liens={[
              ["/proteger-son-epargne", "Protéger son épargne : tous les guides"],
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
              sont fictifs. Ils ne recommandent ni une allocation ni un établissement. Les rendements passés ne préjugent pas
              des rendements futurs, et tout placement comporte un risque de perte en capital. Les garanties citées ont des
              plafonds et des conditions. Les règles citées sont celles connues au {V.maj} et susceptibles d'évoluer.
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
