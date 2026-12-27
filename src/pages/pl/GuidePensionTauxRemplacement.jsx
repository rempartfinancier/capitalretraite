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
        sub="Ce que touchent en moyenne les libéraux, ce que signifie un taux de remplacement, comment estimer sa propre pension et mesurer l'écart avec son revenu d'activité."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Fin {d.annee}, la pension brute moyenne de droit direct des retraités dont le régime principal est celui des professions libérales était d'environ {euros(d.liberaux)} par mois, contre {euros(d.ensemble)} pour l'ensemble des retraités (DREES). Ces moyennes masquent de fortes différences entre caisses et carrières, et ne disent rien du taux de remplacement, qui rapporte la pension au revenu d'activité.
          </EnBref>
          <Sommaire
            items={[
              ["montant", "Quel est le montant moyen d'une pension de libéral ?"],
              ["taux", "Qu'est-ce que le taux de remplacement ?"],
              ["cas-type", "Quel taux de remplacement pour un libéral ?"],
              ["estimer", "Comment estimer sa pension de libéral ?"],
              ["ecart", "Comment mesurer l'écart à combler ?"],
              ["pistes", "Quelles pistes pour réduire l'écart ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Taux de remplacement">
            rapport entre le montant de la première pension de retraite et le revenu d'activité des dernières années, exprimé en pourcentage, généralement net de prélèvements sociaux.
          </Definition>

          <h2 id="montant">Quel est le montant moyen d'une pension de libéral ?</h2>
          <Reponse>
            Selon la DREES, la pension brute mensuelle moyenne de droit direct des retraités dont le régime principal relève des professions libérales atteignait environ {euros(d.liberaux)} fin {d.annee}, et {euros(c.liberaux)} fin {c.annee} selon le COR. C'est une moyenne tous profils confondus, calculée avant prélèvements sociaux, qui ne préjuge pas de la pension d'un assuré en particulier.
          </Reponse>
          <p>
            Ces montants sont plus élevés que pour les autres grands régimes. Le COR l'explique par des revenus d'activité plus élevés, une proportion plus forte de personnes très qualifiées, ainsi que par des différences d'effort de cotisation et de règles de calcul. Le tableau ci-dessous reprend les ordres de grandeur publiés.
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
            Deux limites. D'abord, la catégorie « professions libérales » regroupe des caisses très différentes (médecins, avocats, auxiliaires médicaux, architectes, consultants…), et le COR relève que les pensions moyennes des assurés de la CARPIMKO et de la CIPAV sont inférieures à celles des autres caisses, du fait de revenus moyens plus faibles ou de durées d'affiliation plus courtes. Ensuite, l'écart entre femmes et hommes est important : {euros(c.liberauxFemmes)} contre {euros(c.liberauxHommes)} par mois fin {c.annee}. À titre d'exemple, la CARMF publie une retraite moyenne annuelle versée de {euros(carmf.total)} avant prélèvements sociaux et impôts (régime de base, complémentaire et ASV réunis, base janvier 2026), à ne pas extrapoler à d'autres professions : ce chiffre est un ordre de grandeur tiré du mémento de la caisse, non une estimation de votre pension. Pour les autres caisses (CIPAV, CARPIMKO, CNBF, CAVEC, CAVP, CARCDSF…), nous ne publions pas de montant moyen faute de source officielle comparable consultée : leurs rapports annuels et statistiques, sur leurs sites officiels, donnent les montants à jour.
          </p>

          <h2 id="taux">Qu'est-ce que le taux de remplacement ?</h2>
          <Reponse>
            Le taux de remplacement compare la première pension au dernier revenu d'activité. Un libéral peut percevoir une pension élevée en euros et avoir pourtant perdu une part importante de son revenu : tout dépend du rapport entre les deux. Il se calcule en net, sur la base de cas types ou d'une estimation individuelle, et varie selon l'âge de départ.
          </Reponse>
          <p>
            Il est en règle générale d'autant plus élevé que les revenus d'activité sont faibles, et il augmente quand on reporte son départ après l'âge d'ouverture des droits (COR, juin 2026). Les cotisations des libéraux sont plafonnées dans le régime de base : la tranche 1 (jusqu'à un plafond de la Sécurité sociale) est cotisée à {pc(n.tranche1Taux)} et la tranche 2 (jusqu'à 5 plafonds) à {pc(n.tranche2Taux)} en 2026, avec au maximum {n.pointsTranche1} points en tranche 1 et {n.pointsTranche2} en tranche 2 par an (CNAVPL ; les fiches du COR citent des paramètres un peu plus anciens). Les points étant plafonnés par tranche, la part du revenu couverte par le régime de base diminue quand le revenu augmente : les compléments de la caisse prennent le relais, selon des règles propres à chacune.
          </p>
          <p>
            Pour le détail du fonctionnement des cotisations, voir <LienPL slug="cotisations-retraite-liberaux-regimes" />.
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
            Deux enseignements prudents. Le taux du médecin progresse fortement quand le départ est repoussé, parce que la pension est alors calculée sur une carrière complète sans décote. Et le taux de remplacement n'est pas une valeur unique : il varie avec l'âge de départ, le niveau de revenu et la caisse. Le COR ne publie pas, dans les documents consultés, de taux pour les libéraux autres que le médecin ; aucun taux n'est donc avancé ici pour d'autres professions. Ce cas type ne vaut que pour une carrière complète, des hypothèses de revenus et des règles de cotisation données : un avocat, un infirmier, un architecte ou un consultant relèvent de caisses aux règles différentes. Pour ces profils, voir le <LienPL slug="comparatif-caisses-retraite-liberaux">comparatif des caisses de retraite des libéraux</LienPL>.
          </p>

          <h2 id="estimer">Comment estimer sa pension de libéral ?</h2>
          <Reponse>
            La pension d'un libéral s'obtient en multipliant les points acquis dans chaque régime par la valeur du point de ce régime, avec d'éventuels coefficients de minoration ou de majoration. Il faut donc relever les points de la base (CNAVPL), de la complémentaire de la caisse et, selon les cas, de l'ASV, puis les projeter à l'âge de départ envisagé.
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
              <strong>Tenir compte de l'âge et de la durée.</strong> Un départ avant la durée d'assurance requise peut entraîner une minoration, un départ plus tardif une majoration. Voir <LienPL slug="rachat-trimestres-points-liberaux" /> pour les leviers de rachat.
            </li>
            <li>
              <strong>Passer du brut au net.</strong> Les prélèvements sociaux sur la pension, puis l'impôt sur le revenu, réduisent le montant disponible.
            </li>
          </ol>
          <p>
            Les caisses proposent des simulateurs et des estimations indicatives, et le site de l'Assurance retraite permet de consulter ses droits tous régimes. Notre{" "}
            <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">guide pour estimer sa pension</Link> détaille la méthode générale, et le{" "}
            <Link to="/simulateur-retraite">simulateur retraite</Link> donne un ordre de grandeur pédagogique.
          </p>

          <h2 id="ecart">Comment mesurer l'écart à combler ?</h2>
          <Reponse>
            L'écart à combler est la différence entre le revenu net mensuel que l'on souhaite avoir à la retraite et la pension nette estimée. Il se calcule en trois temps : fixer son objectif de maintien du niveau de vie, estimer sa pension nette, puis soustraire. L'objectif est un choix personnel et non une norme réglementaire.
          </Reponse>
          <p>
            Exemple purement illustratif (hypothèses de la rédaction, décembre 2026), fondé sur des hypothèses pédagogiques et non sur une projection : un revenu d'activité net de {euros(x.revenuNetMensuel)} par mois en fin de carrière, un objectif de maintien de {x.objectifMaintienPct} % de ce revenu, et deux taux de remplacement pris comme points de comparaison, {pc(x.trBasPct)} et {pc(x.trHautPct)}, qui sont des ordres de grandeur proches du cas type de médecin du COR, sans en être une transposition.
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
            Ce qui compte ici est la méthode, pas les chiffres : l'écart varie fortement selon le taux de remplacement réel, l'objectif retenu et la durée de la retraite. Il n'intègre ni l'inflation, ni la fiscalité, ni le rendement d'un éventuel placement, qui peut être négatif.
          </p>

          <h2 id="pistes">Quelles pistes pour réduire l'écart ?</h2>
          <Reponse>
            Plusieurs leviers existent, chacun avec ses contreparties : retarder son départ, qui augmente la pension mais réduit la durée de perception ; racheter des trimestres ou des points ; cumuler emploi et retraite ; constituer une épargne dédiée, qui comporte des risques, des frais et une fiscalité de sortie. Le choix dépend de la situation de chacun.
          </Reponse>
          <ul>
            <li>
              <strong>Poursuivre une activité</strong> : voir <LienPL slug="cumul-emploi-retraite-liberal" />, dont les règles varient selon les caisses.
            </li>
            <li>
              <strong>Épargne retraite et enveloppes</strong> : le <LienPL slug="per-madelin-liberaux" /> et le <LienPL slug="comparatif-per-assurance-vie-scpi-liberaux">comparatif PER, assurance-vie, SCPI et LMNP</LienPL> présentent les mécanismes, leurs avantages fiscaux éventuels, leurs contraintes de blocage et leurs risques. Tout placement peut entraîner une perte en capital.
            </li>
            <li>
              <strong>Faire le point</strong> : un échange de cadrage permet de situer sa pension estimée, son horizon et ses contraintes, voir <LienPL slug="offre-bilan-retraite-professions-liberales" />.
            </li>
          </ul>

          <ARetenir
            points={[
              `La pension brute moyenne des retraités libéraux était d'environ ${euros(d.liberaux)} par mois fin ${d.annee} (DREES) et de ${euros(c.liberaux)} fin ${c.annee} (COR) : une moyenne, pas une référence individuelle.`,
              `Le taux de remplacement compare la pension au revenu d'activité : le cas type de médecin du COR passe de ${pc(m.trOuverture)} à ${age(m.ageOuverture)} à ${pc(m.trTauxPlein)} à ${age(m.ageTauxPlein)}.`,
              "Pour estimer sa pension, il faut les points de chaque régime, la valeur du point, l'âge de départ et le passage au net.",
              "L'écart à combler est un calcul personnel : objectif choisi moins pension nette estimée, avec ses limites.",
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
