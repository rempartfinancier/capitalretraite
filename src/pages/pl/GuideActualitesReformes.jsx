import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S29 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideActualitesReformes.meta.js";

export default function GuideActualitesReformes() {
  return (
    <>
      <EnTetePL
        h1={meta.h1}
        sub={`Ce qui est voté, ce qui ne l'est pas encore, avec les dates et les sources. Page mise à jour le ${C.dateMaj}.`}
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            La loi de financement de la Sécurité sociale pour 2026 ({C.loi}) suspend jusqu'en 2028 la hausse de l'âge légal et de la durée d'assurance prévue par la réforme de 2023. Elle réforme aussi le cumul emploi-retraite pour les premières retraites à partir du 1er janvier 2027. Les suites de la Conférence Travail, Emploi, Retraites n'avaient donné lieu à aucune décision au {C.dateMaj}.
          </EnBref>
          <Sommaire
            items={[
              ["acquis", "Ce qui a déjà changé pour les libéraux"],
              ["ages", "Âge de départ et trimestres, génération par génération"],
              ["cumul", "Le nouveau cumul emploi-retraite de 2027"],
              ["annonce", "Ce qui reste annoncé ou en discussion"],
              ["caisses", "Ces règles valent-elles pour toutes les caisses ?"],
              ["suivre", "Où vérifier qu'une mesure s'applique"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Suspension de la réforme de 2023">
            la loi de financement de la Sécurité sociale pour 2026 a gelé la montée en charge de l'âge légal et de la durée d'assurance prévue par la réforme de 2023. Les générations concernées gardent un âge légal et un nombre de trimestres inférieurs à ceux du calendrier initial.
          </Definition>

          <p>
            Nous complétons cette page à chaque nouveau décret ou texte, à partir de sources officielles. Elle ne traite que des règles nationales : pour ce qui relève de votre caisse, partez de la page <Link to="/professions-liberales">Retraite des professions libérales</Link>.
          </p>

          <h2 id="acquis">Ce qui a déjà changé pour les libéraux</h2>
          <Reponse>
            La loi n° 2025-1403 du 30 décembre 2025 a suspendu jusqu'en 2028 la hausse de l'âge légal et de la durée d'assurance décidée en 2023, pour les retraites prenant effet depuis le 1er septembre 2026. Elle a aussi réécrit les règles du cumul emploi-retraite, avec effet en 2027.
          </Reponse>
          <Tableau
            colonnes={["Mesure", "Statut", "Date d'effet", "Source"]}
            lignes={[
              ["Suspension de la hausse de l'âge légal et de la durée d'assurance", "Voté (LFSS 2026)", "Retraites à effet du 1er septembre 2026, jusqu'en 2028", "Service-public.gouv.fr ; Assurance retraite"],
              ["Carrière longue assouplie pour les générations 1964 à 1968", "Voté (LFSS 2026)", "À compter du 1er septembre 2026", "Service-public.gouv.fr ; Assurance retraite"],
              ["Nouveau cumul emploi-retraite", "Voté (LFSS 2026), décrets annoncés", "Premières retraites à compter du 1er janvier 2027", "Assurance retraite ; CNAVPL"],
              ["Retraite progressive dès 60 ans", "En vigueur", "Pensions à effet depuis le 1er septembre 2025", "Service-public.gouv.fr"],
              ["Seconde pension en cumul intégral", "En vigueur (réforme de 2023)", "Depuis 2023 selon les caisses", "CNAVPL ; Cipav ; CARMF"],
            ]}
            legende={`Situation au ${C.dateMaj}. Seuls les textes votés et publiés sont qualifiés de « voté » ou « en vigueur ».`}
          />
          <p>
            La réforme de 2023 (loi n° 2023-270 du 14 avril 2023 de financement rectificative de la sécurité sociale pour 2023) devait porter l'âge légal à 64 ans et la durée d'assurance à 172 trimestres. Le texte qui la suspend, la loi du 30 décembre 2025, se lit sur Légifrance. Pour savoir ce que ces règles laissent espérer comme pension, voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.
          </p>

          <h2 id="ages">Âge de départ et trimestres, génération par génération</h2>
          <Reponse>
            L'âge légal de 64 ans ne concerne que les personnes nées à partir de 1969, selon Service-public.gouv.fr. Si vous êtes né entre 1964 et 1968, il va de 62 ans et 9 mois à 63 ans et 9 mois, avec 170 à 172 trimestres, pour une retraite prenant effet à compter du 1er septembre 2026.
          </Reponse>
          <Tableau
            colonnes={["Génération", "Âge légal", "Trimestres requis", "Avant la suspension"]}
            lignes={C.ages.map(([gen, age, trim, avant]) => [gen, age, trim, avant])}
            legende={`Retraites prenant effet à compter du 1er septembre 2026. Sources : Service-public.gouv.fr (A18825, 27 février 2026) ; Assurance retraite (mise à jour du 23 septembre 2026).`}
          />
          <p>
            Rien ne vous oblige à partir à l'âge légal. S'il vous manque des trimestres à cette date, la décote réduit la pension (voir <LienPL slug="rachat-trimestres-points-liberaux" />), et votre caisse applique en plus ses propres règles à la complémentaire. Le <LienPL slug="calendrier-preparation-retraite-liberal">calendrier de préparation de la retraite d'un libéral</LienPL> indique quoi vérifier, et quand.
          </p>

          <h2 id="cumul">Le nouveau cumul emploi-retraite de 2027</h2>
          <Reponse>
            Si vous prenez votre première retraite à partir du 1er janvier 2027, tout dépend de votre âge. Avant l'âge légal, la pension est réduite du montant des revenus d'activité. De l'âge légal à 67 ans, elle est réduite de la moitié des revenus dépassant un seuil fixé par décret. À 67 ans, le cumul est libre.
          </Reponse>
          <p>
            Les retraites perçues avant le 1er janvier 2027 gardent les règles antérieures. Pour les suivantes, la CNAVPL indique un seuil de {euros(C.seuilCumul2027)} par an « pour 2027 », tandis que l'Assurance retraite renvoie à des décrets annoncés : lisez le texte publié avant de fixer votre date de départ. Les règles caisse par caisse sont dans <LienPL slug="cumul-emploi-retraite-liberal" />.
          </p>

          <h2 id="annonce">Ce qui reste annoncé ou en discussion</h2>
          <Reponse>
            La Conférence Travail, Emploi, Retraites a terminé ses travaux le 3 juillet 2026, après sept mois de débats. Ses garants devaient remettre un document final au Premier ministre à la rentrée, sans prescription ferme. À la date de mise à jour de cette page, aucune loi sur les retraites n'avait été votée dans son sillage.
          </Reponse>
          <p>
            Des participants ont évoqué la pénibilité, une retraite à la carte ou un étage de capitalisation obligatoire, sans consensus, selon MoneyVox (AFP) le 3 juillet 2026. Ce sont des propositions. Nous n'avons pas pu vérifier le contenu du document final.
          </p>
          <p>
            La fin de la suspension reste floue elle aussi. Service-public.gouv.fr écrit « jusqu'en 2028 », sans date exacte, et les règles applicables ensuite dépendront de textes qui n'existent pas encore. Du côté des caisses (Cipav, CARMF, CARPIMKO), nous n'avons trouvé aucun communiqué d'ensemble sur les évolutions 2026-2027. À notre connaissance, seule la Cipav s'est exprimée, et sur le cumul. Consultez leur site avant de vous fier à un taux de cotisation 2026 relayé ailleurs : nous n'en reprenons aucun ici.
          </p>

          <h2 id="caisses">Ces règles valent-elles pour toutes les caisses ?</h2>
          <Reponse>
            Oui pour le régime de base, dont l'âge légal et la durée d'assurance sont communs aux assurés. Non pour la complémentaire et l'invalidité-décès, dont chaque caisse (Cipav, CARMF, CARPIMKO, CNBF, CAVP, etc.) fixe les paramètres. Une annonce nationale ne vous dit donc pas ce que décidera la vôtre.
          </Reponse>
          <p>
            Le <LienPL slug="comparatif-caisses-retraite-liberaux">comparatif des caisses de retraite des libéraux</LienPL> montre ces écarts, et la page <LienPL slug="cotisations-retraite-liberaux-regimes" /> explique qui prélève quoi. Plusieurs seuils se calculent à partir du plafond annuel de la Sécurité sociale, fixé à {euros(C.pass2026)} en 2026. Si vous voulez dépendre un peu moins de ces règles, l'épargne individuelle est une possibilité, avec ses propres risques : voir <LienPL slug="per-madelin-liberaux" />.
          </p>

          <h2 id="suivre">Où vérifier qu'une mesure s'applique</h2>
          <Reponse>
            Regardez le statut du texte. Une loi publiée au Journal officiel s'applique, souvent après des décrets. Un projet de loi, une annonce ministérielle ou le rapport d'une conférence n'ont pas de force obligatoire. Légifrance, Service-public.gouv.fr, l'Assurance retraite, la CNAVPL et votre caisse permettent de faire le tri.
          </Reponse>
          <p>
            Pour savoir ce que la suspension change dans votre cas, il faut votre année de naissance, vos trimestres et vos points. Le <Link to="/bilan-retraite">bilan retraite</Link> part de ces données, telles que vos caisses les ont enregistrées.
          </p>

          <ARetenir
            points={[
              "L'âge légal de 64 ans ne s'applique qu'à partir de la génération 1969, tant que dure la suspension votée pour 2026.",
              "Le cumul emploi-retraite change pour les premières retraites à partir du 1er janvier 2027 : comparez les deux régimes avant de choisir votre date.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public.gouv.fr — Suspension de la réforme des retraites : qui est concerné ? (A18825, 27 février 2026)", url: "https://www.service-public.gouv.fr/particuliers/actualites/A18825" },
              { label: "Assurance retraite — Loi de financement de la Sécurité sociale adoptée : les principales mesures retraite (mise à jour du 23 septembre 2026)", url: "https://www.lassuranceretraite.fr/portail-info/sites/pub/hors-menu/actualites-nationales/actif/2025/projet-de-loi-les-mesures-envisa.html" },
              { label: "Légifrance — Loi n° 2025-1403 du 30 décembre 2025 de financement de la sécurité sociale pour 2026", url: "https://www.legifrance.gouv.fr/" },
              { label: "CNAVPL — Le cumul emploi-retraite", url: "https://www.cnavpl.fr/espace-documentaire/fiches-pratiques/situations-particulieres/" },
              { label: "MoneyVox (AFP) — Quel bilan après 7 mois de travaux pour la Conférence Travail Emploi Retraites ? (3 juillet 2026)", url: "https://www.moneyvox.fr/retraite/actualites/109561/quel-bilan-apres-7-mois-de-travaux-pour-la-conference-travail-emploi-retraites" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "comparatif-caisses-retraite-liberaux",
              "per-madelin-liberaux",
              "pension-moyenne-taux-remplacement-liberaux",
              "cotisations-retraite-liberaux-regimes",
              "cumul-emploi-retraite-liberal",
              "offre-bilan-retraite-professions-liberales",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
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
