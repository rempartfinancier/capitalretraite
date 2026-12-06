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
        sub={`Ce qui est voté et publié, ce qui reste annoncé ou en discussion, avec dates et sources. Dernière mise à jour : ${C.dateMaj}.`}
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Dernière mise à jour : {C.dateMaj}. Voté : la loi de financement de la Sécurité sociale pour 2026 ({C.loi}) suspend la hausse de l'âge légal et de la durée d'assurance de la réforme de 2023 jusqu'en 2028 et réforme le cumul emploi-retraite pour les premières retraites à partir du 1er janvier 2027. Annoncé ou en discussion : décrets d'application et suites de la Conférence Travail, Emploi, Retraites, sans décision à ce jour.
          </EnBref>
          <Sommaire
            items={[
              ["acquis", "Qu'est-ce qui a changé pour la retraite des libéraux ?"],
              ["ages", "Quel âge de départ selon la génération ?"],
              ["cumul", "Que change le cumul emploi-retraite en 2027 ?"],
              ["annonce", "Que reste-t-il annoncé ou en discussion ?"],
              ["caisses", "Ces règles valent-elles pour toutes les caisses ?"],
              ["suivre", "Comment distinguer ce qui est acquis de ce qui est annoncé ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Suspension de la réforme de 2023">
            gel, par la loi de financement de la Sécurité sociale pour 2026, de la montée en charge de l'âge légal et de la durée d'assurance requise, prévue par la réforme de 2023 : les générations concernées conservent un âge légal et un nombre de trimestres inférieurs à ceux du calendrier initial.
          </Definition>

          <p>
            Cette page distingue ce qui est voté et publié de ce qui n'est qu'annoncé. Aucune information non confirmée par une source officielle n'y est présentée comme acquise, et elle est mise à jour à chaque nouveau décret ou texte (date en tête de page). Elle ne traite que des règles nationales ; pour les caisses de professions libérales, voir le <Link to="/professions-liberales">hub des professions libérales</Link>.
          </p>

          <h2 id="acquis">Qu'est-ce qui a changé pour la retraite des libéraux ?</h2>
          <Reponse>
            La loi n° 2025-1403 du 30 décembre 2025 de financement de la Sécurité sociale pour 2026 a suspendu la hausse de l'âge légal et de la durée d'assurance de la réforme de 2023, jusqu'en 2028, pour les retraites prenant effet depuis le 1er septembre 2026. Elle a aussi réformé le cumul emploi-retraite pour 2027.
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
            La réforme de 2023 (loi n° 2023-270 du 14 avril 2023 de financement rectificative de la sécurité sociale pour 2023) visait à porter l'âge légal à 64 ans et la durée d'assurance à 172 trimestres. La loi du 30 décembre 2025 a été publiée au Journal officiel à la suite de son adoption ; la date de publication et l'URL exacte du texte sont à lire sur Légifrance, que nous citons ici sans lien direct. Pour situer l'effet sur le niveau de pension d'un libéral, voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.
          </p>

          <h2 id="ages">Quel âge de départ selon la génération ?</h2>
          <Reponse>
            Selon Service-public.gouv.fr, l'âge légal de 64 ans ne s'applique qu'aux personnes nées à partir de 1969. Pour les générations 1964 à 1968, il va de 62 ans et 9 mois à 63 ans et 9 mois, avec 170 à 172 trimestres, pour les retraites prenant effet à compter du 1er septembre 2026.
          </Reponse>
          <Tableau
            colonnes={["Génération", "Âge légal", "Trimestres requis", "Avant la suspension"]}
            lignes={C.ages.map(([gen, age, trim, avant]) => [gen, age, trim, avant])}
            legende={`Retraites prenant effet à compter du 1er septembre 2026. Sources : Service-public.gouv.fr (A18825, 27 février 2026) ; Assurance retraite (mise à jour du 23 septembre 2026).`}
          />
          <p>
            L'âge légal n'est pas un âge de départ obligatoire : la durée d'assurance, la décote (voir <LienPL slug="rachat-trimestres-points-liberaux" />) et les règles de chaque caisse jouent aussi. Pour organiser sa préparation en fonction de sa génération, voir le <LienPL slug="calendrier-preparation-retraite-liberal" />.
          </p>

          <h2 id="cumul">Que change le cumul emploi-retraite en 2027 ?</h2>
          <Reponse>
            Pour les premières retraites prises à partir du 1er janvier 2027, le critère devient l'âge. Avant l'âge légal, la pension est réduite du montant des revenus d'activité ; de l'âge légal à 67 ans, de la moitié des revenus au-delà d'un seuil fixé par décret ; à 67 ans, le cumul est libre.
          </Reponse>
          <p>
            Les retraites perçues avant le 1er janvier 2027 restent soumises aux règles antérieures. La CNAVPL indique un seuil de {euros(C.seuilCumul2027)} par an « pour 2027 » ; l'Assurance retraite précise que ce seuil est fixé par décret et que les décrets étaient annoncés, ce qui oblige à vérifier le texte publié. Détail des règles et des caisses : <LienPL slug="cumul-emploi-retraite-liberal" />.
          </p>

          <h2 id="annonce">Que reste-t-il annoncé ou en discussion ?</h2>
          <Reponse>
            Une Conférence Travail, Emploi, Retraites a conclu ses travaux le 3 juillet 2026, après sept mois de débats. Ses garants devaient remettre un document final au Premier ministre à la rentrée, sans prescription ferme. À la date de mise à jour, aucune nouvelle loi sur les retraites n'était votée à la suite de cette conférence.
          </Reponse>
          <p>
            Selon MoneyVox (AFP), le 3 juillet 2026, des pistes comme la pénibilité, une retraite à la carte ou un étage de capitalisation obligatoire ont été évoquées par des participants, sans consensus : ce sont des propositions, pas des mesures. Le contenu du document final n'a pas été vérifié pour cette page. La suspension de la réforme de 2023 court, selon Service-public.gouv.fr, « jusqu'en 2028 », sans que la date de fin exacte soit précisée dans les sources consultées : les règles applicables ensuite dépendront de textes qui n'existent pas encore. Les décrets d'application du cumul 2027 sont à consulter sur Légifrance. Les caisses de professions libérales (Cipav, CARMF, CARPIMKO) n'avaient pas, dans les sources consultées, publié de communiqué sur l'ensemble de ces évolutions 2026-2027, à l'exception de la Cipav sur le cumul : leurs positions sont à vérifier sur leurs sites. Aucun taux de cotisation 2026 relayé par un site non officiel n'est repris ici.
          </p>

          <h2 id="caisses">Ces règles valent-elles pour toutes les caisses ?</h2>
          <Reponse>
            Pour l'essentiel, oui pour le régime de base, dont l'âge légal et la durée d'assurance sont communs aux assurés. Non pour les régimes complémentaires et d'invalidité-décès : chaque caisse (Cipav, CARMF, CARPIMKO, CNBF, CAVP, etc.) fixe ses paramètres. Une annonce nationale ne dit donc pas ce que décide sa propre caisse.
          </Reponse>
          <p>
            Pour situer les caisses entre elles : <LienPL slug="comparatif-caisses-retraite-liberaux" />. Pour les cotisations et les régimes : <LienPL slug="cotisations-retraite-liberaux-regimes" />. Le niveau du plafond annuel de la Sécurité sociale, qui sert de référence à plusieurs seuils, est de {euros(C.pass2026)} en 2026. Selon la situation, l'épargne individuelle (voir <LienPL slug="per-madelin-liberaux" />) complète ces régimes, sans garantie de résultat.
          </p>

          <h2 id="suivre">Comment distinguer ce qui est acquis de ce qui est annoncé ?</h2>
          <Reponse>
            En vérifiant le statut du texte. Une loi votée et publiée au Journal officiel s'applique, souvent après des décrets. Un projet de loi, une proposition, une annonce ministérielle ou le rapport d'une conférence n'ont pas de force obligatoire. Les sources de référence sont Légifrance, Service-public.gouv.fr, l'Assurance retraite, la CNAVPL et sa caisse.
          </Reponse>
          <p>
            Cette page se limite aux éléments confirmés par des sources officielles ; elle sera mise à jour à la publication des décrets ou de nouveaux textes. Pour mesurer l'effet de ces règles sur sa situation, un <Link to="/bilan-retraite">bilan retraite</Link> permet de partir des données de ses caisses, sans préjuger des décisions futures.
          </p>

          <ARetenir
            points={[
              `Voté : la LFSS 2026 (${C.loi}) suspend, jusqu'en 2028, la hausse de l'âge légal et de la durée d'assurance ; l'âge légal de 64 ans ne s'applique qu'à partir de la génération 1969.`,
              "Voté, avec décrets annoncés : un nouveau cumul emploi-retraite pour les premières retraites à partir du 1er janvier 2027, fondé sur l'âge.",
              "Annoncé ou en discussion seulement : les suites de la Conférence Travail, Emploi, Retraites ; aucune nouvelle réforme n'est votée à la date de mise à jour.",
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
