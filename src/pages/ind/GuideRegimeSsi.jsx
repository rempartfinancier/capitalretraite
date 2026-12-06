import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { IND_S07 as C } from "../../components/hypotheses-ind.js";
import meta from "./GuideRegimeSsi.meta.js";

const eur3 = (n) => n.toLocaleString("fr-FR", { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const dec = (n) => n.toLocaleString("fr-FR");

export default function GuideRegimeSsi() {
  return (
    <>
      <EnTeteInd
        h1={meta.h1 || meta.title}
        sub="Qui collecte les cotisations, qui calcule et paie la pension, comment fonctionnent la base et la complémentaire : le point avec des fiches officielles datées."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Depuis {C.anneeIntegrationRegimeGeneral}, les indépendants sont intégrés au régime général : l'Urssaf collecte les cotisations et l'Assurance retraite pilote la retraite de base et la complémentaire (RCI, en points). Les anciens noms (RSI, SSI) subsistent dans de nombreuses pages web, parfois périmées. Sources : Assurance retraite (2 novembre 2026) et Service-public (2026).
          </EnBref>
          <Sommaire
            items={[
              ["qui", "Qui gère la retraite des indépendants aujourd'hui ?"],
              ["rsi-ssi", "RSI, SSI, Urssaf, Assurance retraite : comment s'y retrouver ?"],
              ["base", "Comment se calcule la pension de base ?"],
              ["rci", "Comment fonctionne la retraite complémentaire RCI ?"],
              ["age", "À quel âge partir et avec combien de trimestres ?"],
              ["assiette", "Que change la réforme de l'assiette 2026 ?"],
              ["limites", "Pourquoi cette retraite ne suffit pas toujours ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Régime des indépendants">
            Ensemble des règles de retraite applicables aux artisans et commerçants : une retraite de base calculée en trimestres et en revenu annuel moyen, et une retraite complémentaire (RCI) calculée en points, gérées par l'Assurance retraite dans le cadre du régime général.
          </Definition>

          <h2 id="qui">Qui gère la retraite des indépendants aujourd'hui ?</h2>
          <Reponse>
            Depuis {C.anneeIntegrationRegimeGeneral}, les indépendants sont intégrés au régime général. L'Assurance retraite est l'interlocuteur principal pour la retraite de base et la retraite complémentaire, tandis que les cotisations sont réglées à l'Urssaf. Les pages qui parlent encore du RSI comme d'un régime autonome sont anciennes.
          </Reponse>
          <p>
            Cette répartition est la principale source de confusion dans les résultats de recherche, où coexistent des pages de dates très différentes. Les fiches officielles datées ci-dessous font foi ; en cas de doute, la date de vérification de la page est le premier indice à regarder.
          </p>
          <Tableau
            legende="Qui fait quoi pour la retraite des artisans et commerçants (fiches officielles consultées le 6 décembre 2026)"
            colonnes={["Étape", "Organisme", "Source datée"]}
            lignes={[
              ["Paiement des cotisations", "Urssaf", "Service-public F33535, vérifiée le 13 mai 2026"],
              ["Calcul et versement de la retraite de base", "Assurance retraite", "Assurance retraite, mise à jour le 2 novembre 2026"],
              ["Calcul et versement de la complémentaire (RCI)", "Assurance retraite", "Assurance retraite, mise à jour le 2 novembre 2026"],
            ]}
          />

          <h2 id="rsi-ssi">RSI, SSI, Urssaf, Assurance retraite : comment s'y retrouver ?</h2>
          <Reponse>
            Le RSI, né en 2006 de la fusion de deux régimes d'artisans et de commerçants, a été remplacé par l'intégration au régime général. « SSI » (Sécurité sociale des indépendants) désigne l'ancien dispositif et reste cité dans certaines fiches officielles. Aujourd'hui, retenez deux acteurs : l'Urssaf pour les cotisations, l'Assurance retraite pour les pensions.
          </Reponse>
          <p>
            Historiquement, les commerçants et les artisans avaient chacun un régime complémentaire (NRCO et RCO), réunis en un seul régime, le RCI, au 1er janvier {C.anneeCreationRci}. Les professions libérales réglementées ont leurs propres caisses (voir notre <Link to="/professions-liberales">espace professions libérales</Link>). Les dirigeants assimilés salariés (président de SASU ou de SAS) et les conjoints collaborateurs relèvent de règles spécifiques traitées dans d'autres pages, comme la <LienInd slug="protection-conjoint-independant" /> pour le décès.
          </p>
          <p>
            L'ensemble des sujets propres aux professionnels non salariés est regroupé dans le hub <Link to="/independants">retraite des indépendants</Link>. Pour une approche par statut : <LienInd slug="artisans-retraite-ssi" />, <LienInd slug="commercants-retraite-ssi" /> et <LienInd slug="micro-entrepreneurs-retraite" />.
          </p>

          <h2 id="base">Comment se calcule la pension de base ?</h2>
          <Reponse>
            Pour les droits acquis depuis 1973, la pension de base est égale au revenu annuel moyen, multiplié par le taux de retraite ({C.tauxPleinPct} % au taux plein), multiplié par le rapport entre les trimestres validés et la durée de référence. Le revenu annuel moyen est calculé sur les {C.meilleuresAnnees} meilleures années pour les assurés nés à partir de 1953.
          </Reponse>
          <p>
            Le revenu annuel moyen est pris dans la limite du plafond annuel de la Sécurité sociale. Une décote de {dec(C.decotePctParTrimestre)} % par trimestre manquant s'applique (jusqu'à {C.decoteMaxTrimestres} trimestres) si le taux plein n'est pas atteint, et une surcote de {dec(C.surcotePctParTrimestre)} % par trimestre supplémentaire peut s'ajouter (Service-public, fiche F33535, vérifiée le 13 mai 2026). On ne peut valider plus de {C.trimestresMaxParAn} trimestres par année civile : un trimestre dépend du montant de la cotisation versée, pas de la durée réelle d'activité.
          </p>
          <p>
            Pour situer l'ordre de grandeur des pensions, voir <LienInd slug="pension-moyenne-taux-remplacement-independants" /> et notre guide <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">pour estimer sa pension</Link>.
          </p>

          <h2 id="rci">Comment fonctionne la retraite complémentaire RCI ?</h2>
          <Reponse>
            Le régime complémentaire des indépendants (RCI) fonctionne en points : chaque cotisation en acquiert. La pension complémentaire est égale au nombre de points multiplié par la valeur de service du point, fixée à {eur3(C.valeurServicePointRci2026)} € par point et par an au 1er janvier 2026. Cette valeur est révisée en principe chaque année.
          </Reponse>
          <p>
            La complémentaire est versée en totalité si la retraite de base est à taux plein ; elle est réduite par des coefficients d'abattement si la base est à taux minoré. La valeur citée est celle de la fiche Service-public F33535 (circulaire Cnav 2025/31 du 22 décembre 2025) : elle change d'une année à l'autre, selon la nature et la date d'acquisition des points. Cette page ne reprend ni la valeur d'achat du point, ni le minimum de pension, ni les seuils des tranches de cotisation : ils sont indiqués par l'Assurance retraite et l'Urssaf et sont révisés chaque année (la fiche F33535 et la fiche F23890 de Service-public donnent d'ailleurs des seuils de tranche différents selon leur date, d'où cette prudence).
          </p>

          <h2 id="age">À quel âge partir et avec combien de trimestres ?</h2>
          <Reponse>
            L'âge légal est de {C.ageLegal} ans pour les personnes nées à partir du 1er janvier 1969, avec une transition pour les générations 1963 à 1968. Le taux plein est acquis à {C.ageTauxPleinAuto} ans quel que soit le nombre de trimestres, ou plus tôt avec {C.dureeRequise} trimestres pour les générations nées à partir de 1966.
          </Reponse>
          <Tableau
            legende="Âge légal et durée requise selon l'année de naissance (Service-public, fiche F33535, vérifiée le 13 mai 2026)"
            colonnes={["Année de naissance", "Âge légal", "Durée d'assurance requise"]}
            lignes={[
              ["1963", "62 ans 9 mois", "170 trimestres"],
              ["1964", "62 ans 9 mois", "170 trimestres"],
              ["1965 (du 1er avril au 31 décembre)", "63 ans", "171 trimestres"],
              ["1966", "63 ans 3 mois", `${C.dureeRequise} trimestres`],
              ["1967", "63 ans 6 mois", `${C.dureeRequise} trimestres`],
              ["1968", "63 ans 9 mois", `${C.dureeRequise} trimestres`],
              ["1969 et après", `${C.ageLegal} ans`, `${C.dureeRequise} trimestres`],
            ]}
          />
          <p>
            Pour les trimestres manquants, voir <LienInd slug="rachat-trimestres-independants" /> et le guide <Link to="/guide/combien-coute-rachat-trimestres-retraite">sur le coût du rachat</Link>.
          </p>

          <h2 id="assiette">Que change la réforme de l'assiette 2026 ?</h2>
          <Reponse>
            À partir d'avril 2026, la base de calcul des cotisations des artisans et commerçants est le revenu professionnel diminué de certaines charges, auquel l'Urssaf applique un abattement forfaitaire de {C.abattementAssiettePct} %. Elle vise les revenus 2025 déclarés en 2026. L'effet sur les droits à retraite varie selon la situation de chacun.
          </Reponse>
          <p>
            Cette règle concerne les cotisations définitives 2025 et les cotisations 2026 et suivantes (Service-public, fiche F23890, vérifiée le 8 octobre 2026). Pour le détail, se reporter à la page dédiée de l'Urssaf et aux circulaires de l'Assurance retraite.
          </p>

          <h2 id="limites">Pourquoi cette retraite ne suffit pas toujours ?</h2>
          <Reponse>
            La pension d'un indépendant dépend de son revenu professionnel passé et de ses cotisations, avec un plafond lié au plafond de la Sécurité sociale pour la base. Selon la situation, elle peut représenter une part limitée du dernier revenu. Une épargne complémentaire éventuelle comporte ses propres risques, frais et conditions de sortie, à examiner au cas par cas.
          </Reponse>
          <p>
            Un ordre de grandeur utile : selon l'INSEE, la pension moyenne de droit direct des anciens artisans et commerçants était d'environ 1 230 € brut par mois fin 2020, contre environ 1 540 € pour l'ensemble des retraités (données anciennes, à actualiser ; voir la page sur la pension moyenne). Ce niveau explique que beaucoup d'indépendants s'interrogent sur un complément. Selon la situation, certains indépendants complètent leur retraite par un PER ou d'autres enveloppes ; chaque solution a ses contreparties (blocage, fiscalité de sortie, frais, risque de perte en capital selon les supports). Voir notre comparatif <LienInd slug="comparatif-statuts-retraite-independants" /> et le <Link to="/simulateur-retraite">simulateur retraite</Link> pour un ordre de grandeur illustratif.
          </p>

          <ARetenir
            points={[
              "Urssaf pour les cotisations, Assurance retraite pour les pensions de base et complémentaire : le RSI n'existe plus comme régime autonome.",
              "La base se calcule en trimestres et en revenu annuel moyen ; la complémentaire RCI, en points multipliés par une valeur de service annuelle.",
              "Les chiffres changent chaque année : vérifier la date de la page consultée avant de s'y fier.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Assurance retraite — Travailleurs indépendants : la retraite complémentaire (mise à jour le 2 novembre 2026)", url: "https://www.lassuranceretraite.fr/portail-info/hors-menu/actualites-nationales/actif/2026/travailleurs-independants-la-r-2.html" },
              { label: "Assurance retraite — Retraite complémentaire des travailleurs indépendants", url: "https://www.lassuranceretraite.fr/portail-info/hors-menu/annexe/travailleurs-independants/retraite-complementaire.html" },
              { label: "Service-public — Régime de retraite de l'entrepreneur individuel (fiche F33535, vérifiée le 13 mai 2026)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F33535" },
              { label: "Service-public — Protection sociale du commerçant et de l'artisan (fiche F23890, vérifiée le 8 octobre 2026)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F23890" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={["pension-moyenne-taux-remplacement-independants", "artisans-retraite-ssi", "commercants-retraite-ssi", "micro-entrepreneurs-retraite", "rachat-trimestres-independants", "comparatif-statuts-retraite-independants"]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension"],
              ["/guide/combien-coute-rachat-trimestres-retraite", "Le coût du rachat de trimestres"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite d'indépendant." />
    </>
  );
}
