import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import meta from "./OffreBilanRetraiteIndependants.meta.js";

const etapes = [
  {
    titre: "Votre statut et votre parcours",
    texte:
      "TNS, assimilé salarié ou micro-entrepreneur, parfois l'un après l'autre : nous reprenons votre statut, votre relevé de carrière, vos revenus passés et à venir, vos contrats, votre épargne, vos charges et vos projets. C'est la partie qui conditionne tout le reste.",
  },
  {
    titre: "Votre pension, régime par régime",
    texte:
      "À partir des relevés officiels, nous estimons ce que vos régimes vous verseront. Les hypothèses sont affichées, datées et modifiables. Nous comparons le résultat aux statistiques publiques, en gardant à l'esprit qu'une moyenne ne dit rien de votre carrière à vous.",
  },
  {
    titre: "Ce qu'il vous manquera",
    texte:
      "De combien aurez-vous besoin, à partir de quel âge et pour combien de temps ? Nous mesurons la différence avec la pension estimée selon plusieurs scénarios, et nous disons ce qui reste incertain.",
  },
  {
    titre: "Les façons de combler l'écart",
    texte:
      "Il y a les placements (PER, assurance-vie, SCPI, immobilier), mais aussi les trimestres, le cumul emploi-retraite ou la cession de l'activité. Nous donnons les contreparties, les frais, les risques et l'impôt de chaque piste, sans classer de produits.",
  },
  {
    titre: "Le compte rendu",
    texte:
      "Vous recevez par écrit la situation, les hypothèses, l'écart, les pistes et un plan d'actions ordonné. La suite vous appartient, avec nous ou non. Les modalités d'un éventuel suivi sont précisées par écrit avant tout engagement.",
  },
];

const livrables = [
  "Un état écrit de votre situation, régime par régime, et les hypothèses retenues.",
  "Votre pension estimée et l'écart avec le revenu souhaité, selon plusieurs scénarios, limites comprises.",
  "Les pistes pour épargner et pour améliorer vos droits, avec le pour et le contre de chacune.",
  "Un plan d'actions dans l'ordre, à suivre avec nous ou non.",
];

