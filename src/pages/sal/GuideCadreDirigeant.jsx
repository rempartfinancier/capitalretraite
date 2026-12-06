import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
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
        sub="Pourquoi la pension d'un cadre dirigeant représente une part plus faible de son dernier revenu, et quels dispositifs d'entreprise ou personnels peuvent compléter, avec leurs contreparties."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Pour un cadre dirigeant salarié, la pension de base ne tient compte que du salaire jusqu'à {euros(A.pass2026)} en {C.anneeReference}, et la complémentaire Agirc-Arrco que jusqu'à {euros(plafondT2)}. L'écart avec le dernier revenu est donc plus marqué qu'ailleurs. Des dispositifs supplémentaires (article 83, PER obligatoire, article 39) peuvent exister dans l'entreprise ; leur niveau dépend du contrat.
          </EnBref>
          <Sommaire
            items={[
              ["statut", "Qui est cadre dirigeant, et qui ne l'est pas ?"],
              ["plafonds", "Pourquoi la pension plafonne-t-elle par rapport au revenu ?"],
              ["ecart", "Quel écart entre dernier revenu et pension ?"],
              ["supplementaire", "Quelles retraites supplémentaires d'entreprise existent ?"],
              ["perso", "Quelle épargne personnelle comparer ?"],
              ["fiscalite", "Comment la fiscalité des hauts revenus joue-t-elle ?"],
              ["avant", "Que vérifier avant de décider ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Cadre dirigeant">
            Salarié qui, selon l'article L3111-2 du Code du travail, dispose de responsabilités importantes, d'une grande indépendance dans son emploi du temps, d'un pouvoir de décision largement autonome et d'une rémunération parmi les plus élevées de l'entreprise, sans être mandataire social.
          </Definition>

          <h2 id="statut">Qui est cadre dirigeant, et qui ne l'est pas ?</h2>
          <Reponse>
            Le cadre dirigeant est un salarié défini par le Code du travail (article L3111-2) : autonomie, pouvoir de décision, rémunération élevée. Pour la retraite, il relève du régime général et de l'Agirc-Arrco comme les autres cadres. Le président de SAS ou le gérant assimilé salarié est mandataire social : son statut est distinct.
          </Reponse>
          <p>
            La qualification est examinée au cas par cas par le juge et ne se déduit pas du seul intitulé du poste. Le dirigeant mandataire social, lui, est traité dans <LienInd slug="dirigeant-assimile-salarie-retraite" />. Les mécanismes communs à tous les cadres sont détaillés dans <LienSal slug="cadres-retraite-agirc-arrco-epargne" />.
          </p>

          <h2 id="plafonds">Pourquoi la pension plafonne-t-elle par rapport au revenu ?</h2>
          <Reponse>
            La pension de base est calculée sur un salaire retenu dans la limite du plafond de la Sécurité sociale, soit {euros(A.pass2026)} en 2026. La complémentaire attribue des points jusqu'à {A.multiplePassTranche2} plafonds, soit {euros(plafondT2)}. La part de rémunération au-delà de ces seuils n'ouvre plus de droits à pension dans ces régimes.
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

          <h2 id="ecart">Quel écart entre dernier revenu et pension ?</h2>
          <Reponse>
            L'écart augmente avec la rémunération, car le revenu d'activité peut dépasser nettement les tranches qui ouvrent des droits. Dans l'exemple théorique ci-dessous, la pension ne représente qu'une fraction décroissante du salaire. C'est un ordre de grandeur illustratif, non une projection ni une pension garantie.
          </Reponse>
          <Tableau
            legende={`Ordre de grandeur théorique, annuel brut, en valeurs ${C.anneeReference} — hypothèses : salaire brut constant sur toute la carrière (parts variables et primes incluses), ${C.dureeCarriereAnnees} années de cotisation à taux plein, points valorisés à la valeur de service actuelle (${A.valeurServicePoint.toLocaleString("fr-FR", { minimumFractionDigits: 4 })} €), sans revalorisation ni prélèvements`}
            colonnes={["Salaire brut annuel", "Retraite de base", "Complémentaire", "Total", "Taux théorique", "Écart annuel"]}
            lignes={C.salairesIllustration.map(ligne)}
          />
          <p>
            La pension réelle dépend du salaire moyen des meilleures années, des trimestres validés, de l'âge de départ et des règles futures. Le <Link to="/simulateur-retraite">simulateur de retraite</Link> permet de tester d'autres hypothèses ; voir aussi <LienSal slug="pension-moyenne-taux-remplacement-salaries" />.
          </p>

          <h2 id="supplementaire">Quelles retraites supplémentaires d'entreprise existent ?</h2>
          <Reponse>
            Deux familles existent. Les dispositifs à cotisations définies (article 83, devenu PER obligatoire) constituent un capital ou une rente selon les sommes versées. Les régimes à prestations définies (article 39) promettent un niveau de rente sous condition, mais sont fermés aux nouveaux adhérents depuis le {C.dateFermetureArticle39}.
          </Reponse>
          <Tableau
            legende="Repères — le règlement du contrat ou du régime fait foi"
            colonnes={["Dispositif", "Principe", "Points d'attention"]}
            lignes={[
              ["Article 83 / PER obligatoire", "Cotisations définies versées par l'entreprise, parfois par le salarié, pour une catégorie de personnel", `Contrats souscrits avant le ${C.dateLimiteArticle83} pouvant subsister ; sortie en rente par principe, déblocage anticipé limité ; valeur dépendante des supports et des frais`],
              ["Article 39 (L137-11 du CSS)", "Prestations définies : engagement sur un niveau de rente", "Souvent subordonné à la présence dans l'entreprise au départ ; fermé aux nouveaux adhérents ; droits selon le règlement"],
              ["PER collectif", "Épargne d'entreprise avec abondement possible", "Dépend de l'accord d'entreprise ; conditions de déblocage"],
            ]}
          />
          <p>
            La fermeture des régimes article 39 aux nouveaux adhérents et le gel des droits résultent de l'ordonnance n° 2019-697 du 3 juillet 2019 (voir les sources) ; les droits de chaque bénéficiaire se lisent dans le règlement du régime. Le mécanisme de l'article 83 est détaillé dans <LienSal slug="article-83-per-obligatoire-salarie" />. Les droits acquis lors d'un départ de l'entreprise ou d'un changement de poste doivent être demandés par écrit à l'organisme gestionnaire.
          </p>

          <h2 id="perso">Quelle épargne personnelle comparer ?</h2>
          <Reponse>
            Selon la situation, le PER individuel, l'assurance-vie et l'immobilier se comparent sur la déductibilité, la liquidité, les frais et le risque. Le PER déduit les versements du revenu imposable mais bloque l'épargne jusqu'à la retraite, sauf cas prévus. L'assurance-vie reste disponible, sans déduction à l'entrée.
          </Reponse>
          <Tableau
            legende="Repères de comparaison, non exhaustifs — chaque solution comporte un risque de perte en capital ou de moindre liquidité"
            colonnes={["Solution", "Atout possible", "Contrepartie"]}
            lignes={[
              ["PER individuel", "Versements déductibles dans la limite du plafond ; sortie en rente ou en capital", "Blocage hors cas prévus, imposition à la sortie, frais, risque de perte en capital"],
              ["Assurance-vie", "Disponibilité, cadre successoral, supports variés", "Pas de déduction à l'entrée, frais, risque de perte en capital sur les unités de compte"],
              ["Immobilier (dont SCPI)", "Revenus potentiels, diversification", "Frais, vacance locative, liquidité réduite, fiscalité des revenus fonciers"],
            ]}
          />
          <p>
            Détails : <LienSal slug="per-individuel-salarie" /> et <LienSal slug="comparatif-per-assurance-vie-immobilier-salaries" />. Pour arbitrer selon l'âge et la tranche d'imposition, voir <Link to="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge et la TMI</Link>.
          </p>

          <h2 id="fiscalite">Comment la fiscalité des hauts revenus joue-t-elle ?</h2>
          <Reponse>
            Pour un cadre dirigeant, la tranche marginale d'imposition est souvent élevée, ce qui augmente l'effet d'une déduction à l'entrée. À l'inverse, les revenus très élevés peuvent être soumis à la contribution exceptionnelle sur les hauts revenus. Les versements PER sont déductibles dans la limite d'un plafond, imposés à la sortie.
          </Reponse>
          <p>
            Le plafond de déduction est de {pct(P.tauxRevenusActivite)} des revenus d'activité de l'année précédente, retenus dans la limite de {P.multiplePassMaximum} fois le PASS, soit au maximum {euros(plafondDeduction)} pour les versements de 2026 (PASS 2025 de {euros(P.pass2025)}). Un plafond plancher existe pour les faibles revenus, et les plafonds non utilisés sont reportables. La contribution exceptionnelle sur les hauts revenus est prévue par l'article 223 sexies du Code général des impôts ; son application dépend du revenu fiscal de référence et de la composition du foyer, et ses seuils se lisent chaque année sur impots.gouv.fr. Une part des cotisations vieillesse est prélevée sur la totalité du salaire, y compris au-delà des plafonds, sans ouvrir de droits supplémentaires : le détail figure sur le bulletin de paie. Les règles d'imposition minimale des très hauts revenus évoluent : se référer aux textes en vigueur. Voir <LienSal slug="deduction-fiscale-retraite-salaries" /> et le <Link to="/guide/plafond-per-versement-avant-31-decembre-2026">plafond PER et la date limite de versement</Link>.
          </p>

          <h2 id="avant">Que vérifier avant de décider ?</h2>
          <Reponse>
            Avant d'épargner, il est utile de situer l'écart attendu entre pension et revenu souhaité, de rassembler les contrats d'entreprise existants (article 83, PER obligatoire, article 39), de vérifier les conditions de présence et de sortie, puis de comparer les contreparties de chaque solution. L'analyse dépend de chaque situation.
          </Reponse>
          <ul>
            <li>Relevé de carrière et de points sur <Link to="/simulateur-retraite">info-retraite.fr et le simulateur</Link> : années manquantes, points acquis.</li>
            <li>Règlement et notice des contrats d'entreprise : conditions d'ancienneté, de présence au départ, de sortie en rente ou capital.</li>
            <li>Parts variables, actions gratuites, indemnités : leur traitement retraite et fiscal diffère.</li>
            <li>Un échange personnalisé peut être réalisé dans le cadre d'un <LienSal slug="offre-bilan-retraite-salaries" />.</li>
          </ul>

          <ARetenir
            points={[
              `Retraite de base : salaire retenu jusqu'à ${euros(A.pass2026)} en 2026 ; complémentaire : jusqu'à ${euros(plafondT2)}.`,
              "L'écart entre dernier revenu et pension croît avec la rémunération ; les taux présentés sont théoriques, ni projection ni promesse.",
              "Article 83 et article 39 sont des dispositifs d'entreprise aux règles propres : le contrat fait foi.",
              "Toute épargne personnelle comporte des contreparties : blocage, frais, fiscalité, risque de perte en capital.",
            ]}
          />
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
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de cadre dirigeant." />
    </>
  );
}
