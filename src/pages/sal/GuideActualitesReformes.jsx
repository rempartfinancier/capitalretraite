import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { AGIRC_ARRCO as AA, V5_COR as COR, V5_FRANCE as FR, V5_LOI as LOI } from "../../components/hypotheses.js";
import { SAL_S17 as C } from "../../components/hypotheses-sal.js";
import meta from "./GuideActualitesReformes.meta.js";

const fr = (n) => String(n).replace(".", ",");

export default function GuideActualitesReformes() {
  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="Suspension de la réforme de 2023, revalorisation Agirc-Arrco, épargne retraite, travaux du COR : ce guide date et source chaque fait, et sépare ce qui est voté de ce qui reste en débat."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            pour un salarié du privé, seuls les textes publiés au Journal officiel et les décisions des partenaires sociaux modifient les droits. En décembre 2026, la loi du {C.loi2023.date} n'est pas abrogée mais sa montée en charge est suspendue temporairement (loi n° {C.lfss2026.numero}, art. {C.lfss2026.article}), et la valeur de service du point Agirc-Arrco est portée à {fr(AA.valeurServicePoint)} € depuis le 1er novembre 2026. Le reste relève du débat, sans portée juridique.
          </EnBref>
          <Sommaire
            items={[
              ["vote", "Qu'est-ce qui est voté et qu'est-ce qui est seulement en débat ?"],
              ["suspension", "Où en est la suspension de la réforme de 2023 ?"],
              ["agirc", "Comment la retraite complémentaire Agirc-Arrco est-elle revalorisée ?"],
              ["epargne", "Qu'est-ce qui a changé pour l'épargne retraite et l'épargne salariale ?"],
              ["cor", "Que disent les travaux du COR, et que valent-ils ?"],
              ["suivre", "Comment suivre l'actualité sans se tromper de source ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Suspension de la réforme">
            décision législative qui gèle temporairement la montée en charge d'un relèvement prévu par la loi, sans abroger cette loi : le calendrier initial reprend à la date fixée par le texte.
          </Definition>
          <Definition terme="Valeur de service du point">
            montant en euros par lequel chaque point Agirc-Arrco acquis est multiplié pour calculer la retraite complémentaire annuelle ; elle est fixée par les partenaires sociaux.
          </Definition>

          <h2 id="vote">Qu'est-ce qui est voté et qu'est-ce qui est seulement en débat ?</h2>
          <Reponse>
            Est voté ce qui figure dans une loi promulguée et publiée au Journal officiel, ou dans une décision des partenaires sociaux pour l'Agirc-Arrco. Une annonce, un rapport, une proposition ou un scénario de projection ne modifie aucun droit. La date de publication du texte, et non celle de l'annonce, détermine les règles applicables.
          </Reponse>
          <Tableau
            colonnes={["Nature de l'information", "Effet sur les droits", "Où la vérifier"]}
            lignes={[
              ["Loi promulguée (ex. LFSS 2026)", "Oui, à la date d'application fixée", "Légifrance, Service-public"],
              ["Décision des partenaires sociaux Agirc-Arrco", "Oui, pour la retraite complémentaire", "agirc-arrco.fr"],
              ["Rapport ou projection (COR, DREES)", "Non : éclairage et scénarios", "cor-retraites.fr, drees.solidarites-sante.gouv.fr"],
              ["Annonce, projet, proposition, article de presse", "Non tant que le texte n'est pas voté", "Journal officiel, Assemblée nationale, Sénat"],
            ]}
            legende="Grille de lecture de l'actualité retraite, consultée en décembre 2026."
          />
          <p>
            Aucune règle future n'est présentée ici comme acquise. Pour situer sa propre date de départ, voir <LienSal slug="carriere-longue-age-depart-salaries" />.
          </p>

          <h2 id="suspension">Où en est la suspension de la réforme de 2023 ?</h2>
          <Reponse>
            La loi du {C.loi2023.date} relève progressivement l'âge légal vers 64 ans. L'article {C.lfss2026.article} de la LFSS pour 2026 suspend temporairement cette montée en charge : l'âge légal est figé à 62 ans et 9 mois pour les assurés atteignant l'âge d'ouverture des droits entre le 1er septembre 2026 et le 1er janvier 2028.
          </Reponse>
          <p>
            Les dates sont celles de {LOI.agelegalGele}. La suspension est temporaire et la loi de 2023 n'est pas abrogée : les générations concernées, le calendrier et la durée d'assurance applicables se lisent dans le texte (loi n° {C.lfss2026.numero} du {C.lfss2026.date}) et dans la fiche Service-public F14043, qui prime sur toute reprise de presse. Au-delà du 1er janvier 2028, les règles dépendent de textes non publiés à la date de ce guide.
          </p>
          <p>
            Concrètement, la date de départ d'un salarié combine l'âge légal de sa génération, sa durée d'assurance et, le cas échéant, un dispositif de carrière longue : voir <LienSal slug="carriere-longue-age-depart-salaries" />. Pour continuer à travailler en percevant une pension, voir <LienSal slug="cumul-emploi-retraite-salarie" />. Le guide général <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">âge de départ, trimestres et durée d'assurance</Link> détaille la mécanique des trimestres.
          </p>

          <h2 id="agirc">Comment la retraite complémentaire Agirc-Arrco est-elle revalorisée ?</h2>
          <Reponse>
            Les partenaires sociaux fixent chaque année la valeur de service du point. Décidée le {C.agircArrcoRevalorisationDecidee}, la revalorisation de {AA.tauxRevalorisationNovembre2026} % porte cette valeur à {fr(AA.valeurServicePoint)} € à compter du 1er novembre 2026, contre {fr(AA.valeurServicePointPrecedente)} € auparavant. Elle s'applique aux points déjà acquis.
          </Reponse>
          <Tableau
            colonnes={["Paramètre Agirc-Arrco", "Valeur", "Date d'effet"]}
            lignes={[
              ["Valeur de service du point", `${fr(AA.valeurServicePointPrecedente)} €`, "du 1er novembre 2024 au 31 octobre 2026"],
              ["Valeur de service du point", `${fr(AA.valeurServicePoint)} €`, "à compter du 1er novembre 2026"],
              ["Valeur d'achat du point (salaire de référence)", `${fr(AA.valeurAchatPoint2026)} €`, "à compter du 1er janvier 2026"],
            ]}
            legende="Agirc-Arrco, valeurs du point, consultées en décembre 2026. La revalorisation de chaque année est décidée par les partenaires sociaux."
          />
          <p>
            Une revalorisation décidée une année ne vaut pas engagement pour les suivantes. Le fonctionnement des points, des cotisations et des tranches est détaillé dans <LienSal slug="regime-general-agirc-arrco-salaries" />.
          </p>

          <h2 id="epargne">Qu'est-ce qui a changé pour l'épargne retraite et l'épargne salariale ?</h2>
          <Reponse>
            Le plan d'épargne retraite (PER) est commercialisé depuis le {FR.perDateCommercialisation}. Il a remplacé notamment le PERCO et le Madelin pour les nouvelles souscriptions. La loi du {C.partageValeur.date} a, par ailleurs, élargi les dispositifs de partage de la valeur (détail sur Légifrance). Plafonds et fiscalité sont réactualisés chaque année.
          </Reponse>
          <p>
            Pour un salarié, le PER collectif d'entreprise peut recevoir l'abondement de l'employeur et les sommes de l'épargne salariale ; le PER individuel est ouvert à titre personnel. Les plafonds de déduction, l'abondement et la fiscalité de sortie dépendent de l'année : consulter les barèmes de l'année sur Service-public et le BOFiP avant toute décision. Chaque solution comporte des contreparties : blocage jusqu'à la retraite sauf cas de déblocage anticipé, fiscalité à la sortie, frais, et risque de perte en capital selon les supports.
          </p>
          <p>
            Pour approfondir : <LienSal slug="per-collectif-epargne-salariale-retraite" /> et <Link to="/guide/debloquer-pee-perco-depart-retraite">débloquer son PEE ou son PERCO au départ</Link>.
          </p>

          <h2 id="cor">Que disent les travaux du COR, et que valent-ils ?</h2>
          <Reponse>
            Le Conseil d'orientation des retraites publie chaque année un rapport de projections. Celui de {COR.millesime} (publié le {C.corRapportPublication}) présente un scénario de référence, avec un solde du système de {fr(COR.soldeSysteme2025PtPib)} point de PIB en 2025. Ce sont des scénarios fondés sur des hypothèses, non des prévisions ni des décisions.
          </Reponse>
          <p>
            Les résultats dépendent d'hypothèses de productivité, de démographie et d'emploi : le COR en présente plusieurs variantes, et ses conclusions changent d'un rapport à l'autre. Le COR n'adopte aucune règle : il éclaire le débat public, que le législateur et les partenaires sociaux peuvent ou non suivre. Pour les ordres de grandeur de pension et de taux de remplacement, voir <LienSal slug="pension-moyenne-taux-remplacement-salaries" />.
          </p>

          <h2 id="suivre">Comment suivre l'actualité sans se tromper de source ?</h2>
          <Reponse>
            Partir des textes : Légifrance pour les lois, Service-public et l'Assurance retraite pour le régime de base, agirc-arrco.fr pour la complémentaire, cor-retraites.fr pour les analyses. Vérifier la date de chaque page, distinguer un texte voté d'un projet, et relire sa situation à chaque changement avant toute décision d'épargne ou de départ.
          </Reponse>
          <p>
            Un calendrier de préparation permet de faire le point à intervalles réguliers : <LienSal slug="calendrier-preparation-retraite-salarie" />. Le relevé de carrière et l'estimation indicative globale restent à consulter sur le site officiel Info-retraite. Pour tester l'effet d'une épargne complémentaire sur un revenu de retraite, le <Link to="/simulateur-retraite">simulateur retraite</Link> propose des hypothèses illustratives, sans valeur de promesse.
          </p>

          <ARetenir
            points={[
              "Seuls un texte publié au Journal officiel ou une décision des partenaires sociaux modifient les droits : une annonce ou un rapport ne suffit pas.",
              "La réforme de 2023 n'est pas abrogée : sa montée en charge est suspendue temporairement par la LFSS 2026, art. 105, pour les assurés concernés.",
              `La valeur de service du point Agirc-Arrco est de ${fr(AA.valeurServicePoint)} € depuis le 1er novembre 2026 ; chaque revalorisation est décidée année par année.`,
              "Les projections du COR sont des scénarios d'hypothèses, pas des prévisions ni des règles.",
              "Plafonds et fiscalité de l'épargne retraite changent selon l'année : lire les barèmes en vigueur à la date de la décision.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public — Âge légal de départ à la retraite, fiche F14043", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14043" },
              { label: "Légifrance — Loi n° 2025-1403 du 30 décembre 2025 (LFSS pour 2026)", url: "https://www.legifrance.gouv.fr/" },
              { label: "Légifrance — Loi n° 2023-1107 du 29 novembre 2023 (partage de la valeur)", url: "https://www.legifrance.gouv.fr/" },
              { label: "Agirc-Arrco — Valeur du point et revalorisation", url: "https://www.agirc-arrco.fr/" },
              { label: "Conseil d'orientation des retraites — Rapport annuel", url: "https://www.cor-retraites.fr/" },
              { label: "Assurance retraite — Informations pour les salariés", url: "https://www.lassuranceretraite.fr/" },
            ]}
            consultees="décembre 2026"
          />
          <LiensSal
            slugs={[
              "regime-general-agirc-arrco-salaries",
              "carriere-longue-age-depart-salaries",
              "cumul-emploi-retraite-salarie",
              "pension-moyenne-taux-remplacement-salaries",
              "calendrier-preparation-retraite-salarie",
              "per-collectif-epargne-salariale-retraite",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/surcote-decote-retraite", "Surcote et décote"],
              ["/guide/age-de-depart-retraite-trimestres-duree-assurance", "Âge de départ et durée d'assurance"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de salarié face aux évolutions." />
    </>
  );
}
