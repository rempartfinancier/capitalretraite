import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { AV_RACHAT, FISCALITE, IMMO, V3_REG_LOCATIFS, euros, pct } from "../../components/hypotheses.js";
import { SAL_S15 as C } from "../../components/hypotheses-sal.js";
import meta from "./GuideAssuranceVieScpiLmnpSalaries.meta.js";

// Chiffres : règles fiscales lues dans hypotheses.js ; exemples illustratifs dans SAL_S15.
const av = C.avRachatExemple;
const partGains = (av.valeurContrat - av.primes) / av.valeurContrat;
const gainsRachat = Math.round(av.rachat * partGains);
const abattement = FISCALITE.avAbattementAnnuelSeul;
const baseImposable = Math.max(0, gainsRachat - abattement);
const irAv = Math.round((baseImposable * FISCALITE.avTauxReduitApres8Ans) / 100);
const psAv = Math.round((gainsRachat * FISCALITE.prelevementsSociaux.assuranceVie) / 100);

const sc = C.scpiExemple;
const investiScpi = Math.round(sc.versement * (1 - sc.fraisSouscriptionPct / 100));
const valeurApresBaisse = Math.round(investiScpi * (1 - C.scpiBaissePrixPartPct / 100));
const ecartScpi = valeurApresBaisse - sc.versement;

const lm = C.lmnpExemple;
const abattMicro = IMMO.lmnp.microBicLongueDureeAbattement;
const baseMicro = Math.round(lm.recettesAnnuelles * (1 - abattMicro / 100));
const irLmnp = Math.round((baseMicro * lm.tmiPct) / 100);
const psLmnp = Math.round((baseMicro * IMMO.lmnp.psMeuble) / 100);
const m = IMMO.scpiMarche;

