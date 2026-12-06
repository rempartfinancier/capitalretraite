import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S05 as C } from "../../components/hypotheses-pl.js";
import { PL_S13 } from "../../components/hypotheses-pl.js";
import meta from "./GuideInfirmiersKines.meta.js";

const pc = (n) => `${String(n).replace(".", ",")} %`;
const PASS_2026 = 48060; // € — PASS 2026 (arrêté du 22 décembre 2025), même valeur que hypotheses.js

export default function GuideInfirmiersKines() {
  const { complementaire: c, revenusDrees2021: r } = C;
  const bas = Math.round(PASS_2026 * c.assietteMinPass);
  const haut = Math.round(PASS_2026 * c.assietteMaxPass);
  const cotisMin = Math.round((bas * c.tauxProportionnel2026) / 100);
  const cotisMax = Math.round((haut * c.tauxProportionnel2026) / 100);
  const cotisExemple = Math.round((C.exempleRevenu * c.tauxProportionnel2026) / 100);

  return (
    <>
      <EnTetePL
        h1={meta.h1}
        sub="Les étages de la retraite d'un auxiliaire médical libéral, ce qui change en 2026 pour le régime complémentaire, et la manière de mesurer l'écart avec son revenu d'activité."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un infirmier, un kiné ou un autre auxiliaire médical libéral cotise à un régime de base géré par la CNAVPL, puis à la CARPIMKO pour le régime complémentaire, l'ASV (s'il est conventionné) et l'invalidité-décès. Depuis le 1er janvier {C.annee}, la cotisation complémentaire est proportionnelle aux revenus ({pc(c.tauxProportionnel2026)}), sans part forfaitaire. Ces régimes remplacent en partie seulement le revenu d'activité.
          </EnBref>
          <Sommaire
            items={[
              ["fonctionnement", "Comment fonctionne la retraite d'un auxiliaire médical libéral ?"],
              ["reforme-2026", "Qu'est-ce qui change en 2026 pour le régime complémentaire ?"],
              ["asv", "Qu'est-ce que l'ASV d'un professionnel conventionné ?"],
              ["invalidite", "Que couvre l'invalidité-décès ?"],
              ["depart", "À quel âge et à quelles conditions partir ?"],
              ["cumul", "Peut-on cumuler retraite et activité, et que dit-on des remplaçants ?"],
              ["ecart", "Comment mesurer l'écart avec son revenu et quelles pistes ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="CARPIMKO">
            caisse autonome de retraite et de prévoyance des infirmiers, masseurs-kinésithérapeutes, pédicures-podologues, orthophonistes et orthoptistes libéraux, qui gère leur régime complémentaire, leur ASV et leur couverture invalidité-décès.
          </Definition>

          <h2 id="fonctionnement">Comment fonctionne la retraite d'un auxiliaire médical libéral ?</h2>
          <Reponse>
            La retraite d'un auxiliaire médical libéral se compose de plusieurs régimes : le régime de base des libéraux, géré par la CNAVPL, le régime complémentaire de la CARPIMKO, l'ASV réservé aux professionnels conventionnés, et une couverture invalidité-décès. Chaque régime a ses cotisations, ses points ou règles de calcul, et sa propre valeur de service.
          </Reponse>
          <p>
            Le régime de base est commun à toutes les professions libérales : en {PL_S13.annee}, la cotisation est de {pc(PL_S13.tauxT1)} sur la tranche de revenus jusqu'à un plafond de la Sécurité sociale (PASS, {euros(PASS_2026)}) et de {pc(PL_S13.tauxT2)} jusqu'à {PL_S13.multiplePassT2} PASS (CNAVPL). La CARPIMKO affiche sur son site un taux arrondi à 8,7 % : l'écart avec le taux de la CNAVPL est un arrondi d'affichage, et le taux de référence reste celui du barème officiel en vigueur. Son fonctionnement est détaillé dans notre page sur les <LienPL slug="cotisations-retraite-liberaux-regimes" />.
          </p>
          <Tableau
            colonnes={["Étage", "Qui le gère", "À qui il s'adresse"]}
            lignes={[
              ["Régime de base", "CNAVPL (cotisations et pensions via la caisse)", "Tous les libéraux affiliés"],
              ["Régime complémentaire", "CARPIMKO", "Infirmiers, kinés, pédicures-podologues, orthophonistes, orthoptistes"],
              ["ASV (avantage social vieillesse)", "CARPIMKO, avec participation de l'Assurance maladie", "Professionnels conventionnés"],
              ["Invalidité-décès", "CARPIMKO", "Professionnels affiliés"],
            ]}
            legende="Architecture des régimes d'un auxiliaire médical libéral. Sources : CARPIMKO, CNAVPL."
          />
          <p>
            Pour situer ces régimes parmi les autres caisses, voir le <LienPL slug="comparatif-caisses-retraite-liberaux" />.
          </p>

          <h2 id="reforme-2026">Qu'est-ce qui change en 2026 pour le régime complémentaire ?</h2>
          <Reponse>
            Selon l'arrêté du 14 novembre 2025, la cotisation forfaitaire du régime complémentaire de la CARPIMKO est supprimée depuis le 1er janvier {C.annee}. Elle est remplacée par une cotisation proportionnelle de {pc(c.tauxProportionnel2026)} appliquée aux revenus du régime de base, entre {c.assietteMinPass} et {c.assietteMaxPass} PASS. Les points sont calculés à partir de la cotisation versée.
          </Reponse>
          <p>
            Pour l'année 2025, le décret n° 2025-1076 du 10 novembre 2025 fixait encore un forfait de {euros(c.forfait2025)} et un taux de {pc(c.taux2025)}. En {C.annee}, l'assiette va de {euros(bas)} ({c.assietteMinPass} PASS) à {euros(haut)} ({c.assietteMaxPass} PASS), ce qui donne une cotisation annuelle comprise entre {euros(cotisMin)} et {euros(cotisMax)}. En l'absence de déclaration de revenus, la cotisation est calculée sur l'assiette maximale.
          </p>
          <p>
            Ces montants reposent sur le décret et l'arrêté cités ; le site de la CARPIMKO n'a pas pu être consulté lors de la rédaction, et un décret du 29 mai 2026, entré en vigueur le 1er juillet 2026, modifie certains régimes complémentaires sans que son effet sur la CARPIMKO ait été vérifié. Avant tout calcul, il convient de recouper ces chiffres avec la page « mes cotisations » de la CARPIMKO. La valeur du point du régime complémentaire et son prix d'achat ne sont pas publiés ici : ils figurent dans les documents de la caisse.
          </p>
          <p>
            Exemple purement illustratif, fondé sur une hypothèse pédagogique et non sur une moyenne : pour un revenu net d'activité de {euros(C.exempleRevenu)}, la cotisation complémentaire {C.annee} serait de {euros(cotisExemple)} ({pc(c.tauxProportionnel2026)} × {euros(C.exempleRevenu)}). La cotisation suit désormais les revenus : elle augmente quand ils augmentent et baisse quand ils baissent, avec les points correspondants.
          </p>

          <h2 id="asv">Qu'est-ce que l'ASV d'un professionnel conventionné ?</h2>
          <Reponse>
            L'avantage social vieillesse est un régime de retraite supplémentaire propre aux professionnels de santé conventionnés. Sa cotisation est financée à la fois par le professionnel et par l'Assurance maladie. Il n'existe pas pour un professionnel non conventionné. Les montants de cotisation et la valeur de service sont fixés par la caisse et réévalués régulièrement.
          </Reponse>
          <p>
            Le caractère conventionné est donc un critère à connaître avant toute estimation : deux auxiliaires médicaux de même revenu n'auront pas les mêmes droits selon qu'ils sont conventionnés ou non. Les barèmes de l'ASV changent selon les années ; consultez la page « mes cotisations » de la CARPIMKO et votre relevé de points avant de chiffrer votre pension.
          </p>
          <p>
            Le montant de la cotisation ASV, la part prise en charge par l'Assurance maladie et la valeur du point ne sont pas chiffrés ici : aucune source officielle n'a pu être lue directement, et les montants relevés dans des extraits non officiels n'ont pas été retenus. Les chiffres de référence se trouvent auprès de la CARPIMKO.
          </p>

          <h2 id="invalidite">Que couvre l'invalidité-décès ?</h2>
          <Reponse>
            Le régime invalidité-décès de la CARPIMKO protège le professionnel en cas d'invalidité ou de décès : il ne génère pas de droits à la retraite. La cotisation est un montant unique : le décret 2025-1076 l'a fixée à {euros(C.invaliditeDeces2025)} pour 2025 ; la valeur 2026 est à vérifier auprès de la caisse.
          </Reponse>
          <p>
            Les conditions d'attribution (durée d'affiliation, taux d'incapacité, prestations versées) sont propres à la caisse. Cette couverture ne remplace pas nécessairement une prévoyance individuelle adaptée au niveau de revenu et de charges, sujet distinct de la retraite.
          </p>

          <h2 id="depart">À quel âge et à quelles conditions partir ?</h2>
          <Reponse>
            L'âge légal de départ progresse de 62 à 64 ans selon l'année de naissance depuis la réforme de 2023, et le taux plein s'obtient avec la durée d'assurance requise ou à un âge plus avancé. La liquidation suppose en principe d'avoir cessé son activité libérale, sauf cumul. Chaque régime se vérifie auprès de la caisse.
          </Reponse>
          <p>
            Il s'agit d'une formulation générale : les âges propres à la CARPIMKO et à l'ASV (départ anticipé, inaptitude, coefficients) n'ont pas été vérifiés à la source et sont à confirmer auprès de la caisse. Un départ avant la durée d'assurance requise peut entraîner une minoration de la pension, et un report peut au contraire la majorer. Les leviers de rachat de trimestres ou de points, quand ils existent, sont présentés dans <LienPL slug="rachat-trimestres-points-liberaux" />. Pour comprendre la décote et la surcote, voir aussi notre{" "}
            <Link to="/guide/surcote-decote-retraite">guide sur la surcote et la décote</Link>.
          </p>

          <h2 id="cumul">Peut-on cumuler retraite et activité, et que dit-on des remplaçants ?</h2>
          <Reponse>
            Le cumul emploi-retraite est possible pour un libéral, avec des conditions qui dépendent de la liquidation de toutes les pensions et de l'atteinte du taux plein. Sans ces conditions, le revenu d'activité est plafonné. Ces règles pouvant évoluer, la caisse reste la référence à consulter.
          </Reponse>
          <p>
            Un résumé du guide de la CNAVPL évoque une modification des règles au 1er janvier 2027 (loi de financement de la sécurité sociale) : elle n'a pas été vérifiée et n'est donc pas décrite ici. Le détail des règles, caisse par caisse, est dans <LienPL slug="cumul-emploi-retraite-liberal" />. Notre{" "}
            <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">guide sur le cumul emploi-retraite</Link> en donne les principes généraux.
          </p>
          <p>
            Les remplaçants qui exercent à titre libéral sont en principe affiliés et cotisent sur leurs revenus libéraux, comme les titulaires (affiliation à confirmer selon la situation). Les règles précises d'affiliation et d'éventuelles réductions en début d'activité varient selon le statut et la date d'installation : elles se vérifient auprès de la caisse. En fin de carrière, la cession de la patientèle ou du cabinet peut compléter la retraite : voir <LienPL slug="transmission-cabinet-patientele-retraite" />.
          </p>

          <h2 id="ecart">Comment mesurer l'écart avec son revenu et quelles pistes ?</h2>
          <Reponse>
            Pour mesurer l'écart, on compare le revenu net mensuel souhaité à la retraite avec la pension nette estimée à partir des points de chaque régime. L'objectif de maintien du niveau de vie est un choix personnel. La pension d'un libéral est généralement inférieure à son revenu d'activité, l'écart variant selon la carrière et l'âge de départ.
          </Reponse>
          <p>
            À titre de repère, la DREES indique un revenu d'activité annuel moyen {" "}en 2021 de {euros(r.infirmiers)} pour les infirmiers libéraux et de {euros(r.kines)} pour les masseurs-kinésithérapeutes libéraux (euros constants, publication de septembre 2026). Ce sont des moyennes sur tous les profils, qui ne disent rien de la situation individuelle. Aucune pension moyenne officielle de la CARPIMKO n'a pu être exploitée ici ; le Conseil d'orientation des retraites relève que les pensions de cette caisse sont inférieures à celles d'autres caisses libérales, ce qui invite à examiner l'écart avec son revenu. Pour les ordres de grandeur de pension et de taux de remplacement, voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.
          </p>
          <p>
            Pour compléter une pension, un auxiliaire médical libéral peut notamment ouvrir un plan d'épargne retraite individuel (PER), dont les versements peuvent être déductibles dans certaines limites (voir <LienPL slug="per-madelin-liberaux" />), ou recourir à d'autres enveloppes. Chaque solution a ses contreparties : capital bloqué jusqu'à la retraite sauf cas de déblocage prévus par la loi, fiscalité à la sortie, frais, risque de perte en capital sur les supports en unités de compte. Le Madelin n'est plus ouvert aux nouvelles souscriptions depuis le 1er octobre 2020. Le{" "}
            <Link to="/simulateur-retraite">simulateur retraite</Link> donne un ordre de grandeur pédagogique.
          </p>

          <ARetenir
            points={[
              "La retraite d'un auxiliaire médical libéral repose sur plusieurs régimes : base (CNAVPL), complémentaire et ASV (CARPIMKO), plus l'invalidité-décès.",
              `Depuis le 1er janvier ${C.annee}, la cotisation complémentaire est proportionnelle aux revenus (${pc(c.tauxProportionnel2026)}), sans part forfaitaire.`,
              "L'ASV dépend du statut conventionné : à vérifier avant toute estimation de pension.",
              "Le relevé de points et une estimation du niveau de vie souhaité permettent de mesurer l'écart éventuel à combler.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Légifrance — arrêté du 14 novembre 2025 (régime complémentaire des professions libérales, JORF du 20 novembre 2025)", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000052604983" },
              { label: "Légifrance — décret n° 2025-1076 du 10 novembre 2025 (cotisations des régimes des professions libérales)", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000052565475" },
              { label: "DREES — revenu des professionnels de santé libéraux (publié le 15 septembre 2026)", url: "https://drees.solidarites-sante.gouv.fr/communique-de-presse-jeux-de-donnees/jeux-de-donnees/260915_revenu-des-professionnels-de-sante-liberaux" },
              { label: "CARPIMKO — site officiel de la caisse", url: "https://www.carpimko.com" },
              { label: "CNAVPL — régime de base des professions libérales", url: "https://www.cnavpl.fr" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "cotisations-retraite-liberaux-regimes",
              "pension-moyenne-taux-remplacement-liberaux",
              "per-madelin-liberaux",
              "cumul-emploi-retraite-liberal",
              "comparatif-caisses-retraite-liberaux",
              "transmission-cabinet-patientele-retraite",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/surcote-decote-retraite", "Surcote et décote"],
              ["/bilan-retraite", "Bilan retraite"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de professionnel libéral." />
    </>
  );
}
