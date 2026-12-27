import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S13, PL_S14 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuidePensionTauxRemplacement.meta.js";

const pc = (n) => `${String(n).replace(".", ",")} %`;
const age = (n) => {
  const a = Math.floor(n);
  const m = Math.round((n - a) * 12);
  return m ? `${a} ans et ${m} mois` : `${a} ans`;
};

export default function GuidePensionTauxRemplacement() {
  const { drees2023: d, cor2024: c, corMedecin: m, corCadre: k, carmfRetraiteMoyenne: carmf, exemple: x } = C;
  // Régime de base 2026 : mêmes paramètres que la page « cotisations » (CNAVPL), pour rester cohérent.
  const n = { tranche1Taux: PL_S13.tauxT1, tranche2Taux: PL_S13.tauxT2, pointsTranche1: PL_S13.pointsMaxT1, pointsTranche2: PL_S13.pointsMaxT2 };
  const ecartBas = Math.round((x.revenuNetMensuel * (x.objectifMaintienPct - x.trBasPct)) / 100);
  const ecartHaut = Math.round((x.revenuNetMensuel * (x.objectifMaintienPct - x.trHautPct)) / 100);
  const pensionBas = Math.round((x.revenuNetMensuel * x.trBasPct) / 100);
  const pensionHaut = Math.round((x.revenuNetMensuel * x.trHautPct) / 100);
  const cumulBas = ecartBas * 12 * x.dureeRetraiteAns;
  const cumulHaut = ecartHaut * 12 * x.dureeRetraiteAns;

  return (
    <>
      <EnTetePL
        h1={meta.h1}
        sub="Ce que touchent en moyenne les libéraux, et comment estimer votre propre pension puis ce qu'il vous manquera."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Fin {d.annee}, la pension brute moyenne de droit direct des retraités dont le régime principal est celui des professions libérales était d'environ {euros(d.liberaux)} par mois, contre {euros(d.ensemble)} pour l'ensemble des retraités (DREES). Ces moyennes cachent de fortes différences entre caisses et entre carrières. Surtout, une pension élevée en euros peut représenter une grosse perte de revenu : c'est le taux de remplacement qui le mesure.
          </EnBref>
          <Sommaire
            items={[
              ["montant", "Quel est le montant moyen d'une pension de libéral ?"],
              ["taux", "Qu'est-ce que le taux de remplacement ?"],
              ["cas-type", "Quel taux de remplacement pour un libéral ?"],
              ["estimer", "Comment estimer sa pension de libéral ?"],
              ["ecart", "Comment mesurer l'écart à combler ?"],
              ["pistes", "Comment réduire l'écart ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Taux de remplacement">
            rapport entre le montant de la première pension de retraite et le revenu d'activité des dernières années, exprimé en pourcentage, généralement net de prélèvements sociaux.
          </Definition>

          <h2 id="montant">Quel est le montant moyen d'une pension de libéral ?</h2>
          <Reponse>
            Selon la DREES, la pension brute mensuelle moyenne de droit direct des retraités dont le régime principal relève des professions libérales atteignait environ {euros(d.liberaux)} fin {d.annee}, et {euros(c.liberaux)} fin {c.annee} selon le COR. C'est une moyenne tous profils confondus, avant prélèvements sociaux : la vôtre peut en être très éloignée.
          </Reponse>
          <p>
            Ces montants sont plus élevés que pour les autres grands régimes. Le COR l'explique par des revenus d'activité plus élevés, une proportion plus forte de personnes très qualifiées, ainsi que par des différences d'effort de cotisation et de règles de calcul. Voici les montants publiés.
          </p>
          <Tableau
            colonnes={[`Régime principal d'affiliation`, `Fin ${d.annee} (DREES)`, `Fin ${c.annee} (COR)`]}
            lignes={[
              ["Ensemble des retraités de droit direct", `${euros(d.ensemble)}`, `${euros(c.ensemble)}`],
              ["Professions libérales", `${euros(d.liberaux)}`, `${euros(c.liberaux)}`],
              ["Régime général à titre principal", `${euros(d.regimeGeneral)}`, `${euros(c.regimeGeneral)}`],
              ["Fonction publique d'État (civils)", `${euros(d.fpeCivils)}`, `${euros(c.fpeCivils)}`],
              ["Professions libérales, carrières complètes", `${euros(d.liberauxCarriereComplete)}`, `${euros(c.liberauxCarriereComplete)}`],
            ]}
            legende={`Pension brute mensuelle moyenne de droit direct, y compris majoration pour trois enfants ou plus, avant prélèvements sociaux et impôts. Les montants DREES sont arrondis à la dizaine d'euros. Sources : DREES, Les retraités et les retraites, édition 2025, fiche 05, tableau 4 ; COR, rapport annuel de juin 2026, tableau 3.2.`}
          />
          <p>
            Attention à la catégorie « professions libérales » : elle regroupe des caisses très différentes (médecins, avocats, auxiliaires médicaux, architectes, consultants…), et le COR relève que les pensions moyennes des assurés de la CARPIMKO et de la CIPAV sont inférieures à celles des autres caisses, du fait de revenus moyens plus faibles ou de durées d'affiliation plus courtes. L'écart entre femmes et hommes est important lui aussi : {euros(c.liberauxFemmes)} contre {euros(c.liberauxHommes)} par mois fin {c.annee}. À titre d'exemple, la CARMF publie une retraite moyenne annuelle versée de {euros(carmf.total)} avant prélèvements sociaux et impôts (régime de base, complémentaire et ASV réunis, base janvier 2026), un chiffre tiré du mémento de la caisse, qui ne vaut que pour les médecins. Pour les autres caisses (CIPAV, CARPIMKO, CNBF, CAVEC, CAVP, CARCDSF…), nous n'avons pas trouvé de source officielle comparable ; cherchez le montant à jour dans leurs rapports annuels.
          </p>

          <h2 id="taux">Qu'est-ce que le taux de remplacement ?</h2>
          <Reponse>
            Le taux de remplacement compare la première pension au dernier revenu d'activité. Un libéral peut toucher une pension élevée en euros et avoir pourtant perdu une bonne part de son revenu. Le taux se calcule en net, à partir de cas types ou de votre propre estimation, et il change avec l'âge de départ : partir plus tard l'améliore.
          </Reponse>
          <p>
            En règle générale, plus vos revenus sont élevés, plus votre taux de remplacement est bas. Il augmente si vous reportez votre départ après l'âge d'ouverture des droits (COR, juin 2026). Les cotisations des libéraux sont plafonnées dans le régime de base : la tranche 1 (jusqu'à un plafond de la Sécurité sociale) est cotisée à {pc(n.tranche1Taux)} et la tranche 2 (jusqu'à 5 plafonds) à {pc(n.tranche2Taux)} en 2026, avec au maximum {n.pointsTranche1} points en tranche 1 et {n.pointsTranche2} en tranche 2 par an (CNAVPL ; les fiches du COR citent des paramètres un peu plus anciens). Comme les points sont plafonnés, le régime de base couvre une part de plus en plus faible du revenu quand celui-ci augmente. Le complémentaire prend le relais, avec des règles propres à chaque caisse.
          </p>
          <p>
            Pour comprendre à quoi sert chaque cotisation, voir <LienPL slug="cotisations-retraite-liberaux-regimes" />.
          </p>

          <h2 id="cas-type">Quel taux de remplacement pour un libéral ?</h2>
          <Reponse>
            Le COR ne publie pas de taux moyen par caisse, mais un cas type de médecin libéral né en {m.generation} : le taux de remplacement net est de {pc(m.trOuverture)} à {age(m.ageOuverture)}, {pc(m.trTauxPlein)} à {age(m.ageTauxPlein)} et {pc(m.trDecote)} à {age(m.ageDecote)}. C'est une simulation, non une garantie.
          </Reponse>
          <Tableau
            colonnes={["Cas type du COR", "Âge de départ", "Taux de remplacement net"]}
            lignes={[
              [`Médecin, génération ${m.generation}`, age(m.ageOuverture), pc(m.trOuverture)],
              [`Médecin, génération ${m.generation}`, age(m.ageTauxPlein), pc(m.trTauxPlein)],
              [`Médecin, génération ${m.generation}`, age(m.ageDecote), pc(m.trDecote)],
              [`Cadre du secteur privé, génération ${k.generation}`, age(k.age), pc(k.tr)],
            ]}
            legende="Pensions de base et complémentaires, scénario de référence du COR (juin 2026), hors situation individuelle. Source : COR, rapport annuel de juin 2026, tableau 3.3."
          />
          <p>
            La leçon est claire : repousser son départ rapporte beaucoup au médecin de cet exemple, parce que sa pension est alors calculée sur une carrière complète, sans décote. Dans les documents que nous avons consultés, le COR ne publie pas de taux pour les autres libéraux. N'appliquez donc pas ces chiffres à un avocat, un infirmier, un architecte ou un consultant, dont les caisses ont d'autres règles : voir le <LienPL slug="comparatif-caisses-retraite-liberaux">comparatif des caisses de retraite des libéraux</LienPL>.
          </p>

          <h2 id="estimer">Comment estimer sa pension de libéral ?</h2>
          <Reponse>
            Multipliez vos points dans chaque régime par la valeur du point de ce régime, puis appliquez la décote ou la surcote s'il y en a une. Il vous faut donc vos points de la base (CNAVPL), du complémentaire de votre caisse et, selon les cas, de l'ASV, ainsi qu'une idée de ceux que vous gagnerez d'ici votre départ.
          </Reponse>
          <ol>
            <li>
              <strong>Rassembler les relevés.</strong> Le relevé de carrière de la caisse et l'espace en ligne de l'assuré indiquent les points déjà acquis, régime par régime, et les trimestres validés. Un assuré qui a eu plusieurs statuts (salarié, indépendant, libéral) a plusieurs relevés.
            </li>
            <li>
              <strong>Projeter les points.</strong> Selon les caisses, les cotisations sont forfaitaires, par classe ou proportionnelles au revenu : le nombre de points futurs dépend de la règle de la caisse, pas seulement du revenu.
            </li>
            <li>
              <strong>Appliquer la valeur du point.</strong> Elle est fixée chaque année par chaque régime et peut évoluer ; une estimation faite aujourd'hui repose sur la valeur actuelle.
            </li>
            <li>
              <strong>Tenir compte de l'âge et de la durée.</strong> Partir avant la durée d'assurance requise peut entraîner une minoration, partir plus tard une majoration. S'il vous manque des trimestres, voir <LienPL slug="rachat-trimestres-points-liberaux" />.
            </li>
            <li>
              <strong>Passer du brut au net.</strong> Les prélèvements sociaux sur la pension, puis l'impôt sur le revenu, réduisent le montant disponible.
            </li>
          </ol>
          <p>
            Les caisses proposent des simulateurs et des estimations indicatives, et le site de l'Assurance retraite permet de consulter ses droits tous régimes. Notre{" "}
            <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">guide pour estimer sa pension</Link> explique la méthode générale, et le{" "} <Link to="/simulateur-retraite">simulateur retraite</Link> donne un ordre de grandeur en quelques minutes.
          </p>

          <h2 id="ecart">Comment mesurer l'écart à combler ?</h2>
          <Reponse>
            Décidez du revenu net mensuel que vous voulez à la retraite, estimez votre pension nette, puis faites la soustraction. Aucune règle ne fixe le bon objectif : partez de vos dépenses, en retirant celles qui disparaîtront, comme un crédit terminé, et en ajoutant celles qui viendront avec l'âge ou le temps libre.
          </Reponse>
          <p>
            Exemple fictif (nos hypothèses, décembre 2026), qui n'est pas une projection : un revenu d'activité net de {euros(x.revenuNetMensuel)} par mois en fin de carrière, un objectif de maintien de {x.objectifMaintienPct} % de ce revenu, et deux taux de remplacement pris comme points de comparaison, {pc(x.trBasPct)} et {pc(x.trHautPct)}, proches de ceux du médecin type du COR.
          </p>
          <Tableau
            colonnes={["Hypothèse", `Taux de remplacement ${pc(x.trBasPct)}`, `Taux de remplacement ${pc(x.trHautPct)}`]}
            lignes={[
              ["Pension nette mensuelle", euros(pensionBas), euros(pensionHaut)],
              [`Objectif (${x.objectifMaintienPct} % de ${euros(x.revenuNetMensuel)})`, euros((x.revenuNetMensuel * x.objectifMaintienPct) / 100), euros((x.revenuNetMensuel * x.objectifMaintienPct) / 100)],
              ["Écart mensuel à combler", euros(ecartBas), euros(ecartHaut)],
              [`Cumul sur ${x.dureeRetraiteAns} ans, sans rendement ni inflation`, euros(cumulBas), euros(cumulHaut)],
            ]}
            legende="Calcul arithmétique simple, hors impôt, inflation, revalorisation des pensions et rendement d'une éventuelle épargne. Il ne constitue ni une projection ni une recommandation."
          />
          <p>
            Retenez la méthode et refaites le calcul avec vos chiffres : l'écart change beaucoup selon votre taux de remplacement réel, votre objectif et la durée de votre retraite. Le tableau ne tient compte ni de l'inflation, ni de l'impôt, ni du rendement d'un éventuel placement, qui peut être négatif.
          </p>

          <h2 id="pistes">Comment réduire l'écart ?</h2>
          <Reponse>
            Vous pouvez partir plus tard, ce qui augmente la pension mais réduit le temps d'en profiter ; racheter des trimestres ou des points ; continuer à travailler en touchant votre retraite ; ou épargner à côté, avec des risques, des frais et un impôt à la sortie. Loin du départ, l'épargne régulière vous laisse le plus de choix.
          </Reponse>
          <ul>
            <li>
              <strong>Poursuivre une activité</strong> : voir <LienPL slug="cumul-emploi-retraite-liberal" />, dont les règles varient selon les caisses.
            </li>
            <li>
              <strong>Épargner</strong> : commencez par <LienPL slug="per-madelin-liberaux" /> et par notre <LienPL slug="comparatif-per-assurance-vie-scpi-liberaux">comparatif PER, assurance-vie, SCPI et LMNP</LienPL>, qui expliquent avantages fiscaux, blocage et risques. Tout placement peut entraîner une perte en capital.
            </li>
            <li>
              <strong>Faire le point</strong> avec quelqu'un sur votre pension estimée, vos délais et vos contraintes : voir <LienPL slug="offre-bilan-retraite-professions-liberales" />.
            </li>
          </ul>

          <ARetenir
            points={[
              `La pension brute moyenne des retraités libéraux était d'environ ${euros(d.liberaux)} par mois fin ${d.annee} (DREES) et de ${euros(c.liberaux)} fin ${c.annee} (COR) : une moyenne dont votre pension peut s'écarter fortement.`,
              `Le taux de remplacement compare la pension au revenu d'activité : le cas type de médecin du COR passe de ${pc(m.trOuverture)} à ${age(m.ageOuverture)} à ${pc(m.trTauxPlein)} à ${age(m.ageTauxPlein)}.`,
              "Pour estimer sa pension, il faut les points de chaque régime, la valeur du point, l'âge de départ et le passage au net.",
              "L'écart à combler, c'est le revenu que vous voulez moins la pension nette estimée. Calculez-le le plus tôt possible.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "DREES, Les retraités et les retraites, édition 2025 (fiche 05, Le niveau des pensions)", url: "https://drees.solidarites-sante.gouv.fr/publications-communique-de-presse-documents-de-reference/250731_PANORAMAS-retraites" },
              { label: "COR, rapport annuel de juin 2026 (partie 3, chapitre 3, pensions et taux de remplacement)", url: "https://www.cor-retraites.fr/sites/default/files/2026-06/RA_Part3_Chap3.pdf" },
              { label: "COR, fiche sur les régimes de retraite des professions libérales (CNAVPL et complémentaires)", url: "https://www.cor-retraites.fr/sites/default/files/2025-02/Fiche_CNAVPL_V2.pdf" },
              { label: "CARMF, mémento 2026 (retraite moyenne annuelle)", url: "https://carmf.fr/doc/publications/memento/memento2026.pdf" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "cotisations-retraite-liberaux-regimes",
              "comparatif-caisses-retraite-liberaux",
              "per-madelin-liberaux",
              "comparatif-per-assurance-vie-scpi-liberaux",
              "offre-bilan-retraite-professions-liberales",
              "cumul-emploi-retraite-liberal",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension de retraite"],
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
