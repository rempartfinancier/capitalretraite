import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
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
        sub="Base, complémentaire, ASV : comment les régimes de la CARMF s'empilent, ce qu'ils coûtent en 2026, ce qu'ils versent en moyenne, et où se situent les marges de manœuvre."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            La retraite d'un médecin libéral repose sur trois étages gérés par la CARMF : le régime de base, le régime complémentaire et, pour les médecins conventionnés, l'ASV. Selon le mémento 2026 de la CARMF, la retraite moyenne versée atteint {euros(rm.total)} par an avant prélèvements. Cette moyenne ne dit rien d'une carrière individuelle ni du niveau de vie à maintenir.
          </EnBref>
          <Sommaire
            items={[
              ["fonctionnement", "Comment fonctionne la retraite d'un médecin libéral ?"],
              ["cotisations", "Combien cotise un médecin libéral en 2026 ?"],
              ["secteur", "Le secteur conventionnel change-t-il la retraite ?"],
              ["pension", "Quelle pension verse la CARMF en moyenne ?"],
              ["age", "À quel âge partir à la retraite ?"],
              ["cumul", "Peut-on cumuler retraite et activité ?"],
              ["epargne", "Quelles pistes d'épargne pour compléter ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="ASV">
            allocation supplémentaire de vieillesse, régime de retraite propre aux médecins conventionnés, financé en partie par les caisses d'assurance maladie pour les médecins de secteur 1 et géré par la CARMF.
          </Definition>

          <h2 id="fonctionnement">Comment fonctionne la retraite d'un médecin libéral ?</h2>
          <Reponse>
            Un médecin libéral cotise à la CARMF, qui gère pour lui trois régimes de retraite obligatoires : le régime de base, commun à toutes les professions libérales, le régime complémentaire vieillesse, et l'ASV pour les médecins conventionnés. S'y ajoute un régime d'invalidité-décès, qui n'ouvre pas de droits à la retraite.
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
            Le régime de base est celui de la CNAVPL, la caisse nationale des professions libérales ; la CARMF en assure la gestion pour les médecins. Le PASS est le plafond annuel de la sécurité sociale. Pour comparer l'architecture de la CARMF à celle des autres caisses, voir le <LienPL slug="comparatif-caisses-retraite-liberaux">comparatif des caisses de retraite des libéraux</LienPL>.
          </p>

          <h2 id="cotisations">Combien cotise un médecin libéral en 2026 ?</h2>
          <Reponse>
            Pour 2026, calculées sur les revenus nets de 2024, les cotisations de base sont de {pc(b.tauxT1)} jusqu'à 1 PASS puis {pc(b.tauxT2)}, et la cotisation complémentaire de {pc(rc.taux)}. Selon la CARMF, la cotisation totale, ASV et invalidité-décès compris, varie sensiblement avec le revenu et le secteur conventionnel.
          </Reponse>
          <p>
            La CARMF publie, dans son guide du cotisant, des exemples de cotisation totale pour 2026. Ils incluent les quatre régimes ; en secteur 1, les totaux tiennent compte de la prise en charge par les caisses d'assurance maladie. Ce sont des illustrations tirées de la documentation de la caisse : l'appel de cotisation personnel dépend du revenu exact, du secteur et de la situation de l'année, et seul l'avis de la CARMF fait foi.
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
            En début d'activité, des cotisations réduites s'appliquent les deux premières années : la CARMF indique, pour 2026, un total de {euros(da.s1)} en secteur 1 et {euros(da.s2)} en secteur 2. Le régime de base comporte une cotisation minimale de {euros(b.cotisationMin)}. Le détail de la base de calcul de ces cotisations réduites diffère légèrement selon les documents publiés par la CARMF (page des taux et mémento) : les totaux cités sont ceux de son guide du cotisant, à confirmer auprès de la caisse. Ces montants évoluent chaque année : seul le barème en vigueur de la CARMF fait foi.
          </p>
          <p>
            Ces cotisations obligatoires se traduisent en points de retraite. Pour la déduction fiscale des versements volontaires sur un plan d'épargne retraite, voir <LienPL slug="deduction-fiscale-retraite-liberaux" />.
          </p>

          <h2 id="secteur">Le secteur conventionnel change-t-il la retraite d'un médecin ?</h2>
          <Reponse>
            Oui, il change le coût et non les principes. En secteur 1, les caisses d'assurance maladie participent à une partie des cotisations de base et financent {asv.partCaissesS1} de la cotisation ASV. En secteur 2, le médecin finance seul l'ensemble : pour un même revenu, la cotisation totale appelée est donc nettement plus élevée.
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
            Les taux exacts de la participation des caisses d'assurance maladie en secteur 1, qui varient selon les tranches de revenus, ne sont pas détaillés ici : ils figurent dans le barème de la CARMF. Cette participation explique l'essentiel de l'écart entre les deux secteurs.
          </p>
          <p>
            La valeur de service du point ASV est de {euros(asv.valeurPoint)} au 1er janvier 2026. Une option de proportionnalité intégrale existe pour les revenus conventionnés les plus bas : la CARMF en précise les conditions dans son guide du cotisant.
          </p>

          <h2 id="pension">Quelle pension la CARMF verse-t-elle en moyenne ?</h2>
          <Reponse>
            Selon le mémento 2026 de la CARMF, la retraite moyenne annuelle versée, avant prélèvements sociaux et impôts, est de {euros(rm.total)}, soit {euros(rm.base)} pour le régime de base, {euros(rm.complementaire)} pour le complémentaire et {euros(rm.asv)} pour l'ASV. C'est une moyenne sur l'ensemble des retraités, pas une projection individuelle.
          </Reponse>
          <p>
            Ces montants cumulent des carrières complètes et incomplètes, des médecins conventionnés ou non, et ne traduisent pas un taux de remplacement. Pour situer l'écart entre pension et revenu d'activité, et voir le cas type médecin du Conseil d'orientation des retraites, voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />. Le <Link to="/simulateur-retraite">simulateur retraite</Link> permet de poser ses propres hypothèses, et le relevé de points de la CARMF reste la base de toute estimation.
          </p>
          <p>
            En cas de décès, la réversion au conjoint survivant est de {C.reversion.basePct} % pour le régime de base, {C.reversion.complementairePct} % pour le complémentaire et {C.reversion.asvPct} % pour l'ASV, sous conditions fixées par la CARMF.
          </p>

          <h2 id="age">À quel âge un médecin libéral peut-il partir à la retraite ?</h2>
          <Reponse>
            L'âge d'ouverture des droits dépend de l'année de naissance : 62 ans pour les générations 1958 à 1960, puis progressivement 64 ans à partir de la génération 1969. Pour le régime de base, le taux plein est acquis automatiquement à {C.ageTauxPleinAuto} ans. Avant, une décote de {pc(C.decoteSurcotePct)} par trimestre manquant peut s'appliquer.
          </Reponse>
          <p>
            Pour le régime de base, la décote et la surcote sont de {pc(C.decoteSurcotePct)} par trimestre. Les régimes complémentaire et ASV ne demandent pas de durée d'assurance : ils peuvent être demandés dès l'âge d'ouverture des droits, et un report de la demande augmente les points de {C.reportComplementairePct} % par an entre 62 et 65 ans, selon la CARMF. La date d'effet est fixée au premier jour du trimestre civil qui suit la réunion des conditions. Pour le calcul des trimestres requis, voir <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ et la durée d'assurance</Link>.
          </p>
          <p>
            Le tableau complet des âges par génération figure dans le guide du cotisant de la CARMF, et le relevé de carrière reste le document de référence. Plusieurs dispositifs ne sont pas détaillés ici faute d'être documentés à la source par la caisse au moment de la rédaction : abattement ASV en cas de départ avant l'âge du taux plein, retraite anticipée pour carrière longue, majoration pour enfants, règles de cumul propres à 2027. Il convient de les vérifier directement auprès de la CARMF avant toute décision de départ.
          </p>
          <p>
            Racheter des trimestres ou des points est encadré : pour les périodes d'activité libérale non cotisées, la CARMF n'évoque dans son guide que le cas d'une activité à l'étranger. Pour le coût et l'intérêt d'un rachat, voir <Link to="/guide/combien-coute-rachat-trimestres-retraite">le coût d'un rachat de trimestres</Link>.
          </p>

          <h2 id="cumul">Un médecin peut-il cumuler sa retraite et une activité libérale ?</h2>
          <Reponse>
            Oui, selon la CARMF. Le cumul est intégral, sans limite de revenus, si le médecin remplit les conditions du taux plein et a liquidé toutes ses retraites obligatoires. À défaut, il est limité à {C.cumulPlafondLimitePass} plafond annuel de la sécurité sociale, avec suspension de la retraite à hauteur du dépassement.
          </Reponse>
          <p>
            Depuis le 1er janvier 2023, le cumul intégral permet d'acquérir de nouveaux droits au régime de base, avec une retraite supplémentaire plafonnée à {C.cumulDroitsBasePlafondPassPct} % du PASS par an. En revanche, les cotisations aux régimes complémentaire et ASV sont, en cumul, non attributives de droits, et l'invalidité-décès ne couvre plus. Des exceptions existent, notamment en zone sous-dense. Le détail des règles, par caisse et dans le temps, est traité dans <LienPL slug="cumul-emploi-retraite-liberal" />.
          </p>

          <h2 id="epargne">Quelles pistes d'épargne pour compléter la retraite d'un médecin ?</h2>
          <Reponse>
            Au-delà des régimes obligatoires, un médecin peut mobiliser un plan d'épargne retraite, une assurance-vie ou de l'immobilier. Chaque solution a ses contreparties : fiscalité des versements et de la sortie, blocage de l'épargne, frais, risque de perte en capital ou illiquidité. Le choix dépend de la situation, des revenus et de l'horizon.
          </Reponse>
          <ul>
            <li>
              <strong>PER :</strong> versements parfois déductibles dans des limites légales, capital bloqué jusqu'à la retraite sauf cas de déblocage anticipé, sortie imposée. Le Madelin n'est plus commercialisé depuis le {"1er octobre 2020"} ; le PER est le cadre actuel. Voir <LienPL slug="per-madelin-liberaux" />.
            </li>
            <li>
              <strong>Assurance-vie :</strong> épargne disponible, fiscalité des gains au rachat, supports en unités de compte exposés au risque de perte en capital.
            </li>
            <li>
              <strong>Immobilier :</strong> revenus locatifs possibles, mais rendement non garanti, illiquidité, charges et fiscalité propres.
            </li>
          </ul>
          <p>
            L'exercice en société modifie la base de cotisation et les droits : selon la CARMF, le gérant majoritaire d'une société d'exercice relève de la CARMF pour l'ensemble de ses activités, le gérant minoritaire ou égalitaire pour son activité médicale seulement. Le traitement des dividendes de société, en particulier, n'est pas détaillé ici et doit être vérifié auprès de la caisse et de son expert-comptable. Voir <LienPL slug="societe-exercice-selarl-sasu-retraite" /> pour l'effet de la forme de rémunération.
          </p>
          <p>
            Pour estimer l'ordre de grandeur de l'écart à combler et les enveloppes disponibles, le site propose aussi un <Link to="/bilan-retraite">bilan retraite</Link>. Il s'agit d'un cadrage général, qui n'est pas un conseil personnalisé.
          </p>

          <ARetenir
            points={[
              "Un médecin libéral relève de la CARMF, avec trois régimes de retraite (base, complémentaire, ASV) et un régime invalidité-décès.",
              "Le secteur conventionnel influence fortement la cotisation appelée, pas la logique d'acquisition de points.",
              "La retraite moyenne CARMF est une moyenne : seul le relevé de points d'un médecin permet une estimation personnelle.",
              "Toute épargne complémentaire comporte des contreparties : fiscalité, blocage, frais, risque.",
            ]}
          />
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
