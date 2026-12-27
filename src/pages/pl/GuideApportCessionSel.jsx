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
        sub="Passer par une holding pour vendre votre société d'exercice permet de différer l'impôt sur la plus-value. Le mécanisme, ses conditions, et ce qui peut le faire échouer."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Vous apportez vos titres à une holding que vous contrôlez, puis c'est elle qui les vend. L'article {C.article} du CGI place la plus-value d'apport en report d'imposition : l'impôt est différé, il n'est pas supprimé. Si la holding vend dans les {C.delaiEvenementAns} ans, elle doit réinvestir une partie du produit pour garder le report. La loi de finances pour 2026 a modifié ces règles.
          </EnBref>
          <Sommaire
            items={[
              ["principe", "Comment fonctionne l'apport-cession ?"],
              ["remploi", "Réinvestir le prix de vente : la condition de remploi"],
              ["risques", "Ce qui peut mal tourner"],
              ["retraite", "Une fois à la retraite, comment utiliser cet argent ?"],
              ["remuneration", "Salaire, dividendes et PER avant la vente"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Report d'imposition">
            l'impôt dû sur une plus-value n'est pas payé au moment de l'opération, mais lorsque survient un événement prévu par la loi. La plus-value reste latente et peut redevenir imposable, à la différence d'une exonération.
          </Definition>

          <h2 id="principe">Comment fonctionne l'apport-cession ?</h2>
          <Reponse>
            Vous apportez vos titres à une société que vous contrôlez, en général une holding soumise à l'impôt sur les sociétés, et elle les cède ensuite. La plus-value d'apport est placée en report d'imposition (article {C.article} du CGI). C'est la holding qui encaisse le prix de vente, vous ne le touchez pas personnellement.
          </Reponse>
          <p>
            L'intérêt est de garder dans la holding un capital que l'impôt sur la plus-value n'a pas immédiatement amputé. En contrepartie, l'argent reste dans une société, et une partie doit être réinvestie dans certains cas.
          </p>
          <p>
            Les conditions sont précises : nature des titres, contrôle de la holding, absence de soulte excessive, situation fiscale de l'apporteur. L'ordre et les dates des étapes ont des conséquences fiscales. Faites donc valider le montage par votre avocat fiscaliste ou votre expert-comptable avant de signer quoi que ce soit avec l'acquéreur. Pour la vente elle-même, voir <LienPL slug="transmission-cabinet-patientele-retraite" />.
          </p>

          <h2 id="remploi">Réinvestir le prix de vente : la condition de remploi</h2>
          <Reponse>
            Tout se joue sur {C.delaiEvenementAns} ans, comptés de date à date depuis l'apport. Si la holding vend avant, le report ne tient que si une partie du produit est réinvestie, dans un délai donné, dans des emplois prévus par la loi. Si elle vend après, la cession des titres apportés ne met plus fin au report.
          </Reponse>
          <p>
            L'article {C.article} énumère les réinvestissements admis : activité économique de la holding, acquisition du contrôle d'une société éligible, souscription au capital de sociétés éligibles, parts de certains fonds. La {C.loiFinances2026.ref} de finances pour 2026 (art. {C.loiFinances2026.article}) en a modifié les modalités. Nos sources ne concordent pas sur les seuils, les durées et les dates d'application, et nous préférons ne pas donner de chiffre. Lisez le texte à jour sur Légifrance et la doctrine au BOFIP, en partant de la date de votre apport.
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

          <h2 id="risques">Ce qui peut mal tourner</h2>
          <Reponse>
            Le premier risque est de perdre le report, donc de devoir payer l'impôt, parce qu'une condition n'est pas respectée, y compris après la cession. Le deuxième est de perdre de l'argent sur les réinvestissements, parfois bloqués. La holding a aussi des frais et des obligations, que vous supporterez chaque année.
          </Reponse>
          <ul>
            <li><strong>Fin du report</strong> : un remploi non conforme suffit, ou un événement prévu par la loi (cession, rachat ou remboursement des titres reçus en échange, selon les cas).</li>
            <li><strong>Perte en capital</strong> : les réinvestissements éligibles comportent souvent un risque économique propre.</li>
            <li><strong>Frais de structure</strong> : une holding se gère, et le capital doit y être conservé.</li>
            <li><strong>Changement des règles</strong> : la loi de finances pour 2026 les a modifiées, elles peuvent encore évoluer.</li>
            <li><strong>Impôt à la sortie</strong> : vous verser des dividendes ou une rémunération depuis la holding a un coût fiscal et social distinct.</li>
          </ul>

          <h2 id="retraite">Une fois à la retraite, comment utiliser cet argent ?</h2>
          <Reponse>
            Pas aussi librement que s'il était sur votre compte. Le capital reste dans la holding tant qu'elle ne vous le distribue pas, et la condition de remploi en limite l'usage. L'opération n'ouvre par ailleurs aucun droit à pension : votre retraite obligatoire repose sur les cotisations versées pendant l'activité.
          </Reponse>
          <p>
            La vente des titres peut représenter une grande part de votre patrimoine, mais un capital n'est pas un revenu mensuel. Commencez par estimer votre pension obligatoire avec le <Link to="/simulateur-retraite">simulateur retraite</Link> : vous saurez combien la holding devra vous verser chaque année, et si l'apport-cession a un sens pour vous. Nous comparons les placements possibles pour la trésorerie dans <LienPL slug="assurance-vie-scpi-lmnp-liberaux" />. Pour préparer l'opération, notre accompagnement est décrit sur la page <LienPL slug="offre-preparation-cession-cabinet" /> ; vous pouvez aussi faire le point avec le <Link to="/bilan-retraite">bilan retraite</Link>.
          </p>

          <h2 id="remuneration">Salaire, dividendes et PER avant la vente</h2>
          <Reponse>
            Votre rémunération est soumise à cotisations et ouvre en principe des droits à la retraite. Les dividendes n'en ouvrent pas, sauf pour la part soumise à cotisations chez un gérant majoritaire (au-delà de {B.seuilDividendesCotisationsPct} % du capital social). Un PER, y compris collectif, peut compléter, mais l'argent y est bloqué.
          </Reponse>
          <p>
            Dans les années qui précèdent la vente, se payer surtout en dividendes allège les cotisations et réduit aussi les droits à la retraite. Le guide <LienPL slug="societe-exercice-selarl-sasu-retraite" /> détaille ce choix selon votre statut social. Le PER, individuel ou proposé par la société, permet de déduire les versements dans certaines limites. Le capital reste bloqué jusqu'à la retraite, sauf cas de déblocage prévus par la loi, et la sortie est imposée : voir <LienPL slug="per-madelin-liberaux" /> et <LienPL slug="deduction-fiscale-retraite-liberaux" />. Quant au Madelin, il n'est plus ouvert aux nouvelles souscriptions depuis le {B.madelinFermetureDate}.
          </p>

          <ARetenir
            points={[
              `La date de l'apport compte : avant ${C.delaiEvenementAns} ans, la vente par la holding oblige à réinvestir une partie du produit pour garder le report.`,
              "Les règles de remploi ont changé avec la loi de finances pour 2026. Méfiez-vous des articles et des montages antérieurs.",
              "L'argent de la vente appartient à la holding. En tirer un revenu personnel a un coût fiscal et social.",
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
