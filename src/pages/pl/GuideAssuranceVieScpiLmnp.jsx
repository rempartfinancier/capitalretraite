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
        sub="Trois façons d'épargner en plus de votre caisse et d'un éventuel PER. Ce qu'on peut récupérer, quand, ce qui se transmet, et ce qu'on risque de perdre."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Si vous pouvez avoir besoin de l'argent avant la retraite, ou si vous voulez le transmettre, l'assurance-vie est la plus souple des trois. Les SCPI et la location meublée (LMNP) visent un revenu locatif, mais se revendent plus lentement. Aucun de ces placements ne garantit un revenu. Hors fonds en euros, vous pouvez aussi perdre une partie du capital.
          </EnBref>
          <Sommaire
            items={[
              ["pourquoi", "Pourquoi épargner en dehors du PER ?"],
              ["assurance-vie", "L'assurance-vie : une réserve disponible"],
              ["scpi", "Les SCPI : des loyers sans gestion"],
              ["lmnp", "Le LMNP : louer un meublé en nom propre"],
              ["comparer", "Les trois placements côte à côte"],
              ["articuler", "Avec un PER ou une société d'exercice"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Épargne hors PER">
            placements qui ne sont pas fiscalement dédiés à la retraite, comme l'assurance-vie, les parts de SCPI ou un bien en location meublée. Vous décidez de leur usage et du moment de la sortie.
          </Definition>

          <h2 id="pourquoi">Pourquoi épargner en dehors du PER ?</h2>
          <Reponse>
            Parce que le PER bloque l'argent jusqu'à la retraite, sauf exceptions. Or un libéral peut avoir besoin de fonds avant, et sa pension, qui dépend de sa caisse et de ses revenus passés, peut ne représenter qu'une part modeste de son revenu d'activité. Une épargne libre répond aux deux, et se transmet.
          </Reponse>
          <p>
            L'écart entre pension et revenu varie beaucoup d'une profession et d'une carrière à l'autre : la page <LienPL slug="pension-moyenne-taux-remplacement-liberaux" /> donne des repères. Le PER garde un avantage que les autres n'ont pas, la déduction des versements dans certains plafonds (voir <LienPL slug="per-madelin-liberaux" />). Si vous ne voulez pas de PER du tout, lisez plutôt <Link to="/guide/completer-sa-retraite-sans-per">compléter sa retraite sans PER</Link>.
          </p>

          <h2 id="assurance-vie">L'assurance-vie : une réserve disponible</h2>
          <Reponse>
            Vous pouvez retirer l'argent à tout moment, et l'impôt sur les gains s'allège après huit ans. C'est aussi un outil de transmission : les capitaux versés au bénéficiaire que vous avez désigné suivent des règles successorales à part. Le capital peut varier, à la hausse comme à la baisse, selon les supports choisis.
          </Reponse>
          <p>
            Un contrat peut contenir un fonds en euros, dont l'assureur garantit le capital dans les conditions du contrat, et des unités de compte, exposées aux marchés et sans garantie en capital. Regardez ensuite les frais d'entrée, de gestion et ceux des supports, qui se déduisent tous du résultat : voir <Link to="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</Link> et <Link to="/guide/risques-assurance-vie">les risques de l'assurance-vie</Link>.
          </p>
          <Tableau
            legende="Assurance-vie : repères fiscaux (barèmes en vigueur à la date de consultation)"
            colonnes={["Point", "Repère"]}
            lignes={[
              ["Rachat après 8 ans : abattement annuel sur les gains", `${euros(FISCALITE.avAbattementAnnuelSeul)} (personne seule), ${euros(FISCALITE.avAbattementAnnuelCouple)} (couple)`],
              ["Taux d'impôt sur les gains après 8 ans", `${pct(FISCALITE.avTauxReduitApres8Ans)} jusqu'à ${euros(AV_RACHAT.seuilPrimesTauxReduit)} de primes versées, ${pct(FISCALITE.pfuIR)} au-delà`],
              ["Prélèvements sociaux sur les gains", pct(ps)],
              ["Transmission : abattement par bénéficiaire (primes versées avant 70 ans)", euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)],
              ["Transmission : abattement global (primes versées après 70 ans, sur les primes seulement)", euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)],
            ]}
          />
          <p>
            Quand vous retirez de l'argent, seule la part de gains est imposée. Les chiffres du tableau sont ceux de décembre 2026, et une loi de finances ou de financement de la Sécurité sociale peut les changer. Pour les cas particuliers (primes avant ou après le 27 septembre 2017, option pour le prélèvement forfaitaire, acompte), voir notre guide sur le <Link to="/guide/rachat-partiel-assurance-vie-imposition">rachat partiel d'une assurance-vie</Link>.
          </p>

          <h2 id="scpi">Les SCPI : des loyers sans gestion</h2>
          <Reponse>
            Vous achetez des parts d'une société qui possède des bureaux, des commerces ou des établissements de santé, et vous recevez une partie des loyers. Vous n'avez rien à gérer. En contrepartie, le prix de la part peut baisser, le revenu suit les loyers encaissés, et la revente peut demander du temps.
          </Reponse>
          <p>
            L'année 2025 montre les deux faces du placement. Selon l'ASPIM, les SCPI ont distribué {pct(M.tauxDistribution2025)} en moyenne, pendant que le prix de part moyen variait de {pct(M.variationPrixPart2025)}. Fin 2025, {M.partsEnAttente2025Md.toLocaleString("fr-FR")} milliards d'euros de parts, soit {pct(M.partsEnAttente2025Pct)} de la capitalisation, étaient en attente de retrait. Un taux de distribution passé n'indique pas le revenu futur. Ajoutez les frais de souscription, que l'AMF situe entre {pct(M.fraisSouscriptionAmfMin)} et {pct(M.fraisSouscriptionAmfMax)} pour les SCPI classiques : il faut garder ses parts longtemps pour les amortir.
          </p>
          <p>
            Les loyers sont imposés comme des revenus fonciers, et les parts peuvent relever de l'IFI selon le patrimoine. Avant d'acheter, passez une SCPI au crible de <Link to="/guide/comment-choisir-une-scpi-checklist">notre checklist</Link>. Deux autres guides complètent le sujet : <Link to="/guide/scpi-preparer-sa-retraite">les SCPI pour préparer sa retraite</Link> et <Link to="/guide/scpi-fiscalite-revenus-plus-values">leur fiscalité</Link>.
          </p>

          <h2 id="lmnp">Le LMNP : louer un meublé en nom propre</h2>
          <Reponse>
            Vous louez un logement meublé en votre nom et percevez un loyer, avec un régime fiscal propre à la location meublée. Il faut gérer le bien ou payer quelqu'un pour le faire. Un mois sans locataire, des travaux ou une revente sous le prix d'achat restent à votre charge.
          </Reponse>
          <p>
            Vous devenez loueur professionnel (LMP) lorsque vos recettes annuelles dépassent {euros(L.seuilRecettesLmp)} et excèdent les autres revenus d'activité du foyer. Tant que l'une de ces deux conditions manque, vous restez non professionnel (LMNP). Tant que votre cabinet vous rapporte plus que vos loyers, la seconde n'est pas remplie. La question se repose l'année où votre revenu d'activité baisse, par exemple au moment du départ. Vérifiez chaque année avec votre expert-comptable ou l'administration fiscale.
          </p>
          <p>
            L'amortissement a perdu une partie de son intérêt. Depuis la loi de finances pour 2025 (article 84), les amortissements déduits sont réintégrés dans le calcul de la plus-value lors de la revente d'un bien loué en LMNP : voir <Link to="/guide/lmnp-reforme-amortissement-plus-value">la réforme de l'amortissement LMNP</Link>. Lisez aussi <Link to="/guide/lmnp-risques">les risques du LMNP</Link>, et <Link to="/guide/scpi-ou-lmnp-pour-completer-sa-retraite">SCPI ou LMNP pour compléter sa retraite</Link> si vous hésitez entre les deux.
          </p>

          <h2 id="comparer">Les trois placements côte à côte</h2>
          <Reponse>
            L'assurance-vie est la plus disponible et la seule des trois à offrir un cadre successoral dédié. Les SCPI et le LMNP versent des loyers sans que vous ayez à entamer le capital, mais il faut du temps pour revendre. La valeur des trois peut baisser, et la gestion la plus lourde est celle du meublé.
          </Reponse>
          <Tableau
            legende="Assurance-vie, SCPI et LMNP : comparaison générale"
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
            On peut en détenir plusieurs. La répartition se décide selon la date à laquelle vous aurez besoin de l'argent, la part que vous voulez garder disponible et la fiscalité de votre foyer. Pour comparer avec le PER et le PEA, voir le <LienPL slug="comparatif-per-assurance-vie-scpi-liberaux">comparatif PER, assurance-vie, SCPI et LMNP</LienPL> et la <Link to="/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision">matrice de décision PER, assurance-vie, PEA, SCPI</Link>.
          </p>

          <h2 id="articuler">Avec un PER ou une société d'exercice</h2>
          <Reponse>
            Le PER reçoit l'argent que vous acceptez de bloquer en échange de la déduction, l'assurance-vie celui que vous voulez garder sous la main. Si vous exercez en société, vous pouvez aussi vous demander s'il faut placer la trésorerie dans la structure. Ce choix touche à votre rémunération : voyez-le avec l'expert-comptable.
          </Reponse>
          <p>
            La question devient pressante quand vous vendez votre cabinet et qu'il faut placer le prix de vente : voir <LienPL slug="transmission-cabinet-patientele-retraite" />. Les choix entre rémunération et dividendes sont traités dans <LienPL slug="societe-exercice-selarl-sasu-retraite" />.
          </p>
          <p>
            Pour un premier chiffre, utilisez le <Link to="/simulateur-retraite">simulateur retraite</Link> ou le <Link to="/bilan-retraite">bilan retraite</Link>. Le <LienPL slug="offre-bilan-retraite-professions-liberales">bilan retraite des professions libérales</LienPL> permet de regarder l'ensemble avant de décider, et la page <Link to="/professions-liberales">Retraite des professions libérales</Link> regroupe les guides par caisse.
          </p>

          <ARetenir
            points={[
              "Assurance-vie pour garder l'argent accessible et transmettre, SCPI ou LMNP pour percevoir des loyers en acceptant une revente lente.",
              "Le capital et les revenus peuvent baisser, sauf sur un fonds en euros, garanti par l'assureur dans les conditions du contrat.",
              "Ces placements s'ajoutent à la pension de votre caisse, ils ne la remplacent pas.",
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
