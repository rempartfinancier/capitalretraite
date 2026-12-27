import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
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
        sub="Vous ne l'avez pas choisi, il figure sur une ligne discrète du bulletin de paie, et il vous suivra jusqu'à la retraite. Comment il fonctionne et ce qu'il devient si vous changez d'employeur."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            un article 83, aujourd'hui PER d'entreprise obligatoire, est un contrat de retraite supplémentaire auquel votre employeur affilie d'office toute une catégorie de salariés. L'argent est bloqué jusqu'à la retraite, puis versé en principe sous forme de rente viagère. Si vous quittez l'entreprise, ce qui est acquis reste à vous. Aucun nouveau contrat article 83 n'est commercialisé depuis le 1er octobre {C.anneeFermetureNouveauxContrats}.
          </EnBref>
          <Sommaire
            items={[
              ["definition", "Article 83, PER obligatoire : de quoi parle-t-on ?"],
              ["fonctionnement", "Ce qui est prélevé et ce que cela devient"],
              ["sortie", "À la retraite : une rente, sauf exceptions"],
              ["deblocage", "Récupérer l'argent avant la retraite"],
              ["depart", "Si vous quittez l'entreprise"],
              ["transfert", "Garder le contrat ou le transférer vers un PER individuel ?"],
              ["verifier", "Les documents à demander et ce qu'il faut y lire"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources officielles"],
            ]}
          />

          <Definition terme="Article 83 / PER obligatoire">
            contrat de retraite supplémentaire à cotisations définies, obligatoire pour une catégorie de salariés d'une entreprise. Il doit son nom à l'article 83 du code général des impôts. Depuis la loi PACTE, ce type de contrat prend la forme du PER d'entreprise obligatoire, où les droits sont logés dans un compartiment réservé aux cotisations obligatoires.
          </Definition>
          <Definition terme="Cotisations définies">
            on connaît à l'avance ce qui est versé, mais pas la rente, qui dépendra de l'épargne constituée et des conditions de conversion. Un régime à prestations définies, dit article 39, fonctionne à l'inverse : le niveau de rente est fixé par avance.
          </Definition>

          <h2 id="definition">Article 83, PER obligatoire : de quoi parle-t-on ?</h2>
          <Reponse>
            D'un même contrat sous deux noms. L'entreprise le souscrit auprès d'un assureur et y affilie tous les salariés d'une catégorie objective, par exemple les cadres. L'ancien article 83 a pris, depuis la loi PACTE, la forme du PER d'entreprise obligatoire. La rente s'ajoute à la pension de base et à l'Agirc-Arrco.
          </Reponse>
          <p>
            L'entreprise le met en place par accord collectif, référendum ou décision unilatérale. L'employeur cotise et, selon l'acte, vous aussi : votre part apparaît alors sur le bulletin de paie. Les contrats conclus avant le 1er octobre {C.anneeFermetureNouveauxContrats} peuvent subsister, ou être transformés par l'entreprise en PER d'entreprise obligatoire. Ne le confondez pas avec le PER collectif, alimenté par l'épargne salariale (<LienSal slug="per-collectif-epargne-salariale-retraite" />), ni avec le régime à prestations définies de certains cadres dirigeants (<LienSal slug="cadre-dirigeant-retraite-supplementaire" />). Les trois PER sont mis côte à côte dans notre <LienSal slug="comparatif-per-individuel-collectif-article-83">comparatif des trois PER</LienSal>.
          </p>

          <h2 id="fonctionnement">Ce qui est prélevé et ce que cela devient</h2>
          <Reponse>
            Vous êtes affilié dès que vous entrez dans la catégorie couverte, sans démarche de votre part. L'employeur verse sa part et, le cas échéant, la vôtre sur un contrat collectif, que l'assureur investit sur les supports prévus. L'argent reste bloqué jusqu'à la retraite, hors déblocage anticipé, puis il est converti en rente viagère.
          </Reponse>
          <p>
            Prenons un exemple fictif : {euros(C.cotisationSalarieAnnuelle)} par an prélevés sur votre salaire et {euros(C.cotisationEmployeurAnnuelle)} versés par l'employeur, soit {euros(cotisationsAnnuelles)} par an. Au bout de {C.dureeAnnees} ans, {euros(cotisationsCumulees)} ont été versés. C'est la somme des cotisations, avant frais et sans rendement supposé. Le capital réel dépendra des frais, des supports et des marchés ; sur des unités de compte, il peut être inférieur aux versements.
          </p>
          <p>
            L'avantage tient à la part de l'employeur et à un régime social et fiscal spécifique. En face, l'argent est bloqué, il sort en rente, et c'est l'entreprise qui a choisi l'assureur et les supports. Les cotisations obligatoires n'ouvrent pas la même déduction que les versements volontaires sur un PER individuel : voir <LienSal slug="deduction-fiscale-retraite-salaries" />.
          </p>

          <h2 id="sortie">À la retraite : une rente, sauf exceptions</h2>
          <Reponse>
            L'épargne issue de cotisations obligatoires est convertie en rente viagère. Le capital n'est en principe pas possible, sauf déblocage anticipé ou rente de très faible montant. Ce que vous toucherez chaque mois dépend de l'épargne accumulée, de votre âge et des conditions de conversion inscrites au contrat, d'où l'intérêt de les lire tôt.
          </Reponse>
          <p>
            Si la rente s'annonce minuscule, demandez à l'assureur le seuil sous lequel la réglementation permet un versement en capital ; il se vérifie sur Légifrance. La rente est versée à vie. Le contrat peut prévoir une réversion au conjoint, en échange d'une rente initiale plus faible. Côté impôt, elle est traitée comme une pension, selon les règles propres à sa nature, et supporte des prélèvements sociaux. Le PER individuel obéit à d'autres règles, décrites dans <Link to="/guide/fiscalite-sortie-per">fiscalité de sortie du PER</Link>.
          </p>

          <h2 id="deblocage">Récupérer l'argent avant la retraite</h2>
          <Reponse>
            Seuls des accidents de la vie le permettent : décès du conjoint ou partenaire de PACS, invalidité (la vôtre, celle de vos enfants, du conjoint ou partenaire), maladie ou accident grave d'un enfant à charge, surendettement, expiration des droits à l'assurance chômage, cessation d'activité non salariée après une liquidation judiciaire. Acheter sa résidence principale ne débloque pas les cotisations obligatoires.
          </Reponse>
          <p>
            Le PER individuel et le PER collectif, eux, autorisent le déblocage pour un achat immobilier. Ne comptez donc pas sur votre article 83 dans un plan de financement. Dans les cas admis, adressez la demande à l'assureur avec les justificatifs ; la fiscalité et les prélèvements sociaux varient selon le motif.
          </p>

          <h2 id="depart">Si vous quittez l'entreprise</h2>
          <Reponse>
            Démission, licenciement ou rupture conventionnelle ne vous font rien perdre : les droits acquis sont à vous. Les versements s'arrêtent quand vous sortez de la catégorie couverte, et le contrat est en général conservé tel quel. Vous pouvez demander un relevé de droits et, selon le contrat, un transfert vers un autre plan.
          </Reponse>
          <p>
            Ces droits ne dépendent ni de votre ancienneté, ni de votre présence dans l'entreprise le jour de la retraite. Le risque est plutôt d'oublier le contrat : plus rien n'y entre, mais les frais de gestion continuent. Signalez vos changements d'adresse à l'assureur et regardez les frais sur le relevé annuel. Votre nouvel employeur peut avoir son propre dispositif, et rien n'empêche d'ouvrir en plus un PER individuel (<LienSal slug="per-individuel-salarie" />).
          </p>

          <h2 id="transfert">Garder le contrat ou le transférer vers un PER individuel ?</h2>
          <Reponse>
            Gardez-le si son taux de conversion en rente ou sa réversion sont garantis à de bonnes conditions, car un transfert peut les faire perdre. Le transfert se défend quand les frais sont lourds ou les supports pauvres. La loi l'encadre, et il n'est pas toujours possible tant que vous êtes dans l'entreprise.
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
            D'un PER à un autre, la loi plafonne les frais de transfert à {V3_PER_TRANSFERT.fraisMaxPctAvantAnnees} % des droits avant {V3_PER_TRANSFERT.anneesFraisNuls} ans d'ancienneté, et ils sont nuls ensuite. Un ancien contrat article 83 qui n'a pas été transformé peut suivre d'autres règles. Les conditions de transfert depuis le compartiment des cotisations obligatoires (code monétaire et financier, art. L. 224-40 et suivants) dépendent du contrat et de votre situation, notamment après votre départ. Demandez une réponse écrite à l'assureur avant de signer quoi que ce soit. Nous pouvons aussi examiner ces conditions avec vous : <LienSal slug="offre-audit-contrats-salaries" />.
          </p>

          <h2 id="verifier">Les documents à demander et ce qu'il faut y lire</h2>
          <Reponse>
            Demandez la notice d'information et le relevé annuel à votre employeur ou à l'assureur. Vous y trouverez les cotisations salariale et patronale, les frais (sur versements et sur encours), les supports avec leur garantie éventuelle, et les conditions de la rente : taux de conversion, réversion, revalorisation. C'est cette dernière partie qui fixe ce que vous toucherez.
          </Reponse>
          <ul>
            <li><strong>Frais</strong> : sur un encours de {euros(C.encoursExemple)}, des frais de gestion de {pctFr(C.fraisGestionAnnuelsPct)} % par an coûtent {euros(fraisAnnuels)} chaque année. Ce taux est une hypothèse de calcul et ne reflète pas une moyenne du marché : le vôtre figure dans le contrat.</li>
            <li><strong>Rente</strong> : taux de conversion, garantie plancher, réversion au conjoint, revalorisation, et date de fixation de ces paramètres.</li>
            <li><strong>Supports</strong> : fonds en euros garanti ou non, unités de compte exposées au risque de perte en capital.</li>
            <li><strong>Documents</strong> : notice d'information, conditions générales, relevé annuel, dernier relevé de droits acquis.</li>
          </ul>
          <p>
            Une fois la rente estimée, rapprochez-la du reste de votre retraite. Pour un cadre, voyez <LienSal slug="cadres-retraite-agirc-arrco-epargne" /> ; pour estimer la pension, le <Link to="/simulateur-retraite">simulateur retraite</Link>. Si vous hésitez à épargner en plus de ce contrat, le guide <Link to="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</Link> dit dans quels cas cela vaut la peine.
          </p>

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
