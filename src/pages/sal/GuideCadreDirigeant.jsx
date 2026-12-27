import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { LienInd } from "../../components/Ind.jsx";
import { AGIRC_ARRCO as A, PER_PLAFOND as P, euros, pct } from "../../components/hypotheses.js";
import { SAL_S06 as C } from "../../components/hypotheses-sal.js";
import meta from "./GuideCadreDirigeant.meta.js";

// Mécanique recalculée depuis hypotheses.js (aucun chiffre en dur ici).
const plafondT2 = A.pass2026 * A.multiplePassTranche2;
const arrondi2 = (n) => Math.round(n * 100) / 100;
const points = (salaire) => {
  const t1 = Math.min(salaire, A.pass2026);
  const t2 = Math.max(Math.min(salaire, plafondT2) - A.pass2026, 0);
  return arrondi2((t1 * A.tauxCalculPointsT1) / 100 / A.valeurAchatPoint2026) +
    arrondi2((t2 * A.tauxCalculPointsT2) / 100 / A.valeurAchatPoint2026);
};
const base = (s) => (Math.min(s, A.pass2026) * A.tauxPleinRetraiteDeBase) / 100;
const compl = (s) => points(s) * A.valeurServicePoint * C.dureeCarriereAnnees;
const ligne = (s) => {
  const b = base(s);
  const c = compl(s);
  return [euros(s), euros(b), euros(c), euros(b + c), pct(Math.round(((b + c) / s) * 100)), euros(s - b - c)];
};
const tauxTheorique = (s) => pct(Math.round(((base(s) + compl(s)) / s) * 100));
const plafondDeduction = Math.round(P.multiplePassMaximum * P.pass2025 * (P.tauxRevenusActivite / 100));

