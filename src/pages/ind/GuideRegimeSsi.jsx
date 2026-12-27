import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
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
        sub="RSI, SSI, Urssaf, Assurance retraite : à qui payez-vous, qui vous paiera, et comment se calculent vos deux pensions."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Vous payez vos cotisations à l'Urssaf, et c'est l'Assurance retraite qui calcule et verse vos deux pensions, la base et la complémentaire (RCI, en points). Ce partage date de {C.anneeIntegrationRegimeGeneral}, quand les indépendants ont été intégrés au régime général. RSI et SSI sont d'anciens noms, encore présents sur beaucoup de pages (Assurance retraite, 2 novembre 2026 ; Service-public, 2026).
          </EnBref>
          <Sommaire
            items={[
              ["qui", "À qui s'adresser aujourd'hui"],
              ["rsi-ssi", "RSI, SSI, RCI : d'où viennent ces sigles"],
              ["base", "La pension de base"],
              ["rci", "La complémentaire RCI et ses points"],
              ["age", "Âge légal et trimestres par année de naissance"],
              ["assiette", "La nouvelle assiette de cotisations depuis avril 2026"],
              ["limites", "Ce que ces pensions représentent"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Régime des indépendants">
            Les règles de retraite des artisans et des commerçants, gérées par l'Assurance retraite au sein du régime général. Elles comprennent une retraite de base, calculée en trimestres et en revenu annuel moyen, et une retraite complémentaire (RCI), calculée en points.
          </Definition>

          <h2 id="qui">À qui s'adresser aujourd'hui</h2>
          <Reponse>
            Une question sur vos cotisations : l'Urssaf. Une question sur vos trimestres, vos points ou votre pension : l'Assurance retraite, pour la base comme pour la complémentaire. Il en est ainsi depuis {C.anneeIntegrationRegimeGeneral}, et une page qui présente encore le RSI comme un régime autonome n'est plus à jour.
          </Reponse>
          <p>
            Les moteurs de recherche mélangent des pages de toutes les époques. Avant de vous fier à l'une d'elles, regardez sa date de vérification. Nous avons indiqué celle de chaque fiche officielle dans le tableau.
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

          <h2 id="rsi-ssi">RSI, SSI, RCI : d'où viennent ces sigles</h2>
          <Reponse>
            Le RSI est né en 2006 de la fusion de deux régimes, celui des artisans et celui des commerçants, puis a disparu avec l'intégration au régime général. « SSI », pour Sécurité sociale des indépendants, désigne lui aussi un ancien dispositif ; le nom figure encore dans certaines fiches officielles, sans correspondre à un régime autonome.
          </Reponse>
          <p>
            Le RCI, lui, existe toujours. Il réunit depuis le 1er janvier {C.anneeCreationRci} les anciens régimes complémentaires des commerçants (NRCO) et des artisans (RCO).
            </p>
            <p>
              Tous les non-salariés n'en dépendent pas. Les professions libérales réglementées ont leurs propres caisses (voir notre <Link to="/professions-liberales">espace professions libérales</Link>), et les présidents de SASU ou de SAS sont assimilés salariés. Le conjoint collaborateur suit aussi des règles à part. En cas de décès, voyez la page <LienInd slug="protection-conjoint-independant" />.
          </p>
          <p>
            Vous trouverez les règles de votre métier dans <LienInd slug="artisans-retraite-ssi" />, <LienInd slug="commercants-retraite-ssi" /> ou <LienInd slug="micro-entrepreneurs-retraite" />, et tous nos guides sur la page <Link to="/independants">retraite des indépendants</Link>.
          </p>

          <h2 id="base">La pension de base</h2>
          <Reponse>
            Elle se calcule en multipliant trois éléments, pour les droits acquis depuis 1973 : votre revenu annuel moyen, le taux de retraite ({C.tauxPleinPct} % au taux plein) et la part des trimestres validés dans la durée de référence. Si vous êtes né à partir de 1953, le revenu moyen porte sur vos {C.meilleuresAnnees} meilleures années.
          </Reponse>
          <p>
            Le revenu de chaque année est retenu dans la limite du plafond annuel de la Sécurité sociale. Sans le taux plein, chaque trimestre manquant coûte une décote de {dec(C.decotePctParTrimestre)} %, jusqu'à {C.decoteMaxTrimestres} trimestres. À l'inverse, chaque trimestre supplémentaire peut rapporter une surcote de {dec(C.surcotePctParTrimestre)} %. Vous ne pouvez pas valider plus de {C.trimestresMaxParAn} trimestres par année civile, et c'est la cotisation versée qui les valide, quelle que soit la durée réelle d'activité (Service-public, fiche F33535, vérifiée le 13 mai 2026).
          </p>
          <p>
            Pour passer de la formule à un montant, voir <LienInd slug="pension-moyenne-taux-remplacement-independants" /> et notre guide <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">pour estimer sa pension</Link>.
          </p>

          <h2 id="rci">La complémentaire RCI et ses points</h2>
          <Reponse>
            Chaque cotisation au RCI achète des points, qui s'accumulent toute la carrière. À la retraite, votre pension complémentaire annuelle est égale au nombre de points multiplié par la valeur de service, soit {eur3(C.valeurServicePointRci2026)} € par point au 1er janvier 2026. Cette valeur est en principe révisée tous les ans.
          </Reponse>
          <p>
            Si votre retraite de base est à taux plein, le RCI est versé en entier. Sinon, des coefficients d'abattement le réduisent. La valeur du point citée vient de la fiche Service-public F33535 (circulaire Cnav 2025/31 du 22 décembre 2025) ; elle varie d'une année à l'autre, et selon la nature et la date d'acquisition des points.
            </p>
            <p>
              Nous ne donnons ici ni la valeur d'achat du point, ni le minimum de pension, ni les seuils des tranches de cotisation. Les fiches F33535 et F23890 de Service-public affichent des seuils de tranche différents selon leur date : prenez ceux de l'année en cours auprès de l'Assurance retraite et de l'Urssaf.
          </p>

          <h2 id="age">Âge légal et trimestres par année de naissance</h2>
          <Reponse>
            Si vous êtes né à partir du 1er janvier 1969, l'âge légal est de {C.ageLegal} ans. Il augmente par paliers pour les générations 1963 à 1968. Le taux plein demande {C.dureeRequise} trimestres à partir de la génération 1966, ou d'attendre {C.ageTauxPleinAuto} ans : à cet âge, il est acquis quel que soit le nombre de trimestres.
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
            S'il vous manque des trimestres, le rachat est une possibilité : conditions dans <LienInd slug="rachat-trimestres-independants" />, prix dans le guide <Link to="/guide/combien-coute-rachat-trimestres-retraite">sur le coût du rachat</Link>.
          </p>

          <h2 id="assiette">La nouvelle assiette de cotisations depuis avril 2026</h2>
          <Reponse>
            L'Urssaf calcule désormais les cotisations des artisans et commerçants sur le revenu professionnel diminué de certaines charges, puis réduit d'un abattement forfaitaire de {C.abattementAssiettePct} %. La règle s'applique à partir d'avril 2026, aux revenus 2025 déclarés en 2026. Son effet sur vos droits à la retraite varie d'un indépendant à l'autre.
          </Reponse>
          <p>
            Sont concernées les cotisations définitives 2025, puis celles de 2026 et des années suivantes (Service-public, fiche F23890, vérifiée le 8 octobre 2026). La page dédiée de l'Urssaf et les circulaires de l'Assurance retraite donnent le détail du calcul.
          </p>

          <h2 id="limites">Ce que ces pensions représentent</h2>
          <Reponse>
            Fin 2020, les anciens artisans et commerçants touchaient en moyenne environ 1 230 € brut par mois en droit direct, contre environ 1 540 € pour l'ensemble des retraités (INSEE). La base est plafonnée et suit vos cotisations : avec des revenus élevés ou peu cotisés, l'écart avec votre dernier revenu peut être important.
          </Reponse>
          <p>
            Ces données sont anciennes ; la page sur la pension moyenne fait le point sur les chiffres disponibles. Pour compléter, un PER, une assurance-vie ou un autre placement sont possibles, avec leurs contreparties : argent bloqué, impôt à la sortie, frais, perte en capital selon les supports. Le <Link to="/simulateur-retraite">simulateur retraite</Link> donne une idée de la somme à prévoir, et notre comparatif <LienInd slug="comparatif-statuts-retraite-independants" /> montre ce que chaque statut rapporte en droits.
          </p>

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
