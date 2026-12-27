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
        sub="La retraite obligatoire d'un indépendant est souvent bien inférieure à son revenu d'activité. Assurance-vie, SCPI ou LMNP : ce que chacun rapporte, risque et coûte pour combler l'écart."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Assurance-vie, SCPI et LMNP ne remplacent ni la retraite obligatoire ni le PER : ce sont des placements sans blocage jusqu'à la retraite, mais sans avantage fiscal à l'entrée, qui complètent la pension d'indépendant (artisan, commerçant, gérant majoritaire, micro-entrepreneur). Aucun ne garantit un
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
              ["choisir", "Par quoi commencer, PER compris ?"],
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
            et le LMNP de source de revenus immobiliers. Aucun n'ouvre de droits à pension ni ne garantit un revenu. Si votre épargne est encore mince, commencez par l'assurance-vie, la seule des trois qui reste vraiment disponible.
          </Reponse>
          <p>
            L'entreprise d'un indépendant porte souvent à la fois son revenu et une grande partie de son patrimoine. Si elle va mal, tout baisse en même temps : épargner ailleurs réduit ce risque. Pour l'épargne retraite proprement dite, voir <LienInd slug="per-madelin-tns-independants" /> ; pour une comparaison côte à côte, voir{" "}
            <LienInd slug="comparatif-per-assurance-vie-scpi-independants" />. Pour savoir combien il vous manquera, voir{" "}
            <LienInd slug="pension-moyenne-taux-remplacement-independants" />.
          </p>
          <Tableau
            legende="Assurance-vie, SCPI et LMNP en résumé"
            colonnes={["", "Assurance-vie", "SCPI", "LMNP"]}
            lignes={[
              ["Nature", "Contrat d'épargne (fonds euros, unités de compte)", "Immobilier locatif détenu collectivement (parts)", "Immobilier meublé détenu en direct"],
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
            option). Vous trouverez des exemples chiffrés dans notre guide sur le{" "}
            <Link to="/guide/assurance-vie-apres-8-ans-fiscalite-et-rente">rachat d'assurance-vie après 8 ans</Link>.
          </p>
          <p>
            Côté risques : les unités de compte peuvent perdre de la valeur, les frais (versement, gestion, arbitrage) réduisent le rendement net, et le
            fonds en euros n'a pas de rendement fixé à l'avance. En cas de décès, les capitaux sont transmis hors succession dans les limites suivantes
            (service-public.gouv.fr, fiche F22414) :
          </p>
          <Tableau
            legende="Assurance-vie au décès de l'assuré, primes versées avant ou après 70 ans"
            colonnes={["Primes versées", "Traitement fiscal"]}
            lignes={[
              ["Jusqu'à 70 ans", `Exonération jusqu'à ${euros(C.avDecesAbattementParBeneficiaire)} par bénéficiaire, puis ${pct(C.avDecesTauxIntermediaire)} jusqu'à ${euros(C.avDecesSeuilTauxMajore)}, puis ${pct(C.avDecesTauxMajore)} au-delà`],
              ["Après 70 ans", `Exonération des seuls ${euros(C.avDecesAbattementApres70Ans)}, partagés entre les bénéficiaires ; au-delà, droits de succession`],
              ["Conjoint marié ou partenaire de Pacs", "Exonération totale"],
            ]}
          />
          <p>
            C'est un vrai atout si votre conjoint dépend de vos revenus : voir{" "}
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
            mode de détention (en direct, en assurance-vie, à crédit, en nue-propriété) et selon la localisation des immeubles. Les frais d'entrée varient beaucoup d'une société à l'autre : regardez-les dans le document d'informations clés avant de souscrire. Pour aller plus loin, voir nos guides{" "}
            <Link to="/guide/scpi-preparer-sa-retraite">SCPI et retraite</Link> et{" "}
            <Link to="/guide/scpi-ou-lmnp-pour-completer-sa-retraite">SCPI ou LMNP</Link>.
          </p>

          <h2 id="lmnp">Le LMNP est-il adapté à la retraite d'un indépendant ?</h2>
          <Reponse>
            La location meublée peut apporter un revenu, si vous acceptez la vacance, les travaux et le fait de tout miser sur un bien. Elle reste
            non professionnelle tant que les recettes annuelles ne dépassent pas {euros(C.lmpSeuilRecettes)}. Au-delà, des cotisations sociales
            s'ajoutent, selon le type de location. La revente suit des règles de plus-value spécifiques.
          </Reponse>
          <p>
            Côté impôt, le micro-BIC applique un abattement forfaitaire : {pct(C.microBicLongueDureeAbattementPct)} pour une location meublée de longue
            durée (plafond de {euros(C.microBicLongueDureeSeuil2026)} de recettes pour les revenus 2026), {pct(C.microBicNonClasseAbattementPct)} pour un
            meublé de tourisme non classé (plafond de {euros(C.microBicNonClasseSeuil)}), selon service-public.gouv.fr, fiche F32744 (vérifiée le 15 avril
            2026). Au-delà de ces plafonds, le régime réel s'applique. Les prélèvements sociaux sur les revenus de location meublée non professionnelle
            sont de {pct(V5_LMNP_PS.lmnpBicPct)} ; vérifiez ce taux sur la fiche F2329 au moment d'acheter. Si vous dépassez le seuil et devenez loueur professionnel, la fiche F34102 indique votre caisse.
          </p>
          <p>
            À la revente, les amortissements déduits au régime réel sont réintégrés dans le calcul de la plus-value pour les cessions postérieures au 15
            février 2025 (loi de finances pour 2025) : vous risquez donc de payer à la sortie une partie de l'impôt évité pendant la location. Il y a des exceptions, par exemple pour certaines résidences gérées, et le cas des amortissements antérieurs à 2025 est traité au BOFiP. Avant d'acheter ou de vendre, faites faire le calcul par un expert-comptable ou un notaire.
          </p>

          <h2 id="independant">Qu'est-ce qui change pour un indépendant par rapport à un salarié ?</h2>
          <Reponse>
            Trois choses : votre revenu varie, donc épargner la même somme chaque mois est plus difficile ; une partie de votre patrimoine est déjà dans l'entreprise ; et sa vente peut vous apporter un capital à replacer. Gardez donc une réserve disponible plus importante qu'un salarié avant d'acheter de l'immobilier.
          </Reponse>
          <p>
            Au-delà du seuil de recettes, la location meublée supporte des cotisations sociales, en plus de celles que vous payez déjà. L'argent de la vente d'un fonds de commerce ou de parts peut aller vers une assurance-vie ou un achat immobilier, mais ne comptez pas sur cette seule vente pour votre retraite : voir <LienInd slug="cession-entreprise-fonds-de-commerce-retraite" />.
          </p>

          <h2 id="choisir">Par quoi commencer, PER compris ?</h2>
          <Reponse>
            Commencez par une réserve disponible, en assurance-vie par exemple. Ajoutez le PER si votre tranche d'imposition est élevée : les versements sont en principe déductibles, mais bloqués jusqu'à la retraite, hors cas de déblocage anticipé. La SCPI et le LMNP viennent ensuite, avec de l'argent dont vous n'aurez pas besoin avant longtemps.
          </Reponse>
          <p>
            Adaptez cet ordre à votre cas : protection du conjoint, valeur de l'entreprise, date de départ. Notre <Link to="/simulateur-retraite">simulateur retraite</Link> estime l'écart à combler, et le <Link to="/bilan-retraite">bilan retraite</Link> permet d'en parler. Voir aussi notre comparaison{" "}
            <Link to="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</Link> ; et, si vous voulez être accompagné,{" "}
            <LienInd slug="offre-bilan-retraite-independants" />.
          </p>

          <ARetenir
            points={[
              "Assurance-vie, SCPI et LMNP complètent la retraite obligatoire et le PER ; aucun ne garantit un revenu et aucun n'ouvre de droits à pension.",
              "L'assurance-vie est la plus souple (rachats, transmission) mais ses unités de compte peuvent perdre en capital ; la SCPI et le LMNP sont peu liquides.",
              "Ordre raisonnable : une réserve en assurance-vie, le PER si votre tranche est élevée, puis l'immobilier avec de l'argent placé pour longtemps.",
              "Avec un revenu variable et un patrimoine déjà dans l'entreprise, gardez plus d'épargne disponible qu'un salarié.",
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