export default function GuideAssuranceVieScpiLmnpSalaries() {
  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="Trois placements sans blocage jusqu'à la retraite, avec pour chacun un exemple calculé : un rachat d'assurance-vie, une souscription de SCPI, un an de loyers meublés."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Hors PER, un salarié peut compléter sa pension avec une assurance-vie (argent disponible, impôt allégé sur les gains après {AV_RACHAT.dureeTauxReduitAnnees} ans), des SCPI (des loyers possibles, sans garantie sur le prix ni sur la revente des parts) ou un LMNP (un logement meublé à louer, imposé en BIC). Aucun des trois ne garantit un rendement. Le capital peut baisser et les frais réduisent ce qui vous reste.
          </EnBref>
          <Sommaire
            items={[
              ["role", "Ce que ces placements ajoutent à votre pension"],
              ["assurance-vie", "Assurance-vie : ce qui change après 8 ans"],
              ["scpi", "SCPI : revenus, frais et revente"],
              ["lmnp", "LMNP : loyers, impôt et revente"],
              ["comparer", "Les trois placements face au PER"],
              ["risques", "Les risques à regarder avant de signer"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Épargne hors PER">
            tout placement utilisé pour la retraite sans être un plan d'épargne retraite : ici l'assurance-vie, les parts de SCPI et la location meublée. La loi ne bloque pas l'argent jusqu'à la retraite, et chaque placement a ses propres règles d'impôt sur les gains, les revenus et la sortie.
          </Definition>

          <h2 id="role">Ce que ces placements ajoutent à votre pension</h2>
          <Reponse>
            Ils permettent de se constituer un capital ou un revenu en plus de la pension de base et de l'Agirc-Arrco, sans attendre la retraite pour y toucher. En échange, vos versements ne se déduisent pas de vos revenus comme sur un PER, et rien ne garantit leur valeur ni ce qu'ils rapporteront.
          </Reponse>
          <p>
            Avant de choisir, il faut savoir combien il vous manquera. Le guide <LienSal slug="regime-general-agirc-arrco-salaries">régime général et Agirc-Arrco</LienSal> explique d'où viennent vos deux pensions, et les repères de <LienSal slug="pension-moyenne-taux-remplacement-salaries">taux de remplacement</LienSal> donnent une idée de l'écart avec le dernier salaire. Si vous acceptez de bloquer l'argent pour payer moins d'impôt aujourd'hui, regardez aussi le <LienSal slug="per-individuel-salarie">PER individuel</LienSal>. Et pour les autres pistes, PEA compris, voyez <Link to="/guide/completer-sa-retraite-sans-per">compléter sa retraite sans PER</Link>.
          </p>

          <h2 id="assurance-vie">Assurance-vie : ce qui change après 8 ans</h2>
          <Reponse>
            Passé {AV_RACHAT.dureeTauxReduitAnnees} ans, vous pouvez retirer chaque année {euros(FISCALITE.avAbattementAnnuelSeul)} de gains sans impôt sur le revenu si vous êtes seul, {euros(FISCALITE.avAbattementAnnuelCouple)} en couple. Au-delà, le taux est de {pct(FISCALITE.avTauxReduitApres8Ans)} pour les primes jusqu'à {euros(AV_RACHAT.seuilPrimesTauxReduit)}. Les prélèvements sociaux de {pct(FISCALITE.prelevementsSociaux.assuranceVie)} restent dus sur tous les gains.
          </Reponse>
          <p>
            Avant comme après huit ans, vous pouvez retirer tout ou partie de l'argent quand vous voulez. Seule la part de gains comprise dans le retrait est imposée. Un contrat propose en général un fonds en euros, dont le capital est garanti par l'assureur sous déduction des frais de gestion, et des unités de compte, dont la valeur varie et peut baisser. Vous pouvez aussi le convertir en rente viagère. Pour savoir comment organiser vos retraits, lisez <Link to="/strategies/assurance-vie-retraite">assurance-vie et retraite</Link>.
          </p>
          <p>
            Prenons un contrat qui vaut {euros(av.valeurContrat)}, dont {euros(av.primes)} versés, et un retrait de {euros(av.rachat)} :
          </p>
          <Tableau
            legende={`Exemple illustratif, ${C.maj} : rachat partiel d'un contrat de plus de ${AV_RACHAT.dureeTauxReduitAnnees} ans, personne seule, primes versées après le ${AV_RACHAT.datePivotPrimes}, prélèvements sociaux supposés non encore prélevés`}
            colonnes={["Hypothèse ou résultat", "Valeur"]}
            lignes={[
              ["Valeur du contrat / primes versées", `${euros(av.valeurContrat)} / ${euros(av.primes)}`],
              ["Rachat partiel", euros(av.rachat)],
              [`Part de gains dans le rachat (${Math.round(partGains * 100)} %)`, euros(gainsRachat)],
              [`Gains après abattement de ${euros(abattement)}`, euros(baseImposable)],
              [`Impôt sur le revenu à ${pct(FISCALITE.avTauxReduitApres8Ans)}`, euros(irAv)],
              [`Prélèvements sociaux à ${pct(FISCALITE.prelevementsSociaux.assuranceVie)}`, euros(psAv)],
            ]}
          />
          <p>
            L'impôt sur le revenu est presque nul grâce à l'abattement. Ce sont les prélèvements sociaux qui coûtent. Le résultat change avec la part de gains du contrat et les autres retraits de l'année. Il change aussi pour les primes versées avant le {AV_RACHAT.datePivotPrimes} et pour les contrats de moins de {AV_RACHAT.dureeTauxReduitAnnees} ans, qui suivent d'autres règles. Comparez enfin les frais sur versement, de gestion et des supports : ils se prélèvent que le contrat gagne ou perde.
          </p>

          <h2 id="scpi">SCPI : revenus, frais et liquidité</h2>
          <Reponse>
            Une SCPI achète des immeubles avec l'argent des épargnants et leur reverse les loyers, une fois les charges payées. Vous n'avez rien à gérer. En revanche, les loyers peuvent baisser, le prix de la part aussi, les frais de souscription réduisent la somme investie et personne ne vous garantit de pouvoir revendre rapidement.
          </Reponse>
          <p>
            L'année 2025 montre bien les deux faces du placement. Selon l'ASPIM, les SCPI ont distribué {m.tauxDistribution2025} % en moyenne, et le prix de part moyen a varié de {String(m.variationPrixPart2025).replace(".", ",")} % dans le même temps. Fin 2025, les parts en attente de retrait représentaient {m.partsEnAttente2025Md} milliard d'euros, soit {m.partsEnAttente2025Pct} % de la capitalisation . Leurs porteurs voulaient sortir et n'avaient pas encore pu. Avant de souscrire, lisez dans le document d'informations clés (DIC) de la SCPI son indicateur de risque, de 1 à {m.dicIndicateurRisqueEchelle}, et la durée de détention recommandée.
          </p>
          <Tableau
            legende={`Exemple illustratif, ${C.maj} : effet des frais de souscription et d'une baisse du prix de part, hors loyers perçus`}
            colonnes={["Hypothèse ou résultat", "Valeur"]}
            lignes={[
              ["Somme versée à la souscription", euros(sc.versement)],
              [`Frais de souscription (${sc.fraisSouscriptionPct} %)`, euros(sc.versement - investiScpi)],
              ["Capital réellement investi", euros(investiScpi)],
              [`Valeur après une baisse de ${C.scpiBaissePrixPartPct} % du prix de part`, euros(valeurApresBaisse)],
              ["Écart avec la somme versée, avant loyers", euros(ecartScpi)],
            ]}
          />
          <p>
            L'AMF cite des frais de souscription d'environ {m.fraisSouscriptionAmfMin} % à {m.fraisSouscriptionAmfMax} % selon la SCPI. Tant que les loyers ne les ont pas compensés, vous êtes perdant, même si le prix de la part ne bouge pas. En direct, ces loyers sont des revenus fonciers, imposés à votre tranche marginale et soumis à {pct(FISCALITE.prelevementsSociaux.immobilier)} de prélèvements sociaux. La plus-value de revente suit le régime immobilier. Dans une assurance-vie, les règles d'impôt et de sortie sont différentes : voyez <Link to="/guide/scpi-assurance-vie-ou-per">SCPI en direct, assurance-vie ou PER</Link>, et <Link to="/strategies/immobilier-retraite">immobilier et retraite</Link> pour l'ensemble du sujet.
          </p>

          <h2 id="lmnp">LMNP : loyers, impôt et revente</h2>
          <Reponse>
            Vous achetez un logement et vous le louez meublé, à titre non professionnel. Les loyers sont imposés en bénéfices industriels et commerciaux, au micro-BIC avec un abattement forfaitaire ou au régime réel avec amortissement du bien. La vacance, les travaux, une baisse du marché ou une revente difficile sont à votre charge.
          </Reponse>
          <p>
            Le micro-BIC est ouvert sous un seuil de recettes : {euros(V3_REG_LOCATIFS.microBicLongueDureeRevenus2026)} pour les revenus 2026 en location meublée de longue durée ou de tourisme classé, selon Service-public F32744. L'abattement est de {abattMicro} %. Au-dessus du seuil, ou si vous le demandez, le régime réel permet de déduire les charges et d'amortir le bien. Il devient intéressant quand vos charges et l'amortissement dépassent l'abattement. Un déficit ne s'impute que sur des revenus meublés non professionnels, pendant {IMMO.lmnp.deficitReportAnnees} ans. Au-delà de {euros(IMMO.lmnp.seuilRecettesLmp)} de recettes, si elles dépassent les autres revenus d'activité du foyer, vous devenez loueur professionnel (LMP), avec d'autres règles.
          </p>
          <Tableau
            legende={`Exemple illustratif, ${C.maj} : micro-BIC, loyers de ${euros(lm.recettesAnnuelles)} par an, tranche marginale de ${lm.tmiPct} %, avant charges réelles et sans projection`}
            colonnes={["Hypothèse ou résultat", "Valeur"]}
            lignes={[
              ["Loyers meublés annuels", euros(lm.recettesAnnuelles)],
              [`Base imposable après abattement de ${abattMicro} %`, euros(baseMicro)],
              [`Impôt sur le revenu à ${lm.tmiPct} %`, euros(irLmnp)],
              [`Prélèvements sociaux à ${pct(IMMO.lmnp.psMeuble)}`, euros(psLmnp)],
            ]}
          />
          <p>
            À la revente, les amortissements déduits au régime réel sont réintégrés dans le calcul de la plus-value, pour les cessions intervenues depuis la loi de finances pour 2025 ({IMMO.lmnp.texteReintegration}). L'avantage obtenu chaque année se paie donc en partie à la sortie. Méfiez-vous aussi des anciens arguments de vente : les réductions d'impôt de type Censi-Bouvard ne s'appliquent plus aux acquisitions postérieures au {IMMO.lmnp.censiBouvardFin}. En résidence gérée, vos loyers dépendent de l'exploitant et du bail commercial. Pour aller plus loin : <Link to="/guide/lmnp-risques">les risques du LMNP</Link> et <Link to="/guide/lmnp-ou-locatif-nu">LMNP ou locatif nu</Link>.
          </p>

          <h2 id="comparer">Les trois placements face au PER</h2>
          <Reponse>
            Le PER fait baisser l'impôt au versement et bloque l'argent. L'assurance-vie le laisse disponible et taxe peu les gains après huit ans. Les SCPI et le LMNP visent des loyers, avec une sortie plus lente. Le bon choix tient à la date à laquelle il vous faudra l'argent et à votre tranche d'imposition.
          </Reponse>
          <Tableau
            legende="Disponibilité, impôt et risque principal de chaque placement"
            colonnes={["Placement", "Liquidité", "Fiscalité principale", "Risque principal"]}
            lignes={[
              ["Assurance-vie", "Rachat possible à tout moment", "Gains imposés au rachat ; régime allégé après 8 ans", "Perte en capital sur les unités de compte ; frais"],
              ["SCPI", "Revente non garantie, délais possibles", "Revenus fonciers (en direct) ; plus-value immobilière", "Baisse de la valeur de part ; vacance locative"],
              ["LMNP", "Revente du bien, délais et frais", "BIC (micro ou réel) ; réintégration des amortissements", "Vacance, travaux, baisse de valeur du bien"],
              ["PER (pour mémoire)", "Bloqué jusqu'à la retraite, sauf cas légaux", "Déduction à l'entrée, imposition à la sortie", "Perte en capital sur les supports risqués ; frais"],
            ]}
          />
          <p>
            Le <LienSal slug="comparatif-per-assurance-vie-immobilier-salaries">comparatif détaillé</LienSal> ajoute le PEA et l'épargne salariale, avec les frais. Notre <LienSal slug="calendrier-preparation-retraite-salarie">calendrier par âge</LienSal> aide à décider quand s'y mettre. À quelques années de la retraite, la question devient plutôt de choisir entre capital et revenus, sujet du guide <LienSal slug="salarie-proche-retraite-que-faire">salarié proche de la retraite</LienSal>.
          </p>

          <h2 id="risques">Les risques à regarder avant de signer</h2>
          <Reponse>
            Vous pouvez perdre une partie du capital, ne pas réussir à vendre une SCPI ou un logement au moment voulu, payer des frais qui s'additionnent, voir la fiscalité changer ou avoir trop misé sur un seul bien. Emprunter augmente la perte si l'opération tourne mal. Ces risques se cumulent parfois.
          </Reponse>
          <p>
            Le crédit mérite une attention particulière, pour un logement comme pour des SCPI : la mensualité reste due même si les loyers baissent. Vérifiez que votre salaire peut la supporter seul, et regardez ce qu'elle deviendra si le prêt court encore à la retraite. Répartir son argent entre plusieurs placements limite les dégâts sans supprimer le risque de perte. Dans tous les cas, lisez le document d'informations clés et la notice pour y trouver les frais, la durée de détention recommandée et les conditions de sortie. Notre <LienSal slug="offre-bilan-retraite-salaries">bilan retraite pour salariés</LienSal> examine ces placements avec le reste de votre patrimoine ; un premier <Link to="/bilan-retraite">bilan retraite</Link> peut suffire pour commencer.
          </p>

          <ARetenir
            titre="En trois exemples"
            points={[
              `Assurance-vie de plus de ${AV_RACHAT.dureeTauxReduitAnnees} ans : pour ${euros(av.rachat)} retirés, ${euros(irAv)} d'impôt et ${euros(psAv)} de prélèvements sociaux.`,
              `SCPI : ${euros(sc.versement)} versés n'en valent plus que ${euros(valeurApresBaisse)} après les frais et une baisse de ${C.scpiBaissePrixPartPct} % du prix de part, avant loyers.`,
              `LMNP au micro-BIC : sur ${euros(lm.recettesAnnuelles)} de loyers, ${euros(irLmnp)} d'impôt et ${euros(psLmnp)} de prélèvements sociaux à une tranche de ${lm.tmiPct} %, avant les charges.`,
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public — Assurance-vie : fiscalité des rachats, fiche F22414", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22414" },
              { label: "Service-public — Location meublée, fiche F32744", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F32744" },
              { label: "Service-public — Prélèvements sociaux, fiche F2329", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329" },
              { label: "AMF — Investir dans une SCPI", url: "https://www.amf-france.org/fr" },
              { label: "ASPIM — Statistiques et communiqués sur les SCPI", url: "https://www.aspim.fr/" },
              { label: "BOFiP-Impôts — assurance-vie et BIC meublé", url: "https://bofip.impots.gouv.fr/" },
            ]}
            consultees="décembre 2026"
          />
          <LiensSal
            slugs={[
              "comparatif-per-assurance-vie-immobilier-salaries",
              "per-individuel-salarie",
              "calendrier-preparation-retraite-salarie",
              "pension-moyenne-taux-remplacement-salaries",
              "offre-bilan-retraite-salaries",
              "salarie-proche-retraite-que-faire",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/strategies/assurance-vie-retraite", "Assurance-vie et retraite"],
              ["/strategies/immobilier-retraite", "Immobilier et retraite"],
              ["/guide/completer-sa-retraite-sans-per", "Compléter sa retraite sans PER"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Assurance-vie, SCPI ou meublé : parlons de votre projet." />
    </>
  );
}
