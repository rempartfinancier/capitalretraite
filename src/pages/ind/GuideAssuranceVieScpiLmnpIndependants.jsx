import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { AV_RACHAT, FISCALITE, V5_LMNP_PS, euros, pct } from "../../components/hypotheses.js";
import { IND_S15 as C } from "../../components/hypotheses-ind.js";
import meta from "./GuideAssuranceVieScpiLmnpIndependants.meta.js";

export default function GuideAssuranceVieScpiLmnpIndependants() {
  const psAv = FISCALITE.prelevementsSociaux.assuranceVie;
  return (
    <>
      <EnTeteInd
        h1={meta.h1 || meta.title}
        sub="Pour un indépendant, la retraite obligatoire laisse souvent un écart avec le revenu d'activité. L'assurance-vie, la SCPI et le LMNP sont trois façons de le compléter, avec chacune ses risques, ses frais et sa fiscalité."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Assurance-vie, SCPI et LMNP ne remplacent ni la retraite obligatoire ni le PER : ce sont des placements souples, sans avantage fiscal à
            l'entrée, qui complètent une retraite d'indépendant (artisan, commerçant, gérant majoritaire, micro-entrepreneur). Aucun ne garantit un
            revenu : l'assurance-vie peut perdre en capital sur ses unités de compte, la SCPI est peu liquide, le LMNP dépend du marché locatif.
            Chiffres officiels consultés en {C.dateConsultation}.
          </EnBref>
          <Sommaire
            items={[
              ["role", "Quel rôle pour ces trois placements ?"],
              ["assurance-vie", "L'assurance-vie : souplesse, risques et fiscalité"],
              ["scpi", "La SCPI : revenus immobiliers, liquidité limitée"],
              ["lmnp", "Le LMNP : location meublée, cotisations et revente"],
              ["independant", "Ce qui change pour un indépendant"],
              ["choisir", "Comment articuler ces placements avec le PER ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Assurance-vie">
            Contrat d'épargne souscrit auprès d'un assureur, investi en fonds en euros (capital garanti par l'assureur) et/ou en unités de compte (sans
            garantie du capital), dont les gains ne sont imposés qu'au rachat.
          </Definition>
          <Definition terme="SCPI">
            Société civile de placement immobilier : véhicule collectif qui détient un parc immobilier locatif et verse à ses associés des revenus issus
            des loyers, sans garantie de rendement ni de capital.
          </Definition>
          <Definition terme="LMNP (loueur en meublé non professionnel)">
            Statut fiscal du particulier qui loue un logement meublé de façon non professionnelle ; au-delà de seuils de recettes, la location meublée
            devient professionnelle pour les cotisations sociales.
          </Definition>

          <h2 id="role">Quel rôle pour l'assurance-vie, la SCPI et le LMNP dans une retraite d'indépendant ?</h2>
          <Reponse>
            Ils complètent la retraite obligatoire sans la remplacer. L'assurance-vie sert de réserve de capital disponible et transmissible, la SCPI
            et le LMNP de source de revenus immobiliers. Aucun n'ouvre de droits à pension ni ne garantit un revenu : leur utilité dépend de l'horizon,
            du risque accepté et du patrimoine déjà détenu.
          </Reponse>
          <p>
            Un indépendant cumule souvent un risque de concentration : son entreprise porte à la fois son revenu et une grande partie de son patrimoine.
            Ces placements peuvent diversifier cet ensemble, à condition d'en connaître les contreparties. Pour l'épargne spécifiquement retraite,
            voir notre guide <LienInd slug="per-madelin-tns-independants" /> ; pour une comparaison des enveloppes côte à côte, voir{" "}
            <LienInd slug="comparatif-per-assurance-vie-scpi-independants" />. Le niveau de pension à compléter est présenté dans{" "}
            <LienInd slug="pension-moyenne-taux-remplacement-independants" />.
          </p>
          <Tableau
            legende="Rôles possibles, simplifiés — sans classement ni recommandation de produit"
            colonnes={["", "Assurance-vie", "SCPI", "LMNP"]}
            lignes={[
              ["Nature", "Enveloppe d'épargne (fonds euros, unités de compte)", "Immobilier locatif détenu collectivement (parts)", "Immobilier meublé détenu en direct"],
              ["Source de complément", "Rachats programmés ou rente viagère", "Loyers distribués", "Loyers perçus"],
              ["Risque principal", "Perte en capital sur les unités de compte ; frais", "Baisse du prix de part, vacance locative, revenus variables", "Vacance, travaux, endettement, concentration sur un bien"],
              ["Liquidité", "Rachat possible à tout moment, fiscalité selon l'ancienneté", "Faible : délai de retrait potentiellement indéterminé", "Faible : dépend de la vente du bien"],
              ["Avantage fiscal à l'entrée", "Aucun", "Aucun (hors dispositifs spécifiques)", "Aucun"],
            ]}
          />

          <h2 id="assurance-vie">Quelle fiscalité pour l'assurance-vie quand on complète sa retraite ?</h2>
          <Reponse>
            Pour des primes versées depuis le 27 septembre 2017, les gains rachetés après 8 ans sont imposés à {pct(FISCALITE.avTauxReduitApres8Ans)} sous
            conditions, après un abattement annuel de {euros(FISCALITE.avAbattementAnnuelSeul)} pour une personne seule ou{" "}
            {euros(FISCALITE.avAbattementAnnuelCouple)} pour un couple. Les prélèvements sociaux de {pct(psAv)} s'appliquent aux gains, en plus de cet impôt.
          </Reponse>
          <p>
            Le taux réduit dépend aussi du montant global de primes non remboursées : au-delà de {euros(AV_RACHAT.seuilPrimesTauxReduit)} sur l'ensemble
            des contrats, la fraction concernée est imposée à {pct(FISCALITE.pfuIR)}. Avant 8 ans, le taux est de {pct(FISCALITE.pfuIR)} (ou le barème sur
            option). Détail et exemples chiffrés dans notre guide sur le{" "}
            <Link to="/guide/assurance-vie-apres-8-ans-fiscalite-et-rente">rachat d'assurance-vie après 8 ans</Link>.
          </p>
          <p>
            Côté risques : les unités de compte peuvent perdre de la valeur, les frais (versement, gestion, arbitrage) réduisent le rendement net, et le
            fonds en euros n'a pas de rendement fixé à l'avance. En cas de décès, les capitaux sont transmis hors succession dans les limites suivantes
            (service-public.gouv.fr, fiche F22414) :
          </p>
          <Tableau
            legende="Assurance-vie au décès de l'assuré — primes versées avant ou après 70 ans"
            colonnes={["Primes versées", "Traitement fiscal"]}
            lignes={[
              ["Jusqu'à 70 ans", `Exonération jusqu'à ${euros(C.avDecesAbattementParBeneficiaire)} par bénéficiaire, puis ${pct(C.avDecesTauxIntermediaire)} jusqu'à ${euros(C.avDecesSeuilTauxMajore)}, puis ${pct(C.avDecesTauxMajore)} au-delà`],
              ["Après 70 ans", `Exonération des seuls ${euros(C.avDecesAbattementApres70Ans)}, partagés entre les bénéficiaires ; au-delà, droits de succession`],
              ["Conjoint marié ou partenaire de Pacs", "Exonération totale"],
            ]}
          />
          <p>
            Cette dimension intéresse directement la protection de la famille d'un indépendant : voir{" "}
            <LienInd slug="protection-conjoint-independant" />.
          </p>

          <h2 id="scpi">Quels sont les risques d'une SCPI pour compléter sa retraite ?</h2>
          <Reponse>
            Selon l'AMF, le rendement et le capital d'une SCPI ne sont pas garantis. Les principaux risques sont la variation des loyers distribués, la
            baisse du prix de la part et la liquidité : les parts ne sont pas cotées et un délai de retrait peut être indéterminé. Des frais d'entrée
            s'ajoutent au prix de souscription.
          </Reponse>
          <p>
            L'AMF indique une durée de détention usuelle de {C.scpiDureeRecommandee} et rappelle de ne pas y placer une somme dont on pourrait avoir besoin
            à court terme. Les revenus distribués relèvent en principe des revenus fonciers, imposés au barème avec des prélèvements sociaux de{" "}
            {pct(FISCALITE.prelevementsSociaux.immobilier)} (service-public.gouv.fr, fiche F2329, vérifiée le 30 juin 2026) ; la fiscalité varie selon le
            mode de détention (en direct, en assurance-vie, à crédit, en nue-propriété) et selon la localisation des immeubles. Les frais d'entrée varient d'une société à l'autre et ne sont pas chiffrés ici : le document d'informations
            clés de chaque SCPI précise ses frais, sa durée recommandée et ses risques. Pour le détail produit, voir nos guides{" "}
            <Link to="/guide/scpi-preparer-sa-retraite">SCPI et retraite</Link> et{" "}
            <Link to="/guide/scpi-ou-lmnp-pour-completer-sa-retraite">SCPI ou LMNP</Link>.
          </p>

          <h2 id="lmnp">Le LMNP complète-t-il une retraite d'indépendant, et à quelles conditions ?</h2>
          <Reponse>
            La location meublée peut produire un revenu, mais elle expose à la vacance, aux travaux et à la concentration sur un bien. Elle reste
            non professionnelle tant que les recettes annuelles ne dépassent pas {euros(C.lmpSeuilRecettes)}. Au-delà, des cotisations sociales
            s'ajoutent, selon le type de location. La revente suit des règles de plus-value spécifiques.
          </Reponse>
          <p>
            Côté impôt, le micro-BIC applique un abattement forfaitaire : {pct(C.microBicLongueDureeAbattementPct)} pour une location meublée de longue
            durée (plafond de {euros(C.microBicLongueDureeSeuil2026)} de recettes pour les revenus 2026), {pct(C.microBicNonClasseAbattementPct)} pour un
            meublé de tourisme non classé (plafond de {euros(C.microBicNonClasseSeuil)}), selon service-public.gouv.fr, fiche F32744 (vérifiée le 15 avril
            2026). Au-delà de ces plafonds, le régime réel s'applique. Les prélèvements sociaux sur les revenus de location meublée non professionnelle
            sont de {pct(V5_LMNP_PS.lmnpBicPct)} ; ce taux, repris des tables de l'espace, se confirme sur la fiche F2329 à la date de l'opération. La caisse de rattachement d'un loueur devenu professionnel est précisée par la fiche F34102, que nous ne détaillons pas ici.
          </p>
          <p>
            À la revente, les amortissements déduits au régime réel sont réintégrés dans le calcul de la plus-value pour les cessions postérieures au 15
            février 2025 (loi de finances pour 2025) : l'avantage tiré de l'amortissement pendant la détention peut ainsi se retrouver imposé à la
            sortie. Les exceptions (par exemple certaines résidences gérées, ou les amortissements antérieurs à 2025) et les modalités de calcul ne sont pas détaillées ici : elles se lisent au BOFiP. Les règles sont techniques et évoluent : un expert-comptable ou un notaire les vérifie avant tout achat ou toute cession.
          </p>

          <h2 id="independant">Qu'est-ce qui change pour un indépendant par rapport à un salarié ?</h2>
          <Reponse>
            Trois points : le revenu d'un indépendant est plus variable, donc l'épargne mensuelle régulière est moins évidente ; une partie du
            patrimoine est déjà investie dans l'entreprise ; et la cession de celle-ci peut dégager un capital à replacer. Ces éléments conditionnent
            le choix des supports et le besoin de liquidité.
          </Reponse>
          <p>
            Les revenus de LMNP au-delà du seuil de recettes entrent dans les cotisations sociales (voir plus haut), ce qui pèse sur le rendement net
            d'un indépendant déjà cotisant. Le capital issu de la cession d'un fonds de commerce ou de parts peut alimenter une assurance-vie ou un
            achat immobilier, mais la cession ne remplace pas une retraite : voir <LienInd slug="cession-entreprise-fonds-de-commerce-retraite" />.
          </p>

          <h2 id="choisir">Comment articuler ces placements avec le PER ?</h2>
          <Reponse>
            Le PER offre en principe une déduction des versements mais bloque l'épargne jusqu'à la retraite, hors cas de déblocage anticipé. L'assurance-vie,
            la SCPI et le LMNP restent disponibles mais sans déduction. Selon la situation, ils peuvent se combiner : l'arbitrage dépend de la tranche
            d'imposition, de l'horizon et du besoin de liquidité.
          </Reponse>
          <p>
            Aucun ordre universel n'existe. Un échange avec un conseiller permet d'examiner la situation d'ensemble : revenus, protection du conjoint,
            patrimoine professionnel, horizon de départ. Notre <Link to="/simulateur-retraite">simulateur retraite</Link> aide à situer l'écart à
            compléter, et le <Link to="/bilan-retraite">bilan retraite</Link> propose un cadrage personnalisé. Voir aussi notre comparaison{" "}
            <Link to="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</Link> ; pour un accompagnement, voir{" "}
            <LienInd slug="offre-bilan-retraite-independants" />.
          </p>

          <ARetenir
            points={[
              "Assurance-vie, SCPI et LMNP complètent la retraite obligatoire et le PER ; aucun ne garantit un revenu et aucun n'ouvre de droits à pension.",
              "L'assurance-vie est la plus souple (rachats, transmission) mais ses unités de compte peuvent perdre en capital ; la SCPI et le LMNP sont peu liquides.",
              "La fiscalité dépend de l'enveloppe, de l'ancienneté et de la situation : les taux et seuils se lisent sur les fiches officielles de l'année.",
              "Pour un indépendant, la concentration du patrimoine dans l'entreprise et la variabilité des revenus pèsent sur le choix des supports.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public.gouv.fr — Assurance-vie : fiscalité (F22414)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22414" },
              { label: "Service-public.gouv.fr — Cotisations sociales de la location meublée (F34102)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34102" },
              { label: "Service-public.gouv.fr — Micro-BIC (F32744)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F32744" },
              { label: "Service-public.gouv.fr — Prélèvements sociaux (F2329)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329" },
              { label: "AMF — Investir en SCPI, est-ce pour vous ?", url: "https://www.amf-france.org/fr/espace-epargnants/comprendre-les-produits-financiers/placements-collectifs/investir-en-scpi-est-ce-pour-vous" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={[
              "comparatif-per-assurance-vie-scpi-independants",
              "per-madelin-tns-independants",
              "cession-entreprise-fonds-de-commerce-retraite",
              "pension-moyenne-taux-remplacement-independants",
              "offre-bilan-retraite-independants",
              "protection-conjoint-independant",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/per-vs-assurance-vie-retraite", "PER ou assurance-vie"],
              ["/guide/scpi-ou-lmnp-pour-completer-sa-retraite", "SCPI ou LMNP pour compléter sa retraite"],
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
