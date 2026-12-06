import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { AGIRC_ARRCO as A, euros, pct } from "../../components/hypotheses.js";
import { SAL_S01 as C } from "../../components/hypotheses-sal.js";
import meta from "./GuideCadres.meta.js";

// Mécanique Agirc-Arrco recalculée depuis hypotheses.js (aucun chiffre en dur ici).
const plafondT2 = A.pass2026 * A.multiplePassTranche2;
const arrondi2 = (n) => Math.round(n * 100) / 100;
const points = (salaire) => {
  const t1 = Math.min(salaire, A.pass2026);
  const t2 = Math.max(Math.min(salaire, plafondT2) - A.pass2026, 0);
  return arrondi2((t1 * A.tauxCalculPointsT1) / 100 / A.valeurAchatPoint2026) +
    arrondi2((t2 * A.tauxCalculPointsT2) / 100 / A.valeurAchatPoint2026);
};
const nb = (n, d = 2) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const baseTheorique = (s) => (Math.min(s, A.pass2026) * A.tauxPleinRetraiteDeBase) / 100;
const complTheorique = (s) => points(s) * A.valeurServicePoint * C.dureeCarriereAnnees;
const ligne = (s) => {
  const b = baseTheorique(s);
  const c = complTheorique(s);
  return [euros(s), euros(b), euros(c), euros(b + c), pct(Math.round(((b + c) / s) * 100))];
};