export default function OffreBilanRetraiteIndependants() {
  return (
    <>
      <EnTeteInd
        eyebrow="Indépendants"
        h1={meta.h1}
        sub="Vos cotisations dépendent de votre statut, votre retraite aussi. Nous estimons ce que vous toucherez, ce qu'il manquera et les moyens d'y remédier."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            votre future pension dépend de vos statuts successifs et des revenus sur lesquels vous avez cotisé. Le bilan l'estime, mesure l'écart avec le revenu que vous souhaitez et passe en revue les solutions, risques et frais compris. Il ne garantit ni rendement ni résultat, et ne remplace pas un conseil fiscal, juridique ou comptable.
          </EnBref>
          <Sommaire
            items={[
              ["pour-qui", "Pour quels indépendants ?"],
              ["etapes", "Les étapes du bilan"],
              ["livrables", "Ce que contient le compte rendu"],
              ["duree", "Combien de temps faut-il ?"],
              ["perimetre", "Ce qui n'est pas compris"],
              ["remuneration", "Comment l'accompagnement est-il rémunéré ?"],
              ["risques", "Les risques à connaître"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Bilan retraite d'un indépendant">
            estimation écrite des droits à pension acquis dans chaque régime, comparée au revenu souhaité à la retraite, avec les pistes possibles pour combler l'écart et leurs contreparties.
          </Definition>

          <h2 id="pour-qui">Pour quels indépendants ?</h2>
          <Reponse>
            Artisans, commerçants, micro-entrepreneurs, gérants majoritaires de SARL ou d'EURL, présidents de SASU ou de SAS assimilés salariés, conjoints collaborateurs : le bilan s'adapte à chaque statut. Prévoyez un horizon de plusieurs années et une épargne régulière. Acceptez aussi l'idée qu'une épargne investie fluctue et peut perdre du capital.
          </Reponse>
          <p>
            À revenu égal, un gérant majoritaire et un président de SASU n'acquièrent pas les mêmes droits. Pour vous situer, regardez la page sur la <LienInd slug="pension-moyenne-taux-remplacement-independants">pension et le taux de remplacement des indépendants</LienInd>, celle qui explique le <LienInd slug="regime-ssi-base-complementaire-independants">régime de base et complémentaire des indépendants</LienInd>, et faites un premier calcul avec le <LienInd slug="simulateur-retraite-independant">simulateur de l'écart de retraite d'un indépendant</LienInd>. L'espace <Link to="/independants">retraite des indépendants</Link> classe tous nos guides par statut. Les professions libérales réglementées ont leur propre{" "}
            <Link to="/professions-liberales">espace dédié</Link>.
          </p>

          <h2 id="etapes">Les étapes du bilan</h2>
          <Reponse>
            Il y en a cinq. Nous reconstituons votre parcours, statut par statut, puis nous estimons la pension. L'écart avec le revenu que vous voulez apparaît alors en euros. Nous examinons ensuite les moyens de le réduire, et vous recevez le tout par écrit, avec un plan d'actions et nos hypothèses.
          </Reponse>
        </div>
      </section>
      <section className="section section-ivoire">
        <div className="container">
          <div className="realites">
            {etapes.map((e, i) => (
              <div className="realite" key={e.titre}>
                <span className="num">{i + 1}</span>
                <h3>{e.titre}</h3>
                <p>{e.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            Avant l'étape 4, lisez le guide <LienInd slug="per-madelin-tns-independants">PER et Madelin pour un indépendant</LienInd> et le <LienInd slug="comparatif-per-assurance-vie-scpi-independants">comparatif PER, assurance-vie et SCPI</LienInd>. Pour des contrats déjà ouverts, nous proposons un <LienInd slug="offre-audit-contrats-independants">audit de vos contrats Madelin, PER et assurance-vie</LienInd>.
          </p>

          <h2 id="livrables">Ce que contient le compte rendu</h2>
          <Reponse>
            Vous y trouvez vos droits dans chaque régime, la pension estimée, l'écart avec votre objectif et les pistes pour le réduire, puis un plan d'actions. Chaque chiffre renvoie à une hypothèse que vous pouvez discuter. Le contenu exact et la fréquence du suivi sont précisés par écrit avant tout engagement.
          </Reponse>
          <ul className="reassurance-list">
            {livrables.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>

          <h2 id="duree">Combien de temps faut-il ?</h2>
          <Reponse>
            Une carrière passée sous un seul statut se reconstitue plus vite qu'un parcours fait de plusieurs régimes. Le nombre de contrats à examiner compte aussi. Le calendrier est précisé par écrit avant tout engagement. Le premier échange de 15 minutes sert à comprendre votre demande et ne vous engage à rien.
          </Reponse>

          <h2 id="perimetre">Ce qui n'est pas compris</h2>
          <Reponse>
            Votre comptabilité et votre déclaration d'impôt ne sont pas de notre ressort. Nous n'assurons ni conseil fiscal personnalisé, ni assistance juridique ou notariale. EXP Capital n'est pas non plus conseil en cession d'entreprise. Aucun rendement ni résultat n'est garanti. Le périmètre exact est confirmé par écrit avant tout engagement.
          </Reponse>
          <Tableau
            colonnes={["Inclus", "Non inclus"]}
            lignes={[
              ["État des lieux de votre retraite et de votre patrimoine", "Conseil fiscal personnalisé (à demander à un professionnel du droit ou de la fiscalité)"],
              ["Pension estimée et écart avec le revenu souhaité, hypothèses affichées", "Assistance juridique ou notariale, tenue de la comptabilité"],
              ["Pistes d'épargne et leurs contreparties", "Garantie de rendement ou de résultat"],
              ["Explication des risques et des frais", "Établissement de votre déclaration d'impôt"],
              ["Réflexion sur la sortie : retraits, cumul, cession", "Souscription d'un nouveau contrat Madelin (fermé depuis le 1er octobre 2020)"],
            ]}
          />

          <h2 id="remuneration">Comment l'accompagnement est-il rémunéré ?</h2>
          <Reponse>
            Les modalités de rémunération sont décrites par écrit avant tout engagement. Ce site est édité par EXP Capital, mandataire d'intermédiaire d'assurance (ORIAS n° 25005915), dont l'accompagnement peut être rémunéré par des honoraires et/ou des commissions selon la mission : c'est un conflit d'intérêts potentiel que nous signalons.
          </Reponse>
          <p>
            Aucun tarif n'est publié sur cette page : il est communiqué par écrit avant tout engagement. Pour comprendre les différents modes de rémunération et leurs risques, voyez <Link to="/comment-nous-travaillons">notre méthode et notre cadre réglementaire</Link> et le guide{" "}
            <Link to="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">Combien coûte un conseiller en gestion de patrimoine ?</Link>
          </p>

          <h2 id="risques">Les risques à connaître</h2>
          <Reponse>
            Une épargne investie peut perdre une partie ou la totalité de sa valeur selon les supports. L'inflation réduit ce qu'elle permet d'acheter, certains placements bloquent l'argent, les frais s'additionnent et les règles fiscales ou sociales changent. Vous pouvez aussi vivre plus longtemps que prévu. Le bilan en tient compte sans rien supprimer.
          </Reponse>

          <ARetenir
            points={[
              "Votre statut actuel ne suffit pas : ce sont tous vos statuts passés qui font votre pension.",
              "Les trimestres, le cumul et la cession de l'activité sont étudiés en même temps que les placements.",
              "Rémunération, durée et conditions de fin de mission sont précisées par écrit avant tout engagement.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "ORIAS — registre des intermédiaires en assurance, banque et finance", url: "https://www.orias.fr" },
              { label: "Info Retraite — le portail officiel des régimes de retraite", url: "https://www.info-retraite.fr" },
              { label: "Urssaf — travailleurs indépendants", url: "https://www.urssaf.fr" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={[
              "pension-moyenne-taux-remplacement-independants",
              "per-madelin-tns-independants",
              "regime-ssi-base-complementaire-independants",
              "comparatif-per-assurance-vie-scpi-independants",
              "offre-audit-contrats-independants",
              "simulateur-retraite-independant",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/accompagnement-retraite-capitalisation", "L'accompagnement retraite par capitalisation"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="15 minutes pour parler de votre statut et de votre future retraite." />
    </>
  );
}
