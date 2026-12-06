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
import { FAQ } from "../lib/proteger-faq/depots.js";

// ---- Calculs (fonctions pures ; tous les montants viennent de V7_PROTEGER) ----
const PLAFOND = V.depotsPlafond;
const couvert = (solde) => Math.min(solde, PLAFOND);
const horsPlafond = (solde) => Math.max(0, solde - PLAFOND);

const EX = V.exempleDiversification;
const PATRIMOINE = EX.patrimoine;
const scenarios = [
  { nom: "Une seule banque", repartition: [EX.banqueUnique] },
  { nom: "Deux banques", repartition: EX.deuxBanques },
  { nom: "Trois établissements", repartition: EX.troisEtablissements },
];
const lignesExemple = scenarios.map(({ nom, repartition }) => {
  const c = repartition.reduce((a, s) => a + couvert(s), 0);
  const h = repartition.reduce((a, s) => a + horsPlafond(s), 0);
  return [nom, repartition.map((s) => euros(s)).join(" + "), euros(c), euros(h)];
});

// Compte joint : le patrimoine de l'exemple détenu sur un seul compte joint de deux cotitulaires, sans autre dépôt
const partJoint = PATRIMOINE / 2;
const couvertJoint = 2 * couvert(partJoint);

const sources = [
  V.sources.fgdrDepots,
  V.sources.fgdrProcedure,
  V.sources.fgdrAccueil,
  V.sources.spLivretA,
  V.sources.spAv,
];

