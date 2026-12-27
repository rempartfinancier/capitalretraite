import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S05 as R } from "../../components/hypotheses-pl.js";
import { PL_S25 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideOrthophonistes.meta.js";

const pc = (n) => `${String(n).replace(".", ",")} %`;
const PASS_2026 = 48060; // € — PASS 2026 (arrêté du 22 décembre 2025), même valeur que hypotheses.js

export default function GuideOrthophonistes() {
  const c = R.complementaire;
  const bas = Math.round(PASS_2026 * c.assietteMinPass);
  const haut = Math.round(PASS_2026 * c.assietteMaxPass);
  const cot = (rev) => Math.round((Math.min(Math.max(rev, 0), haut) * c.tauxProportionnel2026) / 100);
  const cotA = cot(C.exempleRevenu);
  const cotB = cot(C.exempleRevenuBas);

  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="Vos cotisations à la CARPIMKO depuis la réforme de 2026, l'ASV si vous êtes conventionné, et ce que deviennent vos années de remplacement ou de salariat."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un orthophoniste libéral cotise à la CNAVPL pour le régime de base, puis à la CARPIMKO pour le régime complémentaire et l'invalidité-décès, avec en plus l'ASV s'il est conventionné. Depuis le 1er janvier {C.annee}, la cotisation complémentaire est proportionnelle aux revenus ({pc(c.tauxProportionnel2026)}), sans part forfaitaire. Ces régimes ne remplacent qu'une partie du revenu d'activité.
          </EnBref>
          <Sommaire
            items={[
              ["caisse", "Quelle caisse de retraite pour un orthophoniste libéral ?"],
              ["cotisation", "Que cotise un orthophoniste en 2026 ?"],
              ["conventionnement", "Le conventionnement change-t-il les droits ?"],
              ["parcours", "Remplacement, salariat, libéral : comment se construisent les droits ?"],
              ["depart", "À quel âge partir et peut-on continuer à exercer ?"],
              ["ecart", "Comment savoir ce qu'il vous manquera, et le compléter ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="ASV">
            avantage social vieillesse : régime de retraite supplémentaire des professionnels de santé conventionnés, dont la cotisation est financée à la fois par le professionnel et par l'Assurance maladie.
          </Definition>

          <h2 id="caisse">Quelle caisse de retraite pour un orthophoniste libéral ?</h2>
          <Reponse>
            La CARPIMKO gère la retraite complémentaire, l'ASV des conventionnés et l'invalidité-décès des orthophonistes libéraux, avec les infirmiers, kinés, pédicures-podologues et orthoptistes. Le régime de base est commun à tous les libéraux : il relève de la CNAVPL, la caisse assurant la collecte et le versement des pensions.
          </Reponse>
          <p>
            Cette page s'en tient à ce qui concerne l'orthophoniste. Les règles communes à tous les auxiliaires médicaux, dont le fonctionnement de l'ASV, sont dans notre guide sur la <LienPL slug="infirmiers-kines-retraite-carpimko">retraite d'un infirmier ou kiné libéral</LienPL>. Pour comparer la CARPIMKO aux autres caisses, voir le <LienPL slug="comparatif-caisses-retraite-liberaux">comparatif des caisses de retraite des libéraux</LienPL>, et pour comprendre la base et le complémentaire, la page sur les <LienPL slug="cotisations-retraite-liberaux-regimes">cotisations retraite d'un libéral</LienPL>.
          </p>

          <h2 id="cotisation">Que cotise un orthophoniste en 2026 ?</h2>
          <Reponse>
            Selon l'arrêté du 14 novembre 2025, la cotisation complémentaire est proportionnelle depuis le 1er janvier {C.annee} : {pc(c.tauxProportionnel2026)} des revenus compris entre {c.assietteMinPass} et {c.assietteMaxPass} PASS, soit entre {euros(bas)} et {euros(haut)} de revenus pris en compte. Le forfait de {euros(c.forfait2025)} applicable en 2025 est supprimé.
          </Reponse>
          <p>
            Deux exemples (des revenus choisis pour le calcul, pas la moyenne de la profession) : pour un revenu net d'activité de {euros(C.exempleRevenu)}, la cotisation complémentaire {C.annee} serait de {euros(cotA)} ({pc(c.tauxProportionnel2026)} × {euros(C.exempleRevenu)}) ; pour {euros(C.exempleRevenuBas)}, elle serait de {euros(cotB)}. Un petit revenu ne supporte donc plus de forfait fixe : la cotisation suit les revenus, et les points aussi. Déclarez-les bien chaque année : sans déclaration, la caisse calcule la cotisation sur l'assiette maximale.
          </p>
          <p>
            À cela s'ajoutent le régime de base (voir le tableau des taux dans la page sur les <LienPL slug="cotisations-retraite-liberaux-regimes">cotisations</LienPL>) et l'invalidité-décès, dont la cotisation annuelle unique a été fixée à {euros(R.invaliditeDeces2025)} pour 2025 par le décret n° 2025-1076. Ce montant est celui de 2025 : celui de 2026 se lit sur l'appel de cotisation de la caisse. Pour la valeur du point complémentaire, celle de l'ASV et vos points acquis, consultez la page « mes cotisations » de la CARPIMKO et votre relevé de points.
          </p>

          <h2 id="conventionnement">Le conventionnement change-t-il les droits ?</h2>
          <Reponse>
            Oui, car l'ASV n'existe que pour les professionnels conventionnés avec l'Assurance maladie. Sa cotisation est répartie entre le praticien et l'Assurance maladie. À revenu égal, une orthophoniste conventionnée aura donc plus de droits qu'une consœur qui ne l'est pas. Avant d'estimer votre pension, vérifiez que vos années conventionnées sont bien enregistrées.
          </Reponse>
          <p>
            La cotisation d'ASV comporte une part forfaitaire et une part proportionnelle ; la participation de l'Assurance maladie en réduit le coût. Les montants et la valeur de service changent chaque année : prenez ceux de votre bulletin ou de la page « mes cotisations » de la CARPIMKO. Bien sûr, le conventionnement, qui relève de la convention nationale avec l'Assurance maladie, ne se décide pas pour la seule retraite : il joue aussi sur vos tarifs et sur votre patientèle.
          </p>

          <h2 id="parcours">Remplacement, salariat, libéral : comment se construisent les droits ?</h2>
          <Reponse>
            Un orthophoniste peut avoir remplacé, exercé comme salarié puis installé son cabinet : les droits se constituent dans chaque régime. Le régime général couvre les périodes salariées ; la CNAVPL et la CARPIMKO couvrent les revenus libéraux. En principe, la demande de retraite est unique et chaque caisse calcule sa part ; la CARPIMKO confirme les modalités.
          </Reponse>
          <p>
            Les remplaçants exerçant à titre libéral sont en principe affiliés et cotisent sur leurs revenus libéraux, comme les titulaires ; les règles d'affiliation et d'éventuelles réductions en début d'activité varient selon le statut et la date d'installation, et se vérifient auprès de la caisse. En fin de carrière, la vente de la patientèle ou du cabinet peut compléter la pension : voir <LienPL slug="transmission-cabinet-patientele-retraite" />. S'il vous manque des périodes, voir <LienPL slug="rachat-trimestres-points-liberaux" />.
          </p>

          <h2 id="depart">À quel âge partir et peut-on continuer à exercer ?</h2>
          <Reponse>
            L'âge légal de départ progresse de 62 à 64 ans selon l'année de naissance depuis la réforme de 2023, et le taux plein suppose la durée d'assurance requise ou un âge plus avancé. La liquidation suppose en principe d'avoir cessé l'activité, sauf cumul emploi-retraite, dont les règles évoluent pour les pensions prenant effet à compter du 1er janvier 2027.
          </Reponse>
          <p>
            Un départ avant la durée d'assurance requise peut entraîner une minoration, un report peut majorer la pension : voir notre <Link to="/guide/surcote-decote-retraite">guide sur la surcote et la décote</Link>. Le cumul emploi-retraite est détaillé, caisse par caisse, dans <LienPL slug="cumul-emploi-retraite-liberal" />, et ses principes généraux dans le <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">guide sur le cumul emploi-retraite</Link>. Les règles de 2027 viennent des textes généraux : demandez à la CARPIMKO comment elle les applique, ainsi que ses règles de réversion, avant de fixer votre date.
          </p>

          <h2 id="ecart">Comment savoir ce qu'il vous manquera, et le compléter ?</h2>
          <Reponse>
            Estimez votre pension à partir de vos points dans chaque régime, puis comparez-la à ce que vous dépenserez chaque mois une fois à la retraite. La pension d'un libéral est généralement inférieure à son revenu d'activité ; l'écart dépend de votre carrière, du conventionnement et de votre âge de départ. C'est cette différence qu'il faut préparer.
          </Reponse>
          <p>
            Nous n'avons pas trouvé de statistique officielle de pension propre aux orthophonistes ; les ordres de grandeur pour l'ensemble des libéraux sont dans <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />. Pour compléter, vous pouvez notamment ouvrir un plan d'épargne retraite individuel (PER), dont les versements sont déductibles dans certaines limites (voir <LienPL slug="per-madelin-liberaux" />). En échange, le capital est bloqué jusqu'à la retraite, sauf cas de déblocage prévus par la loi, la sortie est imposée, et il faut compter avec des frais et un risque de perte en capital sur les supports en unités de compte. Le Madelin n'est plus ouvert aux nouvelles souscriptions depuis le 1er octobre 2020. Le <Link to="/simulateur-retraite">simulateur retraite</Link> et le <Link to="/bilan-retraite">bilan retraite</Link> donnent un ordre de grandeur, sans valeur de promesse. Les autres caisses sont présentées sur la page <Link to="/professions-liberales">Retraite des professions libérales</Link>.
          </p>

          <ARetenir
            points={[
              "L'orthophoniste libéral cotise à la CNAVPL (base) et à la CARPIMKO (complémentaire, invalidité-décès, et ASV s'il est conventionné).",
              `Depuis le 1er janvier ${C.annee}, la cotisation complémentaire est proportionnelle aux revenus (${pc(c.tauxProportionnel2026)}), sans part forfaitaire.`,
              "Seuls les conventionnés ont droit à l'ASV : vérifiez ce point avant d'estimer votre pension.",
              "Remplacement, salariat, libéral : vos droits sont répartis entre plusieurs régimes. Vérifiez-les sur votre relevé de carrière.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Légifrance — arrêté du 14 novembre 2025 (régime complémentaire des professions libérales, JORF du 20 novembre 2025)", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000052604983" },
              { label: "Légifrance — décret n° 2025-1076 du 10 novembre 2025 (cotisations des régimes des professions libérales)", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000052565475" },
              { label: "CARPIMKO — site officiel de la caisse", url: "https://www.carpimko.com" },
              { label: "CNAVPL — régime de base des professions libérales", url: "https://www.cnavpl.fr" },
              { label: "Assurance maladie — Zoom sur les orthophonistes libéraux (données 2024)", url: "https://www.assurance-maladie.ameli.fr/etudes-et-donnees/zoom-ps-orthophonistes-liberaux" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "comparatif-caisses-retraite-liberaux",
              "per-madelin-liberaux",
              "pension-moyenne-taux-remplacement-liberaux",
              "cotisations-retraite-liberaux-regimes",
              "infirmiers-kines-retraite-carpimko",
              "cumul-emploi-retraite-liberal",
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
