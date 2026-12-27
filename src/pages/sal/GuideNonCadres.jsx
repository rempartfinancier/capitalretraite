import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import {
  AGIRC_ARRCO as AA,
  ESTIMATION_PENSION_NOV2026 as EP,
  PER_PLAFOND,
  REGIME_GENERAL as RG,
  V4_EPARGNE_SALARIALE as ES,
  V4_RACHAT_TRIMESTRES as RT,
  euros,
  pct,
} from "../../components/hypotheses.js";
import { SAL_S02 as C } from "../../components/hypotheses-sal.js";
import meta from "./GuideNonCadres.meta.js";

const nf = (n, d = 0) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

// Calcul illustratif : salaire brut annuel constant sous le PASS, carrière complète, paramètres 2026 figés.
function exemple(salaire, annees = C.anneesCarriereExemple) {
  const assiette = Math.min(salaire, AA.pass2026);
  const base = (AA.tauxPleinRetraiteDeBase / 100) * assiette;
  const pointsAn = (salaire * AA.tauxCalculPointsT1) / 100 / AA.valeurAchatPoint2026;
  const points = pointsAn * annees;
  const compl = points * AA.valeurServicePoint;
  const total = base + compl;
  return { base, pointsAn, points, compl, total, taux: (total / salaire) * 100 };
}

