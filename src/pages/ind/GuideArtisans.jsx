import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Link } from "react-router-dom";
import { Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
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
        sub="Vous cotisez à deux régimes obligatoires, la base et la complémentaire. Barème 2026, trimestres, âge de départ, pension à attendre et façons de la compléter."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un artisan cotise en 2026 {pct(C.tauxBase)} de ses revenus pour la retraite de base et {pct(C.tauxRci1)} pour la complémentaire (RCI). À taux plein, la base donne {C.tauxPleinPct} % du revenu moyen des {C.meilleuresAnnees} meilleures années, dans la limite de {euros(C.pass2026)}. Avec {euros(REVENU)} de revenu pendant 40 ans, les deux pensions réunies approcheraient {euros(totalMensuel)} bruts par mois : le calcul est détaillé plus bas.
          </EnBref>
          <Sommaire
            items={[
              ["regime", "La caisse dont dépend un artisan"],
              ["cotisations", "Ce qu'un artisan cotise en 2026"],
              ["trimestres", "Le revenu qu'il faut pour quatre trimestres"],
              ["age", "L'âge de départ selon l'année de naissance"],
              ["pension", "Le calcul de la pension : base et points RCI"],
              ["ordre", "Combien touche un artisan à la retraite"],
              ["epargne", "Compléter : PER, assurance-vie, immobilier, vente de l'entreprise"],
              ["cumul", "Garder des chantiers une fois retraité"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Artisan (retraite)">
            Travailleur indépendant exerçant une activité artisanale, affilié au régime de retraite des indépendants (base et complémentaire RCI) que gère l'Assurance retraite. Les caisses des professions libérales ne le concernent pas.
          </Definition>

          <h2 id="regime">La caisse dont dépend un artisan</h2>
          <Reponse>
            Votre interlocuteur pour la retraite est l'Assurance retraite, qui gère votre pension de base et votre complémentaire (RCI) depuis l'intégration des indépendants au régime général, en 2020. L'Urssaf encaisse les cotisations. La Cipav, elle, est réservée à certaines professions libérales. Les sigles RSI et SSI, encore visibles en ligne, viennent de pages anciennes.
          </Reponse>
          <p>
            Un artisan est un travailleur non salarié (TNS). Ses droits diffèrent donc de ceux d'un président de SASU, assimilé salarié : le <LienInd slug="comparatif-statuts-retraite-independants">comparatif des statuts</LienInd> met les deux côte à côte. Si vous êtes en micro-entreprise, les cotisations et les trimestres se calculent autrement, et c'est la page <LienInd slug="micro-entrepreneurs-retraite" /> qu'il faut lire. Pour le fonctionnement commun à tous les indépendants, voyez <LienInd slug="regime-ssi-base-complementaire-independants" />.
          </p>

          <h2 id="cotisations">Ce qu'un artisan cotise en 2026</h2>
          <Reponse>
            Pour la retraite de base, {pct(C.tauxBase)} du revenu jusqu'à {euros(C.pass2026)}, puis {pct(C.tauxBaseAuDela)} au-delà. Pour la complémentaire RCI, {pct(C.tauxRci1)} jusqu'à {euros(C.plafondRci1)}, puis {pct(C.tauxRci2)} jusqu'à {euros(C.plafondRci2)}. Même avec un revenu très faible, la base coûte au minimum {euros(C.cotisationMinimaleBase)} par an.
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
            Ces taux portent sur votre revenu d'activité et changent chaque année : beaucoup de pages en ligne affichent encore ceux de 2025 ou d'avant. Avant de faire vos comptes, recoupez-les avec votre appel de cotisations ou la page Urssaf des taux et barèmes. En micro-entreprise, le calcul n'a rien de commun : vous cotisez sur votre chiffre d'affaires, à {pct(C.microServicesArtisanalTaux)} pour les prestations de services artisanales et {pct(C.microVenteTaux)} pour la vente de marchandises en 2026.
          </p>

          <h2 id="trimestres">Le revenu qu'il faut pour quatre trimestres</h2>
          <Reponse>
            Il faut {euros(C.revenuQuatreTrimestres)} de revenu cotisé en 2026 pour valider ses quatre trimestres, le maximum annuel. Un trimestre correspond à 150 heures de Smic, soit {euros(C.revenuTrimestre)} (Smic horaire de {eur2(C.smicHoraire2026)}). Si vous restez en dessous, le nombre de trimestres validés est proportionnel au revenu cotisé.
          </Reponse>
          <p>
            Une mauvaise année ou un déficit peut donc vous coûter des trimestres. Certains se rachètent, au titre des études supérieures ou des années incomplètes : conditions et coût dans <LienInd slug="rachat-trimestres-independants" /> et dans le guide sur le <Link to="/guide/combien-coute-rachat-trimestres-retraite">coût du rachat de trimestres</Link>.
          </p>

          <h2 id="age">L'âge de départ selon l'année de naissance</h2>
          <Reponse>
            Né en 1964, vous pouvez partir à 62 ans et 9 mois ; né d'avril à décembre 1965, à 63 ans ; né en 1969 ou après, à 64 ans (retraites à effet depuis le 1er septembre 2026). À {C.ageTauxPleinAuto} ans, le taux plein est acquis quelle que soit la durée d'assurance.
          </Reponse>
          <Tableau
            legende="Âge légal et durée requise, retraites à effet à partir du 1er septembre 2026 (Cnav, circulaire 2026-07)"
            colonnes={["Génération", "Âge légal", "Trimestres requis"]}
            lignes={C.ages.map(([g, a, t]) => [g, a, String(t)])}
          />
          <p>
            Ces âges tiennent compte de la suspension de la réforme de 2023, votée avec la loi de financement de la Sécurité sociale pour 2026 (loi n° 2025-1403 du 30 décembre 2025). Partir avant le taux plein entraîne une décote. Si le métier devient trop dur physiquement, demandez à l'Assurance retraite si la retraite progressive vous est ouverte et à quelle date : elle suppose des conditions d'âge et de trimestres. Nous suivons les évolutions possibles dans <LienInd slug="actualites-reformes-retraite-independants" />.
          </p>

          <h2 id="pension">Le calcul de la pension : base et points RCI</h2>
          <Reponse>
            La base retient vos {C.meilleuresAnnees} meilleures années, dans la limite de {euros(C.pass2026)} en 2026, et vous en verse {C.tauxPleinPct} % à taux plein, au prorata de votre durée d'assurance. S'y ajoute le RCI : vos cotisations achètent des points, et la pension complémentaire est égale à leur nombre multiplié par la valeur de service.
          </Reponse>
          <p>
            Au 1er janvier 2026, un point RCI s'achète {eur2(C.valeurAchatPointRci)} et rapporte {eur2(C.valeurServicePointRci)} par an (circulaire Cnav 2025-31). Le RCI est versé en entier si la base l'est à taux plein ; sinon, il subit un abattement. Le simulateur officiel, info-retraite.fr, fait le calcul sur votre carrière réelle, et notre <Link to="/simulateur-retraite">simulateur de retraite</Link> donne une première estimation.
          </p>

          <h2 id="ordre">Combien touche un artisan à la retraite</h2>
          <Reponse>
            Les anciens artisans et commerçants touchaient en moyenne {euros(C.pensionMoyenneArtisansCommercants2020)} bruts par mois en 2020, en droit direct et tous régimes confondus, contre {euros(C.pensionMoyenneToutRetraites2020)} pour l'ensemble des retraités (INSEE). C'est le dernier chiffre isolé pour eux. En 2024, la DREES donne {euros(C.pensionMoyenneDroitDirect2024)} bruts pour tous les retraités, sur un périmètre différent.
          </Reponse>
          <p>
            Prenons un artisan qui gagnerait {euros(REVENU)} par an, sans revalorisation, pendant 40 ans, et partirait au taux plein. Sa retraite de base serait d'environ {euros(baseAnnuel / 12)} bruts par mois, soit {C.tauxPleinPct} % de son revenu moyen. Au RCI, il cotiserait {euros(cotisRci)} par an ({pct(C.tauxRci1)}), de quoi acheter environ {dec(pointsAn, 1)} points au prix de {eur2(C.valeurAchatPointRci)}. Au bout de 40 ans, ces points vaudraient environ {euros(rciAnnuel / 12)} bruts par mois à la valeur de service actuelle. Total : environ {euros(totalMensuel)} bruts par mois, avant prélèvements.
            </p>
            <p>
              C'est une estimation simplifiée, faite en décembre 2026. Les revenus d'un artisan varient d'une année à l'autre, chaque année cotisée est valorisée selon le barème de son époque, et ni les trimestres manquants, ni les revalorisations, ni les changements de règles ne sont pris en compte.
          </p>
          <p>
            Dans le bâtiment ou la réparation, l'activité est rarement régulière. Une année creuse n'efface pas les droits déjà acquis, mais elle peut ne valider qu'un ou deux trimestres. Vérifiez chaque année ceux qui sont inscrits sur votre relevé de carrière (info-retraite.fr). En cas de décès, votre conjoint peut percevoir une pension de réversion sous conditions : voir <LienInd slug="protection-conjoint-independant" />.
          </p>
          <p>
            Pour comparer la pension au dernier revenu selon le statut, voyez <LienInd slug="pension-moyenne-taux-remplacement-independants" />.
          </p>

          <h2 id="epargne">Compléter : PER, assurance-vie, immobilier, vente de l'entreprise</h2>
          <Reponse>
            Quatre solutions reviennent pour un artisan. Le PER réduit l'impôt mais bloque l'argent jusqu'à la retraite. L'assurance-vie reste disponible, sans déduction à l'entrée. L'immobilier locatif procure des loyers, avec des travaux et des vacances possibles. La vente de l'entreprise peut apporter un capital, à condition de trouver un repreneur.
          </Reponse>
          <p>
            <strong>Le PER.</strong> Il a pris la suite du Madelin, qui n'est plus commercialisé depuis le {PL_S11.dateFermetureMadelin}. Vos versements se déduisent du bénéfice imposable dans la limite de 10 % du bénéfice de l'année précédente, retenu jusqu'à 8 PASS. Pour les versements de 2026, ce plafond va de {euros(PL_S11.plafondPerMinSalaries2026)} au minimum à {euros(PL_S11.plafondPerMaxSalaries2026)} au maximum (PASS 2025 de {euros(PER_PLAFOND.pass2025)}). Les travailleurs non salariés ont droit en plus à {C.complementTnsPct} % de la part du bénéfice comprise entre 1 et 8 PASS (BOFiP, BOI-IR-BASE-20-50-20). Un plafond non utilisé peut être reporté sous conditions, précisées au BOFiP.
            </p>
            <p>
              En échange de la déduction, l'épargne reste bloquée jusqu'à la retraite, sauf cas de déblocage anticipé, et la sortie est imposée. Le détail est dans <LienInd slug="per-madelin-tns-independants" />, et la comparaison avec les autres placements dans <LienInd slug="comparatif-per-assurance-vie-scpi-independants" />.
          </p>
          <p>
            <strong>L'assurance-vie et l'immobilier.</strong> L'assurance-vie permet de reprendre son argent à tout moment, ce qui compte quand la trésorerie de l'entreprise est irrégulière. Les fonds en unités de compte peuvent en revanche perdre de la valeur. Un logement loué expose aux travaux, aux mois sans locataire et à une revente lente. Nos guides <Link to="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</Link> et <Link to="/guide/per-ou-immobilier-locatif">PER ou immobilier locatif</Link> comparent ces choix.
          </p>
          <p>
            <strong>La vente de l'entreprise.</strong> Elle peut financer une part de la retraite, mais son prix n'est jamais garanti : il dépend du repreneur, et la plus-value est imposée. Faites valider le calcul par un expert-comptable. Voir <LienInd slug="cession-entreprise-fonds-de-commerce-retraite" />.
          </p>

          <h2 id="cumul">Garder des chantiers une fois retraité</h2>
          <Reponse>
            C'est possible. Pour cumuler sans limite, il faut avoir liquidé toutes ses retraites, de base et complémentaires, à l'âge légal avec la durée du taux plein, ou à {C.ageTauxPleinAuto} ans. Les périodes cotisées depuis le 1er janvier 2023 ouvrent alors une seconde retraite, plafonnée à {C.secondePensionPlafondPassPct} % du PASS par an.
          </Reponse>
          <p>
            Les règles propres aux indépendants sont dans <LienInd slug="cumul-emploi-retraite-independant" />, et le principe général dans notre guide du <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">cumul emploi-retraite</Link>.
          </p>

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
