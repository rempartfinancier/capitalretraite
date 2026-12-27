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
        sub="Depuis janvier 2026, la CARPIMKO ne prélève plus de forfait pour la complémentaire : la cotisation suit vos revenus. Ce que cela change pour un infirmier, un kiné, un orthophoniste ou un podologue."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            la CARPIMKO gère la complémentaire, l'ASV des professionnels conventionnés et l'invalidité-décès des infirmiers, kinés et autres auxiliaires médicaux libéraux. Le régime de base est celui de tous les libéraux (CNAVPL). Depuis le 1er janvier {C.annee}, la cotisation complémentaire représente {pc(c.tauxProportionnel2026)} des revenus, sans part forfaitaire. La pension reste en général inférieure au revenu d'activité.
          </EnBref>
          <Sommaire
            items={[
              ["fonctionnement", "À quoi servent vos cotisations de retraite ?"],
              ["reforme-2026", "Qu'est-ce qui change en 2026 pour la complémentaire ?"],
              ["asv", "ASV : que gagne-t-on à être conventionné ?"],
              ["invalidite", "Que couvre l'invalidité-décès ?"],
              ["depart", "Quand peut-on arrêter les tournées et les soins ?"],
              ["cumul", "Remplacements, cumul : peut-on continuer à exercer ?"],
              ["ecart", "Combien manquera-t-il, et comment le compléter ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="CARPIMKO">
            caisse autonome de retraite et de prévoyance des infirmiers, masseurs-kinésithérapeutes, pédicures-podologues, orthophonistes et orthoptistes libéraux. Elle gère leur complémentaire, leur ASV et leur couverture invalidité-décès.
          </Definition>

          <h2 id="fonctionnement">À quoi servent vos cotisations de retraite ?</h2>
          <Reponse>
            Elles financent trois pensions et une assurance. Les pensions sont celles du régime de base des libéraux, de la complémentaire de la CARPIMKO et, si vous êtes conventionné, de l'ASV. L'assurance couvre l'invalidité et le décès. Chaque régime a sa cotisation, son mode de calcul et sa valeur de service : il faut les additionner pour connaître votre pension.
          </Reponse>
          <p>
            Pour la base, la cotisation {PL_S13.annee} fixée par la CNAVPL est de {pc(PL_S13.tauxT1)} des revenus jusqu'à un plafond de la Sécurité sociale (PASS, {euros(PASS_2026)}), puis {pc(PL_S13.tauxT2)} jusqu'à {PL_S13.multiplePassT2} PASS. Si vous lisez 8,7 % sur le site de la CARPIMKO, c'est le même taux, arrondi. Le détail est dans <LienPL slug="cotisations-retraite-liberaux-regimes" />.
          </p>
          <Tableau
            colonnes={["Étage", "Qui le gère", "À qui il s'adresse"]}
            lignes={[
              ["Régime de base", "CNAVPL (cotisations et pensions via la caisse)", "Tous les libéraux affiliés"],
              ["Régime complémentaire", "CARPIMKO", "Infirmiers, kinés, pédicures-podologues, orthophonistes, orthoptistes"],
              ["ASV (avantage social vieillesse)", "CARPIMKO, avec participation de l'Assurance maladie", "Professionnels conventionnés"],
              ["Invalidité-décès", "CARPIMKO", "Professionnels affiliés"],
            ]}
            legende="Qui gère quoi pour un auxiliaire médical libéral. Sources : CARPIMKO, CNAVPL."
          />
          <p>
            Les médecins, les dentistes ou les pharmaciens ont leurs propres caisses, avec d'autres barèmes : voir le <LienPL slug="comparatif-caisses-retraite-liberaux">comparatif des caisses de retraite des libéraux</LienPL>.
          </p>

          <h2 id="reforme-2026">Qu'est-ce qui change en 2026 pour la complémentaire ?</h2>
          <Reponse>
            Le forfait disparaît. Depuis le 1er janvier {C.annee}, l'arrêté du 14 novembre 2025 le remplace par une cotisation de {pc(c.tauxProportionnel2026)}, calculée sur les revenus du régime de base, avec une assiette comprise entre {c.assietteMinPass} et {c.assietteMaxPass} PASS. Les points dépendent de la somme versée : une petite année coûte moins cher et rapporte moins de points.
          </Reponse>
          <p>
            En 2025, chacun payait encore un forfait de {euros(c.forfait2025)}, plus {pc(c.taux2025)} de ses revenus (décret n° 2025-1076 du 10 novembre 2025). Ce forfait pesait surtout sur les petits revenus : temps partiel, première année, congé long. En {C.annee}, l'assiette va de {euros(bas)} ({c.assietteMinPass} PASS) à {euros(haut)} ({c.assietteMaxPass} PASS), et la cotisation annuelle de {euros(cotisMin)} à {euros(cotisMax)}. N'oubliez pas de déclarer vos revenus : sans déclaration, la caisse retient l'assiette maximale.
          </p>
          <p>
            Nos chiffres viennent du décret et de l'arrêté, car nous n'avons pas pu consulter le site de la CARPIMKO en écrivant cette page. Un décret du 29 mai 2026, en vigueur depuis le 1er juillet 2026, modifie aussi certains régimes complémentaires, et nous n'avons pas vérifié s'il touche la CARPIMKO. Comparez donc avec la page « mes cotisations » de la caisse. Vous y chercherez aussi le prix d'achat et la valeur du point complémentaire, que nous ne publions pas.
          </p>
          <p>
            Pour un revenu net d'activité de {euros(C.exempleRevenu)}, pris comme exemple et non comme moyenne, la cotisation complémentaire {C.annee} serait de {euros(cotisExemple)} ({pc(c.tauxProportionnel2026)} × {euros(C.exempleRevenu)}).
          </p>

          <h2 id="asv">ASV : que gagne-t-on à être conventionné ?</h2>
          <Reponse>
            Une pension de plus, dont l'Assurance maladie paie une partie de la cotisation. L'ASV, ou avantage social vieillesse, est réservé aux professionnels de santé conventionnés ; sans convention, vous n'y avez pas droit. La caisse fixe la cotisation et la valeur de service du point, et les réévalue régulièrement.
          </Reponse>
          <p>
            À revenu égal, deux kinés n'auront donc pas les mêmes droits si l'un exerce hors convention. Si vous envisagez de vous déconventionner, comptez cette perte dans votre calcul.
          </p>
          <p>
            Nous n'avons pas chiffré l'ASV. Aucune source officielle n'a pu être lue directement, et nous avons écarté les montants trouvés dans des extraits non officiels. La cotisation, la part prise en charge par l'Assurance maladie et la valeur du point changent selon les années : regardez la page « mes cotisations » de la CARPIMKO et votre relevé de points.
          </p>

          <h2 id="invalidite">Que couvre l'invalidité-décès ?</h2>
          <Reponse>
            Il protège vos revenus si vous devenez invalide, et vos proches si vous décédez. Il ne donne aucun droit à la retraite. Tout le monde paie la même somme : {euros(C.invaliditeDeces2025)} pour 2025, d'après le décret 2025-1076. Le montant de 2026 est à vérifier auprès de la caisse.
          </Reponse>
          <p>
            Durée d'affiliation, taux d'incapacité, prestations versées : les conditions sont propres à la CARPIMKO. Lisez-les en pensant à un cas simple, un dos ou une épaule qui vous arrête plusieurs mois. Si la caisse ne couvre pas vos charges et vos revenus, il faut une prévoyance individuelle, à traiter à part de la retraite.
          </p>

          <h2 id="depart">Quand peut-on arrêter les tournées et les soins ?</h2>
          <Reponse>
            Entre 62 et 64 ans selon votre année de naissance, depuis la réforme de 2023. Pour toucher la pension à taux plein, il faut avoir la durée d'assurance requise ou attendre un âge plus avancé. En principe, vous devez avoir cessé votre activité libérale, sauf si vous choisissez le cumul emploi-retraite.
          </Reponse>
          <p>
            Partir sans la durée requise peut minorer la pension ; attendre peut la majorer. Dans un métier physique, la question de l'inaptitude se pose aussi, mais nous n'avons pas vérifié à la source les règles de la CARPIMKO et de l'ASV sur ce point, ni celles du départ anticipé et des coefficients : demandez-les à la caisse. Quand il vous manque des trimestres ou des points, un rachat est parfois possible : voir <LienPL slug="rachat-trimestres-points-liberaux" />. Le calcul de la minoration est dans notre{" "}
            <Link to="/guide/surcote-decote-retraite">guide sur la surcote et la décote</Link>.
          </p>

          <h2 id="cumul">Remplacements, cumul : peut-on continuer à exercer ?</h2>
          <Reponse>
            Oui, un retraité peut continuer à soigner. Le cumul est sans plafond si toutes vos pensions sont liquidées et que vous avez atteint le taux plein. Dans les autres cas, votre revenu d'activité est plafonné. Ces règles peuvent évoluer : demandez à la caisse celles qui s'appliqueront à la date de votre départ.
          </Reponse>
          <p>
            Un résumé du guide de la CNAVPL annonce une modification au 1er janvier 2027 (loi de financement de la sécurité sociale). Nous n'avons pas pu la vérifier et ne la décrivons donc pas. Les règles caisse par caisse sont dans <LienPL slug="cumul-emploi-retraite-liberal" />, les principes généraux dans notre{" "}
            <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">guide sur le cumul emploi-retraite</Link>.
          </p>
          <p>
            Vous remplacez un confrère ? À titre libéral, vous êtes en principe affilié et vous cotisez sur vos revenus libéraux, comme un titulaire. L'affiliation et les éventuelles réductions de début d'activité dépendent de votre statut et de votre date d'installation : faites-les confirmer par la caisse. À l'autre bout de la carrière, la cession de la patientèle ou du cabinet peut apporter un complément : voir <LienPL slug="transmission-cabinet-patientele-retraite" />.
          </p>

          <h2 id="ecart">Combien manquera-t-il, et comment le compléter ?</h2>
          <Reponse>
            Partez du revenu net mensuel que vous souhaitez une fois à la retraite, puis retirez la pension nette estimée à partir des points de chaque régime. Le reste est à financer par vous-même. La pension d'un libéral est généralement inférieure à son revenu d'activité, avec un écart qui varie selon la carrière et l'âge de départ.
          </Reponse>
          <p>
            En 2021, le revenu d'activité annuel moyen était de {euros(r.infirmiers)} pour les infirmiers libéraux et de {euros(r.kines)} pour les masseurs-kinésithérapeutes libéraux, selon la DREES (euros constants, publication de septembre 2026). Côté pensions, nous n'avons pas pu exploiter de moyenne officielle de la CARPIMKO, mais le Conseil d'orientation des retraites relève qu'elles sont inférieures à celles d'autres caisses libérales. Les comparaisons disponibles sont dans <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.
          </p>
          <p>
            Vous pouvez ouvrir un plan d'épargne retraite individuel (PER). Les versements peuvent être déductibles dans certaines limites (voir <LienPL slug="per-madelin-liberaux" />), ce qui intéresse surtout ceux qui paient beaucoup d'impôt. En échange, l'argent est bloqué jusqu'à la retraite, sauf cas prévus par la loi, et imposé à la sortie. Si vous pensez en avoir besoin avant, par exemple pour arrêter plus tôt, une assurance-vie reste accessible. Dans les deux cas, il y a des frais et un risque de perte en capital sur les unités de compte. Le Madelin n'est plus ouvert aux nouvelles souscriptions depuis le 1er octobre 2020. Le{" "}
            <Link to="/simulateur-retraite">simulateur retraite</Link> vous aide à fixer un montant mensuel.
          </p>

          <ARetenir
            titre="Trois vérifications à faire"
            points={[
              `La cotisation complémentaire de ${C.annee} : elle doit correspondre à ${pc(c.tauxProportionnel2026)} de vos revenus dans les limites de l'assiette, sans forfait.`,
              "Vos points ASV, si vous êtes ou avez été conventionné.",
              "Le total de vos trimestres, y compris ceux de vos années à l'hôpital ou en clinique comme salarié.",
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
