import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S06 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuidePharmaciens.meta.js";

const pc = (n) => `${String(n).replace(".", ",")} %`;

export default function GuidePharmaciens() {
  const { base: b, complementaire: rc, invaliditeDeces: id, cumul, rachat, affilies: af } = C;

  return (
    <>
      <EnTetePL
        h1={meta.h1}
        sub="Base, complémentaire par répartition et par capitalisation : comment la CAVP construit la retraite d'un pharmacien titulaire, ce qu'elle coûte en 2026 et ce qui reste à organiser autour."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            La retraite d'un pharmacien libéral repose sur la CAVP : un régime de base en points, un régime complémentaire mêlant répartition et capitalisation, et un régime invalidité-décès. En 2026, la CAVP compte {af.actifs.toLocaleString("fr-FR")} pharmaciens actifs pour {af.retraitesDroitsDirects.toLocaleString("fr-FR")} retraités de droits directs ({af.date}). Le niveau de pension dépend de la carrière et des cotisations versées ; il ne remplace pas à lui seul le revenu d'activité.
          </EnBref>
          <Sommaire
            items={[
              ["fonctionnement", "Comment fonctionne la retraite d'un pharmacien d'officine ?"],
              ["cotisations", "Combien cotise un pharmacien libéral en 2026 ?"],
              ["calcul", "Comment la CAVP calcule-t-elle la pension ?"],
              ["age", "À quel âge partir à la retraite ?"],
              ["cumul", "Peut-on cumuler retraite et activité ?"],
              ["officine", "La cession de l'officine peut-elle financer la retraite ?"],
              ["epargne", "Quelles pistes d'épargne pour compléter la CAVP ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="CAVP">
            Caisse d'assurance vieillesse des pharmaciens, section professionnelle de la CNAVPL qui gère la retraite de base, la retraite complémentaire et l'invalidité-décès des pharmaciens libéraux.
          </Definition>

          <h2 id="fonctionnement">Comment fonctionne la retraite d'un pharmacien d'officine ?</h2>
          <Reponse>
            Un pharmacien titulaire cotise à la CAVP à trois étages : un régime de base calculé en points, un régime complémentaire composé d'une part par répartition et d'une part par capitalisation, et un régime invalidité-décès forfaitaire. Les biologistes conventionnés relèvent en plus d'un régime de prestations complémentaires de vieillesse.
          </Reponse>
          <p>
            Le régime PCV des biologistes, propre à leur exercice, n'est pas détaillé ici. Ces régimes sont obligatoires et alimentés par les cotisations sur le revenu d'activité non salarié, transmis à la CAVP par l'administration fiscale. Pour un pharmacien exerçant en société d'exercice libéral (SEL), la rémunération liée à l'activité libérale doit être déclarée dans les rubriques fiscales de bénéfices non commerciaux. Pour comparer ce schéma aux autres caisses, voir <LienPL slug="comparatif-caisses-retraite-liberaux" />.
          </p>

          <h2 id="cotisations">Combien cotise un pharmacien libéral en 2026 ?</h2>
          <Reponse>
            En 2026, la CAVP appelle 8,73 % du revenu jusqu'à 48 060 euros, puis 1,87 % jusqu'à cinq fois ce plafond, pour la retraite de base. S'ajoutent une part complémentaire par répartition de 7 657 euros, une part par capitalisation de 2 906 à 17 436 euros selon le revenu, et 696 euros d'invalidité-décès.
          </Reponse>
          <Tableau
            legende="Cotisations CAVP du pharmacien libéral en 2026 (source : CAVP)"
            colonnes={["Régime", "Cotisation 2026", "Précision"]}
            lignes={[
              ["Vieillesse de base, tranche 1", `${pc(b.tauxT1)} du revenu jusqu'à ${euros(C.pass)}`, "Plafond de la Sécurité sociale 2026"],
              ["Vieillesse de base, tranche 2", `${pc(b.tauxT2)} du revenu jusqu'à ${b.plafondT2Pass} plafonds`, "Cotisation minimale de " + euros(b.cotisationMinimale) + " si l'assiette est inférieure à " + euros(b.assietteMinimale)],
              ["Complémentaire, répartition", euros(rc.repartition), `Taux d'appel de ${pc(rc.tauxAppelPct)} en 2026 : l'excédent ne crée aucun droit`],
              ["Complémentaire, capitalisation", `${euros(rc.capitalisationMin)} à ${euros(rc.capitalisationMax)}`, `De 2 à 12 fois la cotisation de référence (${euros(rc.cotisationReference)}), selon le revenu`],
              ["Invalidité-décès", euros(id.cotisation), "Forfaitaire"],
            ]}
          />
          <p>
            Le revenu d'assiette est celui de l'avant-dernière année (2024 pour 2026). La CAVP permet de faire établir la cotisation provisionnelle sur une estimation du revenu de l'année, sur demande avant le 30 juin 2026, avec régularisation ensuite. Les cotisations obligatoires sont déductibles du bénéfice imposable (article 154 bis du CGI) ; en cas de dérogation de classe, la part supérieure à la classe d'affectation s'inscrit dans le plafond Madelin. Voir aussi <LienPL slug="cotisations-retraite-liberaux-regimes" /> pour la logique commune aux caisses.
          </p>

          <h2 id="calcul">Comment la CAVP calcule-t-elle la pension ?</h2>
          <Reponse>
            La retraite de base est un nombre de points multiplié par la valeur du point, 0,6599 euro en 2026. Le complémentaire par répartition vaut le nombre d'annuités multiplié par 328,80 euros. Le complémentaire par capitalisation convertit le capital constitué en rente viagère selon l'âge, la mortalité et la réversion éventuelle.
          </Reponse>
          <p>
            Pour une carrière entière de {rc.annuitesCarriereEntiere.toString().replace(".", ",")} annuités et une retraite à taux plein à 67 ans, la CAVP indique une allocation de {euros(rc.pensionCarriereEntiere)} par an pour la part complémentaire par répartition, majorée de {pc(rc.majoration3Enfants)} pour trois enfants élevés. Ce chiffre ne couvre ni la base, ni la capitalisation, dont le montant varie avec les cotisations versées. La CAVP publie un simulateur sur son site pour estimer ses droits.
          </p>
          <p>
            La CAVP ne fournit pas ici de montant de pension moyen : le niveau réel dépend du nombre d'années cotisées, de la classe de cotisation et du revenu, et se vérifie sur le relevé de compte de la caisse ou son simulateur (la caisse publie aussi des chiffres clés actualisés). Pour situer cette pension par rapport au dernier revenu, voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />. Pour la réversion, le choix pour la capitalisation est définitif et se fait à la liquidation, à un taux de 50 à 100 % ; au-delà de 50 %, un versement complémentaire est demandé.
          </p>

          <h2 id="age">À quel âge partir à la retraite ?</h2>
          <Reponse>
            Le taux plein est automatique à 67 ans pour le complémentaire par répartition. Avant, l'âge légal dépend de la génération, et la loi de financement de la Sécurité sociale pour 2026 suspend jusqu'en janvier 2028 son relèvement. Une minoration de 1,25 % par trimestre manquant s'applique dans la base, avec des départs anticipés possibles.
          </Reponse>
          <p>
            L'âge légal exact dépend de l'année de naissance : le calendrier de relèvement prévu par la réforme de 2023 est suspendu jusqu'en janvier 2028 par la LFSS pour 2026, et la caisse indique à chaque affilié l'âge applicable à sa génération. Selon la CAVP, une surcote de {pc(C.surcoteParTrimestrePct)} par trimestre supplémentaire s'applique à partir de l'âge légal augmenté d'un trimestre, dans la limite de quatre trimestres par an. Des départs anticipés existent pour carrière longue (dès 58 ans selon l'âge de début d'activité), inaptitude (dès 62 ans) ou handicap (dès 55 ans), et la retraite progressive est possible dès {C.retraiteProgressiveAge} ans sous conditions. Il est aussi possible de racheter jusqu'à {rachat.trimestresBaseMax} trimestres de base et jusqu'à {rachat.anneesCapitalisationMax} années de cotisations en capitalisation, sous conditions et à un coût fixé par la caisse.
          </p>

          <h2 id="cumul">Peut-on cumuler retraite et activité ?</h2>
          <Reponse>
            Oui. Le cumul intégral suppose d'avoir liquidé toutes ses retraites obligatoires au taux plein et ouvre droit à une seconde pension. Sinon, le cumul est plafonné : les pensions CAVP sont réduites si le revenu libéral dépasse 48 060 euros nets par an. Les règles changent pour les retraites liquidées dès 2027.
          </Reponse>
          <p>
            En cumul intégral en 2026, la seconde pension de base est plafonnée à {euros(cumul.secondePensionBaseMax)} et celle du complémentaire par répartition est minorée de {cumul.coefSecondeComplementairePct} %. La CAVP recommande d'attendre la cessation de toutes les activités avant de liquider les secondes pensions. Pour les pensions liquidées à compter du 1er janvier 2027, la caisse a publié une notice distincte (« CER – Pensions liquidées à compter du 1er janvier 2027 ») : ses règles, que cette page ne détaille pas, se consultent directement sur cavp.fr avant toute demande de liquidation. Pour les règles générales, voir <LienPL slug="cumul-emploi-retraite-liberal" /> et notre <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">guide du cumul emploi-retraite</Link>.
          </p>

          <h2 id="officine">La cession de l'officine peut-elle financer la retraite ?</h2>
          <Reponse>
            Elle peut en constituer une part importante, mais rien ne l'assure : le prix dépend de l'officine et du marché, la plus-value est imposable sauf exonération, et le calendrier compte. La CAVP rappelle que la date de départ à la retraite fait courir un délai de 24 mois pour certaines exonérations.
          </Reponse>
          <p>
            Pour un titulaire, la cession combine un produit à placer, une fiscalité de plus-value à étudier avec l'expert-comptable et, en SEL, un schéma rémunération-dividendes qui influe sur les droits à retraite : voir <LienPL slug="transmission-cabinet-patientele-retraite" /> et <LienPL slug="societe-exercice-selarl-sasu-retraite" />. Le CGI prévoit des régimes d'exonération ou d'allègement de plus-value professionnelle, notamment liés au départ à la retraite ou à la transmission de l'activité ; leurs conditions (durée d'activité, calendrier, taille de l'entreprise, nature des biens cédés) sont précises et ne sont pas détaillées ici. Elles se vérifient avec un expert-comptable ou un fiscaliste avant toute décision, jamais par hypothèse, et aucun montant d'exonération ne doit être présumé.
          </p>

          <h2 id="epargne">Quelles pistes d'épargne pour compléter la CAVP ?</h2>
          <Reponse>
            Selon la situation, un pharmacien peut compléter la CAVP par un plan d'épargne retraite, une assurance-vie, un compte-titres ou de l'immobilier locatif. Chaque solution a ses contreparties : blocage ou fiscalité de sortie, frais, risque de perte en capital. Le choix dépend de l'horizon, de la tranche d'imposition et du patrimoine existant.
          </Reponse>
          <Tableau
            legende="Pistes d'épargne complémentaire (présentation générale, non personnalisée)"
            colonnes={["Piste", "Atout", "Contrepartie"]}
            lignes={[
              ["PER individuel", "Versements déductibles dans les limites de la déduction (voir le guide)", "Capital bloqué jusqu'à la retraite sauf cas de déblocage ; fiscalité à la sortie"],
              ["Assurance-vie", "Disponibilité, fiscalité allégée après 8 ans, transmission", "Frais, risque de perte en capital sur les supports en unités de compte"],
              ["Compte-titres, PEA", "Souplesse, univers d'investissement large", "Risque de perte en capital, fiscalité des gains"],
              ["Immobilier locatif, SCPI", "Revenus complémentaires potentiels", "Illiquidité, vacance, frais, fiscalité des revenus fonciers"],
            ]}
          />
          <p>
            Le Madelin n'est plus souscriptible depuis le 1er octobre 2020 ; les contrats existants se poursuivent. Pour choisir entre enveloppes, voir <LienPL slug="per-madelin-liberaux" /> et <LienPL slug="assurance-vie-scpi-lmnp-liberaux" />. Les performances passées ne préjugent pas des performances futures.
          </p>

          <ARetenir
            points={[
              "La CAVP combine un régime de base en points, un complémentaire (répartition et capitalisation) et l'invalidité-décès.",
              "Le taux plein du complémentaire est atteint à 67 ans ; la minoration est de 1,25 % par trimestre manquant dans la base.",
              "Le cumul emploi-retraite change pour les pensions liquidées à compter de 2027 : à vérifier auprès de la caisse avant de liquider.",
              "Cession d'officine, SEL et épargne complémentaire se préparent ensemble, avec l'expert-comptable.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "CAVP — Vos cotisations (régime vieillesse de base, complémentaire, invalidité-décès)", url: "https://www.cavp.fr/votre-profil/pharmacien-en-activite/vos-cotisations" },
              { label: "CAVP — Comment votre retraite de pharmacien libéral est-elle calculée ?", url: "https://www.cavp.fr/pr%C3%A9parer-votre-retraite/comment-votre-retraite-est-elle-calcul%C3%A9e" },
              { label: "CAVP — À quel âge prendre votre retraite ?", url: "https://www.cavp.fr/pr%C3%A9parer-votre-retraite/%C3%A0-quel-%C3%A2ge-prendre-votre-retraite" },
              { label: "CAVP — Le cumul emploi-retraite dans le cadre de l'activité libérale", url: "https://www.cavp.fr/votre-profil/vous-souhaitez-cumuler-retraite-et-activit%C3%A9-lib%C3%A9rale/le-cumul-emploi-retraite-dans-le-cadre-de-lactivit%C3%A9-lib%C3%A9rale" },
              { label: "CAVP — La déduction fiscale", url: "https://www.cavp.fr/votre-profil/pharmacien-en-activite/la-d%C3%A9duction-fiscale" },
              { label: "CAVP — La population des affiliés en quelques chiffres", url: "https://www.cavp.fr/qui-sommes-nous/cavp-en-quelques-chiffres" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "pension-moyenne-taux-remplacement-liberaux",
              "per-madelin-liberaux",
              "transmission-cabinet-patientele-retraite",
              "societe-exercice-selarl-sasu-retraite",
              "comparatif-caisses-retraite-liberaux",
              "assurance-vie-scpi-lmnp-liberaux",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/cumul-emploi-retraite-comment-ca-marche", "Le cumul emploi-retraite"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de pharmacien libéral." />
    </>
  );
}
