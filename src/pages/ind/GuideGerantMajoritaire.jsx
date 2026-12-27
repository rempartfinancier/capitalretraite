import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Link } from "react-router-dom";
import { Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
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
        sub="Avec plus de la moitié des parts, un gérant de SARL cotise comme un indépendant, dividendes compris au-delà d'un certain seuil. Les règles 2026, avec deux exemples chiffrés."
/>
      <section className="section">
        <div className="container prose">
          <EnBref>
            Le gérant majoritaire de SARL et le gérant associé d'EURL sont des travailleurs non salariés (TNS) : ils cotisent à la retraite des indépendants. En 2026, le taux est de {pct(C.tauxBase)} pour la base, jusqu'à {euros(C.pass2026)} de revenu, et de {pct(C.tauxRci1)} puis {pct(C.tauxRci2)} pour la complémentaire (RCI). Les dividendes ne comptent que pour la fraction supérieure à {C.seuilDividendesPct} % du capital social détenu (Service-public, décembre 2026).
          </EnBref>
          <Sommaire
            items={[
              ["statut", "Majoritaire ou minoritaire : le seuil de 50 % des parts"],
["assiette", "Les revenus soumis à cotisation"],
["cotisations", "Les taux de cotisation retraite en 2026"],
["dividendes", "Dividendes : la règle des 10 % du capital"],
["droits", "Trimestres et points acquis"],
["age", "L'âge de départ"],
["epargne", "PER, assurance-vie, immobilier"],
["cession", "La vente des parts"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Gérant majoritaire">
            Gérant de SARL qui détient plus de la moitié des parts sociales, ou gérant associé d'EURL : il est travailleur non salarié (TNS), affilié au régime de retraite des indépendants, et non assimilé salarié.
          </Definition>

          <h2 id="statut">Majoritaire ou minoritaire : le seuil de 50 % des parts</h2>
<Reponse>
Comptez vos parts, puis celles de votre conjoint ou partenaire de PACS et de vos enfants mineurs : l'Urssaf les additionne. Au-delà de {C.seuilMajoritairePct} %, vous êtes gérant majoritaire, donc TNS. À {C.seuilMajoritairePct} % ou moins, vous êtes minoritaire ou égalitaire, donc assimilé salarié. Le gérant associé d'EURL est TNS (Service-public, F38152, F37411).
</Reponse>
<p>
Une cession de quelques parts peut ainsi vous faire changer de régime de retraite : d'un côté celui des indépendants, décrit sur cette page, de l'autre le régime général, comme un salarié. Les règles communes à tous les indépendants (qui gère quoi, calcul de la pension) figurent dans <LienInd slug="regime-ssi-base-complementaire-independants" />. Le cas du président de SASU ou de SAS, assimilé salarié, est présenté dans <LienInd slug="dirigeant-assimile-salarie-retraite" />, et la comparaison des statuts dans <LienInd slug="comparatif-statuts-retraite-independants" />.
          </p>
          <p>
            Des parts en usufruit ou la présence de cogérants peuvent modifier le classement. Si c'est votre cas, faites-le valider par l'Urssaf ou par un expert-comptable.
          </p>

          <h2 id="assiette">Les revenus soumis à cotisation</h2>
<Reponse>
Dans une société à l'impôt sur les sociétés, vous cotisez sur votre rémunération et sur vos dividendes au-delà d'un seuil, moins les frais professionnels réels : ce sont les revenus retenus pour l'impôt sur le revenu. Depuis avril 2026, un abattement forfaitaire de {C.abattementAssiettePct} % s'applique. L'Urssaf appelle des cotisations provisionnelles, puis les régularise.
</Reponse>
<p>
En 2026, vous payez donc des cotisations provisionnelles fondées sur votre revenu 2025. La régularisation vient après la déclaration des revenus 2026, au printemps 2027 (Service-public, F38152) : après une bonne année, gardez de quoi la payer. Le gérant qui débute son activité cotise sur des montants forfaitaires pendant les deux premières années (retraite de base : {euros(C.forfaitDebutBase2026)} pour un début en 2026). Vous payez à l'Urssaf ; la pension sera calculée par l'Assurance retraite.
          </p>

          <h2 id="cotisations">Les taux de cotisation retraite en 2026</h2>
<Reponse>
Pour la retraite de base, {pct(C.tauxBase)} jusqu'à {euros(C.pass2026)} (1 PASS), puis {pct(C.tauxBaseAuDela)} au-delà. Pour la complémentaire, {pct(C.tauxRci1)} puis {pct(C.tauxRci2)} jusqu'à {euros(C.plafondRci2)}. Ces taux portent sur les revenus 2025 déclarés en 2026. Même sans revenu, la cotisation minimale de base est de {euros(C.cotisationMinimaleBase)}.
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
            Sur un revenu retenu de {euros(REVENU)}, la cotisation de base serait d'environ {euros(cotisBase)} et la cotisation RCI d'environ {euros(cotisRci)} (à {pct(C.tauxRci1)}), hors autres cotisations.
</p>
<p>
Les fiches officielles ne donnent pas la même limite pour la première tranche du RCI. Pour votre calcul, fiez-vous à l'avis d'appel de cotisations ou au simulateur de l'Urssaf. Les barèmes sont révisés chaque année.
          </p>

          <h2 id="dividendes">Dividendes : la règle des 10 % du capital</h2>
<Reponse>
Les dividendes sont soumis à cotisations pour la fraction qui dépasse {C.seuilDividendesPct} % du capital social que vous détenez, et cette fraction ouvre des droits à la retraite. En dessous du seuil, pas de cotisation, mais ni trimestre ni point non plus. Avec un petit capital social, presque tout le dividende peut donc être soumis.
</Reponse>
<p>
Supposons que vous déteniez {euros(CAPITAL)} de capital social : le seuil est de {euros(seuilDiv)}. Si vous vous versez {euros(DIVIDENDES)} de dividendes, {euros(fractionSoumise)} entrent dans l'assiette des cotisations et {euros(seuilDiv)} y échappent.
</p>
<p>
Service-public ne cite que le capital social détenu ; d'autres sources évoquent aussi les primes d'émission et les comptes courants d'associés. Faites confirmer les sommes prises en compte par l'Urssaf ou par votre expert-comptable. Les dividendes supportent aussi leur propre fiscalité. Pour comparer les deux façons de se rémunérer, voir <LienInd slug="salaire-dividendes-retraite-dirigeant" />.
          </p>

          <h2 id="droits">Trimestres et points acquis</h2>
<Reponse>
Votre cotisation de base valide jusqu'à quatre trimestres par an ; la cotisation minimale de {euros(C.cotisationMinimaleBase)} en valide {C.trimestresCotisationMinimale}. La pension de base est égale, au taux plein, à {C.tauxPleinPct} % du revenu moyen des {C.meilleuresAnnees} meilleures années, proratisé selon la durée d'assurance. La complémentaire s'y ajoute, sous forme de points.
</Reponse>
<p>
Chaque point RCI vaut {dec(C.valeurServicePointRci, 3)} € de pension annuelle au 1er janvier 2026 (Service-public, F33841). Un gérant qui ne se verse rien pendant plusieurs années paie quand même les cotisations minimales, mais n'en retire que peu de droits ; l'Urssaf vous donnera le détail de ces minimums. Pour savoir ce que touchent les anciens indépendants, voir <LienInd slug="pension-moyenne-taux-remplacement-independants" />, et notre <Link to="/simulateur-retraite">simulateur de retraite</Link> pour faire une première estimation.
          </p>

          <h2 id="age">L'âge de départ</h2>
<Reponse>
Il n'y a pas d'âge particulier pour les gérants. L'âge légal est de 64 ans si vous êtes né à partir du 1er janvier 1969, un peu moins pour les générations précédentes. Il faut {C.dureeReferenceTrimestres} trimestres pour le taux plein à partir de la génération 1966, ou attendre {C.ageTauxPleinAuto} ans (Service-public, F33841).
</Reponse>
<p>
Une décote s'applique pour chaque trimestre manquant, dans la limite de 20 trimestres. Si vous avez eu des années sans rémunération, regardez <LienInd slug="rachat-trimestres-independants" />. Si vous pensez rester gérant après le départ, lisez <LienInd slug="cumul-emploi-retraite-independant" />. Nous ne traitons pas ici de la couverture chômage du gérant majoritaire.
          </p>

          <h2 id="epargne">PER, assurance-vie, immobilier</h2>
<Reponse>
Pour compléter votre pension, vous pouvez verser sur un PER, déductible dans une limite annuelle, ouvrir une assurance-vie ou investir dans l'immobilier. Le PER bloque l'argent et sa sortie est imposée. Les deux autres restent plus souples, mais comportent des frais et un risque de perte. Votre bénéfice et votre trésorerie orientent le choix.
</Reponse>
          <p>
            <strong>PER.</strong> Le Madelin n'est plus commercialisé depuis le {PL_S11.dateFermetureMadelin}. Les versements sur un PER sont déductibles dans la limite de 10 % du bénéfice retenu jusqu'à 8 PASS, avec un plancher de {euros(PL_S11.plafondPerMinSalaries2026)} et un maximum de {euros(PL_S11.plafondPerMaxSalaries2026)} pour les versements 2026 (PASS 2025 de {euros(PER_PLAFOND.pass2025)}). En tant que TNS, vous avez droit en plus à {C.complementTnsPct} % de la fraction du bénéfice comprise entre 1 et 8 PASS (BOFiP, BOI-IR-BASE-20-50-20). L'épargne reste bloquée jusqu'à la retraite, sauf cas de déblocage anticipé. Voir <LienInd slug="per-madelin-tns-independants" /> et <LienInd slug="deduction-fiscale-retraite-independants" />.
          </p>
          <p>
            <strong>Assurance-vie et immobilier.</strong> L'assurance-vie n'offre pas de déduction à l'entrée et ses unités de compte peuvent perdre de la valeur. Avec l'immobilier locatif, prévoyez les mois sans locataire, les travaux et le temps qu'il faut pour revendre. Voir nos guides <Link to="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</Link> et <Link to="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour les indépendants</Link>.
          </p>

          <h2 id="cession">La vente des parts</h2>
<Reponse>
La vente de vos parts peut financer une partie de votre retraite, mais n'en faites pas votre seul plan. Il faut un acheteur, le prix suit le marché et la plus-value est imposable ; un expert-comptable vous dira combien il en restera. Cette somme devra ensuite être placée ou convertie en revenus.
</Reponse>
<p>
Les conditions fiscales et les dates à respecter sont dans <LienInd slug="cession-entreprise-fonds-de-commerce-retraite" />. Le <Link to="/bilan-retraite">bilan retraite</Link> permet de faire le point avec un conseiller sur la pension, l'épargne et la valeur de la société.
          </p>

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
