import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Link } from "react-router-dom";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { PER_PLAFOND, euros, pct } from "../../components/hypotheses.js";
import { PL_S11 } from "../../components/hypotheses-pl.js";
import { IND_S01 as C } from "../../components/hypotheses-ind.js";
import meta from "./GuideArtisans.meta.js";

const dec = (n, d = 2) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const eur2 = (n) => `${dec(n, 3).replace(/0$/, "")} €`;

// Exemple illustratif : revenu constant, aucune revalorisation, carrière complète (hypothèses affichées dans la page).
const REVENU = 35000;
const cotisBase = REVENU * (C.tauxBase / 100);
const cotisRci = REVENU * (C.tauxRci1 / 100);
const pointsAn = cotisRci / C.valeurAchatPointRci;
const rciAnnuel = pointsAn * 40 * C.valeurServicePointRci;
const baseAnnuel = REVENU * (C.tauxPleinPct / 100);
const totalMensuel = (rciAnnuel + baseAnnuel) / 12;

export default function GuideArtisans() {
  return (
    <>
      <EnTeteInd
        h1={meta.h1 || meta.title}
        sub="Un artisan cotise à deux étages obligatoires, base et complémentaire, avec des règles de trimestres et d'âge propres. Voici les repères 2026 et les leviers pour compléter sa pension."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            L'artisan relève du régime des indépendants, intégré au régime général depuis 2020 et géré par l'Assurance retraite. En 2026, il cotise {pct(C.tauxBase)} (base) et {pct(C.tauxRci1)} (complémentaire RCI) sur ses revenus. Le taux plein est de {C.tauxPleinPct} % du revenu moyen des {C.meilleuresAnnees} meilleures années plafonné à {euros(C.pass2026)}. L'épargne personnelle peut compléter une pension qui représente souvent une part limitée du revenu d'activité (sources officielles, décembre 2026).
          </EnBref>
          <Sommaire
            items={[
              ["regime", "Quel est le régime de retraite d'un artisan ?"],
              ["cotisations", "Combien cotise un artisan en 2026 ?"],
              ["trimestres", "Comment valider ses trimestres ?"],
              ["age", "À quel âge partir ?"],
              ["pension", "Comment la pension est-elle calculée ?"],
              ["ordre", "Quel ordre de grandeur de pension ?"],
              ["epargne", "Comment compléter sa retraite ?"],
              ["cumul", "Peut-on travailler après la retraite ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Artisan (retraite)">
            Travailleur indépendant exerçant une activité artisanale, affilié au régime de retraite des indépendants (base et complémentaire RCI) géré par l'Assurance retraite, et non à une caisse de professions libérales.
          </Definition>

          <h2 id="regime">Quel est le régime de retraite d'un artisan ?</h2>
          <Reponse>
            L'artisan relève du régime de retraite des indépendants, intégré au régime général depuis 2020. L'Assurance retraite gère sa retraite de base et sa retraite complémentaire (RCI) ; l'Urssaf collecte les cotisations. Il ne dépend pas de la Cipav, réservée à certaines professions libérales. Les mentions du RSI ou de la SSI se rencontrent encore sur des pages anciennes.
          </Reponse>
          <p>
            L'artisan est un travailleur non salarié (TNS) : ses droits sont différents de ceux d'un dirigeant assimilé salarié, comme le président d'une SASU. Le détail commun à tous les indépendants est traité dans <LienInd slug="regime-ssi-base-complementaire-independants" />, et la comparaison entre statuts dans <LienInd slug="comparatif-statuts-retraite-independants" />. Un artisan sous le régime de la micro-entreprise suit des règles de cotisation et de validation particulières, présentées dans <LienInd slug="micro-entrepreneurs-retraite" />.
          </p>

          <h2 id="cotisations">Combien cotise un artisan pour sa retraite en 2026 ?</h2>
          <Reponse>
            En 2026, l'artisan cotise {pct(C.tauxBase)} de son revenu jusqu'à {euros(C.pass2026)} pour la retraite de base, puis {pct(C.tauxBaseAuDela)} au-delà. La retraite complémentaire RCI est cotisée {pct(C.tauxRci1)} jusqu'à {euros(C.plafondRci1)}, puis {pct(C.tauxRci2)} jusqu'à {euros(C.plafondRci2)}. Une cotisation minimale de {euros(C.cotisationMinimaleBase)} s'applique à la base.
          </Reponse>
          <Tableau
            legende="Cotisations retraite d'un artisan, barème 2026 (Service-public.gouv.fr, fiche F33841)"
            colonnes={["Régime", "Tranche de revenu", "Taux 2026"]}
            lignes={[
              ["Retraite de base", `jusqu'à ${euros(C.pass2026)} (1 PASS)`, pct(C.tauxBase)],
              ["Retraite de base", `au-delà de ${euros(C.pass2026)}`, pct(C.tauxBaseAuDela)],
              ["Complémentaire RCI", `jusqu'à ${euros(C.plafondRci1)}`, pct(C.tauxRci1)],
              ["Complémentaire RCI", `de ${euros(C.plafondRci1)} à ${euros(C.plafondRci2)} (4 PASS)`, pct(C.tauxRci2)],
            ]}
          />
          <p>
            Ces taux s'appliquent au revenu d'activité de l'artisan. Les barèmes sont révisés chaque année : d'anciennes pages affichent d'autres taux, valables pour 2025 ou avant. Les taux ci-dessus sont ceux de Service-public (fiche F33841) ; recoupez-les sur la page Urssaf des taux et barèmes, ou sur votre appel de cotisations, avant tout calcul. L'artisan en micro-entreprise cotise, lui, un pourcentage de son chiffre d'affaires ({pct(C.microServicesArtisanalTaux)} pour les prestations de services artisanales, {pct(C.microVenteTaux)} pour la vente de marchandises en 2026), cotisation qui ne se calcule donc pas comme ci-dessus.
          </p>

          <h2 id="trimestres">Comment un artisan valide-t-il ses trimestres ?</h2>
          <Reponse>
            Un trimestre est validé pour 150 heures de Smic de revenu cotisé, soit {euros(C.revenuTrimestre)} en 2026 (Smic horaire de {eur2(C.smicHoraire2026)}). Il faut {euros(C.revenuQuatreTrimestres)} de revenu cotisé pour valider quatre trimestres sur l'année, maximum possible. En dessous, le nombre de trimestres est proportionnel au revenu cotisé.
          </Reponse>
          <p>
            Un revenu faible ou un déficit peut donc réduire le nombre de trimestres validés dans l'année. Des trimestres peuvent parfois être rachetés (études supérieures, années incomplètes) : les conditions et le coût figurent dans <LienInd slug="rachat-trimestres-independants" />, et le principe général dans le guide sur le <Link to="/guide/combien-coute-rachat-trimestres-retraite">coût du rachat de trimestres</Link>.
          </p>

          <h2 id="age">À quel âge un artisan peut-il partir à la retraite ?</h2>
          <Reponse>
            L'âge légal dépend de la génération : 62 ans et 9 mois pour les nés en 1964, 63 ans pour les nés d'avril à décembre 1965, 64 ans à partir de 1969, pour les retraites à effet depuis le 1er septembre 2026. À {C.ageTauxPleinAuto} ans, le taux plein s'applique sans condition de durée d'assurance.
          </Reponse>
          <Tableau
            legende="Âge légal et durée requise, retraites à effet à partir du 1er septembre 2026 (Cnav, circulaire 2026-07)"
            colonnes={["Génération", "Âge légal", "Trimestres requis"]}
            lignes={C.ages.map(([g, a, t]) => [g, a, String(t)])}
          />
          <p>
            Ces âges résultent de la suspension de la réforme de 2023 votée par la loi de financement de la Sécurité sociale pour 2026 (loi n° 2025-1403 du 30 décembre 2025). Partir avant le taux plein entraîne une décote ; une retraite progressive existe sous des conditions d'âge et de trimestres fixées par l'Assurance retraite : vérifiez auprès d'elle si elle vous est ouverte et à quelle date. Les évolutions possibles sont suivies dans <LienInd slug="actualites-reformes-retraite-independants" />.
          </p>

          <h2 id="pension">Comment la pension de retraite d'un artisan est-elle calculée ?</h2>
          <Reponse>
            La retraite de base applique le taux plein de {C.tauxPleinPct} % au revenu annuel moyen des {C.meilleuresAnnees} meilleures années, plafonné à {euros(C.pass2026)} en 2026, proratisé selon la durée d'assurance rapportée à la durée de référence. La retraite complémentaire RCI s'y ajoute : elle est calculée en points, multipliés par la valeur de service du point.
          </Reponse>
          <p>
            Pour le RCI, la valeur de service du point est de {eur2(C.valeurServicePointRci)} au 1er janvier 2026 et sa valeur d'achat de {eur2(C.valeurAchatPointRci)} (circulaire Cnav 2025-31). Le RCI est versé en totalité si la retraite de base l'est à taux plein ; des abattements s'appliquent dans le cas contraire. Pour un calcul sur vos données, le simulateur officiel est info-retraite.fr, et notre <Link to="/simulateur-retraite">simulateur de retraite</Link> propose une estimation indicative.
          </p>

          <h2 id="ordre">Quel ordre de grandeur de pension peut-on attendre ?</h2>
          <Reponse>
            Le dernier chiffre isolé pour les anciens artisans et commerçants date de 2020 (à actualiser quand un millésime plus récent paraîtra) : {euros(C.pensionMoyenneArtisansCommercants2020)} bruts par mois en droit direct, tous régimes, contre {euros(C.pensionMoyenneToutRetraites2020)} pour l'ensemble des retraités (INSEE). La DREES donne {euros(C.pensionMoyenneDroitDirect2024)} bruts en 2024 pour tous les retraités, un périmètre différent.
          </Reponse>
          <p>
            Exemple illustratif (estimation à la date de décembre 2026, non une projection) : un artisan dont le revenu serait de {euros(REVENU)} par an, constant et sans revalorisation, pendant une carrière complète de 40 ans, au taux plein. Sa retraite de base serait d'environ {euros(baseAnnuel / 12)} bruts par mois ({C.tauxPleinPct} % du revenu moyen). Son RCI : cotisation annuelle de {euros(cotisRci)} ({pct(C.tauxRci1)}), soit environ {dec(pointsAn, 1)} points par an au prix d'achat de {eur2(C.valeurAchatPointRci)}, soit environ {euros(rciAnnuel / 12)} bruts par mois à la valeur de service actuelle. Total indicatif : environ {euros(totalMensuel)} bruts par mois, avant prélèvements, hors revalorisations futures, trimestres manquants et évolutions des règles. La pension réelle dépend de l'historique de revenus, de la durée d'assurance et des valeurs du point, qui évolueront. Un revenu constant sur 40 ans est une hypothèse simplificatrice : les revenus d'un artisan varient, et chaque année cotisée est valorisée selon le barème de son époque.
          </p>
          <p>
            Pour les artisans du bâtiment ou de la réparation, dont l'activité varie souvent d'une année à l'autre, une année de faible revenu ne ruine pas les droits, mais elle peut ne valider qu'un ou deux trimestres. Il est utile de contrôler chaque année les trimestres inscrits sur son relevé de carrière (info-retraite.fr). Le conjoint, en cas de décès, peut percevoir une pension de réversion sous conditions : voir <LienInd slug="protection-conjoint-independant" />.
          </p>
          <p>
            Le taux de remplacement (pension rapportée au revenu d'activité) varie fortement selon les carrières ; la page <LienInd slug="pension-moyenne-taux-remplacement-independants" /> compare les ordres de grandeur par statut.
          </p>

          <h2 id="epargne">Comment un artisan peut-il compléter sa retraite ?</h2>
          <Reponse>
            Un artisan peut compléter sa pension par une épargne personnelle : plan d'épargne retraite (PER) avec déduction des versements dans une limite annuelle, assurance-vie, immobilier locatif ou cession de son entreprise. Chaque solution a ses contreparties : blocage ou fiscalité de sortie, frais, risque de perte en capital ou aléa de revente.
          </Reponse>
          <p>
            <strong>PER.</strong> Le Madelin n'est plus commercialisé depuis le {PL_S11.dateFermetureMadelin}. Les versements sur un PER sont déductibles du bénéfice imposable dans la limite de 10 % du bénéfice de l'année précédente retenu jusqu'à 8 PASS, avec un plancher de {euros(PL_S11.plafondPerMinSalaries2026)} et un maximum de {euros(PL_S11.plafondPerMaxSalaries2026)} pour les versements 2026 (PASS 2025 de {euros(PER_PLAFOND.pass2025)}). Un plafond non utilisé peut être reporté sous conditions : la durée et les modalités du report sont précisées au BOFiP. Les travailleurs non salariés bénéficient en plus d'une déduction complémentaire de {C.complementTnsPct} % sur la fraction du bénéfice comprise entre 1 et 8 PASS (BOFiP, BOI-IR-BASE-20-50-20). La déduction réduit l'impôt à l'entrée ; la sortie est imposée, et l'épargne reste bloquée jusqu'à la retraite sauf cas de déblocage anticipé. Voir <LienInd slug="per-madelin-tns-independants" /> et, pour comparer les enveloppes, <LienInd slug="comparatif-per-assurance-vie-scpi-independants" />.
          </p>
          <p>
            <strong>Assurance-vie et immobilier.</strong> L'assurance-vie reste disponible mais ne bénéficie pas de déduction à l'entrée ; les supports en unités de compte peuvent perdre de la valeur. L'immobilier locatif expose à la vacance, aux travaux et à l'illiquidité. Les principes sont présentés dans notre guide <Link to="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</Link>, et pour l'immobilier dans <Link to="/guide/per-ou-immobilier-locatif">PER ou immobilier locatif</Link>.
          </p>
          <p>
            <strong>Cession.</strong> La vente de l'entreprise artisanale peut financer une part de la retraite, mais sa valeur n'est jamais garantie : elle dépend d'un repreneur et de la fiscalité de la plus-value, à faire valider par un expert-comptable. Voir <LienInd slug="cession-entreprise-fonds-de-commerce-retraite" />.
          </p>

          <h2 id="cumul">Un artisan peut-il continuer à travailler après sa retraite ?</h2>
          <Reponse>
            Oui, sous conditions. Le cumul intégral emploi-retraite suppose d'avoir liquidé toutes ses retraites de base et complémentaires, à l'âge légal avec la durée du taux plein, ou à {C.ageTauxPleinAuto} ans. Les périodes cotisées depuis le 1er janvier 2023 ouvrent une seconde retraite, plafonnée à {C.secondePensionPlafondPassPct} % du PASS par an.
          </Reponse>
          <p>
            Pour le principe, voir notre guide <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">cumul emploi-retraite</Link>. Les règles propres aux indépendants sont suivies dans <LienInd slug="cumul-emploi-retraite-independant" />.
          </p>

          <ARetenir
            points={[
              `En 2026, l'artisan cotise ${pct(C.tauxBase)} (base) et ${pct(C.tauxRci1)} (RCI) sur ses revenus, avec un plafond de la base à ${euros(C.pass2026)}.`,
              `Quatre trimestres se valident avec ${euros(C.revenuQuatreTrimestres)} de revenu cotisé en 2026 : un revenu faible réduit les droits.`,
              "L'âge légal varie de 62 ans et 9 mois à 64 ans selon la génération ; le taux plein est automatique à 67 ans.",
              "La pension de base et le RCI remplacent souvent une part limitée du revenu : une épargne complémentaire se mesure avec ses contreparties (blocage, fiscalité, risque).",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            consultees="décembre 2026"
            sources={[
              { label: "Service-public.gouv.fr — Retraite de l'artisan ou du commerçant (F33841)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F33841" },
              { label: "Service-public.gouv.fr — Cotisations et validation des trimestres des indépendants (F23369)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F23369" },
              { label: "Assurance retraite — Travailleurs indépendants, la retraite", url: "https://www.lassuranceretraite.fr/portail-info/hors-menu/actualites-nationales/actif/2025/travailleurs-independants-la-ret.html" },
              { label: "Cnav — Circulaire 2026-07 (âge légal et durée d'assurance)", url: "https://legislation.lassuranceretraite.fr/Pdf/circulaire_cnav_2026_07_05032026.pdf" },
              { label: "Cnav — Circulaire 2025-31 (valeurs du point RCI)", url: "https://legislation.lassuranceretraite.fr/Pdf/circulaire_cnav_2025_31_22122025.pdf" },
              { label: "Cnav — Circulaire 2025-33 (validation des trimestres 2026)", url: "https://legislation.lassuranceretraite.fr/Pdf/circulaire_cnav_2025_33_23122025.pdf" },
              { label: "Service-public.gouv.fr — Actualité sur l'âge légal (A18825)", url: "https://www.service-public.gouv.fr/particuliers/actualites/A18825" },
              { label: "Service-public.gouv.fr — Plan d'épargne retraite (F34982)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" },
              { label: "BOFiP — BOI-IR-BASE-20-50-20 (déduction des versements PER)", url: "https://bofip.impots.gouv.fr/bofip/1124-PGP.html/identifiant=BOI-IR-BASE-20-50-20-20260810" },
              { label: "Assurance retraite — Demander sa retraite après un cumul", url: "https://www.lassuranceretraite.fr/portail-info/hors-menu/annexe/services-en-ligne/demander-retraite-apres-cumul.html" },
              { label: "INSEE — Emploi et revenus des indépendants (2025), fiche 1.11", url: "https://www.insee.fr/fr/statistiques/fichier/8376559/ERI2025-F11.pdf" },
              { label: "DREES — Les retraités et les retraites (édition 2026)", url: "https://www.vie-publique.fr/files/rapport/pdf/305111.pdf" },
            ]}
          />
          <LiensInd
            slugs={[
              "regime-ssi-base-complementaire-independants",
              "pension-moyenne-taux-remplacement-independants",
              "per-madelin-tns-independants",
              "rachat-trimestres-independants",
              "cession-entreprise-fonds-de-commerce-retraite",
              "comparatif-statuts-retraite-independants",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/retraite-independants-per-ou-madelin", "PER ou Madelin pour les indépendants"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite d'artisan." />
    </>
  );
}
