import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { AV_RACHAT, FISCALITE, IMMO, TRANSMISSION, euros, pct } from "../../components/hypotheses.js";
import meta from "./GuideAssuranceVieScpiLmnp.meta.js";

export default function GuideAssuranceVieScpiLmnp() {
  const M = IMMO.scpiMarche;
  const L = IMMO.lmnp;
  const ps = FISCALITE.prelevementsSociaux.assuranceVie;

  return (
    <>
      <EnTetePL
        h1={meta.h1}
        sub="Ce que peuvent apporter l'assurance-vie, les SCPI et le LMNP à un professionnel libéral en plus de ses pensions et de son PER : rôle de chacun, liquidité, transmission, revenus et risques."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            En complément des pensions de sa caisse et d'un éventuel PER, un libéral peut constituer une épargne hors enveloppe retraite. L'assurance-vie reste disponible et se transmet dans un cadre fiscal particulier ; les SCPI et le LMNP visent des revenus locatifs, avec une liquidité plus faible. Aucun de ces supports n'offre de revenu garanti : chacun comporte un risque de perte en capital ou de baisse de revenus.
          </EnBref>
          <Sommaire
            items={[
              ["pourquoi", "Pourquoi compléter sa retraite hors enveloppe retraite ?"],
              ["assurance-vie", "Quel rôle pour l'assurance-vie ?"],
              ["scpi", "Quel rôle pour les SCPI ?"],
              ["lmnp", "Quel rôle pour le LMNP ?"],
              ["comparer", "Comment comparer liquidité, transmission, revenus et risques ?"],
              ["articuler", "Comment articuler ces supports avec le PER et la société d'exercice ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Épargne hors enveloppe retraite">
            placements qui ne sont pas fiscalement dédiés à la retraite, comme l'assurance-vie, les parts de SCPI ou un bien en location meublée, et dont l'épargnant décide librement de l'usage et du moment de sortie.
          </Definition>

          <h2 id="pourquoi">Pourquoi compléter sa retraite hors enveloppe retraite ?</h2>
          <Reponse>
            Les pensions d'un libéral dépendent de sa caisse et de ses revenus passés, et peuvent représenter une part modeste du revenu d'activité. Une épargne personnelle permet d'ajouter une ressource, de garder des fonds disponibles avant la retraite et de préparer la transmission, sans lier toute la somme à l'âge de départ.
          </Reponse>
          <p>
            Le taux de remplacement varie fortement selon la profession et la carrière : voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" /> pour situer l'ordre de grandeur. Le PER est le dispositif dédié, avec déduction à l'entrée dans des plafonds : il est présenté dans <LienPL slug="per-madelin-liberaux" />. L'épargne hors enveloppe retraite s'ajoute à ces briques, avec des règles de disponibilité et de fiscalité différentes. Le guide <Link to="/guide/completer-sa-retraite-sans-per">compléter sa retraite sans PER</Link> en détaille les logiques générales.
          </p>

          <h2 id="assurance-vie">Quel rôle pour l'assurance-vie ?</h2>
          <Reponse>
            L'assurance-vie sert de réserve disponible : les sommes peuvent être retirées à tout moment, avec une fiscalité de rachat qui s'allège après huit ans. Elle sert aussi à transmettre, car les capitaux versés à un bénéficiaire désigné bénéficient d'un cadre successoral spécifique. Selon les supports choisis, le capital peut fluctuer.
          </Reponse>
          <p>
            Un contrat peut contenir un fonds en euros, dont le capital est garanti par l'assureur dans les conditions du contrat, et des unités de compte, exposées aux marchés et sans garantie en capital. Les frais (entrée, gestion, supports) réduisent le résultat : voir <Link to="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</Link> et <Link to="/guide/risques-assurance-vie">les risques de l'assurance-vie</Link>.
          </p>
          <Tableau
            legende="Assurance-vie : repères fiscaux (barèmes en vigueur à la date de consultation)"
            colonnes={["Point", "Repère"]}
            lignes={[
              ["Rachat après 8 ans — abattement annuel sur les gains", `${euros(FISCALITE.avAbattementAnnuelSeul)} (personne seule), ${euros(FISCALITE.avAbattementAnnuelCouple)} (couple)`],
              ["Taux d'impôt sur les gains après 8 ans", `${pct(FISCALITE.avTauxReduitApres8Ans)} jusqu'à ${euros(AV_RACHAT.seuilPrimesTauxReduit)} de primes versées, ${pct(FISCALITE.pfuIR)} au-delà`],
              ["Prélèvements sociaux sur les gains", pct(ps)],
              ["Transmission : abattement par bénéficiaire (primes versées avant 70 ans)", euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)],
              ["Transmission : abattement global (primes versées après 70 ans, sur les primes seulement)", euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)],
            ]}
          />
          <p>
            Seule la part de gains d'un rachat est imposée. Ces taux, abattements et prélèvements sociaux sont ceux en vigueur à la date de consultation (décembre 2026) : ils peuvent être modifiés par une loi de finances ou de financement de la Sécurité sociale et se reconfirment sur service-public.gouv.fr avant tout rachat. Les règles précises (primes avant ou après le 27 septembre 2017, option pour le prélèvement forfaitaire, acompte) sont détaillées dans notre guide sur le <Link to="/guide/rachat-partiel-assurance-vie-imposition">rachat partiel d'une assurance-vie</Link>.
          </p>

          <h2 id="scpi">Quel rôle pour les SCPI ?</h2>
          <Reponse>
            Une SCPI permet de détenir indirectement de l'immobilier d'entreprise ou de santé sans le gérer, et de percevoir des revenus issus des loyers. Le capital n'est pas garanti, le prix de la part varie et la revente peut demander du temps. Le revenu dépend des loyers encaissés et n'est pas garanti.
          </Reponse>
          <p>
            Selon l'ASPIM, le taux de distribution moyen des SCPI a été de {pct(M.tauxDistribution2025)} en 2025, alors que le prix de part moyen a varié de {pct(M.variationPrixPart2025)} sur la même année. Un taux de distribution passé n'indique pas le revenu futur. Fin 2025, {M.partsEnAttente2025Md.toLocaleString("fr-FR")} milliards d'euros de parts, soit {pct(M.partsEnAttente2025Pct)} de la capitalisation, étaient en attente de retrait : un rappel que la liquidité n'est pas immédiate. Les frais de souscription, cités par l'AMF entre {pct(M.fraisSouscriptionAmfMin)} et {pct(M.fraisSouscriptionAmfMax)} pour les SCPI classiques, pèsent sur la durée de détention nécessaire.
          </p>
          <p>
            Les revenus sont imposés comme des revenus fonciers, et les parts peuvent relever de l'IFI selon le patrimoine. Voir <Link to="/guide/scpi-preparer-sa-retraite">les SCPI pour préparer sa retraite</Link>, <Link to="/guide/scpi-fiscalite-revenus-plus-values">leur fiscalité</Link> et <Link to="/guide/comment-choisir-une-scpi-checklist">la checklist pour les analyser</Link>.
          </p>

          <h2 id="lmnp">Quel rôle pour le LMNP ?</h2>
          <Reponse>
            Le LMNP consiste à louer un logement meublé en nom propre pour en tirer un revenu, avec un régime fiscal propre aux locations meublées. Il suppose de gérer ou de déléguer le bien, et expose à la vacance, aux travaux et à une variation du prix de revente. Le loyer n'est pas garanti.
          </Reponse>
          <p>
            Le loueur est professionnel (LMP) lorsque ses recettes annuelles dépassent {euros(L.seuilRecettesLmp)} et excèdent les autres revenus d'activité du foyer ; tant que l'une de ces deux conditions n'est pas remplie, il reste non professionnel (LMNP). Pour un libéral dont l'activité génère déjà des revenus élevés, la position par rapport à ces seuils est à vérifier chaque année, avec l'administration fiscale ou un expert-comptable.
          </p>
          <p>
            Depuis la loi de finances pour 2025 (article 84), les amortissements déduits sont réintégrés dans le calcul de la plus-value lors de la revente des biens loués meublés non professionnels, ce qui modifie l'intérêt fiscal de l'amortissement. Voir <Link to="/guide/lmnp-reforme-amortissement-plus-value">la réforme de l'amortissement LMNP</Link>, <Link to="/guide/lmnp-risques">les risques du LMNP</Link> et <Link to="/guide/scpi-ou-lmnp-pour-completer-sa-retraite">SCPI ou LMNP pour compléter sa retraite</Link>.
          </p>

          <h2 id="comparer">Comment comparer liquidité, transmission, revenus et risques ?</h2>
          <Reponse>
            On compare quatre critères : la disponibilité des fonds, la transmission, la nature des revenus et les risques. L'assurance-vie est la plus disponible et dispose d'un cadre successoral dédié ; les SCPI et le LMNP produisent des loyers, mais leur revente est plus lente. Chaque support peut perdre de la valeur.
          </Reponse>
          <Tableau
            legende="Rôle indicatif de chaque support (lecture générale, hors situation individuelle)"
            colonnes={["", "Assurance-vie", "SCPI", "LMNP"]}
            lignes={[
              ["Liquidité", "Retraits possibles à tout moment (délai de traitement de l'assureur)", "Revente des parts selon le marché, délai variable", "Vente d'un bien : plusieurs mois, frais de cession"],
              ["Transmission", "Cadre spécifique par bénéficiaire désigné", "Parts transmises dans la succession", "Bien transmis dans la succession"],
              ["Revenus", "Aucun revenu automatique : rachats programmés possibles", "Loyers distribués, variables", "Loyers du bien, variables"],
              ["Principaux risques", "Perte en capital sur les unités de compte, frais, solidité de l'assureur", "Baisse du prix de part, revenus variables, liquidité, frais d'entrée", "Vacance, impayés, travaux, prix de revente, fiscalité à la sortie"],
              ["Gestion", "Faible à moyenne", "Déléguée à la société de gestion", "Directe ou déléguée à un gestionnaire"],
            ]}
          />
          <p>
            Les opposer est rarement pertinent : la place de chacun dépend de l'horizon, du besoin de disponibilité et de la fiscalité du foyer. Voir le <LienPL slug="comparatif-per-assurance-vie-scpi-liberaux" /> et la <Link to="/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision">matrice de décision PER, assurance-vie, PEA, SCPI</Link>.
          </p>

          <h2 id="articuler">Comment articuler ces supports avec le PER et la société d'exercice ?</h2>
          <Reponse>
            Selon la situation, on distingue l'épargne déductible mais bloquée, le PER, et l'épargne disponible, l'assurance-vie. La société d'exercice ajoute une question : placer ou non des liquidités dans la structure. Elle change la rémunération, la fiscalité et la sortie du dirigeant, et se traite avec l'expert-comptable.
          </Reponse>
          <p>
            Pour un libéral proche de la cession ou du départ, le produit de la cession pose une question de remploi : voir <LienPL slug="transmission-cabinet-patientele-retraite" />. Les choix de rémunération et de dividendes de la structure sont abordés dans <LienPL slug="societe-exercice-selarl-sasu-retraite" />. Un <LienPL slug="offre-bilan-retraite-professions-liberales" /> permet de situer l'ensemble avant toute décision ; le <Link to="/bilan-retraite">bilan retraite</Link> et le <Link to="/simulateur-retraite">simulateur retraite</Link> offrent un premier repère, et le <Link to="/professions-liberales">hub des professions libérales</Link> regroupe les guides par caisse.
          </p>

          <ARetenir
            points={[
              "Cette épargne complète les pensions de la caisse et le PER, elle ne les remplace pas.",
              "Assurance-vie, SCPI et LMNP n'offrent aucun revenu garanti : capital et revenus peuvent varier à la baisse.",
              "Chaque support joue un rôle différent (disponibilité, transmission, loyers) et comporte des frais et une fiscalité propres.",
              "La répartition dépend de la situation de chacun : ce guide n'est pas un conseil personnalisé.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public.gouv.fr — Assurance-vie : fiscalité des rachats (F22414)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22414" },
              { label: "Impots.gouv.fr — Assurance-vie : imposition des produits (page mise à jour le 20 mars 2026)", url: "https://www.impots.gouv.fr/" },
              { label: "BOFiP — BOI-RPPM-RCM-20-10-20-50 (rachats d'assurance-vie)", url: "https://bofip.impots.gouv.fr/" },
              { label: "Légifrance — CGI, art. 990 I et 757 B (assurance-vie et succession)", url: "https://www.legifrance.gouv.fr/" },
              { label: "ASPIM — Communiqués sur le marché des SCPI (février et août 2026)", url: "https://www.aspim.fr/" },
              { label: "AMF — Investir dans une SCPI", url: "https://www.amf-france.org/" },
              { label: "BOFiP — BOI-BIC-CHAMP-40-20 (location meublée)", url: "https://bofip.impots.gouv.fr/" },
              { label: "Impots.gouv.fr — Régime des locations meublées", url: "https://www.impots.gouv.fr/" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "comparatif-per-assurance-vie-scpi-liberaux",
              "per-madelin-liberaux",
              "transmission-cabinet-patientele-retraite",
              "pension-moyenne-taux-remplacement-liberaux",
              "offre-bilan-retraite-professions-liberales",
              "societe-exercice-selarl-sasu-retraite",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/per-vs-assurance-vie-retraite", "PER ou assurance-vie pour la retraite"],
              ["/guide/scpi-assurance-vie-ou-per", "SCPI, assurance-vie ou PER"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de professionnel libéral." />
    </>
  );
}
