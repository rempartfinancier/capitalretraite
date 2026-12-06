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
        sub="Exercer en société change la façon dont se construisent les cotisations et les droits à la retraite. Voici ce que cela modifie, sans arbitrage individualisé."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            En société d'exercice, la rémunération du dirigeant finance ses cotisations et donc ses droits à la retraite, alors que les dividendes n'en ouvrent pas. Pour un gérant majoritaire, la fraction des dividendes supérieure à {C.seuilDividendesCotisationsPct} % du capital social est soumise à cotisations (Urssaf). Le bon équilibre dépend de chaque situation.
          </EnBref>
          <Sommaire
            items={[
              ["statuts", "Quel statut social selon la forme de société ?"],
              ["remuneration", "Rémunération ou dividendes : quel effet sur la retraite ?"],
              ["dix-pour-cent", "Que prévoit la règle des 10 % du capital ?"],
              ["per", "Le PER du dirigeant dépend-il de la rémunération ?"],
              ["madelin-83", "Madelin et article 83 : que reste-t-il ?"],
              ["limites", "Pourquoi aucune structure n'est « idéale » ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Société d'exercice">
            Société dans laquelle un professionnel libéral exerce son activité (SELARL, SELAS, SASU, EURL…), par opposition à l'exercice en nom propre : le dirigeant y perçoit une rémunération, des dividendes, ou les deux.
          </Definition>

          <h2 id="statuts">Quel statut social selon la forme de société ?</h2>
          <Reponse>
            Le gérant majoritaire d'une SARL ou d'une SELARL, comme l'associé unique d'une EURL, est travailleur indépendant. Le président d'une SAS ou d'une SASU est assimilé salarié et relève du régime général. Ce statut social détermine les caisses de retraite, les cotisations dues et la nature des droits acquis.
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
            Les professions réglementées ont des formes de société dédiées (SELARL, SELAS, SELASU) et des règles de détention du capital propres à leur ordre. La SASU « classique » vise surtout les activités non réglementées, par exemple de conseil ; pour une profession réglementée, la faisabilité dépend des règles de l'ordre concerné, à vérifier auprès de lui. Pour les situations de consultants et de freelances, voir <LienPL slug="consultants-freelances-retraite-cipav" />, et pour les avocats, <LienPL slug="avocats-retraite-cnbf" />.
          </p>

          <h2 id="remuneration">Rémunération ou dividendes : quel effet sur la retraite ?</h2>
          <Reponse>
            La rémunération donne lieu à des cotisations sociales et, de ce fait, à des droits à la retraite de base et complémentaire. Les dividendes sont un revenu de capitaux mobiliers : en principe ils ne génèrent pas de droits, sauf pour la part soumise à cotisations chez un gérant majoritaire. L'arbitrage ne se résume donc pas à la fiscalité.
          </Reponse>
          <p>
            Choisir de se rémunérer peu pour privilégier les dividendes peut réduire les cotisations payées aujourd'hui, mais aussi les droits acquis pour la pension, ainsi que la protection invalidité-décès, qui dépend souvent du revenu cotisé. À l'inverse, une rémunération plus élevée augmente la charge sociale immédiate. Le montant de la pension obtenue en contrepartie dépend du régime et de la carrière : voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.
          </p>
          <p>
            Chaque option a ses contreparties : la rémunération est déductible du résultat de la société mais soumise à cotisations ; les dividendes sont versés après impôt sur les sociétés pour une société à l'IS. Les prélèvements sociaux applicables aux dividendes évoluent d'une loi de financement à l'autre : ils se vérifient sur impots.gouv.fr avant toute décision. Ces effets se chiffrent cas par cas avec un expert-comptable.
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
            Le plafond de déduction des versements sur un PER se calcule sur les revenus d'activité professionnelle, soit {PER_PLAFOND.tauxRevenusActivite} % des revenus de l'année précédente dans la limite de {PER_PLAFOND.multiplePassMaximum} PASS, avec un plancher. Les dividendes, revenus de capitaux mobiliers, n'en font pas partie selon la définition retenue par l'administration (service-public.fr). Une rémunération faible réduit donc la capacité de déduction.
          </Reponse>
          <p>
            Pour un travailleur indépendant, la base est le bénéfice professionnel et non un salaire ; pour un dirigeant à l'IS, c'est la rémunération. Les modalités exactes se vérifient dans la documentation de l'administration fiscale (BOFiP) ou auprès de l'expert-comptable ; les règles de calcul propres aux indépendants et le report des plafonds non utilisés sont détaillés dans <LienPL slug="per-madelin-liberaux" /> et <LienPL slug="deduction-fiscale-retraite-liberaux" />. Un PER comporte des risques : les sommes sont en principe bloquées jusqu'à la retraite, hors cas de déblocage anticipé, la sortie est imposée, et les unités de compte peuvent perdre de la valeur. L'économie d'impôt dépend de la tranche marginale et n'est pas un rendement.
          </p>
          <p>
            Pour comparer le PER avec d'autres solutions, voir aussi notre guide <a href="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour les indépendants</a>.
          </p>

          <h2 id="madelin-83">Madelin et article 83 : que reste-t-il ?</h2>
          <Reponse>
            Les contrats Madelin sont fermés aux nouvelles souscriptions depuis le {C.madelinFermetureDate} : les contrats existants se poursuivent ou peuvent être transférés vers un PER. Un contrat de type article 83 est un dispositif collectif d'entreprise mis en place par acte juridique ; son accès pour un dirigeant dépend de son statut social.
          </Reponse>
          <p>
            Pour un dirigeant assimilé salarié, un dispositif collectif de type article 83 peut s'envisager si la société le met en place pour une catégorie de bénéficiaires définie objectivement. Pour un gérant travailleur indépendant, les versements passent désormais par le PER individuel. Cette question relève de l'analyse du statut du dirigeant et de l'acte de mise en place : elle se traite avec l'expert-comptable ou l'assureur.
          </p>

          <h2 id="limites">Pourquoi aucune structure n'est « idéale » ?</h2>
          <Reponse>
            Aucune structure n'est préférable dans l'absolu : le choix dépend de la profession (réglementée ou non), du régime d'imposition, du niveau de revenu, du foyer fiscal et du projet de transmission. Cette page présente des mécanismes généraux ; elle ne recommande ni forme de société ni niveau de rémunération.
          </Reponse>
          <p>
            Le projet de céder un jour son cabinet ou ses parts pèse aussi dans la réflexion, notamment pour la fiscalité de la cession : voir <LienPL slug="transmission-cabinet-patientele-retraite" />. Les règles sociales et fiscales évoluent ; elles se vérifient auprès de l'Urssaf, de la caisse de la profession et de l'administration fiscale.
          </p>

          <ARetenir
            points={[
              "Rémunération et dividendes ne construisent pas les mêmes droits : seule la rémunération finance en principe la retraite.",
              `Pour un gérant majoritaire, la part des dividendes au-delà de ${C.seuilDividendesCotisationsPct} % du capital social est soumise à cotisations.`,
              "Le plafond de déduction du PER repose sur les revenus d'activité, pas sur les dividendes.",
              "Le choix de la structure se fait avec un expert-comptable, selon la situation de chacun.",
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
