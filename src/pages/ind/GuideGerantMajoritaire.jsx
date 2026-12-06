import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Link } from "react-router-dom";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { PER_PLAFOND, euros, pct } from "../../components/hypotheses.js";
import { PL_S11 } from "../../components/hypotheses-pl.js";
import { IND_S04 as C } from "../../components/hypotheses-ind.js";
import meta from "./GuideGerantMajoritaire.meta.js";

const dec = (n, d = 2) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

// Exemples illustratifs (hypothèses affichées dans la page ; aucun rendement, aucune projection).
const CAPITAL = 10000;
const DIVIDENDES = 40000;
const seuilDiv = CAPITAL * (C.seuilDividendesPct / 100);
const fractionSoumise = Math.max(0, DIVIDENDES - seuilDiv);
const REVENU = 35000;
const cotisBase = REVENU * (C.tauxBase / 100);
const cotisRci = REVENU * (C.tauxRci1 / 100);

export default function GuideGerantMajoritaire() {
  return (
    <>
      <EnTeteInd
        h1={meta.h1 || meta.title}
        sub="Le gérant majoritaire est un travailleur non salarié : sa retraite dépend de son revenu, mais aussi de la façon dont il se rémunère. Voici les repères officiels de 2026 et les leviers pour compléter sa pension."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Le gérant majoritaire de SARL et le gérant associé d'EURL sont des travailleurs non salariés (TNS) affiliés au régime de retraite des indépendants. En 2026, ils cotisent {pct(C.tauxBase)} (base, jusqu'à {euros(C.pass2026)}) et {pct(C.tauxRci1)} puis {pct(C.tauxRci2)} (complémentaire RCI). Les dividendes n'entrent dans l'assiette que pour la fraction supérieure à {C.seuilDividendesPct} % du capital social détenu (Service-public, décembre 2026).
          </EnBref>
          <Sommaire
            items={[
              ["statut", "Qui est gérant majoritaire, et pourquoi est-ce un TNS ?"],
              ["assiette", "Sur quoi le gérant majoritaire cotise-t-il ?"],
              ["cotisations", "Combien cotise-t-il pour sa retraite en 2026 ?"],
              ["dividendes", "Que changent les dividendes ?"],
              ["droits", "Quels droits à la retraite en découlent ?"],
              ["age", "À quel âge partir ?"],
              ["epargne", "Comment compléter sa retraite ?"],
              ["cession", "Et la cession des parts ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Gérant majoritaire">
            Gérant de SARL qui détient plus de la moitié des parts sociales, ou gérant associé d'EURL : il est travailleur non salarié (TNS), affilié au régime de retraite des indépendants, et non assimilé salarié.
          </Definition>

          <h2 id="statut">Qui est gérant majoritaire, et pourquoi relève-t-il du régime des TNS ?</h2>
          <Reponse>
            Le gérant de SARL est majoritaire s'il détient plus de {C.seuilMajoritairePct} % des parts sociales ; l'Urssaf additionne ses parts à celles de son conjoint ou partenaire de PACS et de ses enfants mineurs. À {C.seuilMajoritairePct} % ou moins, il est minoritaire ou égalitaire et assimilé salarié. Le gérant associé d'EURL est TNS (Service-public, F38152, F37411).
          </Reponse>
          <p>
            Cette frontière détermine tout le reste : un gérant majoritaire cotise au régime des indépendants, avec les règles décrites ci-dessous, alors qu'un gérant minoritaire ou égalitaire relève du régime général, comme un salarié. Les règles communes à tous les indépendants (qui gère quoi, calcul de la pension) figurent dans <LienInd slug="regime-ssi-base-complementaire-independants" />. Le cas du président de SASU ou de SAS, assimilé salarié, est présenté dans <LienInd slug="dirigeant-assimile-salarie-retraite" />, et la comparaison des statuts dans <LienInd slug="comparatif-statuts-retraite-independants" />.
          </p>
          <p>
            L'Urssaf précise aussi la prise en compte de l'usufruit et des cogérants : la situation de chaque famille d'associés peut conduire à un classement différent, à faire valider auprès de l'Urssaf ou d'un expert-comptable.
          </p>

          <h2 id="assiette">Sur quoi le gérant majoritaire cotise-t-il pour sa retraite ?</h2>
          <Reponse>
            Les cotisations d'un gérant majoritaire se calculent sur les revenus retenus pour l'impôt sur le revenu : pour une société à l'impôt sur les sociétés, sa rémunération et ses dividendes au-delà d'un seuil, moins les frais professionnels réels. Un abattement forfaitaire de {C.abattementAssiettePct} % s'applique depuis avril 2026. Les cotisations sont provisionnelles, puis régularisées.
          </Reponse>
          <p>
            Pour 2026, les cotisations provisionnelles reposent sur le revenu 2025 ; elles sont régularisées après la déclaration des revenus 2026, au printemps 2027 (Service-public, F38152). Le gérant qui débute son activité cotise sur des montants forfaitaires pendant les deux premières années (retraite de base : {euros(C.forfaitDebutBase2026)} pour un début en 2026). Les cotisations de retraite sont versées à l'Urssaf, qui les collecte ; la pension est ensuite calculée par l'Assurance retraite.
          </p>

          <h2 id="cotisations">Combien cotise un gérant majoritaire pour sa retraite en 2026 ?</h2>
          <Reponse>
            Sur les revenus 2025 déclarés en 2026, le gérant majoritaire cotise {pct(C.tauxBase)} pour la retraite de base jusqu'à {euros(C.pass2026)} (1 PASS), puis {pct(C.tauxBaseAuDela)} au-delà. La retraite complémentaire est cotisée {pct(C.tauxRci1)} puis {pct(C.tauxRci2)} jusqu'à {euros(C.plafondRci2)}. Une cotisation minimale de base de {euros(C.cotisationMinimaleBase)} s'applique.
          </Reponse>
          <Tableau
            legende="Cotisations retraite d'un gérant majoritaire (TNS), barème 2026 (Service-public.gouv.fr, fiches F38152 et F33841)"
            colonnes={["Régime", "Tranche de revenu", "Taux"]}
            lignes={[
              ["Retraite de base", `jusqu'à ${euros(C.pass2026)} (1 PASS)`, pct(C.tauxBase)],
              ["Retraite de base", `au-delà de ${euros(C.pass2026)}`, pct(C.tauxBaseAuDela)],
              ["Complémentaire RCI", "première tranche", pct(C.tauxRci1)],
              ["Complémentaire RCI", `deuxième tranche, jusqu'à ${euros(C.plafondRci2)} (4 PASS)`, pct(C.tauxRci2)],
            ]}
          />
          <p>
            Les fiches officielles ne donnent pas la même limite pour la première tranche du RCI ; le détail par tranche est donc à lire dans l'avis d'appel de cotisations ou sur le simulateur de l'Urssaf. Exemple illustratif, non une projection : sur un revenu retenu de {euros(REVENU)}, la cotisation de base serait d'environ {euros(cotisBase)} et la cotisation RCI d'environ {euros(cotisRci)} (à {pct(C.tauxRci1)}), hors autres cotisations. Les barèmes sont révisés chaque année : vérifiez l'année de toute page consultée.
          </p>

          <h2 id="dividendes">Les dividendes comptent-ils pour la retraite du gérant majoritaire ?</h2>
          <Reponse>
            Seule la fraction des dividendes qui dépasse {C.seuilDividendesPct} % du capital social détenu par le dirigeant entre dans l'assiette des cotisations, et ouvre donc des droits. La part sous ce seuil n'est pas soumise à ces cotisations et ne génère pas de trimestres ni de points. Le choix entre rémunération et dividendes est détaillé dans un guide dédié.
          </Reponse>
          <p>
            Exemple illustratif : pour un capital social détenu de {euros(CAPITAL)}, le seuil est de {euros(seuilDiv)}. Pour {euros(DIVIDENDES)} de dividendes versés, {euros(fractionSoumise)} entreraient dans l'assiette des cotisations, et {euros(seuilDiv)} en seraient exclus. Service-public ne cite que le capital social détenu ; d'autres sources évoquent aussi les primes d'émission et les comptes courants d'associés. Le calcul exact (sommes réellement prises en compte) est à faire confirmer auprès de l'Urssaf ou de l'expert-comptable. Les dividendes supportent par ailleurs leur propre fiscalité. Pour comparer les effets des deux modes de rémunération, voir <LienInd slug="salaire-dividendes-retraite-dirigeant" />.
          </p>

          <h2 id="droits">Quels droits à la retraite la cotisation du gérant majoritaire ouvre-t-elle ?</h2>
          <Reponse>
            Les cotisations de retraite de base valident des trimestres, jusqu'à quatre par an ; la cotisation minimale de {euros(C.cotisationMinimaleBase)} permet d'en acquérir {C.trimestresCotisationMinimale}. La pension de base applique le taux plein de {C.tauxPleinPct} % au revenu moyen des {C.meilleuresAnnees} meilleures années, proratisé selon la durée d'assurance. La retraite complémentaire est calculée en points.
          </Reponse>
          <p>
            Le RCI est calculé en points, multipliés par la valeur de service du point : {dec(C.valeurServicePointRci, 3)} € au 1er janvier 2026 (Service-public, F33841). Sans rémunération, le gérant majoritaire reste redevable de cotisations minimales, qui ouvrent peu de droits ; le détail de ces minimums se confirme auprès de l'Urssaf. Pour situer le niveau de pension, voir <LienInd slug="pension-moyenne-taux-remplacement-independants" />, et notre <Link to="/simulateur-retraite">simulateur de retraite</Link> pour une estimation indicative.
          </p>

          <h2 id="age">À quel âge un gérant majoritaire peut-il partir à la retraite ?</h2>
          <Reponse>
            L'âge légal est de 64 ans pour les personnes nées à partir du 1er janvier 1969, avec une transition progressive pour les générations précédentes. Le taux plein est automatique à {C.ageTauxPleinAuto} ans. Pour les générations nées à partir de 1966, la durée d'assurance requise pour le taux plein est de {C.dureeReferenceTrimestres} trimestres (Service-public, F33841).
          </Reponse>
          <p>
            Une décote s'applique pour chaque trimestre manquant, dans la limite de 20 trimestres. Les règles de rachat de trimestres, de cumul emploi-retraite et de réforme sont traitées dans <LienInd slug="rachat-trimestres-independants" /> et <LienInd slug="cumul-emploi-retraite-independant" />. La couverture chômage d'un gérant majoritaire n'est pas traitée dans cette page : elle relève d'une étude de situation distincte.
          </p>

          <h2 id="epargne">Comment un gérant majoritaire peut-il compléter sa retraite ?</h2>
          <Reponse>
            Il peut compléter sa pension par un plan d'épargne retraite (PER) avec déduction des versements dans une limite annuelle, par de l'assurance-vie, par de l'immobilier ou par la cession de ses parts. Chaque solution a ses contreparties : blocage de l'épargne, fiscalité de sortie, frais, risque de perte en capital ou aléa de revente.
          </Reponse>
          <p>
            <strong>PER.</strong> Le Madelin n'est plus commercialisé depuis le {PL_S11.dateFermetureMadelin}. Les versements sur un PER sont déductibles dans la limite de 10 % du bénéfice retenu jusqu'à 8 PASS, avec un plancher de {euros(PL_S11.plafondPerMinSalaries2026)} et un maximum de {euros(PL_S11.plafondPerMaxSalaries2026)} pour les versements 2026 (PASS 2025 de {euros(PER_PLAFOND.pass2025)}). Les TNS bénéficient en plus d'une déduction complémentaire de {C.complementTnsPct} % de la fraction du bénéfice comprise entre 1 et 8 PASS (BOFiP, BOI-IR-BASE-20-50-20). La déduction réduit l'impôt à l'entrée ; la sortie est imposée et l'épargne reste bloquée sauf cas de déblocage anticipé. Voir <LienInd slug="per-madelin-tns-independants" /> et <LienInd slug="deduction-fiscale-retraite-independants" />.
          </p>
          <p>
            <strong>Assurance-vie et immobilier.</strong> L'assurance-vie n'offre pas de déduction à l'entrée ; les unités de compte peuvent perdre de la valeur. L'immobilier locatif expose à la vacance, aux travaux et à l'illiquidité. Voir notre guide <Link to="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</Link> et <Link to="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour les indépendants</Link>.
          </p>

          <h2 id="cession">La cession des parts peut-elle financer la retraite du gérant ?</h2>
          <Reponse>
            La cession des parts ou de l'entreprise peut financer une partie de la retraite, mais sa valeur n'est jamais garantie : elle dépend d'un repreneur, du marché et de la fiscalité de la plus-value, à faire valider par un expert-comptable. Elle ne remplace pas une pension : il reste à placer ou à convertir le produit de vente.
          </Reponse>
          <p>
            Le sujet est détaillé dans <LienInd slug="cession-entreprise-fonds-de-commerce-retraite" />. Pour situer l'ensemble de sa situation, le <Link to="/bilan-retraite">bilan retraite</Link> propose un point factuel avec un conseiller.
          </p>

          <ARetenir
            points={[
              `Le gérant de SARL est majoritaire au-delà de ${C.seuilMajoritairePct} % des parts (famille comprise selon l'Urssaf) : il est alors TNS ; en dessous, il est assimilé salarié.`,
              `En 2026, il cotise ${pct(C.tauxBase)} (base) et ${pct(C.tauxRci1)} puis ${pct(C.tauxRci2)} (RCI) sur ses revenus, avec une cotisation minimale de base de ${euros(C.cotisationMinimaleBase)}.`,
              `Seuls les dividendes au-delà de ${C.seuilDividendesPct} % du capital social détenu entrent dans l'assiette : la part sous ce seuil n'ouvre pas de droits.`,
              "Le PER permet une déduction dans une limite annuelle, avec blocage et fiscalité de sortie ; aucune épargne n'est garantie.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            consultees="décembre 2026"
            sources={[
              { label: "Service-public.gouv.fr — Protection sociale du dirigeant de société (F38152)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F38152" },
              { label: "Service-public.gouv.fr — SARL : ce qu'il faut savoir (F37411)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F37411" },
              { label: "Service-public.gouv.fr — Cotisations sociales d'une SARL (F36235)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F36235" },
              { label: "Service-public.gouv.fr — Régime de retraite de l'entrepreneur individuel (F33841)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F33841" },
              { label: "Service-public.gouv.fr — Protection sociale du commerçant et de l'artisan (F23890)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F23890" },
              { label: "Urssaf — Cas particulier du gérant de SARL ou de SELARL", url: "https://www2.dcl.urssaf.fr/portail/sites/urssaf/home/independant/je-cree-mon-entreprise/quel-statut/exercice-en-societe/la-protection-sociale/cas-particulier-du-gerant-de-sar.html" },
              { label: "Service-public.gouv.fr — Plan d'épargne retraite (F34982)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" },
              { label: "BOFiP — BOI-IR-BASE-20-50-20 (déduction des versements PER)", url: "https://bofip.impots.gouv.fr/bofip/1124-PGP.html/identifiant=BOI-IR-BASE-20-50-20-20260810" },
            ]}
          />
          <LiensInd
            slugs={[
              "regime-ssi-base-complementaire-independants",
              "salaire-dividendes-retraite-dirigeant",
              "per-madelin-tns-independants",
              "deduction-fiscale-retraite-independants",
              "cession-entreprise-fonds-de-commerce-retraite",
              "comparatif-statuts-retraite-independants",
            ]}
            autres={[
              ["/independants", "Retraite des indépendants"],
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/retraite-independants-per-ou-madelin", "PER ou Madelin pour les indépendants"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de gérant." />
    </>
  );
}
