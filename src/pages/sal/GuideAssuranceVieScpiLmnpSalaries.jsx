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
        sub="Ce qu'un salarié doit savoir des trois enveloppes les plus utilisées hors PER : fonctionnement, fiscalité, frais, liquidité et risques, sans promesse de rendement."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Pour compléter une pension de salarié, trois enveloppes reviennent souvent hors PER : l'assurance-vie (capital disponible, fiscalité allégée des gains après {AV_RACHAT.dureeTauxReduitAnnees} ans), les SCPI (revenus potentiels issus de l'immobilier, liquidité et valeur de part non garanties) et le LMNP (loyers meublés, fiscalité en BIC). Aucune ne garantit un rendement : le capital peut baisser, les frais pèsent sur le résultat et la liquidité varie selon l'enveloppe.
          </EnBref>
          <Sommaire
            items={[
              ["role", "Quel rôle pour ces enveloppes dans la retraite d'un salarié ?"],
              ["assurance-vie", "Assurance-vie : que change l'ancienneté de 8 ans ?"],
              ["scpi", "SCPI : revenus, frais et liquidité"],
              ["lmnp", "LMNP : loyers meublés, limites et fiscalité"],
              ["comparer", "Comment les situer entre elles et par rapport au PER ?"],
              ["risques", "Quels risques et quelles limites avant de choisir ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Enveloppe hors PER">
            Une enveloppe hors PER est un cadre juridique et fiscal d'épargne ou d'investissement (assurance-vie, détention de parts de SCPI, location meublée) sans blocage légal jusqu'à la retraite, dont les gains, les revenus et la sortie suivent des règles propres.
          </Definition>

          <h2 id="role">Quel rôle pour ces enveloppes dans la retraite d'un salarié ?</h2>
          <Reponse>
            Elles servent à constituer un capital ou des revenus complémentaires à la pension du régime général et de l'Agirc-Arrco, sans blocage légal jusqu'à la retraite. En contrepartie, elles n'offrent pas la déduction fiscale à l'entrée du PER, et leur valeur comme leurs revenus ne sont pas garantis.
          </Reponse>
          <p>
            Un salarié dispose déjà de la pension de base et de la retraite complémentaire (voir <LienSal slug="regime-general-agirc-arrco-salaries" />). L'écart avec le dernier salaire dépend de la carrière : <LienSal slug="pension-moyenne-taux-remplacement-salaries" /> en donne les repères. Le PER répond à un besoin précis (épargne bloquée avec déduction) détaillé dans <LienSal slug="per-individuel-salarie" />. Les trois enveloppes ci-dessous répondent à d'autres besoins : disponibilité, revenus réguliers, transmission. Pour une vue d'ensemble hors PER, voir aussi <Link to="/guide/completer-sa-retraite-sans-per">compléter sa retraite sans PER</Link>.
          </p>

          <h2 id="assurance-vie">Assurance-vie : que change l'ancienneté de 8 ans ?</h2>
          <Reponse>
            Après {AV_RACHAT.dureeTauxReduitAnnees} ans, les gains inclus dans un rachat bénéficient d'un abattement annuel de {euros(FISCALITE.avAbattementAnnuelSeul)} pour une personne seule ({euros(FISCALITE.avAbattementAnnuelCouple)} pour un couple). L'excédent est imposé à {pct(FISCALITE.avTauxReduitApres8Ans)} pour les primes jusqu'à {euros(AV_RACHAT.seuilPrimesTauxReduit)}. Les prélèvements sociaux de {pct(FISCALITE.prelevementsSociaux.assuranceVie)} restent dus.
          </Reponse>
          <p>
            L'assurance-vie n'est pas bloquée : le salarié peut racheter tout ou partie du contrat à tout moment, avec une fiscalité portant uniquement sur la part de gains du rachat. Elle propose en général un fonds en euros (capital garanti par l'assureur, sous déduction des frais de gestion) et des unités de compte (valeur variable, perte en capital possible). Le contrat peut aussi être converti en rente viagère. Le détail de l'optimisation est traité dans <Link to="/strategies/assurance-vie-retraite">la stratégie assurance-vie pour la retraite</Link>.
          </p>
          <Tableau
            legende={`Exemple illustratif — ${C.maj} : rachat partiel d'un contrat de plus de ${AV_RACHAT.dureeTauxReduitAnnees} ans, personne seule, primes versées après le ${AV_RACHAT.datePivotPrimes}, prélèvements sociaux supposés non encore prélevés`}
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
            Cet exemple n'est ni une projection ni un conseil : les gains, la composition des supports et la situation fiscale du foyer changent le résultat. Les règles pour les primes versées avant le {AV_RACHAT.datePivotPrimes} et pour les contrats de moins de {AV_RACHAT.dureeTauxReduitAnnees} ans diffèrent. Les frais (versements, gestion du contrat, supports) réduisent le rendement net et sont à comparer contrat par contrat.
          </p>

          <h2 id="scpi">SCPI : revenus, frais et liquidité</h2>
          <Reponse>
            Une SCPI collecte des capitaux pour acquérir un parc immobilier et distribuer les loyers nets aux porteurs de parts. Les revenus ne sont pas garantis, la valeur de la part peut baisser, les frais de souscription réduisent le capital investi et la revente n'est pas assurée à tout moment.
          </Reponse>
          <p>
            Selon l'ASPIM, le taux de distribution moyen des SCPI a été de {m.tauxDistribution2025} % en 2025, avec une variation du prix de part moyen de {String(m.variationPrixPart2025).replace(".", ",")} % la même année : un taux de distribution n'est pas un rendement garanti, et les performances passées ne préjugent pas des résultats futurs. Fin 2025, les parts en attente de retrait représentaient {m.partsEnAttente2025Md} milliard d'euros, soit {m.partsEnAttente2025Pct} % de la capitalisation, ce qui illustre le risque de liquidité. L'indicateur de risque du document d'informations clés (DIC) s'échelonne de 1 à {m.dicIndicateurRisqueEchelle} ; il est à lire pour chaque SCPI, ainsi que la durée de détention recommandée.
          </p>
          <Tableau
            legende={`Exemple illustratif — ${C.maj} : effet des frais de souscription et d'une baisse du prix de part, hors loyers perçus`}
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
            Les frais de souscription cités par l'AMF vont d'environ {m.fraisSouscriptionAmfMin} % à {m.fraisSouscriptionAmfMax} % selon la SCPI. Les loyers perçus en direct sont imposés comme des revenus fonciers (tranche marginale d'imposition et prélèvements sociaux de {pct(FISCALITE.prelevementsSociaux.immobilier)}), la plus-value de cession relevant du régime des plus-values immobilières. Détenir des SCPI dans une assurance-vie change la fiscalité et la liquidité : voir <Link to="/guide/scpi-assurance-vie-ou-per">SCPI en direct, assurance-vie ou PER</Link> et <Link to="/strategies/immobilier-retraite">la stratégie immobilier pour la retraite</Link>.
          </p>

          <h2 id="lmnp">LMNP : loyers meublés, limites et fiscalité</h2>
          <Reponse>
            Le LMNP est la location meublée exercée à titre non professionnel : les loyers relèvent des bénéfices industriels et commerciaux, au micro-BIC avec abattement forfaitaire ou au régime réel avec amortissement. Le salarié porte un risque de vacance locative, de travaux, de baisse de valeur et d'illiquidité du bien.
          </Reponse>
          <p>
            Le micro-BIC s'applique sous un seuil de recettes ({euros(V3_REG_LOCATIFS.microBicLongueDureeRevenus2026)} pour les revenus 2026 en location meublée de longue durée ou de tourisme classé, selon Service-public F32744), avec un abattement de {abattMicro} %. Au-delà, ou sur option, le régime réel permet de déduire les charges et d'amortir le bien. Le statut de loueur professionnel (LMP) s'applique au-delà de {euros(IMMO.lmnp.seuilRecettesLmp)} de recettes si elles dépassent les autres revenus d'activité du foyer, avec des règles différentes. Les déficits de LMNP ne s'imputent que sur les revenus meublés non professionnels, avec un report de {IMMO.lmnp.deficitReportAnnees} ans.
          </p>
          <Tableau
            legende={`Exemple illustratif — ${C.maj} : micro-BIC, loyers de ${euros(lm.recettesAnnuelles)} par an, tranche marginale de ${lm.tmiPct} %, avant charges réelles et sans projection`}
            colonnes={["Hypothèse ou résultat", "Valeur"]}
            lignes={[
              ["Loyers meublés annuels", euros(lm.recettesAnnuelles)],
              [`Base imposable après abattement de ${abattMicro} %`, euros(baseMicro)],
              [`Impôt sur le revenu à ${lm.tmiPct} %`, euros(irLmnp)],
              [`Prélèvements sociaux à ${pct(IMMO.lmnp.psMeuble)}`, euros(psLmnp)],
            ]}
          />
          <p>
            À la revente, l'amortissement déduit au régime réel est réintégré dans le calcul de la plus-value pour les cessions intervenues depuis la loi de finances pour 2025 ({IMMO.lmnp.texteReintegration}). Les dispositifs de réduction d'impôt de type Censi-Bouvard ont cessé de s'appliquer pour les acquisitions postérieures au {IMMO.lmnp.censiBouvardFin}. Un investissement en résidence gérée dépend de l'exploitant et du bail commercial. Voir <Link to="/guide/lmnp-risques">les risques du LMNP</Link> et <Link to="/guide/lmnp-ou-locatif-nu">LMNP ou locatif nu</Link>. Les règles fiscales évoluent régulièrement : se référer aux textes en vigueur.
          </p>

          <h2 id="comparer">Comment situer ces enveloppes entre elles et par rapport au PER ?</h2>
          <Reponse>
            Le PER bloque l'épargne mais ouvre une déduction à l'entrée ; l'assurance-vie reste disponible avec une fiscalité allégée sur les gains après huit ans ; la SCPI et le LMNP visent des revenus immobiliers, avec moins de liquidité. Aucune n'est préférable en soi : tout dépend de l'horizon, de la fiscalité et du besoin de disponibilité.
          </Reponse>
          <Tableau
            legende="Lecture comparative — éléments de principe, à vérifier contrat par contrat"
            colonnes={["Enveloppe", "Liquidité", "Fiscalité principale", "Risque principal"]}
            lignes={[
              ["Assurance-vie", "Rachat possible à tout moment", "Gains imposés au rachat ; régime allégé après 8 ans", "Perte en capital sur les unités de compte ; frais"],
              ["SCPI", "Revente non garantie, délais possibles", "Revenus fonciers (en direct) ; plus-value immobilière", "Baisse de la valeur de part ; vacance locative"],
              ["LMNP", "Revente du bien, délais et frais", "BIC (micro ou réel) ; réintégration des amortissements", "Vacance, travaux, baisse de valeur du bien"],
              ["PER (pour mémoire)", "Bloqué jusqu'à la retraite, sauf cas légaux", "Déduction à l'entrée, imposition à la sortie", "Perte en capital sur les supports risqués ; frais"],
            ]}
          />
          <p>
            Le comparatif détaillé figure dans <LienSal slug="comparatif-per-assurance-vie-immobilier-salaries" />. Pour s'organiser dans le temps, voir <LienSal slug="calendrier-preparation-retraite-salarie" /> ; à l'approche du départ, <LienSal slug="salarie-proche-retraite-que-faire" /> précise les arbitrages entre capital et revenus.
          </p>

          <h2 id="risques">Quels risques et quelles limites avant de choisir ?</h2>
          <Reponse>
            Les principaux risques sont la perte en capital, l'illiquidité (SCPI, LMNP), les frais cumulés, le risque fiscal lié aux changements de règles et la concentration sur un seul actif. Un investissement à crédit amplifie les pertes. Ces choix s'apprécient avec la situation de chacun : patrimoine, revenus, horizon et objectifs.
          </Reponse>
          <p>
            Avant de souscrire, lire le document d'informations clés et la notice, vérifier les frais, la durée de détention recommandée et les conditions de sortie. Le recours au crédit pour un investissement locatif ou en SCPI fait peser sur le foyer une charge qui subsiste même si les revenus baissent. La diversification n'élimine pas le risque de perte. Un bilan de situation permet de mettre ces éléments en regard de l'ensemble du patrimoine : voir <LienSal slug="offre-bilan-retraite-salaries" /> et le <Link to="/bilan-retraite">bilan retraite</Link>.
          </p>

          <ARetenir
            points={[
              "Assurance-vie, SCPI et LMNP complètent la pension d'un salarié sans blocage légal, mais sans déduction à l'entrée ni garantie de rendement.",
              `Après ${AV_RACHAT.dureeTauxReduitAnnees} ans, l'assurance-vie bénéficie d'un abattement annuel sur les gains et d'un taux d'IR réduit, les prélèvements sociaux restant dus.`,
              "Une SCPI expose à la baisse de la valeur de part et à un risque de liquidité ; les frais de souscription réduisent le capital investi.",
              "Le LMNP relève des BIC : micro ou réel, avec réintégration des amortissements à la revente et risques locatifs.",
              "Le choix dépend de l'horizon, de la fiscalité, du besoin de liquidité et de la capacité à supporter une perte.",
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
      <CtaBanner title="Un échange de 15 minutes pour situer ces enveloppes dans votre retraite de salarié." />
    </>
  );
}
