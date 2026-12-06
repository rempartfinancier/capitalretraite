import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { PL_S16 as B } from "../../components/hypotheses-pl.js";
import { PL_S33 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideApportCessionSel.meta.js";

export default function GuideApportCessionSel() {
  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="Le dirigeant d'une société d'exercice qui cède ses titres peut recourir à une holding pour différer l'impôt. Voici le principe, ses conditions et ses risques, sans arbitrage individualisé."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            L'apport-cession consiste à apporter ses titres à une holding qu'on contrôle avant de les faire céder par elle. L'article {C.article} du CGI place alors la plus-value d'apport en report d'imposition : l'impôt est différé, non supprimé, et le report dépend de conditions, notamment d'une condition de remploi du produit si la cession intervient dans les {C.delaiEvenementAns} ans. Ces règles ont été aménagées par la loi de finances pour 2026 : leur détail se vérifie sur les textes en vigueur.
          </EnBref>
          <Sommaire
            items={[
              ["principe", "Comment fonctionne l'apport-cession ?"],
              ["remploi", "Qu'est-ce que la condition de remploi ?"],
              ["risques", "Quels sont les risques et les limites ?"],
              ["retraite", "Quel lien avec la retraite du dirigeant ?"],
              ["remuneration", "Salaire, dividendes, PER : que retenir ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Report d'imposition">
            mécanisme par lequel l'impôt dû sur une plus-value n'est pas payé au moment de l'opération, mais à la survenance d'un événement prévu par la loi. À la différence d'un sursis ou d'une exonération, la plus-value reste latente et peut redevenir imposable.
          </Definition>

          <h2 id="principe">Comment fonctionne l'apport-cession ?</h2>
          <Reponse>
            Le dirigeant apporte ses titres à une société qu'il contrôle, généralement une holding soumise à l'impôt sur les sociétés, qui les cède ensuite. La plus-value d'apport bénéficie d'un report d'imposition au titre de l'article {C.article} du CGI. Le produit de la vente est encaissé par la holding, non par le dirigeant.
          </Reponse>
          <p>
            L'intérêt recherché est de conserver dans la holding un capital non amputé, immédiatement, de l'impôt sur la plus-value. La contrepartie est que ce capital reste dans une société, avec les contraintes de remploi décrites ci-dessous, et que l'impôt n'est que différé. Les conditions d'éligibilité (nature des titres, contrôle de la holding, absence de soulte excessive, situation fiscale de l'apporteur) sont précises ; elles se vérifient avec un conseil avant toute opération, l'ordre et les dates des étapes ayant des conséquences fiscales. Pour le contexte de la cession d'un cabinet à la retraite, voir <LienPL slug="transmission-cabinet-patientele-retraite" />.
          </p>

          <h2 id="remploi">Qu'est-ce que la condition de remploi ?</h2>
          <Reponse>
            Si la holding cède les titres apportés dans les {C.delaiEvenementAns} ans qui suivent l'apport, décomptés de date à date, le report ne se maintient que si une partie du produit est réinvestie, dans un délai donné, dans des emplois prévus par la loi. Au-delà de ces {C.delaiEvenementAns} ans, la cession des titres apportés ne met plus fin au report.
          </Reponse>
          <p>
            Les emplois admis sont énumérés par l'article {C.article} : activité économique de la holding, acquisition du contrôle d'une société éligible, souscription au capital de sociétés éligibles, parts de certains fonds. La {C.loiFinances2026.ref} de finances pour 2026 (art. {C.loiFinances2026.article}) a aménagé ces modalités de réinvestissement. Les sources consultées ne concordant pas sur les seuils, les durées et les dates d'application, nous ne les chiffrons pas ici : ils se vérifient sur Légifrance et dans la doctrine administrative (BOFIP) à jour, en fonction de la date de l'apport.
          </p>
          <Tableau
            colonnes={["Situation", "Effet sur le report"]}
            lignes={[
              ["Cession des titres apportés après le délai de trois ans", "Pas de condition de remploi tenant à cette cession"],
              ["Cession dans le délai de trois ans, remploi conforme", "Le report peut être maintenu"],
              ["Cession dans le délai de trois ans, remploi insuffisant ou non conforme", "Le report prend fin : la plus-value devient imposable"],
            ]}
            legende={`Principes généraux de l'article ${C.article} du CGI. Conditions et exceptions : voir le texte et la doctrine à jour.`}
          />

          <h2 id="risques">Quels sont les risques et les limites ?</h2>
          <Reponse>
            Le report n'efface pas l'impôt : il peut prendre fin si les conditions ne sont pas respectées, y compris après la cession. Le produit réinvesti est exposé à des risques de perte en capital, parfois de blocage, et la holding supporte ses propres frais et obligations. Chaque situation personnelle appelle une analyse spécifique.
          </Reponse>
          <ul>
            <li>Risque de fin du report en cas de remploi non conforme ou d'événement prévu par la loi (cession, rachat ou remboursement des titres reçus en échange, selon les cas).</li>
            <li>Risque de perte en capital sur les réinvestissements, d'autant plus que les emplois éligibles comportent souvent un risque économique propre.</li>
            <li>Contraintes de gestion et de conservation du capital au sein de la holding, avec des frais de structure.</li>
            <li>Instabilité des textes : la règle a été aménagée par la loi de finances pour 2026 et peut encore évoluer.</li>
            <li>Fiscalité à la sortie : tirer un revenu personnel de la holding (dividendes, rémunération) a un coût fiscal et social distinct.</li>
          </ul>

          <h2 id="retraite">Quel lien avec la retraite du dirigeant ?</h2>
          <Reponse>
            L'apport-cession n'ouvre aucun droit à pension : il organise la fiscalité d'une cession, pas la retraite. Le capital reste dans la holding tant qu'il n'est pas distribué, et la condition de remploi limite sa liberté d'usage. Les droits obligatoires reposent sur les cotisations versées pendant l'activité.
          </Reponse>
          <p>
            Pour un dirigeant proche de la retraite, la cession de ses titres peut constituer une part importante du patrimoine, mais le capital n'est pas un revenu régulier. Le <Link to="/simulateur-retraite">simulateur retraite</Link> donne un ordre de grandeur pédagogique de la pension obligatoire. La question de l'enveloppe qui accueillera ensuite la trésorerie, avec ses contreparties, est traitée dans <LienPL slug="assurance-vie-scpi-lmnp-liberaux" />. Pour préparer l'opération, notre accompagnement est décrit sur la page <LienPL slug="offre-preparation-cession-cabinet" /> ; vous pouvez aussi faire le point avec le <Link to="/bilan-retraite">bilan retraite</Link>.
          </p>

          <h2 id="remuneration">Salaire, dividendes, PER : que retenir ?</h2>
          <Reponse>
            La rémunération du dirigeant donne lieu à cotisations et ouvre en principe des droits ; les dividendes n'en ouvrent pas, sauf pour la part soumise à cotisations chez un gérant majoritaire (au-delà de {B.seuilDividendesCotisationsPct} % du capital social). Un PER, y compris collectif, peut compléter la retraite, avec des contreparties.
          </Reponse>
          <p>
            L'équilibre entre salaire et dividendes dépend du statut social, de la fiscalité et de la protection sociale recherchée ; il est détaillé dans le guide <LienPL slug="societe-exercice-selarl-sasu-retraite" />. Le PER, individuel ou proposé dans le cadre de la société, permet dans certaines limites de déduire les versements ; le capital est bloqué jusqu'à la retraite sauf cas de déblocage prévus par la loi, et la sortie est imposée. Voir <LienPL slug="per-madelin-liberaux" /> et <LienPL slug="deduction-fiscale-retraite-liberaux" />. Le Madelin n'est plus ouvert aux nouvelles souscriptions depuis le {B.madelinFermetureDate}.
          </p>

          <ARetenir
            points={[
              "L'apport-cession est un report d'imposition, pas une exonération : la plus-value reste latente.",
              `Une cession par la holding dans les ${C.delaiEvenementAns} ans de l'apport suppose, pour maintenir le report, un remploi conforme du produit.`,
              "Les règles de remploi ont été aménagées par la loi de finances pour 2026 : se référer aux textes à jour et à la date de l'apport.",
              "Aucun droit à pension n'en découle : la retraite obligatoire repose sur les cotisations, le capital de la holding sur des choix de gestion.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Légifrance — Code général des impôts, article 150-0 B ter", url: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577" },
              { label: "BOFIP — BOI-RPPM-PVBMI-30-10-60-20 (report d'imposition, apport à une société contrôlée)", url: "https://bofip.impots.gouv.fr/bofip/12039-PGP" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "societe-exercice-selarl-sasu-retraite",
              "transmission-cabinet-patientele-retraite",
              "per-madelin-liberaux",
              "deduction-fiscale-retraite-liberaux",
              "assurance-vie-scpi-lmnp-liberaux",
              "offre-preparation-cession-cabinet",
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