export default function GuideGarantieDepots() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide · Protéger son épargne · Garantie des dépôts</span>
          <h1>Garantie des dépôts : 100 000 € par banque, que se passe-t-il si elle fait faillite ?</h1>
          <p className="sub">
            Publié le {V.maj} · mis à jour le {V.maj}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            si une banque ne peut plus restituer les dépôts de ses clients, le fonds de garantie des dépôts et de
            résolution (FGDR) les indemnise dans la limite de {euros(PLAFOND)} par client et par établissement, selon le
            site du FGDR consulté en décembre 2026. Le délai affiché est de {V.depotsDelaiJoursOuvrables} jours
            ouvrables. Au-delà du plafond, les sommes ne sont pas couvertes par ce mécanisme. L'assurance-vie, les
            titres et la monnaie électronique relèvent d'autres régimes. Les défaillances bancaires sont rares et
            encadrées, mais le plafond est un fait à connaître.
          </EnBref>

          <p>
            Dans un cas fictif, un couple a regroupé ses économies dans une seule banque, par commodité : un compte
            courant, des livrets, un compte à terme. Il s'interroge sur ce qui se passerait si cette banque était un jour
            défaillante : tout est-il protégé, ou seulement une partie ? Ce guide décrit le mécanisme, ses limites et ses
            délais, sans dramatiser : la garantie des dépôts existe précisément pour encadrer cette situation. Il fait partie de
            l'espace <a href="/proteger-son-epargne">protéger son épargne</a> et se rattache au{" "}
            <a href="/retraite-par-capitalisation">hub retraite par capitalisation</a> : la défaillance d'un
            établissement figure parmi les{" "}
            <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">risques de la retraite par capitalisation</a>.
          </p>

          <Sommaire
            items={[
              ["faillite", "Que se passe-t-il si ma banque fait faillite ?"],
              ["plafond", "Le plafond de 100 000 € s'applique-t-il par compte ou par banque ?"],
              ["couvert", "Quels comptes sont couverts, et lesquels ne le sont pas ?"],
              ["joint", "Comment un compte joint est-il garanti ?"],
              ["temporaires", "Une somme reçue récemment est-elle mieux protégée ?"],
              ["delai", "En combien de temps est-on indemnisé ?"],
              ["neobanques", "Et les banques en ligne et néobanques européennes ?"],
              ["assurance-vie", "Et l'assurance-vie souscrite via une banque ?"],
              ["exemple", "Exemple chiffré : une, deux ou trois banques"],
              ["pour-qui", "Pour qui le plafond compte le plus"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
            ]}
          />

          <h2 id="faillite">Que se passe-t-il si ma banque fait faillite ?</h2>
          <Reponse>
            Si la banque ne peut plus restituer les dépôts de ses clients, le FGDR prend le relais et indemnise chaque
            client dans la limite de {euros(PLAFOND)} par établissement, sans démarche particulière dans la plupart des
            cas. Les sommes au-delà du plafond ne sont pas garanties par ce fonds. Ce scénario reste rare et encadré par
            l'ACPR.
          </Reponse>
          <Definition terme="FGDR">
            fonds de garantie des dépôts et de résolution : un fonds financé par les établissements de crédit, qui
            indemnise les clients lorsqu'une banque est dans l'incapacité de leur restituer leurs dépôts. Le constat de
            cette indisponibilité relève de l'ACPR, l'autorité de contrôle prudentiel et de résolution.
          </Definition>
          <p>
            La garantie ne protège pas contre une perte de valeur : un dépôt en euros ne varie pas. Elle répond à un
            seul risque, celui de l'établissement qui ne peut plus rembourser. Les modalités sont décrites par le FGDR dans sa
            page sur <a href={V.sources.fgdrDepots.url} target="_blank" rel="noopener noreferrer">les comptes et livrets
            bancaires</a>. Les règles ci-dessous sont celles connues au {V.maj}, susceptibles d'évoluer.
          </p>

          <h2 id="plafond">Le plafond de 100 000 € s'applique-t-il par compte ou par banque ?</h2>
          <Reponse>
            Le plafond de {euros(PLAFOND)} s'applique par client et par établissement, tous comptes confondus : compte
            courant, livrets, comptes à terme et compte espèces d'un PEA y sont additionnés. Ouvrir plusieurs livrets dans
            la même banque n'ajoute rien. Deux établissements distincts offrent chacun leur plafond.
          </Reponse>
          <p>
            Une subtilité : le plafond vise l'établissement agréé, pas l'enseigne. Deux marques commerciales exploitées par
            une même entité juridique n'ont qu'un seul plafond ; deux banques d'un même groupe mais juridiquement distinctes
            peuvent en avoir deux. Le statut juridique figure dans les conditions de votre banque, et le FGDR peut le
            préciser.
            {/* À VÉRIFIER : cas des banques d'un même groupe (un plafond par entité agréée), non confirmé en source primaire dans cette session. */}
          </p>
          <p>
            Le plafond se compte en outre par personne : un couple dont chaque membre détient des comptes personnels dispose
            d'un plafond de {euros(PLAFOND)} pour chacun, et non d'un plafond commun. Pour la logique voisine appliquée aux
            contrats d'assurance-vie, voir{" "}
            <a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">garantie et répartition entre plusieurs contrats</a>.
          </p>

          <h2 id="couvert">Quels comptes sont couverts par la garantie des dépôts, et lesquels ne le sont pas ?</h2>
          <Reponse>
            Sont couverts les comptes courants, les livrets (Livret A, LDDS, LEP, livret jeune), les comptes à terme, le
            CEL, le PEL, le PEP bancaire et les comptes espèces liés à un PEA ou à un PER détenu en banque. Ne le sont
            pas l'assurance-vie, la capitalisation, les titres, la monnaie électronique et les crypto-actifs.
          </Reponse>
          <Tableau
            legende="Ce que couvre la garantie des dépôts (selon le site du FGDR consulté en décembre 2026)"
            colonnes={["Type de placement", "Garantie des dépôts (FGDR)", "Régime applicable"]}
            lignes={[
              ["Compte courant, compte à vue", "Couvert", "Plafond par client et par établissement"],
              ["Livret A, LDDS, LEP, livret jeune", "Couvert", "Plafond par client et par établissement, tous livrets d'une même banque confondus"],
              ["Compte à terme, CEL, PEL, PEP bancaire", "Couvert", "Plafond par client et par établissement"],
              ["Compte espèces d'un PEA ou d'un PER en banque", "Couvert", "Dépôts : même plafond que les autres comptes"],
              ["Titres d'un PEA ou d'un compte-titres", "Non couvert par ce régime", "Garantie des titres, voir le guide dédié"],
              ["Assurance-vie, contrat de capitalisation", "Non couvert", "FGAP, voir le guide dédié"],
              ["PER, PERP, PERCO assurantiels", "Non couvert", "Régime des contrats d'assurance"],
              ["Monnaie électronique, crypto-actifs, or", "Non couvert", "Hors garantie des dépôts"],
              ["Contenu d'un coffre-fort, dépôts non nominatifs", "Non couvert", "Hors garantie des dépôts"],
            ]}
          />
          <p>
            Les titres suivent un régime distinct, détaillé dans le guide{" "}
            <a href="/guide/garantie-des-titres-pea-compte-titres-faillite-courtier">garantie des titres : PEA, compte-titres
            et faillite du courtier</a>. Pour l'assurance-vie, voir{" "}
            <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">que se passe-t-il si l'assureur fait faillite</a>.
          </p>

          <h2 id="joint">Comment un compte joint est-il garanti ?</h2>
          <Reponse>
            Selon le FGDR, le solde d'un compte joint est réparti à parts égales entre les cotitulaires, sauf clause
            contraire. La part de chacun s'ajoute à ses autres dépôts dans la même banque, et le plafond de{" "}
            {euros(PLAFOND)} s'applique à chaque cotitulaire séparément.
          </Reponse>
          <p>
            Dans un cas fictif, deux cotitulaires détiennent ensemble {euros(PATRIMOINE)} sur un compte joint, sans autre
            dépôt dans l'établissement. Chacun est réputé détenir {euros(partJoint)} : {euros(couvert(partJoint))} sont
            couverts pour chacun, soit {euros(couvertJoint)} au total, et {euros(horsPlafond(partJoint))} restent
            au-dessus du plafond pour chacun. Si l'un des deux possède aussi un livret personnel dans la même banque, sa part
            du compte joint s'y additionne : le résultat dépend donc de la répartition réelle des dépôts.
          </p>

          <h2 id="temporaires">Une somme reçue récemment, après une vente ou un héritage, est-elle mieux protégée ?</h2>
          <Reponse>
            Oui, temporairement. Pour des sommes reçues moins de {V.depotsTemporairesMois} mois avant la défaillance
            (vente d'un logement, héritage, capital de retraite, indemnité de rupture de contrat de travail), le plafond
            peut être relevé du montant de l'opération, jusqu'à {euros(V.depotsTemporairesMax)} supplémentaires par
            événement.
          </Reponse>
          <p>
            Cette mesure vise les moments de la vie où un capital transite sur un compte bancaire : le produit de la vente
            d'un bien immobilier avant un nouveau projet, un capital reçu au départ à la retraite, une succession. Elle
            suppose que l'événement relève des catégories prévues et soit justifié. Les dommages corporels font l'objet d'une
            règle particulière. Pour un cas précis, le FGDR est l'interlocuteur à consulter.
          </p>
          <ARetenir
            points={[
              `Le relèvement dure ${V.depotsTemporairesMois} mois : il ne remplace pas une répartition durable des dépôts.`,
              `Il est borné à ${euros(V.depotsTemporairesMax)} supplémentaires par événement.`,
              "Les catégories d'opérations éligibles sont limitativement listées par le FGDR.",
            ]}
          />

          <h2 id="delai">En combien de temps est-on indemnisé si la banque est défaillante ?</h2>
          <Reponse>
            Le FGDR indique un délai de {V.depotsDelaiJoursOuvrables} jours ouvrables à compter de la date à laquelle les
            dépôts deviennent indisponibles. C'est le délai annoncé par le fonds pour les dépôts éligibles ; il suppose que
            les informations nécessaires soient disponibles pour établir le montant dû à chaque client.
          </Reponse>
          <p>
            Dans l'intervalle, l'accès aux comptes peut être suspendu. Les besoins courants (loyer, charges, prélèvements)
            sont à anticiper ; c'est pourquoi certains ménages conservent, selon leur situation, une réserve accessible dans
            un second établissement. L'indemnisation se fait dans les limites du plafond ; au-delà, le client devient créancier de la
            banque dans la procédure de liquidation, pour un montant et un délai incertains. Les étapes sont détaillées sur la{" "}
            <a href={V.sources.fgdrProcedure.url} target="_blank" rel="noopener noreferrer">page procédure du FGDR</a>.
          </p>

          <h2 id="neobanques">Une banque en ligne ou une néobanque européenne est-elle couverte ?</h2>
          <Reponse>
            Pour la succursale d'une banque dont le siège est dans l'Espace économique européen, c'est en principe la
            garantie du pays d'origine qui joue, avec un plafond harmonisé de {euros(PLAFOND)} dans l'Union. Hors de l'EEE,
            une succursale n'est couverte par le FGDR que si elle y adhère. Les fonds en monnaie électronique ne sont pas des dépôts.
          </Reponse>
          <p>
            Selon la fiche du FGDR sur les néobanques, le fonds n'agit alors qu'en relais pour les succursales d'établissements
            européens opérant en France : le dossier de remboursement relève du système de garantie du pays du siège. Le
            statut de chaque service (compte de dépôt auprès d'un établissement de crédit, ou compte de paiement en monnaie
            électronique) figure dans les conditions générales ; il détermine si la garantie s'applique. L'application sur un
            cas précis relève des documents contractuels.
            {/* À VÉRIFIER : exemples nominatifs (néobanques / pays de garantie) volontairement non cités ; règle EEE confirmée en source secondaire, fiche FGDR néobanques de 2018 non relue intégralement. */}
          </p>

          <h2 id="assurance-vie">Que devient une assurance-vie souscrite via une banque si la banque tombe ?</h2>
          <Reponse>
            Le contrat reste en principe inchangé : l'assureur est le débiteur, la banque n'étant que le distributeur. En
            cas de difficulté de l'assureur, la protection relève du FGAP, et non du FGDR. Cette distinction explique
            pourquoi l'assurance-vie ne compte pas dans le plafond des dépôts bancaires.
          </Reponse>
          <p>
            Le FGDR le précise sur sa page consacrée aux comptes et livrets. Le régime du FGAP est présenté dans le guide{" "}
            <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">assurance-vie et défaillance de l'assureur</a> ;
            les risques propres au contrat sont rappelés dans{" "}
            <a href="/guide/risques-assurance-vie">les risques de l'assurance-vie</a>. Les unités de compte, elles, restent
            exposées aux marchés : la garantie en cas de faillite ne protège jamais contre une baisse de valeur.
          </p>

          <h2 id="exemple">Que couvre la garantie si l'on répartit {euros(PATRIMOINE)} entre une, deux ou trois banques ?</h2>
          <Reponse>
            Avec {euros(PATRIMOINE)} de dépôts dans une seule banque, {euros(couvert(EX.banqueUnique))} sont couverts et{" "}
            {euros(horsPlafond(EX.banqueUnique))} dépassent le plafond. Répartis en deux banques à parts égales,{" "}
            {euros(scenarios[1].repartition.reduce((a, s) => a + couvert(s), 0))} sont couverts. Avec trois établissements,
            l'intégralité de l'exemple est couverte.
          </Reponse>
          <p>
            <strong>Exemple illustratif, sans lien avec un cas réel.</strong> Hypothèses : un seul titulaire, des dépôts
            éligibles uniquement (comptes et livrets), aucun dépôt temporaire, aucun autre compte dans ces établissements,
            plafond de {euros(PLAFOND)} par établissement. Calcul : pour chaque établissement, montant couvert = minimum
            (solde ; {euros(PLAFOND)}) ; montant au-dessus du plafond = solde moins montant couvert.
          </p>
          <Tableau
            legende={`Dépôts de ${euros(PATRIMOINE)} selon leur répartition (plafond : ${euros(PLAFOND)} par établissement)`}
            colonnes={["Scénario", "Soldes par établissement", "Couvert par le FGDR", "Au-dessus du plafond"]}
            lignes={lignesExemple}
          />
          <p>
            Ce tableau n'est pas une recommandation : il montre seulement l'effet arithmétique du plafond. Multiplier les
            établissements a aussi des contraintes (frais éventuels, suivi, successions plus lourdes) et ne réduit pas
            les autres risques de l'épargne, comme l'inflation. Les trois répartitions ne sont pas équivalentes selon les
            objectifs et la situation de chacun. Pour la réflexion sur le nombre de contrats et de
            comptes, voir{" "}
            <a href="/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition">diversifier son épargne : combien de contrats, quelle répartition</a>.
          </p>

          <h2 id="pour-qui">Pour qui le plafond de garantie compte-t-il le plus ?</h2>
          <Reponse>
            Il compte surtout pour les foyers dont les liquidités dépassent {euros(PLAFOND)} dans un même établissement, ou
            qui reçoivent un capital qu'ils laissent sur un compte. Pour des dépôts très inférieurs au plafond, la question
            se pose moins, et d'autres risques, comme l'inflation, pèsent davantage.
          </Reponse>
          <PourQui
            pour={[
              "Les foyers dont les dépôts bancaires dépassent nettement le plafond dans un seul établissement.",
              "Les personnes qui reçoivent un capital (vente, héritage, départ en retraite) et le laissent sur un compte.",
              "Les épargnants qui détiennent livrets, compte à terme et comptes courants dans la même banque.",
            ]}
            pasPour={[
              "Les personnes dont l'ensemble des dépôts reste très inférieur au plafond dans chaque banque.",
              "Celles dont l'épargne est surtout investie en assurance-vie ou en titres, qui relèvent d'autres régimes.",
            ]}
          />
          <p>
            La question du plafond se pose avant tout pour la part d'épargne conservée en liquidités. Pour un capital destiné à
            la retraite, le sujet est plus large : voir{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">krach avant la retraite : que faire</a> et{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie pour la retraite</a>. Les enveloppes
            titres, comme le PEA, sont traitées dans{" "}
            <a href="/guide/pea-banque-ou-courtier">PEA en banque ou chez un courtier</a>.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            La garantie des dépôts répond à un risque précis et rare : la banque qui ne peut plus restituer les sommes
            déposées. Elle indemnise jusqu'à {euros(PLAFOND)} par client et par établissement, selon les sites du FGDR
            consultés en décembre 2026, avec un délai affiché de {V.depotsDelaiJoursOuvrables} jours ouvrables. Elle ne
            couvre ni l'assurance-vie, ni les titres, ni la monnaie électronique, ni la perte de valeur ou l'inflation.
            Pour les montants élevés, la question utile est celle de la répartition des dépôts, selon
            la situation de chacun, et non celle d'une alarme.
          </p>
          <p>
            Pour situer vos dépôts parmi vos autres placements, vous pouvez utiliser notre{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> puis, si vous le souhaitez, en parler lors du{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>. Pour une vue d'ensemble de l'espace, voir la{" "}
            <a href="/guide/mon-epargne-est-elle-protegee-checklist">check-list : mon épargne est-elle protégée ?</a>
          </p>

          <LiensConnexes
            liens={[
              ["/proteger-son-epargne", "Protéger son épargne : le hub"],
              ["/retraite-par-capitalisation", "Retraite par capitalisation : le hub"],
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/garantie-des-titres-pea-compte-titres-faillite-courtier", "Garantie des titres : PEA, compte-titres et faillite du courtier"],
              ["/guide/garantie-assurance-vie-fgap-faillite-assureur", "Assurance-vie : que se passe-t-il si l'assureur fait faillite ?"],
              ["/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition", "Diversifier son épargne : combien de contrats, quelle répartition ?"],
              ["/guide/mon-epargne-est-elle-protegee-checklist", "Mon épargne est-elle protégée ? La check-list en 12 points"],
              ["/guide/risques-assurance-vie", "Les risques de l'assurance-vie"],
              ["/guide/pea-banque-ou-courtier", "PEA : banque ou courtier ?"],
            ]}
          />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de votre
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont des illustrations
              pédagogiques sur hypothèses affichées, sans lien avec un cas réel. Les montants de garantie sont ceux affichés
              par le FGDR et consultés en décembre 2026 ; aucun mécanisme de garantie ne protège contre la perte de valeur d'un
              placement. Les règles citées sont connues au {V.maj} et susceptibles d'évoluer.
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
