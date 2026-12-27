import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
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

const tauxTheorique = (s) => pct(Math.round(((baseTheorique(s) + complTheorique(s)) / s) * 100));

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
        sub="Chez un cadre, la retraite se joue surtout sur les points Agirc-Arrco. Comment ils se calculent, ce que valent vos anciens points de tranche C et quelle part du salaire vous garderez."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un cadre du privé touche une retraite de base calculée sur un salaire plafonné à {euros(A.pass2026)} en {C.anneeReference}, et des points Agirc-Arrco qui, eux, s'acquièrent jusqu'à {euros(plafondT2)} de salaire. Plus vous gagnez, plus la complémentaire pèse dans le total, et plus la part du salaire remplacée diminue. Le chiffre exact dépend de votre carrière, de votre âge de départ et des règles à venir.
          </EnBref>
          <Sommaire
            items={[
              ["base", "La retraite de base s'arrête au plafond"],
              ["points", "Comment vos cotisations deviennent des points"],
              ["tranche-c", "Que sont devenus les points de tranche C ?"],
              ["taux", "Quelle part du salaire garderez-vous ?"],
              ["epargne", "Où épargner la différence"],
              ["avant", "Quatre vérifications avant de choisir"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Cadre (retraite)">
            salarié du privé affilié à l'Agirc-Arrco. Il touche une pension de base du régime général, limitée par le plafond de la Sécurité sociale, et une pension complémentaire exprimée en points.
          </Definition>

          <h2 id="base">La retraite de base s'arrête au plafond</h2>
          <Reponse>
            Au taux plein, la retraite de base verse {pct(A.tauxPleinRetraiteDeBase)} du salaire annuel moyen, retenu dans la limite du plafond de la Sécurité sociale ({euros(A.pass2026)} en 2026). Un cadre payé deux fois ce plafond n'aura donc pas une pension de base plus élevée qu'un collègue payé juste au plafond pendant la même durée.
          </Reponse>
          <p>
            La moyenne porte sur vos meilleures années, et la durée d'assurance compte aussi. Rien de tout cela n'est propre aux cadres : le guide <LienSal slug="regime-general-agirc-arrco-salaries">régime général et Agirc-Arrco</LienSal> détaille ces règles pour l'ensemble des salariés du privé.
          </p>

          <h2 id="points">Comment vos cotisations deviennent des points</h2>
          <Reponse>
            Votre salaire est coupé en deux : la tranche 1, jusqu'au plafond de la Sécurité sociale, puis la tranche 2, de un à {A.multiplePassTranche2} plafonds. Chaque année, la cotisation achète des points à {nb(A.valeurAchatPoint2026, 4)} € l'unité en 2026. À la retraite, ils sont multipliés par la valeur de service pour donner votre pension annuelle.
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
            Regardez l'écart entre les deux taux de calcul : à salaire égal, un euro en tranche 2 rapporte bien plus de points qu'un euro en tranche 1. C'est ce qui permet à la complémentaire de rattraper une partie de ce que la base ne couvre plus. Certaines lignes de votre bulletin ne donnent en revanche aucun point : contribution d'équilibre général, contribution d'équilibre technique, Apec. Le calcul pas à pas est dans <Link to="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">retraite complémentaire Agirc-Arrco des cadres : calcul</Link>.
          </p>

          <h2 id="tranche-c">Que sont devenus les points de tranche C ?</h2>
          <Reponse>
            Vous les avez toujours. Les points acquis avant 2016 sur l'ancienne tranche C figurent sur votre relevé, mais ils suivent leurs propres règles, notamment pour l'âge à partir duquel ils sont versés. Selon votre date de naissance, l'âge et les coefficients se lisent sur reglementation.agirc-arrco.fr. Faites-le avant de demander votre retraite.
          </Reponse>
          <p>
            On lit parfois que la tranche C « n'existe plus ». C'est vrai pour les cotisations d'aujourd'hui, puisque le régime ne compte que deux tranches depuis la fusion du 1er janvier 2019. Ça ne l'est pas pour les points déjà acquis.
          </p>

          <h2 id="taux">Quelle part du salaire garderez-vous ?</h2>
          <Reponse>
            Dans notre calcul, un cadre à {euros(C.salairesIllustration[0])} garde {tauxTheorique(C.salairesIllustration[0])} de son salaire brut, un cadre à {euros(C.salairesIllustration[2])} en garde {tauxTheorique(C.salairesIllustration[2])}. Il suppose {C.dureeCarriereAnnees} ans de carrière au même salaire. Si le vôtre a beaucoup augmenté en route, attendez-vous à moins, car vos premières années ont donné peu de points.
          </Reponse>
          <Tableau
            legende={`Calcul théorique, annuel brut, en valeurs 2026. Hypothèses : salaire brut constant sur toute la carrière, ${C.dureeCarriereAnnees} années de cotisation à taux plein, points de l'année valorisés à la valeur de service actuelle, sans revalorisation ni prélèvements`}
            colonnes={["Salaire brut annuel", "Retraite de base", "Complémentaire", "Total", "Taux théorique"]}
            lignes={C.salairesIllustration.map(ligne)}
          />
          <p>
            Le calcul est volontairement simple : {pct(A.tauxPleinRetraiteDeBase)} du salaire plafonné pour la base, sans passer par les meilleures années, et les points d'une seule année multipliés par {C.dureeCarriereAnnees}. Votre pension dépendra de votre salaire moyen réel, de vos trimestres, de votre âge de départ, des revalorisations à venir et des prélèvements sociaux. Vous pouvez changer ces hypothèses dans le <Link to="/simulateur-retraite">simulateur de retraite</Link>, ou regarder les <LienSal slug="pension-moyenne-taux-remplacement-salaries">chiffres officiels de pension et de taux de remplacement</LienSal>.
          </p>

          <h2 id="epargne">Où épargner la différence</h2>
          <Reponse>
            Commencez par votre entreprise : si elle abonde un PER collectif ou un PEE, cette somme s'ajoute à ce que vous versez. Ensuite, le PER individuel fait baisser l'impôt mais bloque l'argent, sauf cas de déblocage anticipé. L'assurance-vie reste disponible, sans déduction. L'immobilier demande d'accepter des frais, de la vacance et une revente lente.
          </Reponse>
          <Tableau
            legende="Quatre solutions et leur contrepartie"
            colonnes={["Solution", "Atout possible", "Contrepartie"]}
            lignes={[
              ["PER individuel", "Versements déductibles dans la limite des plafonds, sortie en rente ou en capital", "Blocage jusqu'à la retraite (hors cas prévus), fiscalité à la sortie"],
              ["Assurance-vie", "Disponibilité, cadre successoral, supports variés", "Pas de déduction à l'entrée, risque de perte en capital sur les unités de compte, frais"],
              ["Immobilier (dont SCPI)", "Revenus complémentaires potentiels, diversification", "Frais, vacance, liquidité réduite, fiscalité des revenus fonciers"],
              ["PER collectif / épargne salariale", "Abondement possible de l'employeur", "Dépend de l'accord d'entreprise, conditions de déblocage"],
            ]}
          />
          <p>
            Le plafond de déduction du PER suit vos revenus : vérifiez le vôtre avant la fin de l'année, avec notre page <Link to="/guide/plafond-per-versement-avant-31-decembre-2026">plafond PER et date limite de versement</Link>. Pour le reste, voyez les guides <LienSal slug="per-individuel-salarie">PER individuel</LienSal> et <LienSal slug="per-collectif-epargne-salariale-retraite">épargne salariale</LienSal>, ou le <LienSal slug="comparatif-per-assurance-vie-immobilier-salaries">comparatif des placements</LienSal>.
          </p>

          <h2 id="avant">Quatre vérifications avant de choisir</h2>
          <Reponse>
            Tout part du relevé de points. Une fois qu'il est juste, vous pouvez estimer votre pension et la comparer au revenu que vous voulez garder. Regardez ensuite ce que l'entreprise propose déjà, puis le nombre d'années qui vous restent et la perte que vous pourriez supporter sur un placement risqué.
          </Reponse>
          <ul>
            <li>Sur le relevé : les années manquantes et les points de tranche C d'avant 2016.</li>
            <li>Dans l'entreprise : un PER collectif, un contrat à cotisations définies, une retraite supplémentaire.</li>
            <li>Votre statut : un <LienSal slug="cadre-dirigeant-retraite-supplementaire">cadre dirigeant</LienSal> peut avoir des droits en plus.</li>
            <li>Vos années dans le public, si vous en avez : les règles diffèrent, voyez <Link to="/guide/retraite-cadre-ou-fonctionnaire-comparaison">cadre ou fonctionnaire</Link>.</li>
          </ul>

          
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
      <CtaBanner title="Vos points, votre pension, l'écart : faisons le calcul ensemble." />
    </>
  );
}
