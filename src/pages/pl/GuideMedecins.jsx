import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S01 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideMedecins.meta.js";

const pc = (n) => `${String(n).replace(".", ",")} %`;

export default function GuideMedecins() {
  const { base: b, complementaire: rc, asv, invaliditeDeces: id, retraiteMoyenne: rm, exemples: ex, debutActivite: da } = C;

  return (
    <>
      <EnTetePL
        h1={meta.h1}
        sub="Vous cotisez à trois régimes de retraite, et le secteur 1 ou 2 change fortement la facture. Voici ce que la CARMF prélève en 2026, ce qu'elle verse en moyenne et ce que vous pouvez y ajouter."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            La CARMF gère trois retraites pour un médecin libéral : le régime de base, le complémentaire et, si vous êtes conventionné, l'ASV. D'après son mémento 2026, elle verse en moyenne {euros(rm.total)} par an avant prélèvements, et c'est le complémentaire qui pèse le plus lourd. Votre propre pension se lit sur votre relevé de points : elle peut être très éloignée de cette moyenne.
          </EnBref>
          <Sommaire
            items={[
              ["fonctionnement", "Les trois régimes de la CARMF"],
              ["cotisations", "Combien cotise un médecin libéral en 2026 ?"],
              ["secteur", "Secteur 1 ou secteur 2 : qui paie l'ASV ?"],
              ["pension", "Ce que la CARMF verse en moyenne"],
              ["age", "À quel âge partir ?"],
              ["cumul", "Continuer à consulter une fois retraité"],
              ["epargne", "Compléter la CARMF : PER, assurance-vie, immobilier"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="ASV">
            allocation supplémentaire de vieillesse. Ce régime de retraite est réservé aux médecins conventionnés et géré par la CARMF. En secteur 1, les caisses d'assurance maladie en paient une partie.
          </Definition>

          <h2 id="fonctionnement">Les trois régimes de la CARMF</h2>
          <Reponse>
            Un médecin libéral cotise obligatoirement à la CARMF pour trois retraites : le régime de base, commun à toutes les professions libérales, le régime complémentaire vieillesse et l'ASV s'il est conventionné. Il paie aussi une cotisation invalidité-décès, qui le protège pendant sa carrière mais ne lui donne aucun droit à la retraite.
          </Reponse>
          <Tableau
            colonnes={["Étage", "Principe", "Cotisation 2026 (revenus nets 2024)"]}
            lignes={[
              ["Régime de base (CNAVPL)", "Points acquis selon les revenus, valeur du point fixée chaque année", `${pc(b.tauxT1)} jusqu'à 1 PASS, puis ${pc(b.tauxT2)} jusqu'à ${b.plafondT2Pass} PASS`],
              ["Régime complémentaire", "Points acquis selon les revenus, cotisation proportionnelle", `${pc(rc.taux)} des revenus, plafonnés à ${String(rc.plafondPass).replace(".", ",")} PASS`],
              ["ASV (médecins conventionnés)", "Allocation en points, financée en partie par l'assurance maladie en secteur 1", "Forfait et part proportionnelle selon le secteur (voir ci-dessous)"],
              ["Invalidité-décès", "Protection en cas d'invalidité ou de décès, sans droits à la retraite", `${euros(id.cotisationBase)} pour les revenus inférieurs à 1 PASS (montant à confirmer auprès de la CARMF)`],
            ]}
            legende="Les trois étages de retraite de la CARMF et le régime invalidité-décès (CARMF, Taux 2026 et mémento 2026)."
          />
          <p>
            Le régime de base est celui de la CNAVPL, la caisse nationale des professions libérales, que la CARMF gère pour les médecins. Le PASS est le plafond annuel de la sécurité sociale. Les autres professions libérales n'ont pas toutes un troisième étage comme l'ASV : notre <LienPL slug="comparatif-caisses-retraite-liberaux">comparatif des caisses de retraite des libéraux</LienPL> montre les différences.
          </p>

          <h2 id="cotisations">Combien cotise un médecin libéral en 2026 ?</h2>
          <Reponse>
            Les cotisations 2026 se calculent sur les revenus nets de 2024. La base prélève {pc(b.tauxT1)} jusqu'à 1 PASS, puis {pc(b.tauxT2)} ; le complémentaire, {pc(rc.taux)}. Avec l'ASV et l'invalidité-décès, un médecin de secteur 2 qui gagne {euros(60000)} doit {euros(ex.revenu60[1])}, contre {euros(ex.revenu60[0])} en secteur 1.
          </Reponse>
          <p>
            Ces exemples viennent du guide du cotisant de la CARMF et additionnent les quatre régimes. En secteur 1, la part payée par les caisses d'assurance maladie est déjà retirée. Votre appel de cotisation sera différent, puisqu'il tient compte de votre revenu exact et des particularités de l'année.
          </p>
          <Tableau
            colonnes={["Revenu net 2024", "Secteur 1", "Secteur 2"]}
            lignes={[
              [euros(30000), euros(ex.revenu30[0]), euros(ex.revenu30[1])],
              [euros(60000), euros(ex.revenu60[0]), euros(ex.revenu60[1])],
              [euros(90000), euros(ex.revenu90[0]), euros(ex.revenu90[1])],
            ]}
            legende="Cotisation totale annuelle 2026 (base, complémentaire, ASV, invalidité-décès), selon la CARMF."
          />
          <p>
            Les deux premières années, les cotisations sont réduites : la CARMF annonce pour 2026 un total de {euros(da.s1)} en secteur 1 et de {euros(da.s2)} en secteur 2. La cotisation minimale du régime de base est de {euros(b.cotisationMin)}. Si vous vous installez, faites confirmer ces totaux par la caisse, car sa page des taux et son mémento ne décrivent pas tout à fait de la même façon la base de calcul des cotisations réduites. Nous avons retenu les chiffres du guide du cotisant.
          </p>
          <p>
            Tout cela vous donne des points de retraite. Les versements volontaires sur un plan d'épargne retraite obéissent à d'autres règles, expliquées dans notre guide sur la <LienPL slug="deduction-fiscale-retraite-liberaux">déduction fiscale des versements retraite d'un libéral</LienPL>.
          </p>

          <h2 id="secteur">Secteur 1 ou secteur 2 : qui paie l'ASV ?</h2>
          <Reponse>
            En secteur 1, les caisses d'assurance maladie paient {asv.partCaissesS1} de la cotisation ASV et une partie de la cotisation de base. En secteur 2, tout est à la charge du médecin. À revenu égal, il cotise donc nettement plus, alors que les points s'acquièrent selon les mêmes principes dans les deux secteurs.
          </Reponse>
          <Tableau
            colonnes={["ASV 2026", "Secteur 1 (part du médecin)", "Secteur 2"]}
            lignes={[
              ["Part forfaitaire", euros(asv.forfaitS1), euros(asv.forfaitS2)],
              ["Part d'ajustement (revenus conventionnés 2024, jusqu'à 5 PASS)", pc(asv.ajustementS1Pct), pc(asv.ajustementS2Pct)],
            ]}
            legende="Cotisation ASV 2026 à la charge du médecin selon le secteur (CARMF, Taux 2026)."
          />
          <p>
            La participation à la cotisation de base varie avec la tranche de revenus, et son taux exact figure dans le barème de la CARMF. L'écart entre les deux secteurs vient surtout de ces prises en charge.
          </p>
          <p>
            Au 1er janvier 2026, un point ASV vaut {euros(asv.valeurPoint)}. Si vos revenus conventionnés sont très bas, vous pouvez demander que toute la cotisation leur devienne proportionnelle : le guide du cotisant donne les conditions de cette option.
          </p>

          <h2 id="pension">Ce que la CARMF verse en moyenne</h2>
          <Reponse>
            La retraite moyenne est de {euros(rm.total)} par an avant prélèvements sociaux et impôts, selon le mémento 2026 de la CARMF. Le complémentaire en fournit {euros(rm.complementaire)}, l'ASV {euros(rm.asv)} et le régime de base {euros(rm.base)} seulement. Ce chiffre mélange tous les retraités de la caisse, quelle qu'ait été leur carrière.
          </Reponse>
          <p>
            On y trouve des carrières complètes et des carrières courtes, des médecins conventionnés et d'autres qui ne l'étaient pas. La moyenne ne dit donc pas quelle part de votre revenu sera remplacée. Sur ce point, le Conseil d'orientation des retraites a établi un cas type de médecin, que nous reprenons dans le guide <LienPL slug="pension-moyenne-taux-remplacement-liberaux">pension et taux de remplacement d'un libéral</LienPL>. Pour votre cas, partez de votre relevé de points, puis testez vos hypothèses dans le <Link to="/simulateur-retraite">simulateur retraite</Link>.
          </p>
          <p>
            Si vous décédez, votre conjoint peut toucher {C.reversion.basePct} % de la retraite de base, {C.reversion.complementairePct} % du complémentaire et {C.reversion.asvPct} % de l'ASV, sous les conditions fixées par la CARMF.
          </p>

          <h2 id="age">À quel âge un médecin libéral peut-il partir ?</h2>
          <Reponse>
            À 62 ans si vous êtes né entre 1958 et 1960, puis de plus en plus tard, jusqu'à 64 ans à partir de la génération 1969. Dans le régime de base, le taux plein est automatique à {C.ageTauxPleinAuto} ans. Avant cet âge, chaque trimestre manquant peut coûter {pc(C.decoteSurcotePct)} de décote.
          </Reponse>
          <p>
            La surcote du régime de base est elle aussi de {pc(C.decoteSurcotePct)} par trimestre. Le complémentaire et l'ASV fonctionnent autrement : aucune durée d'assurance n'est exigée, vous pouvez les demander dès l'âge d'ouverture des droits, et attendre augmente les points de {C.reportComplementairePct} % par an entre 62 et 65 ans, selon la CARMF. La pension démarre le premier jour du trimestre civil qui suit celui où vous remplissez les conditions. Le nombre de trimestres à réunir est expliqué dans notre guide sur <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ et la durée d'assurance</Link>.
          </p>
          <p>
            Le guide du cotisant donne l'âge exact pour chaque génération. Quatre sujets restent à voir directement avec la CARMF avant de fixer une date, car nous n'avons pas trouvé de règle publiée au moment d'écrire cette page : l'abattement sur l'ASV en cas de départ avant l'âge du taux plein, la retraite anticipée pour carrière longue, la majoration pour enfants et les règles de cumul propres à 2027.
          </p>
          <p>
            Le rachat est encadré. Pour les périodes d'activité libérale non cotisées, la CARMF n'évoque dans son guide que le cas d'une activité à l'étranger. Pour savoir ce que coûte un rachat et quand il est intéressant, voyez <Link to="/guide/combien-coute-rachat-trimestres-retraite">le coût d'un rachat de trimestres</Link>.
          </p>

          <h2 id="cumul">Continuer à consulter une fois retraité</h2>
          <Reponse>
            C'est possible sans limite de revenus si vous remplissez les conditions du taux plein et avez demandé toutes vos retraites obligatoires. Sinon, la CARMF plafonne vos revenus d'activité à {C.cumulPlafondLimitePass} plafond annuel de la sécurité sociale et suspend la retraite à hauteur de ce qui dépasse.
          </Reponse>
          <p>
            Depuis le 1er janvier 2023, un médecin en cumul intégral acquiert de nouveaux droits au régime de base, avec un supplément de retraite plafonné à {C.cumulDroitsBasePlafondPassPct} % du PASS par an. Les cotisations au complémentaire et à l'ASV restent dues mais ne rapportent plus de points, et vous n'êtes plus couvert par l'invalidité-décès. Il existe des exceptions, notamment en zone sous-dense. Avant de garder une consultation, comparez donc ce qu'elle rapporte une fois ces cotisations payées. Les règles des autres caisses et leur calendrier sont dans le guide <LienPL slug="cumul-emploi-retraite-liberal">cumul emploi-retraite d'un libéral</LienPL>.
          </p>

          <h2 id="epargne">Compléter la CARMF : PER, assurance-vie, immobilier</h2>
          <Reponse>
            Un plan d'épargne retraite convient surtout à un médecin fortement imposé qui accepte de bloquer son argent jusqu'à la retraite. L'assurance-vie laisse l'épargne disponible. L'immobilier peut apporter des loyers, avec du travail et des charges. Votre tranche d'imposition et la date à laquelle vous aurez besoin de l'argent orientent le choix.
          </Reponse>
          <ul>
            <li>
              <strong>PER :</strong> vos versements peuvent être déductibles dans des limites légales. L'argent est bloqué jusqu'à la retraite sauf cas de déblocage anticipé, et la sortie est imposée. Le Madelin n'est plus commercialisé depuis le 1er octobre 2020 : si vous en avez un, lisez <LienPL slug="per-madelin-liberaux">PER ou Madelin pour un libéral</LienPL>.
            </li>
            <li>
              <strong>Assurance-vie :</strong> vous pouvez retirer quand vous voulez, et seuls les gains sont imposés au rachat. Les unités de compte peuvent perdre de la valeur.
            </li>
            <li>
              <strong>Immobilier :</strong> les loyers ne sont pas garantis, la revente peut prendre du temps, et il faut compter les charges et l'impôt sur les loyers.
            </li>
          </ul>
          <p>
            Si vous exercez en société, vérifiez d'abord qui cotise sur quoi. D'après la CARMF, un gérant majoritaire relève d'elle pour l'ensemble de ses activités ; un gérant minoritaire ou égalitaire, pour son activité médicale seulement. Le sort des dividendes se vérifie auprès de la caisse et de votre expert-comptable. Notre guide <LienPL slug="societe-exercice-selarl-sasu-retraite">SELARL, SASU, EURL : rémunération, dividendes et retraite</LienPL> explique ce que change le mode de rémunération.
          </p>
          <p>
            Pour chiffrer ce qu'il vous manquera et voir où l'épargner, vous pouvez aussi demander un <Link to="/bilan-retraite">bilan retraite</Link>.
          </p>

          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "CARMF — Taux 2026", url: "https://www.carmf.fr/page.php?page=chiffrescles%2Fstats%2F2026%2Ftaux2026.htm" },
              { label: "CARMF — Mémento 2026", url: "https://www.carmf.fr/doc/publications/memento/memento2026.pdf" },
              { label: "CARMF — Guide du médecin cotisant (juin 2026)", url: "https://www.carmf.fr/doc/documents/guides/guide-cotisant.pdf" },
              { label: "CARMF — Guide du cumul retraite/activité libérale (juin 2026)", url: "https://www.carmf.fr/doc/documents/guides/guide-cumul.pdf" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "pension-moyenne-taux-remplacement-liberaux",
              "per-madelin-liberaux",
              "deduction-fiscale-retraite-liberaux",
              "comparatif-caisses-retraite-liberaux",
              "cumul-emploi-retraite-liberal",
              "societe-exercice-selarl-sasu-retraite",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de médecin libéral." />
    </>
  );
}
