import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { V3_PER_TRANSFERT, euros } from "../../components/hypotheses.js";
import { SAL_S07 as C } from "../../components/hypotheses-sal.js";
import meta from "./GuideArticle83PerObligatoire.meta.js";

// ---- Calculs lus dans les hypothèses (aucun chiffre en dur) ----
const cotisationsAnnuelles = C.cotisationSalarieAnnuelle + C.cotisationEmployeurAnnuelle;
const cotisationsCumulees = cotisationsAnnuelles * C.dureeAnnees;
const fraisAnnuels = (C.encoursExemple * C.fraisGestionAnnuelsPct) / 100;
const pctFr = (n) => String(n).replace(".", ",");

export default function GuideArticle83PerObligatoire() {
  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="Un contrat de retraite imposé par l'entreprise, souvent peu visible sur le bulletin de paie : ce qu'il est, comment il se dénoue, ce qu'il devient si vous partez et ce qu'il faut vérifier."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            le contrat article 83, devenu PER d'entreprise obligatoire, est un dispositif de retraite supplémentaire à cotisations définies auquel une catégorie de salariés est affiliée de droit. Les cotisations sont prélevées par l'entreprise, l'épargne est bloquée jusqu'à la retraite et se dénoue en principe en rente viagère. Les droits acquis restent à vous si vous quittez l'entreprise ; les nouveaux contrats article 83 ne sont plus commercialisés depuis le 1er octobre {C.anneeFermetureNouveauxContrats}.
          </EnBref>
          <Sommaire
            items={[
              ["definition", "Qu'est-ce qu'un contrat article 83 ou un PER obligatoire ?"],
              ["fonctionnement", "Comment fonctionne ce contrat pour le salarié ?"],
              ["sortie", "Comment sort-on d'un article 83 ?"],
              ["deblocage", "Dans quels cas peut-on débloquer l'épargne avant la retraite ?"],
              ["depart", "Que devient le contrat si l'on quitte l'entreprise ?"],
              ["transfert", "Faut-il conserver le contrat ou le transférer vers un PER individuel ?"],
              ["verifier", "Que vérifier dans son contrat ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources officielles"],
            ]}
          />

          <Definition terme="Article 83 / PER obligatoire">
            L'article 83 (du code général des impôts) désigne un contrat de retraite supplémentaire à cotisations définies, obligatoire pour une catégorie de salariés d'une entreprise ; depuis la loi PACTE, ce type de contrat s'inscrit dans le PER d'entreprise obligatoire, dont les droits sont logés dans un compartiment dédié aux cotisations obligatoires.
          </Definition>
          <Definition terme="Cotisations définies">
            Dans un régime à cotisations définies, seul le montant versé est connu à l'avance, et la rente dépend de l'épargne constituée et des conditions de conversion ; à l'inverse, un régime à prestations définies, dit article 39, promet un niveau de rente fixé par avance.
          </Definition>

          <h2 id="definition">Qu'est-ce qu'un contrat article 83 ou un PER obligatoire ?</h2>
          <Reponse>
            Un contrat article 83 est un contrat de retraite supplémentaire d'entreprise, souscrit auprès d'un assureur, auquel tous les salariés d'une catégorie objective, par exemple les cadres, sont affiliés. Depuis la loi PACTE, il se présente sous la forme du PER d'entreprise obligatoire. Il complète la pension de base et l'Agirc-Arrco, sans les remplacer.
          </Reponse>
          <p>
            L'entreprise le met en place par accord collectif, référendum ou décision unilatérale. L'employeur et, selon l'acte, le salarié cotisent : la part salariale apparaît sur le bulletin de paie. Les contrats conclus avant le 1er octobre {C.anneeFermetureNouveauxContrats} peuvent subsister ; l'entreprise peut aussi les transformer en PER d'entreprise obligatoire. Pour situer ce dispositif parmi les autres plans, voir la <LienSal slug="comparatif-per-individuel-collectif-article-83" />. Il se distingue du PER collectif, alimenté par l'épargne salariale (<LienSal slug="per-collectif-epargne-salariale-retraite" />), et du régime à prestations définies de certains cadres dirigeants (<LienSal slug="cadre-dirigeant-retraite-supplementaire" />).
          </p>

          <h2 id="fonctionnement">Comment fonctionne ce contrat pour le salarié ?</h2>
          <Reponse>
            L'affiliation est automatique dès que vous entrez dans la catégorie couverte. Les cotisations, patronales et éventuellement salariales, sont versées sur un contrat collectif ; l'épargne est investie par l'assureur sur les supports prévus. Elle reste bloquée jusqu'à la retraite, hors cas de déblocage anticipé, et se convertit en rente viagère.
          </Reponse>
          <p>
            Exemple illustratif (hypothèses affichées, composite sans lien avec un cas réel, aucun rendement supposé) : une cotisation salariale de {euros(C.cotisationSalarieAnnuelle)} et une cotisation patronale de {euros(C.cotisationEmployeurAnnuelle)} par an représentent {euros(cotisationsAnnuelles)} par an. Sur {C.dureeAnnees} ans, les cotisations cumulées atteignent {euros(cotisationsCumulees)}, avant frais et avant toute variation de valeur des supports. Le capital réellement constitué dépend des frais, des supports et des marchés, et peut être inférieur aux cotisations versées sur les supports en unités de compte.
          </p>
          <p>
            L'intérêt de principe de ce contrat est d'être financé en partie par l'employeur et de bénéficier d'un régime social et fiscal spécifique ; ses contreparties sont le blocage, la sortie en rente et la dépendance aux conditions du contrat choisi par l'entreprise. Les cotisations obligatoires n'ouvrent pas la même déduction que les versements volontaires sur un PER individuel : voir <LienSal slug="deduction-fiscale-retraite-salaries" />.
          </p>

          <h2 id="sortie">Comment sort-on d'un article 83 ?</h2>
          <Reponse>
            À la retraite, l'épargne est convertie en rente viagère : c'est la règle pour les droits issus de cotisations obligatoires. Une sortie en capital n'est pas possible en principe, sauf cas de déblocage anticipé et rente de très faible montant. Le montant de la rente dépend de l'épargne, de l'âge et des conditions de conversion du contrat.
          </Reponse>
          <p>
            Pour une rente de très faible montant, une sortie en capital est parfois permise par la réglementation : le seuil applicable se demande à l'assureur et se vérifie sur Légifrance. La rente est versée à vie ; une réversion au conjoint est possible si le contrat la prévoit, avec une rente initiale plus faible. Sur le plan fiscal, la rente issue de cotisations obligatoires est imposée comme une pension selon les règles propres à sa nature, et soumise à des prélèvements sociaux ; le détail dépend de l'origine des cotisations et du contrat. Les règles de sortie du PER individuel, qui diffèrent, sont décrites dans <Link to="/guide/fiscalite-sortie-per">fiscalité de sortie du PER</Link>.
          </p>

          <h2 id="deblocage">Dans quels cas peut-on débloquer l'épargne avant la retraite ?</h2>
          <Reponse>
            Les cas de déblocage anticipé sont limités : décès du conjoint ou du partenaire de PACS, invalidité du titulaire, de ses enfants, du conjoint ou du partenaire, surendettement, expiration des droits à l'assurance chômage, et cessation d'activité non salariée à la suite d'une liquidation judiciaire. L'achat de la résidence principale ne figure pas parmi ces cas pour les cotisations obligatoires.
          </Reponse>
          <p>
            Cette différence avec le PER individuel et le PER collectif est une limite importante du contrat : les cotisations obligatoires ne peuvent pas être débloquées pour acheter la résidence principale. Le déblocage est une demande à adresser à l'assureur avec pièces justificatives, et reste soumis à la fiscalité et aux prélèvements sociaux applicables au cas concerné.
          </p>

          <h2 id="depart">Que devient le contrat si l'on quitte l'entreprise ?</h2>
          <Reponse>
            Vos droits acquis restent votre propriété : démission, licenciement ou rupture conventionnelle ne les font pas disparaître. Le contrat est en général conservé sans nouvelles cotisations, les versements s'arrêtant avec la sortie de la catégorie couverte. Vous pouvez demander un relevé de droits et, selon le contrat, un transfert vers un autre plan.
          </Reponse>
          <p>
            Dans un contrat à cotisations définies, les droits acquis ne sont pas conditionnés à l'ancienneté ni à la présence dans l'entreprise à la retraite. Le nouvel employeur peut proposer son propre dispositif : le cumul avec un PER individuel reste possible (<LienSal slug="per-individuel-salarie" />). Si le contrat n'est plus alimenté, ses frais de gestion continuent de s'appliquer : ils se vérifient sur le relevé annuel.
          </p>

          <h2 id="transfert">Faut-il conserver le contrat ou le transférer vers un PER individuel ?</h2>
          <Reponse>
            Il n'y a pas de réponse unique : le choix dépend des frais, des supports, des garanties du contrat (taux de conversion en rente, réversion) et de vos objectifs. Le transfert est encadré par la loi et n'est pas toujours possible tant que vous êtes dans l'entreprise. Comparez avant de décider : un transfert peut entraîner la perte de garanties.
          </Reponse>
          <Tableau
            colonnes={["Critère", "Conserver le contrat", "Transférer vers un PER individuel"]}
            lignes={[
              ["Frais", "Frais du contrat collectif, souvent négociés par l'entreprise", "Frais du nouveau plan, plus frais de transfert éventuels"],
              ["Garanties", "Conditions de conversion en rente et garanties du contrat conservées", "Conditions du nouveau plan ; garanties anciennes perdues"],
              ["Sortie", "Rente en principe, selon le contrat", "Capital ou rente selon les règles du nouveau plan, sous réserve de l'origine des droits"],
              ["Souplesse", "Peu de choix de supports", "Choix de supports plus large ; versements volontaires possibles"],
            ]}
            legende="Éléments de comparaison, à adapter au contrat et au plan concernés (code monétaire et financier, art. L. 224-1 et s. ; consulté en décembre 2026)"
          />
          <p>
            Les frais de transfert d'un PER vers un autre PER sont plafonnés par la loi à {V3_PER_TRANSFERT.fraisMaxPctAvantAnnees} % des droits avant {V3_PER_TRANSFERT.anneesFraisNuls} ans d'ancienneté et nuls ensuite, mais d'autres règles peuvent s'appliquer aux anciens contrats non transformés : vérifier le contrat. Les conditions de transfert depuis le compartiment des cotisations obligatoires (code monétaire et financier, art. L. 224-40 et suivants) dépendent du contrat et de la situation du salarié, notamment après son départ. Un transfert est une opération à documenter ; une étude des conditions de votre contrat peut être menée dans le cadre d'un <LienSal slug="offre-audit-contrats-salaries" />.
          </p>

          <h2 id="verifier">Que vérifier dans son contrat ?</h2>
          <Reponse>
            Quatre points sont à contrôler dans la notice et le relevé annuel : le montant des cotisations salariale et patronale, les frais (sur versements et sur encours), les supports et la garantie éventuelle, et les conditions de la rente (taux de conversion, réversion, revalorisation). Demandez ces documents à votre employeur ou à l'assureur.
          </Reponse>
          <ul>
            <li><strong>Frais</strong> : sur un encours de {euros(C.encoursExemple)}, des frais de gestion de {pctFr(C.fraisGestionAnnuelsPct)} % par an (hypothèse d'illustration, non une référence de marché) représentent {euros(fraisAnnuels)} par an. Les frais réels figurent dans le contrat.</li>
            <li><strong>Rente</strong> : taux de conversion, garantie plancher, réversion au conjoint, revalorisation, et date de fixation de ces paramètres.</li>
            <li><strong>Supports</strong> : fonds en euros garanti ou non, unités de compte exposées au risque de perte en capital.</li>
            <li><strong>Documents</strong> : notice d'information, conditions générales, relevé annuel, dernier relevé de droits acquis.</li>
          </ul>
          <p>
            Ces éléments se comparent ensuite avec les autres sources de revenus de la retraite d'un cadre (<LienSal slug="cadres-retraite-agirc-arrco-epargne" />) ou d'un non-cadre, et avec les autres solutions d'épargne : voir <Link to="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</Link> et le <Link to="/simulateur-retraite">simulateur retraite</Link> pour situer l'ordre de grandeur de la pension.
          </p>

          <ARetenir
            points={[
              "Un article 83 est un contrat à cotisations définies, obligatoire pour une catégorie de salariés ; il s'inscrit désormais dans le PER d'entreprise obligatoire.",
              "L'épargne est bloquée jusqu'à la retraite et se dénoue en principe en rente viagère ; les déblocages anticipés sont limités, et l'achat de la résidence principale n'en fait pas partie.",
              "En cas de départ, vos droits acquis restent à vous ; le transfert est encadré et doit se comparer sur les frais, les supports et les garanties de rente.",
              "Demandez la notice, le relevé annuel et les conditions de rente : aucun rendement n'est garanti, et la valeur des supports peut varier.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public.gouv.fr — Plan d'épargne retraite (PER), fiche F36526", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F36526" },
              { label: "Service-public.gouv.fr — Plan d'épargne retraite : transfert et déblocage, fiche F34982", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" },
              { label: "Légifrance — Code monétaire et financier, art. L. 224-1 et suivants (plan d'épargne retraite)", url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072026/LEGISCTA000038823421/" },
              { label: "Légifrance — Ordonnance n° 2019-766 du 24 juillet 2019 portant réforme de l'épargne retraite", url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000038814944" },
              { label: "DREES — Les retraités et les retraites, fiche 28 (retraite supplémentaire)", url: "https://drees.solidarites-sante.gouv.fr/publications-communique-de-presse/panoramas-de-la-drees/les-retraites-et-les-retraites" },
            ]}
            consultees="décembre 2026"
          />
          <LiensSal
            slugs={[
              "per-collectif-epargne-salariale-retraite",
              "per-individuel-salarie",
              "comparatif-per-individuel-collectif-article-83",
              "offre-audit-contrats-salaries",
              "cadre-dirigeant-retraite-supplementaire",
              "deduction-fiscale-retraite-salaries",
            ]}
            autres={[
              ["/guide/fiscalite-sortie-per", "Fiscalité de sortie du PER"],
              ["/guide/faut-il-ouvrir-un-per", "Faut-il ouvrir un PER ?"],
              ["/simulateur-retraite", "Simulateur retraite"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre contrat d'entreprise dans votre retraite." />
    </>
  );
}