const sources = [
  { label: "Service-Public.gouv.fr — Retraite complémentaire du salarié du secteur privé (Agirc-Arrco), fiche F15396", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F15396" },
  { label: "Service-Public.gouv.fr — Retraite du salarié du secteur privé : montant de la pension de base, fiche F21552", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F21552" },
  { label: "Agirc-Arrco — Circulaire 2025-16-SG-DRJ du 30 octobre 2025, « Paramètres 2026 »", url: "https://www.agirc-arrco.fr/storage/CirculaireAgircArrco2025-16sg-drj.pdf" },
  { label: "Agirc-Arrco, site de la réglementation — Valeur de service du point", url: "https://reglementation.agirc-arrco.fr/home/baremes/listes-area/baremes-1/valeur-de-service-du-point-agirc-arrco.html" },
  { label: "Agirc-Arrco — Communiqué du 14 octobre 2026 : revalorisation de 1,4 % au 1er novembre 2026", url: "https://www.agirc-arrco.fr/nous-connaitre/nos-actualites/retraites-complementaires-agirc-arrco-une-revalorisation-de-14-au-1er-novembre-2026/" },
  { label: "info-retraite.fr — Relevé de carrière et de points (inter-régimes)", url: "https://www.info-retraite.fr" },
];

export default function GuideCadres() {
  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="Ce qui compose la retraite d'un cadre du privé, comment se forment les points Agirc-Arrco, et comment situer l'épargne complémentaire sans promesse de rendement."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Pour un cadre du privé, la retraite de base est calculée sur un salaire plafonné à {euros(A.pass2026)} en {C.anneeReference}, alors que la complémentaire Agirc-Arrco
            suit les points acquis jusqu'à {euros(plafondT2)}. Plus le salaire est élevé, plus la complémentaire pèse. Le taux de remplacement
            reste variable : il dépend de la carrière, de l'âge de départ et des paramètres futurs.
          </EnBref>
          <Sommaire
            items={[
              ["base", "Que couvre la retraite de base d'un cadre ?"],
              ["points", "Comment se forment les points Agirc-Arrco d'un cadre ?"],
              ["tranche-c", "Que sont devenus les points de tranche C ?"],
              ["taux", "Quelle part du salaire une retraite de cadre peut-elle remplacer ?"],
              ["epargne", "Quelles pistes d'épargne comparer pour un cadre ?"],
              ["avant", "Que vérifier avant de choisir ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Cadre (retraite)">
            Salarié du privé affilié à l'Agirc-Arrco, dont la retraite se compose d'une pension de base du régime général, plafonnée au plafond de la Sécurité sociale, et d'une pension complémentaire exprimée en points.
          </Definition>

          <h2 id="base">Que couvre la retraite de base d'un cadre ?</h2>
          <Reponse>
            La retraite de base d'un cadre suit les règles du régime général : un taux plein de {pct(A.tauxPleinRetraiteDeBase)} appliqué au salaire annuel moyen, retenu dans la limite du plafond de la Sécurité sociale, soit {euros(A.pass2026)} en 2026. Au-delà, le salaire ne fait plus progresser la pension de base.
          </Reponse>
          <p>
            Le salaire de référence est calculé sur les meilleures années de la carrière, et la pension dépend aussi de la durée d'assurance. Ces mécanismes sont communs à tous les salariés du privé : ils sont détaillés dans <LienSal slug="regime-general-agirc-arrco-salaries" />.
          </p>

          <h2 id="points">Comment se forment les points Agirc-Arrco d'un cadre ?</h2>
          <Reponse>
            Chaque année, la cotisation de retraite est convertie en points : la tranche 1 va jusqu'à un plafond de la Sécurité sociale, la tranche 2 de un à {A.multiplePassTranche2} plafonds. Les points sont acquis à la valeur d'achat de {nb(A.valeurAchatPoint2026, 4)} € en 2026 et versés à la valeur de service du point.
          </Reponse>
          <Tableau
            legende={`Paramètres Agirc-Arrco 2026 (circulaire 2025-16-SG-DRJ, mise à jour ${A.maj})`}
            colonnes={["Paramètre", "Valeur"]}
            lignes={[
              ["Tranche 1", `jusqu'à ${euros(A.pass2026)}`],
              ["Tranche 2", `de ${euros(A.pass2026)} à ${euros(plafondT2)}`],
              ["Taux de calcul des points, tranche 1", pct(A.tauxCalculPointsT1)],
              ["Taux de calcul des points, tranche 2", pct(A.tauxCalculPointsT2)],
              ["Valeur d'achat du point (2026)", `${nb(A.valeurAchatPoint2026, 4)} €`],
              ["Valeur de service du point (depuis le 1er novembre 2026)", `${nb(A.valeurServicePoint, 4)} €`],
            ]}
          />
          <p>
            Une partie des cotisations (contribution d'équilibre général, contribution d'équilibre technique, Apec) ne génère pas de points. Pour le calcul pas à pas, voir le guide <Link to="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">retraite complémentaire Agirc-Arrco des cadres : calcul</Link>.
          </p>

          <h2 id="tranche-c">Que sont devenus les points de tranche C ?</h2>
          <Reponse>
            Les points acquis avant 2016 sur l'ancienne tranche C ne sont pas supprimés : ils figurent sur le relevé de points. Ils obéissent toutefois à des règles propres, notamment pour l'âge de liquidation. Âge de liquidation, coefficients et générations concernées se lisent sur reglementation.agirc-arrco.fr, selon la date de naissance, avant de demander sa retraite.
          </Reponse>
          <p>
            Depuis la fusion du 1er janvier 2019, le régime ne compte plus que deux tranches pour les nouveaux points. Certains sites affirment que la tranche C « n'existe plus » : c'est vrai pour les cotisations actuelles, pas pour les points déjà acquis.
          </p>

          <h2 id="taux">Quelle part du salaire une retraite de cadre peut-elle remplacer ?</h2>
          <Reponse>
            Le taux de remplacement d'un cadre baisse en général quand le salaire dépasse le plafond de la Sécurité sociale, car la base est plafonnée. Un calcul théorique, à salaire constant et carrière de {C.dureeCarriereAnnees} ans, donne un ordre de grandeur indicatif, mais jamais une pension garantie.
          </Reponse>
          <Tableau
            legende={`Ordre de grandeur théorique, annuel brut, en valeurs 2026 — hypothèses : salaire brut constant sur toute la carrière, ${C.dureeCarriereAnnees} années de cotisation à taux plein, points de l'année valorisés à la valeur de service actuelle, sans revalorisation ni prélèvements`}
            colonnes={["Salaire brut annuel", "Retraite de base", "Complémentaire", "Total", "Taux théorique"]}
            lignes={C.salairesIllustration.map(ligne)}
          />
          <p>
            Ces montants reposent sur une retraite de base à {pct(A.tauxPleinRetraiteDeBase)} du salaire plafonné, sur un salaire constant (et non sur les meilleures années) et sur les points d'une seule année multipliés par {C.dureeCarriereAnnees} ans. Ils ne sont pas une projection : la pension réelle dépend du salaire moyen des meilleures années, des trimestres validés, de l'âge de départ, des revalorisations futures et des prélèvements sociaux. Le <Link to="/simulateur-retraite">simulateur de retraite</Link> permet d'ajuster ces hypothèses ; voir aussi <LienSal slug="pension-moyenne-taux-remplacement-salaries" />.
          </p>

          <h2 id="epargne">Quelles pistes d'épargne comparer pour un cadre ?</h2>
          <Reponse>
            Selon la situation, un cadre peut comparer le PER, l'assurance-vie et l'immobilier. Le PER peut permettre une déduction fiscale à l'entrée mais bloque l'épargne jusqu'à la retraite, sauf cas de déblocage anticipé. L'assurance-vie reste disponible mais sans déduction. L'immobilier expose à la vacance, aux frais et à la liquidité.
          </Reponse>
          <Tableau
            legende="Repères de comparaison, non exhaustifs — chaque solution comporte un risque de perte en capital ou de moindre liquidité"
            colonnes={["Solution", "Atout possible", "Contrepartie"]}
            lignes={[
              ["PER individuel", "Versements déductibles dans la limite des plafonds, sortie en rente ou en capital", "Blocage jusqu'à la retraite (hors cas prévus), fiscalité à la sortie"],
              ["Assurance-vie", "Disponibilité, cadre successoral, supports variés", "Pas de déduction à l'entrée, risque de perte en capital sur les unités de compte, frais"],
              ["Immobilier (dont SCPI)", "Revenus complémentaires potentiels, diversification", "Frais, vacance, liquidité réduite, fiscalité des revenus fonciers"],
              ["PER collectif / épargne salariale", "Abondement possible de l'employeur", "Dépend de l'accord d'entreprise, conditions de déblocage"],
            ]}
          />
          <p>
            Pour approfondir : <LienSal slug="per-individuel-salarie" />, <LienSal slug="per-collectif-epargne-salariale-retraite" /> et <LienSal slug="comparatif-per-assurance-vie-immobilier-salaries" />. Le plafond de déduction du PER varie selon les revenus : voir <Link to="/guide/plafond-per-versement-avant-31-decembre-2026">le plafond PER et la date limite de versement</Link>.
          </p>

          <h2 id="avant">Que vérifier avant de choisir ?</h2>
          <Reponse>
            Avant d'épargner, il est utile de vérifier son relevé de points, d'estimer l'écart entre la pension attendue et le revenu souhaité, de regarder les dispositifs d'entreprise existants et de situer son horizon et sa tolérance au risque. Cette analyse dépend de chaque situation et ne relève pas d'une règle générale.
          </Reponse>
          <ul>
            <li>Relevé de carrière et de points : années manquantes, points de tranche C d'avant 2016.</li>
            <li>Dispositifs de l'entreprise : PER collectif, contrat à cotisations définies, retraite supplémentaire.</li>
            <li>Statut : un cadre dirigeant peut disposer de dispositifs supplémentaires, voir <LienSal slug="cadre-dirigeant-retraite-supplementaire" />.</li>
            <li>Comparaison avec la fonction publique : voir <Link to="/guide/retraite-cadre-ou-fonctionnaire-comparaison">cadre ou fonctionnaire</Link>.</li>
          </ul>

          <ARetenir
            points={[
              `La retraite de base est plafonnée à ${euros(A.pass2026)} de salaire en 2026 ; la complémentaire monte jusqu'à ${euros(plafondT2)}.`,
              "Les points de tranche C acquis avant 2016 sont conservés, avec des règles propres.",
              "Les taux de remplacement présentés sont théoriques : ni projection ni promesse de pension.",
              "Toute épargne complémentaire comporte des contreparties : blocage, frais, risque de perte en capital.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources sources={sources} consultees="décembre 2026" />
          <LiensSal
            slugs={[
              "regime-general-agirc-arrco-salaries",
              "pension-moyenne-taux-remplacement-salaries",
              "per-individuel-salarie",
              "per-collectif-epargne-salariale-retraite",
              "cadre-dirigeant-retraite-supplementaire",
              "comparatif-per-assurance-vie-immobilier-salaries",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/retraite-complementaire-agirc-arrco-cadres-calcul", "Retraite complémentaire Agirc-Arrco des cadres : calcul"],
              ["/guide/retraite-cadre-ou-fonctionnaire-comparaison", "Retraite : cadre ou fonctionnaire"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de salarié." />
    </>
  );
}
