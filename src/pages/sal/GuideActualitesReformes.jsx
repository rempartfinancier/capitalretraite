import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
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
        sub="Suspension de la réforme de 2023, hausse du point Agirc-Arrco, épargne retraite, projections du COR : ce qui s'applique en décembre 2026, avec les dates et les textes."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            la réforme de 2023 n'est pas abrogée. La loi du {C.loi2023.date} existe toujours, mais sa montée en charge est suspendue temporairement (loi n° {C.lfss2026.numero}, art. {C.lfss2026.article}). Côté complémentaire, le point Agirc-Arrco vaut {fr(AA.valeurServicePoint)} € depuis le 1er novembre 2026. Tout le reste relève du débat : vos droits ne changent qu'avec un texte publié au Journal officiel ou une décision des partenaires sociaux.
          </EnBref>
          <Sommaire
            items={[
              ["vote", "Voté ou seulement annoncé : comment faire la différence"],
              ["suspension", "Où en est la suspension de la réforme de 2023 ?"],
              ["agirc", "Agirc-Arrco : la hausse du point au 1er novembre 2026"],
              ["epargne", "PER et épargne salariale : ce qui a changé"],
              ["cor", "Les projections du COR"],
              ["suivre", "Où vérifier une information"],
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

          <h2 id="vote">Voté ou seulement annoncé : comment faire la différence</h2>
          <Reponse>
            Un texte est voté quand il figure dans une loi promulguée et publiée au Journal officiel. Pour l'Agirc-Arrco, c'est la décision des partenaires sociaux qui compte. Une annonce, un rapport ou une proposition ne change rien à vos droits. Pour savoir quelle règle s'applique, regardez la date de publication du texte.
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
            Si c'est votre date de départ qui vous préoccupe, commencez par le guide <LienSal slug="carriere-longue-age-depart-salaries">âge de départ et carrière longue</LienSal>.
          </p>

          <h2 id="suspension">Où en est la suspension de la réforme de 2023 ?</h2>
          <Reponse>
            La loi du {C.loi2023.date} relève progressivement l'âge légal vers 64 ans. L'article {C.lfss2026.article} de la LFSS pour 2026 suspend temporairement cette montée en charge : l'âge légal est figé à 62 ans et 9 mois pour les assurés atteignant l'âge d'ouverture des droits entre le 1er septembre 2026 et le 1er janvier 2028.
          </Reponse>
          <p>
            Les dates sont celles de {LOI.agelegalGele}. Votre génération, le calendrier et la durée d'assurance qui s'appliquent à vous se lisent dans le texte (loi n° {C.lfss2026.numero} du {C.lfss2026.date}) et dans la fiche Service-public F14043, qui prime sur toute reprise de presse. Après le 1er janvier 2028, les règles dépendent de textes qui ne sont pas publiés à la date de ce guide. Si vous comptez partir plus tard, ne calez donc pas vos plans sur l'âge gelé.
          </p>
          <p>
            L'âge légal n'est qu'une partie du calcul. Il faut aussi votre durée d'assurance et, si vous avez commencé jeune, les règles de la <LienSal slug="carriere-longue-age-depart-salaries">carrière longue</LienSal>. Le décompte des trimestres est expliqué dans <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">âge de départ, trimestres et durée d'assurance</Link>. Et si vous comptez travailler tout en touchant une pension, voyez le <LienSal slug="cumul-emploi-retraite-salarie">cumul emploi-retraite</LienSal>.
          </p>

          <h2 id="agirc">Agirc-Arrco : la hausse du point au 1er novembre 2026</h2>
          <Reponse>
            Le point est passé de {fr(AA.valeurServicePointPrecedente)} € à {fr(AA.valeurServicePoint)} € le 1er novembre 2026, soit {AA.tauxRevalorisationNovembre2026} % de plus. Les partenaires sociaux, qui fixent cette valeur chaque année, l'ont décidé le {C.agircArrcoRevalorisationDecidee}. La hausse porte sur tous les points déjà acquis, que vous soyez encore salarié ou déjà retraité.
          </Reponse>
          <Tableau
            colonnes={["Paramètre Agirc-Arrco", "Valeur", "Date d'effet"]}
            lignes={[
              ["Valeur de service du point", `${fr(AA.valeurServicePointPrecedente)} €`, "du 1er novembre 2024 au 31 octobre 2026"],
              ["Valeur de service du point", `${fr(AA.valeurServicePoint)} €`, "à compter du 1er novembre 2026"],
              ["Valeur d'achat du point (salaire de référence)", `${fr(AA.valeurAchatPoint2026)} €`, "à compter du 1er janvier 2026"],
            ]}
            legende="Agirc-Arrco, valeurs du point, consultées en décembre 2026. " />
          <p>
            Le tableau montre aussi que la valeur précédente avait tenu deux ans : une hausse une année n'engage pas les suivantes. Pour comprendre comment vos cotisations deviennent des points, voyez <LienSal slug="regime-general-agirc-arrco-salaries">régime général et Agirc-Arrco</LienSal>.
          </p>

          <h2 id="epargne">PER et épargne salariale : ce qui a changé</h2>
          <Reponse>
            Le plan d'épargne retraite (PER) est vendu depuis le {FR.perDateCommercialisation}. Il a remplacé, entre autres, le PERCO et le Madelin pour les nouvelles souscriptions. La loi du {C.partageValeur.date} a de son côté élargi les dispositifs de partage de la valeur en entreprise. Les plafonds et les règles fiscales sont revus chaque année.
          </Reponse>
          <p>
            Un salarié peut avoir deux PER. Le collectif, mis en place par l'entreprise, reçoit l'épargne salariale et l'abondement de l'employeur s'il existe. L'individuel s'ouvre à titre personnel. Avant de verser, lisez les barèmes de l'année en cours sur Service-public et le BOFiP : le plafond de déduction, celui de l'abondement et la fiscalité de sortie en dépendent. Dans les deux cas, l'argent est bloqué jusqu'à la retraite sauf déblocage anticipé, la sortie est taxée, le plan prélève des frais et le capital peut baisser selon les supports.
          </p>
          <p>
            Les plafonds d'abondement sont dans le guide <LienSal slug="per-collectif-epargne-salariale-retraite">PER collectif et épargne salariale</LienSal>. Si vous partez bientôt, lisez <Link to="/guide/debloquer-pee-perco-depart-retraite">débloquer son PEE ou son PERCO au départ</Link>.
          </p>

          <h2 id="cor">Les projections du COR</h2>
          <Reponse>
            Chaque année, le Conseil d'orientation des retraites publie ses projections. Le rapport de {COR.millesime}, paru le {C.corRapportPublication}, chiffre le solde du système à {fr(COR.soldeSysteme2025PtPib)} point de PIB en 2025 et déroule ensuite un scénario de référence. Il s'agit de scénarios bâtis sur des hypothèses. Ce ne sont ni des prévisions ni des décisions.
          </Reponse>
          <p>
            Changez l'hypothèse de productivité, de démographie ou d'emploi, et le résultat change : le COR publie d'ailleurs plusieurs variantes, et ses conclusions bougent d'un rapport à l'autre. Il n'adopte aucune règle. Le législateur et les partenaires sociaux peuvent le suivre ou non. Ses chiffres sont en revanche utiles pour se faire une idée des <LienSal slug="pension-moyenne-taux-remplacement-salaries">pensions et des taux de remplacement</LienSal>.
          </p>

          <h2 id="suivre">Où vérifier une information</h2>
          <Reponse>
            Allez directement aux textes : Légifrance pour les lois, Service-public et l'Assurance retraite pour le régime de base, agirc-arrco.fr pour la complémentaire, cor-retraites.fr pour les analyses. Regardez la date de la page avant de la croire, et refaites le point sur votre dossier quand une règle change, avant de fixer un départ.
          </Reponse>
          <p>
            Notre <LienSal slug="calendrier-preparation-retraite-salarie">calendrier par âge</LienSal> dit quoi regarder et quand. Le relevé de carrière et l'estimation indicative globale se consultent sur le site officiel Info-retraite. Pour voir ce qu'une épargne ajouterait à votre pension, le <Link to="/simulateur-retraite">simulateur retraite</Link> laisse modifier chaque hypothèse.
          </p>

          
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
      <CtaBanner title="La réforme décale-t-elle votre départ ? Posez-nous la question." />
    </>
  );
}
