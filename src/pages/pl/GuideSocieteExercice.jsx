import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LienPL, LiensPL } from "../../components/PL.jsx";
import { PL_S16 as C } from "../../components/hypotheses-pl.js";
import { PER_PLAFOND } from "../../components/hypotheses.js";
import meta from "./GuideSocieteExercice.meta.js";

export default function GuideSocieteExercice() {
  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="En société, vous choisissez votre rémunération et vos dividendes, et donc aussi votre future retraite. Voici ce qui change."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Votre rémunération finance votre retraite, vos dividendes non. Se payer surtout en dividendes allège les cotisations aujourd'hui, mais réduit la pension de demain : il faut alors épargner la différence. Pour un gérant majoritaire, la fraction des dividendes supérieure à {C.seuilDividendesCotisationsPct} % du capital social est de toute façon soumise à cotisations (Urssaf).
          </EnBref>
          <Sommaire
            items={[
              ["statuts", "Quel statut social selon la forme de société ?"],
              ["remuneration", "Rémunération ou dividendes : quel effet sur la retraite ?"],
              ["dix-pour-cent", "Que prévoit la règle des 10 % du capital ?"],
              ["per", "Le PER du dirigeant dépend-il de la rémunération ?"],
              ["madelin-83", "Madelin et article 83 : que reste-t-il ?"],
              ["limites", "Quelle structure choisir ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Société d'exercice">
            Société dans laquelle un professionnel libéral exerce son activité (SELARL, SELAS, SASU, EURL…), par opposition à l'exercice en nom propre : le dirigeant y perçoit une rémunération, des dividendes, ou les deux.
          </Definition>

          <h2 id="statuts">Quel statut social selon la forme de société ?</h2>
          <Reponse>
            Le gérant majoritaire d'une SARL ou d'une SELARL, comme l'associé unique d'une EURL, est travailleur indépendant. Le président d'une SAS ou d'une SASU est assimilé salarié et relève du régime général. De ce statut dépendent votre caisse de retraite, vos cotisations et les droits que vous acquérez.
          </Reponse>
          <Tableau
            legende="Statut social du dirigeant selon la forme de société (principes généraux)"
            colonnes={["Forme", "Statut du dirigeant", "Retraite"]}
            lignes={[
              ["SARL, SELARL (gérant majoritaire), EURL", "Travailleur indépendant", "Régimes d'indépendants ; pour une profession libérale, la caisse de la profession"],
              ["SAS, SELAS, SASU (président)", "Assimilé salarié", "Régime général et Agirc-Arrco"],
            ]}
          />
          <p>
            Les professions réglementées ont des formes de société dédiées (SELARL, SELAS, SELASU) et des règles de détention du capital propres à leur ordre. La SASU « classique » vise surtout les activités non réglementées, par exemple de conseil ; si votre profession est réglementée, demandez à votre ordre avant d'y penser. Voir aussi nos guides pour les <LienPL slug="consultants-freelances-retraite-cipav">consultants et freelances</LienPL> et pour les <LienPL slug="avocats-retraite-cnbf">avocats</LienPL>.
          </p>

          <h2 id="remuneration">Rémunération ou dividendes : quel effet sur la retraite ?</h2>
          <Reponse>
            La rémunération donne lieu à des cotisations sociales et, de ce fait, à des droits à la retraite de base et complémentaire. Les dividendes sont un revenu de capitaux mobiliers : en principe ils n'ouvrent aucun droit, sauf pour la part soumise à cotisations chez un gérant majoritaire. Ne décidez donc pas en regardant seulement l'impôt.
          </Reponse>
          <p>
            Se verser peu de rémunération et beaucoup de dividendes réduit les cotisations d'aujourd'hui, mais aussi la pension et la protection invalidité-décès, qui dépend souvent du revenu cotisé. C'est tenable si vous placez réellement l'argent économisé. À l'inverse, une rémunération plus élevée coûte tout de suite plus cher en cotisations. Pour savoir ce qu'elle rapporte en pension, voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.
          </p>
          <p>
            Fiscalement, la rémunération se déduit du résultat de la société mais supporte des cotisations ; les dividendes, eux, sont versés après l'impôt sur les sociétés si la société est à l'IS. Leurs prélèvements sociaux changent d'une loi de financement à l'autre : vérifiez le taux sur impots.gouv.fr. Demandez à votre expert-comptable de chiffrer deux ou trois scénarios, pension comprise.
          </p>

          <h2 id="dix-pour-cent">Que prévoit la règle des 10 % du capital ?</h2>
          <Reponse>
            Pour le gérant majoritaire de SARL ou de SELARL et l'associé unique d'EURL, la part des dividendes supérieure à {C.seuilDividendesCotisationsPct} % du capital social entre dans l'assiette des cotisations sociales. Le capital s'entend avec les primes d'émission et les sommes en compte courant d'associé, parts du conjoint et des enfants mineurs comprises, selon l'Urssaf.
          </Reponse>
          <p>
            Cette règle est prévue par l'article L. 131-6 du Code de la sécurité sociale (texte consultable sur Légifrance). La fraction qui ne dépasse pas ce seuil n'est pas soumise aux cotisations d'indépendant, mais reste imposée comme revenu de capitaux mobiliers. La part excédentaire se déclare dans la déclaration de revenus des indépendants. Elle ne concerne pas le président d'une SAS ou d'une SASU, assimilé salarié.
          </p>

          <h2 id="per">Le PER du dirigeant dépend-il de la rémunération ?</h2>
          <Reponse>
            Le plafond de déduction des versements sur un PER se calcule sur les revenus d'activité professionnelle, soit {PER_PLAFOND.tauxRevenusActivite} % des revenus de l'année précédente dans la limite de {PER_PLAFOND.multiplePassMaximum} PASS, avec un plancher. Les dividendes, revenus de capitaux mobiliers, n'en font pas partie selon la définition retenue par l'administration (service-public.fr). Plus vous vous payez en dividendes, moins vous pouvez déduire.
          </Reponse>
          <p>
            Pour un travailleur indépendant, la base est le bénéfice professionnel et non un salaire ; pour un dirigeant à l'IS, c'est la rémunération. Votre expert-comptable ou la documentation de l'administration fiscale (BOFiP) vous donneront le calcul exact. Les règles propres aux indépendants et le report des plafonds non utilisés sont expliqués dans <LienPL slug="per-madelin-liberaux" /> et <LienPL slug="deduction-fiscale-retraite-liberaux" />. Un PER comporte des risques : les sommes sont en principe bloquées jusqu'à la retraite, hors cas de déblocage anticipé, la sortie est imposée, et les unités de compte peuvent perdre de la valeur. L'économie d'impôt dépend de votre tranche marginale ; ne la confondez pas avec un rendement.
          </p>
          <p>
            Voir aussi notre guide <a href="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour les indépendants</a>.
          </p>

          <h2 id="madelin-83">Madelin et article 83 : que reste-t-il ?</h2>
          <Reponse>
            Les contrats Madelin sont fermés aux nouvelles souscriptions depuis le {C.madelinFermetureDate} : les contrats existants se poursuivent ou peuvent être transférés vers un PER. Un contrat de type article 83 est un dispositif collectif d'entreprise mis en place par acte juridique ; son accès pour un dirigeant dépend de son statut social.
          </Reponse>
          <p>
            Si vous êtes assimilé salarié, un dispositif de type article 83 est possible à condition que la société le mette en place pour une catégorie de bénéficiaires définie objectivement. Si vous êtes gérant travailleur indépendant, vos versements passent désormais par le PER individuel. Voyez la mise en place avec votre expert-comptable ou l'assureur.
          </p>

          <h2 id="limites">Quelle structure choisir ?</h2>
          <Reponse>
            Celle que votre ordre autorise, si votre profession est réglementée, puis celle qui convient à votre revenu, à votre foyer fiscal et à votre projet de vente. Ne créez pas une société pour la seule économie de cotisations : vous la paieriez en droits à la retraite. Cette page reste générale et ne recommande aucun montage.
          </Reponse>
          <p>
            Si vous pensez vendre un jour votre cabinet ou vos parts, tenez-en compte dès maintenant, car la fiscalité de la cession n'est pas la même : voir <LienPL slug="transmission-cabinet-patientele-retraite" />. Les règles sociales et fiscales changent souvent : vérifiez-les auprès de l'Urssaf, de votre caisse et de l'administration fiscale au moment de décider.
          </p>

          <ARetenir
            points={[
              "En principe, seule la rémunération finance la retraite ; les dividendes, non.",
              `Pour un gérant majoritaire, la part des dividendes au-delà de ${C.seuilDividendesCotisationsPct} % du capital social est soumise à cotisations.`,
              "Le plafond de déduction du PER repose sur les revenus d'activité, pas sur les dividendes.",
              "Faites chiffrer votre choix par un expert-comptable, pension comprise.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Urssaf — notice de déclaration de revenus 2026 des indépendants (dividendes, seuil de 10 %)", url: "https://www.urssaf.fr/files/live/sites/urssaffr/files/outils-documentation/formulaires-modeles/independant-notice-revenus-2026.pdf" },
              { label: "Service-public.fr — Protection sociale du dirigeant (F38152)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F38152" },
              { label: "Service-public.fr — Cotisations sociales de la SASU (F36240)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F36240" },
              { label: "Service-public.fr — Régime fiscal de la rémunération des dirigeants (F33816)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F33816" },
              { label: "Service-public.fr — PER individuel (F36526)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F36526" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "deduction-fiscale-retraite-liberaux",
              "per-madelin-liberaux",
              "pension-moyenne-taux-remplacement-liberaux",
              "transmission-cabinet-patientele-retraite",
              "consultants-freelances-retraite-cipav",
              "avocats-retraite-cnbf",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/retraite-independants-per-ou-madelin", "PER ou Madelin pour les indépendants"],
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
