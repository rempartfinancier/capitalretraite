import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { euros, pct, PER_PLAFOND } from "../../components/hypotheses.js";
import { IND_S02, IND_S06 as C } from "../../components/hypotheses-ind.js";
import meta from "./GuideConjointCollaborateur.meta.js";


export default function GuideConjointCollaborateur() {
  const pass = PER_PLAFOND.pass2026;
  const forfait = Math.round(pass / C.fractionPassForfait);
  const cotisationBase = Math.round((forfait * C.tauxBaseIllustration) / 100);
  const seuilQuatreTrimestres = IND_S02.cotisationTrimestres[3][1];

  return (
    <>
      <EnTeteInd
        h1={meta.h1}
        sub="Trois statuts possibles pour le conjoint qui travaille dans l'entreprise, une limite de cinq ans pour le conjoint collaborateur et des droits à la retraite qui dépendent du choix : ce qu'il faut savoir pour décider en connaissance de cause."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Le conjoint qui travaille régulièrement dans l'entreprise d'un artisan ou d'un commerçant choisit entre trois statuts : collaborateur, salarié ou associé (Code de commerce, art. L121-4). Le statut de conjoint collaborateur est limité à {C.dureeMaxStatutAns} ans ; pour ceux qui l'avaient acquis avant 2022, l'Urssaf indique une échéance au plus tard au 31 décembre {C.finTransitionAnnee}. Le conjoint collaborateur cotise personnellement pour sa retraite, sur une assiette qu'il choisit, ce qui ouvre des droits propres. Le choix du statut est de nature juridique : il se valide avec l'expert-comptable et les organismes officiels.
          </EnBref>
          <Sommaire
            items={[
              ["statut", "Qu'est-ce que le statut de conjoint collaborateur ?"],
              ["conditions", "Qui peut être conjoint collaborateur ?"],
              ["duree", "Le statut est-il limité dans le temps ?"],
              ["cotisations", "Comment cotise un conjoint collaborateur ?"],
              ["droits", "Quels droits à la retraite cela ouvre-t-il ?"],
              ["rachat", "Peut-on racheter des trimestres ?"],
              ["comparaison", "Collaborateur, salarié ou associé : quelles différences ?"],
              ["deces", "Et en cas de décès du chef d'entreprise ?"],
              ["epargne", "Quelle épargne personnelle pour le conjoint ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Conjoint collaborateur">
            conjoint, partenaire de PACS ou concubin d'un chef d'entreprise artisanale, commerciale ou libérale, qui y exerce régulièrement une activité professionnelle sans être rémunéré ni associé, et dont le statut est déclaré et mentionné au registre du commerce.
          </Definition>

          <h2 id="statut">Qu'est-ce que le statut de conjoint collaborateur ?</h2>
          <Reponse>
            Le conjoint collaborateur travaille régulièrement dans l'entreprise familiale de son conjoint, sans salaire et sans être associé. C'est l'un des trois statuts offerts par l'article L121-4 du Code de commerce, avec ceux de conjoint salarié et de conjoint associé. Ses droits et obligations sociaux résultent du statut choisi et déclaré.
          </Reponse>
          <p>
            Le chef d'entreprise doit déclarer l'activité de son conjoint et le statut choisi. Sans déclaration de l'activité, le conjoint est réputé salarié ; sans déclaration du statut, il est réputé conjoint salarié. Seul le conjoint collaborateur fait l'objet d'une mention au registre du commerce (Code de commerce, art. L121-4, IV). Cette page traite du conjoint d'un travailleur indépendant ; le régime des indépendants est présenté dans <LienInd slug="regime-ssi-base-complementaire-independants" />.
          </p>

          <h2 id="conditions">Qui peut être conjoint collaborateur ?</h2>
          <Reponse>
            Le statut concerne le conjoint, le partenaire de PACS ou le concubin d'un chef d'entreprise artisanale, commerciale ou libérale, qui travaille régulièrement dans l'entreprise sans être rémunéré (concubins : à confirmer auprès de l'Urssaf). Pour une société, il est réservé au conjoint du gérant associé unique ou majoritaire d'une SARL ou d'une SELARL (Code de commerce, art. L121-4).
          </Reponse>
          <p>
            Le conjoint d'un gérant minoritaire ou d'un dirigeant de SAS ne peut donc pas choisir ce statut : il relève du salariat ou de l'association. Pour un commerçant, voir <LienInd slug="commercants-retraite-ssi" /> ; pour un artisan, <LienInd slug="artisans-retraite-ssi" />. Le conjoint d'un micro-entrepreneur a ses propres règles, décrites par Service-public (fiche F33429). Sans déclaration régulière du statut, aucun droit propre n'est acquis : la formalité se fait auprès du centre de formalités des entreprises et doit être vérifiée avec l'expert-comptable.
          </p>

          <h2 id="duree">Le statut est-il limité dans le temps ?</h2>
          <Reponse>
            Oui. Une personne ne peut pas conserver le statut de conjoint collaborateur plus de cinq ans, toutes périodes et toutes entreprises confondues (Code de commerce, art. L121-4, IV bis). Au-delà, le conjoint qui continue de travailler dans l'entreprise opte pour le statut de conjoint salarié ou associé ; à défaut, il est réputé salarié.
          </Reponse>
          <Tableau
            colonnes={["Situation", "Durée de conservation du statut"]}
            lignes={[
              ["Statut acquis à partir du 1er janvier 2022", `${C.dureeMaxStatutAns} ans au maximum à compter du début du statut`],
              ["Statut acquis avant le 1er janvier 2022", `Au plus tard jusqu'au 31 décembre ${C.finTransitionAnnee}`],
              [`Né en ${C.exceptionGeneration} ou avant, statut acquis avant le 1er janvier 2022`, `Jusqu'à ${C.exceptionAge} ans au maximum`],
            ]}
            legende="Sources : Code de commerce, art. L121-4 (Légifrance) ; Urssaf, « Réforme du statut de conjoint collaborateur ». Consultées en décembre 2026."
          />
          <p>
            Pour un conjoint dont le statut avait été déclaré avant 2022, la date du 31 décembre {C.finTransitionAnnee} est proche. Le passage au salariat ou à l'association modifie la rémunération, les cotisations et les droits ; il se prépare avec l'expert-comptable, car il a des conséquences pour l'entreprise comme pour le foyer. Aucune de ces options n'est présentée ici comme préférable : cela dépend de la situation.
          </p>

          <h2 id="cotisations">Comment cotise un conjoint collaborateur ?</h2>
          <Reponse>
            Le conjoint collaborateur cotise personnellement pour la retraite de base, la retraite complémentaire et l'invalidité-décès, mais pas pour la maladie-maternité. Pour un artisan ou un commerçant, il choisit son assiette parmi cinq options (Urssaf) ; à défaut de choix, l'assiette est forfaitaire, égale à un tiers du plafond de la Sécurité sociale.
          </Reponse>
          <Tableau
            colonnes={["Option d'assiette", "Principe"]}
            lignes={[
              ["Forfaitaire (par défaut)", `Un tiers du plafond de la Sécurité sociale, soit ${euros(forfait)} pour un PASS de ${euros(pass)} (2026)`],
              ["Revenu du chef d'entreprise, sans partage", "Un tiers ou la moitié du revenu du chef d'entreprise"],
              ["Revenu du chef d'entreprise, avec partage", "Un tiers ou la moitié du revenu, retranchés de celui du chef d'entreprise, qui cotise sur le reste"],
            ]}
            legende="Source : Urssaf, page « Conjoint collaborateur » (cinq options pour les artisans et commerçants ; assiette forfaitaire à défaut de choix). Consultée en décembre 2026."
          />
          <p>
            Une assiette plus élevée augmente les cotisations et, en contrepartie, les droits acquis. Dans l'option avec partage, les droits du chef d'entreprise sont réduits à due proportion : l'option se pèse à l'échelle du couple. Les cotisations du conjoint collaborateur sont déductibles du revenu imposable du foyer, sauf en micro-entreprise (Urssaf). Les taux et montants évoluent chaque année et la réforme de l'assiette sociale applicable depuis avril 2026 peut modifier le calcul : le barème de l'année est à lire sur urssaf.fr. Les dates limites pour modifier l'option d'assiette varient selon les sources secondaires : elles se confirment auprès de l'Urssaf avant toute démarche.
          </p>

          <h2 id="droits">Quels droits à la retraite cela ouvre-t-il ?</h2>
          <Reponse>
            Les cotisations du conjoint collaborateur lui ouvrent des droits propres à la retraite de base et à la retraite complémentaire, calculés selon les mêmes règles que pour un indépendant. Le nombre de trimestres validés dépend de la cotisation effectivement versée, donc de l'assiette choisie. Un conjoint non déclaré ne cotise pas et n'acquiert aucun droit personnel.
          </Reponse>
          <p>
            Illustration, avec des hypothèses pédagogiques : sur l'assiette forfaitaire de {euros(forfait)} (2026), une cotisation de retraite de base au taux de {pct(C.tauxBaseIllustration)} (taux d'un artisan ou d'un commerçant en 2026, appliqué ici par hypothèse) représenterait environ {euros(cotisationBase)}. Pour un indépendant, une cotisation de base de {euros(seuilQuatreTrimestres)} suffit à valider quatre trimestres en 2026 (circulaire Cnav 2025-33) : ce niveau serait donc dépassé. Ce calcul n'est ni une projection ni un cas réel ; le décompte exact des trimestres est celui de l'Assurance retraite, à consulter sur le relevé de carrière.
          </p>
          <p>
            Le montant de la pension dépend ensuite de la durée d'assurance, du revenu annuel moyen retenu et de l'âge de départ : voir <LienInd slug="pension-moyenne-taux-remplacement-independants" /> pour les ordres de grandeur sourcés et le guide <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">estimer sa pension</Link>.
          </p>

          <h2 id="rachat">Peut-on racheter des trimestres de retraite ?</h2>
          <Reponse>
            Le rachat de trimestres dit « Madelin », réservé aux assurés des indépendants, ne concerne pas les conjoints collaborateurs : l'Assurance retraite le précise sur sa page consacrée au rachat. D'autres rachats existent, par exemple pour des années d'études, avec leurs propres règles et un coût élevé. La situation se vérifie auprès de l'Assurance retraite.
          </Reponse>
          <p>
            Le principe du rachat, son coût et ses limites sont détaillés dans <LienInd slug="rachat-trimestres-independants" />. Un rachat spécifique aux conjoints collaborateurs a existé par le passé ; son ouverture actuelle n'est pas confirmée ici et se vérifie auprès de l'Assurance retraite. Un rachat n'est jamais automatique ni garanti : son intérêt dépend de l'âge, de la durée d'assurance déjà acquise et du taux de pension.
          </p>

          <h2 id="comparaison">Collaborateur, salarié ou associé : quelles différences ?</h2>
          <Reponse>
            Le conjoint collaborateur n'est ni rémunéré ni associé et cotise sur une assiette choisie. Le conjoint salarié a un contrat de travail, perçoit une rémunération et relève du régime général. Le conjoint associé détient des parts de la société, et son régime dépend de sa situation. Les droits à la retraite diffèrent selon le statut.
          </Reponse>
          <Tableau
            colonnes={["Statut", "Rémunération", "Retraite"]}
            lignes={[
              ["Conjoint collaborateur", "Aucune", "Cotisations sur une assiette choisie, droits propres"],
              ["Conjoint salarié", "Salaire prévu au contrat de travail", "Régime général : droits selon le salaire soumis à cotisations"],
              ["Conjoint associé", "Selon les statuts de la société", "Régime selon la situation de l'associé (gérant, non gérant)"],
            ]}
            legende="Source : Code de commerce, art. L121-4 (statuts) ; régimes précisés par l'Urssaf et l'Assurance retraite. Consultées en décembre 2026."
          />
          <p>
            Le choix entre ces statuts est de nature juridique, sociale et fiscale. Aucun n'est présenté ici comme le meilleur : un expert-comptable ou un avocat, ainsi que l'Urssaf, peuvent en examiner les conséquences pour une situation donnée. Pour comparer l'effet des statuts du chef d'entreprise sur la retraite, voir <LienInd slug="comparatif-statuts-retraite-independants" />.
          </p>

          <h2 id="deces">Et en cas de décès du chef d'entreprise ?</h2>
          <Reponse>
            La pension de réversion dépend du régime du défunt, de l'âge et des ressources du conjoint survivant, quel que soit son statut professionnel. Un conjoint collaborateur ne dispose pas, de ce seul fait, d'une protection supplémentaire : la prévoyance (capital décès, rente) et la réversion se préparent séparément et sont détaillées dans notre guide dédié.
          </Reponse>
          <p>
            Les conditions de la réversion, la prévoyance et le rôle du contrat de mariage ou du PACS sont présentés dans <LienInd slug="protection-conjoint-independant" />. Le statut du conjoint ne remplace pas ces protections ; il est utile d'examiner les deux ensemble.
          </p>

          <h2 id="epargne">Quelle épargne personnelle pour le conjoint ?</h2>
          <Reponse>
            Le conjoint peut compléter ses droits par une épargne personnelle, par exemple un plan d'épargne retraite, une assurance-vie ou de l'immobilier. Chaque solution a ses contreparties : blocage et fiscalité de sortie pour le PER, risque de perte en capital pour les unités de compte, frais et fiscalité pour les autres. Le choix dépend de la situation.
          </Reponse>
          <p>
            Les plafonds de déduction d'un versement sur un PER sont calculés pour chaque membre du foyer et, selon l'article 163 quatervicies du CGI, peuvent être mutualisés entre conjoints soumis à imposition commune ; les conditions exactes se confirment sur l'avis d'impôt ou auprès de l'administration fiscale, et le détail figure dans <LienInd slug="per-madelin-tns-independants" />. Voir aussi notre guide <Link to="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</Link>. Les performances passées ne préjugent pas des performances futures ; l'adaptation à chaque situation demande un examen personnalisé.
          </p>

          <ARetenir
            points={[
              "Le conjoint qui travaille dans l'entreprise choisit entre trois statuts : collaborateur, salarié ou associé (Code de commerce, art. L121-4).",
              "Le statut de conjoint collaborateur est limité à cinq ans ; pour un statut acquis avant 2022, l'Urssaf indique une échéance au plus tard au 31 décembre 2026.",
              "Le conjoint collaborateur cotise personnellement sur une assiette choisie (forfaitaire par défaut) et acquiert des droits propres ; le rachat de trimestres « Madelin » ne le concerne pas.",
              "Le choix du statut est juridique et patrimonial : il se valide avec l'expert-comptable et les organismes officiels.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Légifrance — Code de commerce, article L121-4 (conjoint du chef d'entreprise)", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044056252" },
              { label: "Urssaf — Réforme du statut de conjoint collaborateur", url: "https://www.urssaf.fr/accueil/actualites/reforme-conjoint-collaborateur.html" },
              { label: "Urssaf — Travailler avec votre conjoint", url: "https://www.urssaf.fr/accueil/independant/gerer-developper-activite/travailler-avec-conjoint.html" },
              { label: "Assurance retraite — Racheter des trimestres", url: "https://www.lassuranceretraite.fr/portail-info/home/actif/ma-carriere/rachat-trimestres-retraite.html" },
              { label: "Service-public — fiche F33429, conjoint-collaborateur du micro-entrepreneur", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F33429" },
              { label: "Assurance retraite — circulaire Cnav 2025-33 (validation des trimestres)", url: "https://legislation.lassuranceretraite.fr/Pdf/circulaire_cnav_2025_33_23122025.pdf" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={[
              "protection-conjoint-independant",
              "regime-ssi-base-complementaire-independants",
              "rachat-trimestres-independants",
              "pension-moyenne-taux-remplacement-independants",
              "commercants-retraite-ssi",
              "artisans-retraite-ssi",
            ]}
            autres={[
              ["/independants", "Retraite des indépendants"],
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer la retraite du conjoint d'un indépendant." />
    </>
  );
}