const sources = [
  { label: "Légifrance — Code du travail, article L3111-2 (cadres dirigeants)", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006902860" },
  { label: "Service-Public.gouv.fr — Retraite complémentaire du salarié du secteur privé (Agirc-Arrco), fiche F15396", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F15396" },
  { label: "Service-Public.gouv.fr — Retraite du salarié du secteur privé : montant de la pension de base, fiche F21552", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F21552" },
  { label: "Service-Public.gouv.fr — Plan d'épargne retraite (PER) : déduction des versements, fiche F34982", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" },
  { label: "Agirc-Arrco — Circulaire 2025-16-SG-DRJ du 30 octobre 2025, « Paramètres 2026 »", url: "https://www.agirc-arrco.fr/storage/CirculaireAgircArrco2025-16sg-drj.pdf" },
  { label: "Légifrance — Ordonnance n° 2019-697 du 3 juillet 2019 relative aux régimes professionnels de retraite supplémentaire", url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000038725310" },
  { label: "info-retraite.fr — Relevé de carrière et de points (inter-régimes)", url: "https://www.info-retraite.fr" },
];

export default function GuideCadreDirigeant() {
  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="Au-delà d'un certain salaire, ce que vous gagnez en plus n'ouvre aucun droit à la retraite. Combien il vous manquera, ce que votre entreprise a peut-être déjà prévu, et ce que vous pouvez ajouter."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            La retraite de base d'un cadre dirigeant salarié ignore tout ce qu'il gagne au-dessus de {euros(A.pass2026)} en {C.anneeReference}, et l'Agirc-Arrco s'arrête à {euros(plafondT2)}. Plus la rémunération est haute, plus la chute est forte à la retraite. Certaines entreprises la compensent en partie (article 83, PER obligatoire, article 39), à un niveau qui dépend du contrat.
          </EnBref>
          <Sommaire
            items={[
              ["statut", "Cadre dirigeant ou mandataire social ?"],
              ["plafonds", "Le salaire qui ne compte plus pour la retraite"],
              ["ecart", "Combien il manquera à la retraite"],
              ["supplementaire", "Article 83, article 39 : ce que l'entreprise a pu prévoir"],
              ["perso", "Compléter par vous-même"],
              ["fiscalite", "PER et hauts revenus : ce que l'impôt change"],
              ["avant", "Les documents à réunir"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Cadre dirigeant">
            selon l'article L3111-2 du Code du travail, un salarié qui a des responsabilités importantes, une grande indépendance dans son emploi du temps, un pouvoir de décision largement autonome et l'une des rémunérations les plus élevées de l'entreprise. Il n'est pas mandataire social.
          </Definition>

          <h2 id="statut">Cadre dirigeant ou mandataire social ?</h2>
          <Reponse>
            Vous êtes cadre dirigeant si vous avez un contrat de travail et répondez aux critères de l'article L3111-2. Pour la retraite, vous dépendez alors du régime général et de l'Agirc-Arrco, comme tout autre cadre. Un président de SAS ou un gérant assimilé salarié est mandataire social : son statut est différent.
          </Reponse>
          <p>
            L'intitulé du poste ne suffit pas : en cas de litige, le juge regarde la réalité des fonctions, au cas par cas. Si vous êtes mandataire social, cette page n'est pas la bonne ; lisez plutôt <LienInd slug="dirigeant-assimile-salarie-retraite" />. Et pour les règles communes à tous les cadres, points compris, voyez <LienSal slug="cadres-retraite-agirc-arrco-epargne">la retraite d'un cadre</LienSal>.
          </p>

          <h2 id="plafonds">Le salaire qui ne compte plus pour la retraite</h2>
          <Reponse>
            Il y a deux seuils. La pension de base ne retient votre salaire que jusqu'au plafond de la Sécurité sociale, {euros(A.pass2026)} en 2026. L'Agirc-Arrco donne des points jusqu'à {A.multiplePassTranche2} plafonds, soit {euros(plafondT2)}. Ce que vous gagnez au-dessus n'ouvre plus aucun droit à pension dans ces deux régimes.
          </Reponse>
          <Tableau
            legende={`Plafonds applicables en ${C.anneeReference} (Agirc-Arrco, circulaire 2025-16-SG-DRJ ; service-public.gouv.fr, fiches F15396 et F21552)`}
            colonnes={["Régime", "Salaire pris en compte", "Valeur"]}
            lignes={[
              ["Retraite de base (régime général)", "Jusqu'à 1 plafond de la Sécurité sociale", euros(A.pass2026)],
              ["Complémentaire Agirc-Arrco, tranche 1", "Jusqu'à 1 plafond", euros(A.pass2026)],
              ["Complémentaire Agirc-Arrco, tranche 2", `De 1 à ${A.multiplePassTranche2} plafonds`, euros(plafondT2)],
              ["Au-delà", "Aucun point acquis", "—"],
            ]}
          />

          <h2 id="ecart">Combien il manquera à la retraite</h2>
          <Reponse>
            Dans notre calcul, la pension représente {tauxTheorique(C.salairesIllustration[0])} d'un salaire de {euros(C.salairesIllustration[0])}, et {tauxTheorique(C.salairesIllustration[2])} d'un salaire de {euros(C.salairesIllustration[2])}. L'hypothèse est favorable : {C.dureeCarriereAnnees} ans au même salaire et au taux plein. Si votre salaire a progressé peu à peu, la part sera plus faible encore par rapport au dernier revenu.
          </Reponse>
          <Tableau
            legende={`Calcul théorique, annuel brut, en valeurs ${C.anneeReference}. Hypothèses : salaire brut constant sur toute la carrière (parts variables et primes incluses), ${C.dureeCarriereAnnees} années de cotisation à taux plein, points valorisés à la valeur de service actuelle (${A.valeurServicePoint.toLocaleString("fr-FR", { minimumFractionDigits: 4 })} €), sans revalorisation ni prélèvements`}
            colonnes={["Salaire brut annuel", "Retraite de base", "Complémentaire", "Total", "Taux théorique", "Écart annuel"]}
            lignes={C.salairesIllustration.map(ligne)}
          />
          <p>
            Votre pension dépendra du salaire moyen de vos meilleures années, de vos trimestres, de votre âge de départ et des règles en vigueur ce jour-là. Refaites le calcul avec vos chiffres dans le <Link to="/simulateur-retraite">simulateur de retraite</Link>, ou comparez avec les <LienSal slug="pension-moyenne-taux-remplacement-salaries">taux de remplacement officiels</LienSal>.
          </p>

          <h2 id="supplementaire">Article 83, article 39 : ce que l'entreprise a pu prévoir</h2>
          <Reponse>
            Avec un article 83, devenu PER obligatoire, on sait ce qui est versé : la rente ou le capital dépend ensuite des cotisations et des placements. Avec un article 39, c'est le niveau de rente qui est promis, sous condition. Ces régimes sont fermés aux nouveaux adhérents depuis le {C.dateFermetureArticle39}.
          </Reponse>
          <Tableau
            legende="Les trois dispositifs d'entreprise. Le règlement du contrat ou du régime fait foi."
            colonnes={["Dispositif", "Principe", "Points d'attention"]}
            lignes={[
              ["Article 83 / PER obligatoire", "Cotisations définies versées par l'entreprise, parfois par le salarié, pour une catégorie de personnel", `Contrats souscrits avant le ${C.dateLimiteArticle83} pouvant subsister ; sortie en rente par principe, déblocage anticipé limité ; valeur dépendante des supports et des frais`],
              ["Article 39 (L137-11 du CSS)", "Prestations définies : engagement sur un niveau de rente", "Souvent subordonné à la présence dans l'entreprise au départ ; fermé aux nouveaux adhérents ; droits selon le règlement"],
              ["PER collectif", "Épargne d'entreprise avec abondement possible", "Dépend de l'accord d'entreprise ; conditions de déblocage"],
            ]}
          />
          <p>
            La fermeture des régimes article 39 et le gel des droits viennent de l'ordonnance n° 2019-697 du 3 juillet 2019. Si vous en bénéficiez, vos droits se lisent dans le règlement du régime, et la condition de présence au départ mérite toute votre attention : quitter l'entreprise trop tôt peut vous faire perdre cette rente. Pour l'article 83, voyez le guide <LienSal slug="article-83-per-obligatoire-salarie">article 83 et PER obligatoire</LienSal>. Avant de changer de poste ou d'employeur, demandez par écrit à l'organisme gestionnaire l'état de vos droits acquis.
          </p>

          <h2 id="perso">Compléter par vous-même</h2>
          <Reponse>
            Avec une tranche d'imposition élevée, le PER est le premier à étudier : vos versements se déduisent du revenu imposable, dans la limite d'un plafond. L'argent est en revanche bloqué jusqu'à la retraite, sauf cas prévus. L'assurance-vie ne fait rien déduire mais reste disponible, et l'immobilier peut apporter des loyers.
          </Reponse>
          <Tableau
            legende="Trois façons de compléter sa pension, avec leur contrepartie"
            colonnes={["Solution", "Atout possible", "Contrepartie"]}
            lignes={[
              ["PER individuel", "Versements déductibles dans la limite du plafond ; sortie en rente ou en capital", "Blocage hors cas prévus, imposition à la sortie, frais, risque de perte en capital"],
              ["Assurance-vie", "Disponibilité, cadre successoral, supports variés", "Pas de déduction à l'entrée, frais, risque de perte en capital sur les unités de compte"],
              ["Immobilier (dont SCPI)", "Revenus potentiels, diversification", "Frais, vacance locative, liquidité réduite, fiscalité des revenus fonciers"],
            ]}
          />
          <p>
            Le guide <Link to="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge et la TMI</Link> aide à choisir entre les deux premiers. Les frais et les cas de déblocage du <LienSal slug="per-individuel-salarie">PER individuel</LienSal> ont leur propre page, et le <LienSal slug="comparatif-per-assurance-vie-immobilier-salaries">comparatif complet</LienSal> ajoute le PEA et l'épargne salariale.
          </p>

          <h2 id="fiscalite">PER et hauts revenus : ce que l'impôt change</h2>
          <Reponse>
            Plus votre tranche marginale est haute, plus chaque euro versé sur un PER réduit l'impôt de l'année. Il sera imposé à la sortie, souvent à un moment où vos revenus auront baissé. Deux limites à connaître : le plafond de déduction, et la contribution exceptionnelle qui peut frapper les revenus très élevés.
          </Reponse>
          <p>
            Le plafond est de {pct(P.tauxRevenusActivite)} des revenus d'activité de l'année précédente, retenus dans la limite de {P.multiplePassMaximum} fois le PASS. Pour les versements de 2026, il ne peut donc pas dépasser {euros(plafondDeduction)} (PASS 2025 de {euros(P.pass2025)}). Les plafonds non utilisés sont reportables, ce qui aide à absorber un bonus ou une année exceptionnelle. Un minimum existe aussi pour les faibles revenus. Le détail est dans <LienSal slug="deduction-fiscale-retraite-salaries">la déduction fiscale du salarié</LienSal> et dans <Link to="/guide/plafond-per-versement-avant-31-decembre-2026">plafond PER et date limite de versement</Link>.
          </p>
          <p>
            La contribution exceptionnelle sur les hauts revenus est prévue par l'article 223 sexies du Code général des impôts. Elle dépend du revenu fiscal de référence et de la composition du foyer ; ses seuils se lisent chaque année sur impots.gouv.fr. Les règles d'imposition minimale des très hauts revenus bougent elles aussi, vérifiez-les au moment de déclarer.
          </p>
          <p>
            Dernier point, visible sur votre bulletin de paie : une part des cotisations vieillesse est prélevée sur la totalité du salaire, y compris au-dessus des plafonds. Elle n'ouvre aucun droit supplémentaire.
          </p>

          <h2 id="avant">Les documents à réunir</h2>
          <Reponse>
            Avant de verser où que ce soit, retrouvez les contrats de retraite souscrits par vos employeurs, actuels et passés, et lisez leurs conditions de présence et de sortie. Estimez ensuite l'écart entre vos pensions et le revenu que vous voulez garder. Vous saurez alors quelle somme il reste à constituer.
          </Reponse>
          <ul>
            <li>Votre relevé de carrière et de points, sur info-retraite.fr : cherchez les années manquantes, puis faites une première estimation dans le <Link to="/simulateur-retraite">simulateur</Link>.</li>
            <li>Le règlement et la notice de chaque contrat d'entreprise : ancienneté exigée, présence au départ, sortie en rente ou en capital.</li>
            <li>Le détail de votre rémunération : parts variables, actions gratuites et indemnités n'ont pas le même traitement, ni pour la retraite ni pour l'impôt.</li>
            <li>Si vous préférez faire ce tri à deux, c'est l'objet du <LienSal slug="offre-bilan-retraite-salaries">bilan retraite pour salariés</LienSal>.</li>
          </ul>

          
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources sources={sources} consultees="décembre 2026" />
          <LiensSal
            slugs={[
              "cadres-retraite-agirc-arrco-epargne",
              "article-83-per-obligatoire-salarie",
              "per-individuel-salarie",
              "deduction-fiscale-retraite-salaries",
              "comparatif-per-assurance-vie-immobilier-salaries",
              "offre-bilan-retraite-salaries",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/per-ou-assurance-vie-selon-age-et-tmi", "PER ou assurance-vie selon l'âge et la TMI"],
              ["/guide/retraite-complementaire-agirc-arrco-cadres-calcul", "Retraite complémentaire Agirc-Arrco des cadres : calcul"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Cadre dirigeant : 15 minutes pour chiffrer ce qui manquera." />
    </>
  );
}