export default function GuideNonCadres() {
  const ex = exemple(C.salaireExemple);
  const exPrime = exemple(C.salaireExemple + C.primeExempleAnnuelle);
  const grille = C.salairesGrille.map((s) => [s, exemple(s)]);
  const plancherPer = (PER_PLAFOND.tauxPlancherPass / 100) * PER_PLAFOND.pass2025;

  const r1 = `Vous touchez deux pensions obligatoires : la retraite de base du régime général, versée par l'Assurance retraite, et la complémentaire Agirc-Arrco, calculée en points. Les règles sont les mêmes que pour un cadre. Seuls vos salaires et la durée de votre carrière font varier la part de chacune dans le total.`;
  const r2 = `L'Assurance retraite prend la moyenne de vos ${EP.nombreMeilleuresAnnees} meilleures années, plafonnées au PASS, et la multiplie par un taux de ${pct(AA.tauxPleinRetraiteDeBase)} au maximum. Elle applique ensuite le rapport entre vos trimestres validés et les ${EP.dureeReferenceTrimestres} requis pour les générations concernées. S'il vous manque des trimestres, une décote peut s'ajouter.`;
  const r3 = `Votre salaire brut est multiplié par un taux de ${nf(AA.tauxCalculPointsT1, 1)} % sur la tranche 1, puis divisé par le prix d'achat du point, ${nf(AA.valeurAchatPoint2026, 4)} € en 2026 : c'est le nombre de points de l'année. À la retraite, chaque point accumulé rapporte ${nf(AA.valeurServicePoint, 4)} € par an, valeur en vigueur depuis le 1er novembre 2026.`;
  const r4 = `Environ ${nf(ex.taux)} % du salaire brut dans notre exemple, pour une carrière complète à salaire constant et avant prélèvements sociaux. Ce pourcentage reste le même dans tout le tableau, car ces salaires sont sous le plafond de la sécurité sociale. Des trimestres manquants ou une hausse de salaire tardive le font baisser.`;
  const r5 = `Oui pour les points, moins pour la retraite de base. Une prime soumise à cotisations augmente vos points Agirc-Arrco de l'année. Côté base, elle ne compte que jusqu'au plafond (${euros(AA.pass2026)} en 2026) et seulement si l'année figure parmi vos ${EP.nombreMeilleuresAnnees} meilleures. Une prime unique change donc peu de chose sur une carrière.`;
  const r6 = `Trois possibilités s'ajoutent à la pension : l'épargne salariale si votre entreprise en propose une, le PER individuel, dont les versements se déduisent dans la limite d'un plafond, et le rachat de trimestres sous conditions. Commencez par l'épargne salariale s'il y a un abondement : c'est la seule où l'employeur paie une part.`;

  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="Combien vous toucherez pour 24 000, 30 000 ou 36 000 € de salaire brut, comment ce montant se calcule, et ce qui peut encore le changer avant le départ."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            avec une carrière complète et un salaire inférieur au plafond de la sécurité sociale, un non-cadre peut attendre une pension brute d'environ {nf(ex.taux)} % de son salaire de carrière, d'après notre exemple. La retraite de base en apporte jusqu'à {pct(AA.tauxPleinRetraiteDeBase)} du salaire annuel moyen. Le reste vient des points Agirc-Arrco, qui valent {nf(AA.valeurServicePoint, 4)} € chacun depuis le 1er novembre 2026. Des trimestres manquants font baisser ce total.
          </EnBref>
          <Sommaire
            items={[
              ["composition", "Deux pensions obligatoires"],
              ["base", "Comment est calculée la pension de base ?"],
              ["points", "Vos points Agirc-Arrco"],
              ["taux", "Combien toucherez-vous par rapport à votre salaire ?"],
              ["primes", "Les primes comptent-elles ?"],
              ["marges", "Ce que vous pouvez faire avant le départ"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Salarié non-cadre">
            salarié du privé qui n'est pas classé cadre par sa convention collective. Il dépend, comme les cadres, du régime général et de l'Agirc-Arrco, régime complémentaire commun à tous depuis le 1er janvier 2019.
          </Definition>

          <h2 id="composition">Deux pensions obligatoires</h2>
          <Reponse>{r1}</Reponse>
          <p>
            Tant que votre salaire reste sous le plafond annuel de la sécurité sociale ({euros(AA.pass2026)} en 2026), il compte en entier pour la retraite de base, qui pèse alors nettement plus que la complémentaire. C'est l'inverse d'un cadre bien payé, dont une partie du salaire dépasse le plafond et n'ouvre pas de droits à la base : la comparaison est dans <LienSal slug="cadres-retraite-agirc-arrco-epargne">la retraite d'un cadre</LienSal>. Pour le fonctionnement des deux régimes, voyez <LienSal slug="regime-general-agirc-arrco-salaries">régime général et Agirc-Arrco</LienSal>.
          </p>

          <h2 id="base">Comment est calculée la pension de base ?</h2>
          <Reponse>{r2}</Reponse>
          <ul>
            <li>
              <strong>Salaire annuel moyen :</strong> moyenne des {EP.nombreMeilleuresAnnees} meilleures années de salaire soumis à cotisations, chaque année étant plafonnée au PASS.
            </li>
            <li>
              <strong>Trimestres :</strong> vous en validez un dès que vous avez gagné l'équivalent de {EP.heuresSmicParTrimestre} heures de Smic, avec un maximum de {EP.trimestresMaxParAn} par an.
            </li>
            <li>
              <strong>Décote :</strong> {nf(RG.decoteParTrimestre, 2)} point par trimestre manquant, dans la limite de {RG.decotePlafondTrimestres} trimestres ; le taux plein est acquis automatiquement à {RG.ageTauxPleinAutomatique} ans.
            </li>
          </ul>
          <p>
            Les {EP.dureeReferenceTrimestres} trimestres valent pour les générations concernées. La durée varie avec l'année de naissance, et la suspension partielle de la réforme de 2023 peut modifier l'âge ou la durée qui s'appliquent à vous. La fiche Service-public et votre relevé Info-retraite donnent le chiffre exact pour votre date de naissance. Les règles par génération sont dans <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">âge de départ, trimestres et durée d'assurance</Link>, et l'effet d'un départ plus tôt ou plus tard dans <Link to="/guide/surcote-decote-retraite">surcote et décote</Link>.
          </p>

          <h2 id="points">Vos points Agirc-Arrco</h2>
          <Reponse>{r3}</Reponse>
          <p>
            Sous le plafond, tout votre salaire est en tranche 1. La cotisation y est de {nf(AA.tauxCotisationT1.global, 2)} % au total : {nf(AA.tauxCotisationT1.salariale, 2)} % pour vous, {nf(AA.tauxCotisationT1.patronale, 2)} % pour l'employeur. S'y ajoutent des contributions d'équilibre qui ne donnent pas de points. Ces taux peuvent changer d'une année à l'autre. Si votre salaire passe au-dessus du plafond, la tranche 2 s'applique à la partie qui dépasse : voyez <Link to="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">le calcul de la complémentaire des cadres</Link>, valable aussi pour vous.
          </p>

          <h2 id="taux">Combien toucherez-vous par rapport à votre salaire ?</h2>
          <Reponse>{r4}</Reponse>
          <p>
            Prenons {euros(C.salaireExemple)} brut par an, en euros de 2026, pendant {C.anneesCarriereExemple} ans ({EP.dureeReferenceTrimestres} trimestres), avec les paramètres 2026 inchangés, sans revalorisation ni majoration. La retraite de base donne environ {euros(ex.base)} par an. Les points s'accumulent au rythme de {nf(ex.pointsAn, 1)} par an, soit {nf(ex.points)} au total et environ {euros(ex.compl)} par an de complémentaire. On arrive à {euros(ex.total)} brut par an, avant CSG, CRDS et impôt.
          </p>
          <Tableau
            colonnes={["Salaire brut annuel", "Pension de base", "Complémentaire Agirc-Arrco", "Total brut annuel", "Rapporté au salaire"]}
            lignes={grille.map(([s, e]) => [euros(s), euros(e.base), euros(e.compl), euros(e.total), `${nf(e.taux)} %`])}
            legende={`Exemples illustratifs, ${C.anneesCarriereExemple} ans de carrière à salaire constant, paramètres 2026 figés (${C.maj}). Ce ne sont pas des projections.`}
          />
          <p>
            Votre salaire n'a sans doute pas été constant. Pour un chiffre plus proche de vous, entrez vos données dans le <LienSal slug="simulateur-retraite-salarie">simulateur de l'écart de retraite d'un salarié</LienSal> ou suivez <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">la méthode d'estimation de sa pension</Link>. Les <LienSal slug="pension-moyenne-taux-remplacement-salaries">pensions moyennes officielles</LienSal> permettent ensuite de comparer.
          </p>

          <h2 id="primes">Les primes comptent-elles ?</h2>
          <Reponse>{r5}</Reponse>
          <p>
            Ajoutons {euros(C.primeExempleAnnuelle)} de prime chaque année aux {euros(C.salaireExemple)} de l'exemple, pendant {C.anneesCarriereExemple} ans. Les points passent de {nf(ex.points)} à {nf(exPrime.points)} et la pension brute de {euros(ex.total)} à {euros(exPrime.total)}, soit {euros(exPrime.total - ex.total)} de plus par an. Reçue une seule fois, la même prime aurait un effet bien plus faible.
          </p>
          <p>
            Ce qui pèse vraiment, ce sont les trimestres validés, le niveau de vos meilleures années et l'âge auquel vous partez. Temps partiel, chômage, arrêt maladie : chacun a ses propres effets sur les trimestres et sur les points.
          </p>

          <h2 id="marges">Ce que vous pouvez faire avant le départ</h2>
          <Reponse>{r6}</Reponse>
          <ul>
            <li>
              <strong>Épargne salariale :</strong> un PEE ou un PER collectif, si l'entreprise en propose un. L'argent du PEE est en principe bloqué {ES.delaiBlocagePeeAnnees} ans, sauf cas de déblocage, et les gains supportent {nf(ES.psGainsPct, 1)} % de prélèvements sociaux au taux de droit commun. Plafonds et abondement sont dans le guide <LienSal slug="per-collectif-epargne-salariale-retraite">PER collectif et épargne salariale</LienSal>.
            </li>
            <li>
              <strong>PER individuel :</strong> vos versements se déduisent du revenu imposable dans la limite d'un plafond, d'au moins {euros(plancherPer)} pour 2026 ({PER_PLAFOND.tauxPlancherPass} % du PASS de l'année précédente, 2025). L'économie suit votre tranche d'imposition : faible à 11 %, elle ne compense pas toujours le blocage jusqu'à la retraite et l'impôt à la sortie. Voir <Link to="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</Link>
            </li>
            <li>
              <strong>Rachat de trimestres :</strong> possible pour les années d'études ou les années incomplètes, dans la limite de {RG.rachatTrimestresPlafond} trimestres (versement pour la retraite) et de {RT.trimestresMaxParAnneeCivile} trimestres par année civile, à partir de {RT.ageMinEtudesEtIncompletes} ans et avant {RT.ageMaxRachat} ans. Le prix dépend de votre âge et de votre revenu. Les conditions sont dans <LienSal slug="rachat-trimestres-annees-etudes-salaries">rachat de trimestres et d'années d'études</LienSal>, les tarifs dans <Link to="/guide/combien-coute-rachat-trimestres-retraite">le coût d'un rachat</Link>.
            </li>
          </ul>
          <p>
            Le <LienSal slug="calendrier-preparation-retraite-salarie">calendrier par âge</LienSal> indique à quel moment regarder chacune de ces possibilités. Votre relevé de carrière et, à l'approche du départ, l'estimation indicative globale sont sur le site officiel <a href="https://www.info-retraite.fr" target="_blank" rel="noopener noreferrer">info-retraite.fr</a>.
          </p>

          
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Assurance retraite : la retraite du régime général", url: "https://www.lassuranceretraite.fr" },
              { label: "Agirc-Arrco : points, valeur d'achat et de service", url: "https://www.agirc-arrco.fr" },
              { label: "info-retraite.fr : relevé de carrière et estimation indicative globale", url: "https://www.info-retraite.fr" },
              { label: "Service-public.gouv.fr, fiche F32743 : rachat de trimestres", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F32743" },
              { label: "Service-public.gouv.fr, fiche F31622 : déblocage de l'épargne salariale", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31622" },
            ]}
            consultees="décembre 2026"
          />
          <LiensSal
            slugs={[
              "regime-general-agirc-arrco-salaries",
              "pension-moyenne-taux-remplacement-salaries",
              "per-collectif-epargne-salariale-retraite",
              "rachat-trimestres-annees-etudes-salaries",
              "calendrier-preparation-retraite-salarie",
              "simulateur-retraite-salarie",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension de retraite"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Combien toucherez-vous à la retraite ? Venez avec votre relevé de carrière." />
    </>
  );
}
