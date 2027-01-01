import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  HYPOTHESES_MAJ,
  TRANSMISSION,
  V3_AVA_CLAUSE,
  euros,
  pct,
} from "../components/hypotheses.js";

// Exemple illustratif : même mécanique que l'assurance-vie (art. 990 I), jamais de taux en dur.
const capital = V3_AVA_CLAUSE.capitalExempleAvant70;
const nb = V3_AVA_CLAUSE.nombreBeneficiairesExemple;
const part = capital / nb;
const taxable = Math.max(0, part - TRANSMISSION.abattementSuccessionAvParBeneficiaire);
const prelevementParBeneficiaire = Math.round(
  (Math.min(taxable, V3_AVA_CLAUSE.prelevement990ISeuil) * V3_AVA_CLAUSE.prelevement990ITaux1) / 100 +
    (Math.max(0, taxable - V3_AVA_CLAUSE.prelevement990ISeuil) * V3_AVA_CLAUSE.prelevement990ITaux2) / 100
);

export default function GuidePerDeces() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Transmission et protection des proches</span>
          <h1>PER et décès : ce que reçoivent vos proches, et à quelles conditions</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> si le titulaire d'un PER décède avant d'avoir liquidé
              son plan, le capital est dénoué au profit des bénéficiaires, et sa fiscalité dépend de
              deux critères : le type de PER (assurantiel ou compte-titres) et l'âge du titulaire au
              décès. Pour un PER assurantiel, avant 70 ans, le régime ressemble à celui de
              l'assurance-vie (prélèvement de l'article 990 I après un abattement de{" "}
              {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par bénéficiaire) ; après
              70 ans, les sommes relèvent des droits de succession, avec un abattement global de{" "}
              {euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)}. Dans les deux cas, la
              clause bénéficiaire fait la différence entre une transmission fluide et un dossier
              bloqué chez le notaire.
            </p>
          </div>

          <p>
            On présente souvent le PER comme un produit de retraite et de déduction fiscale. On
            oublie l'autre moitié de la question, qui compte pourtant pour un couple ou une famille :
            que devient cette épargne si le titulaire disparaît avant de l'avoir touchée ? Notre
            analyse : la réponse est plus favorable qu'on ne le croit dans certains cas, plus
            piégeuse dans d'autres, et elle se prépare bien avant le décès, par la rédaction d'une
            clause et le choix de l'enveloppe.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#assurantiel-bancaire">PER assurantiel ou PER bancaire : le premier critère</a></li>
              <li><a href="#avant-70">Décès avant 70 ans : le régime de l'article 990 I</a></li>
              <li><a href="#apres-70">Décès après 70 ans : les droits de succession</a></li>
              <li><a href="#exemple">Un exemple chiffré avant 70 ans</a></li>
              <li><a href="#clause">La clause bénéficiaire : le vrai point de vigilance</a></li>
              <li><a href="#conjoint">Conjoint ou partenaire de Pacs : un cas à part</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
            </ol>
          </div>

          <h2 id="assurantiel-bancaire">PER assurantiel ou PER bancaire : le premier critère</h2>
          <p>
            Un PER assurantiel (souscrit auprès d'un assureur) se dénoue avec une clause
            bénéficiaire, comme une assurance-vie : le capital est versé aux personnes désignées,
            hors du circuit habituel de la succession. Un PER bancaire fonctionne comme un
            compte-titres : il n'ouvre pas droit à ces mécanismes de désignation, et son contenu est
            en règle générale traité comme un élément de la succession. Le choix de l'enveloppe, que
            l'on fait en ouvrant le plan, conditionne donc la façon dont l'épargne sera transmise.
            Pour comparer les deux sur le reste (frais, gestion), voir notre guide sur{" "}
            <a href="/guide/per-bancaire-frais-gestion-horizon">le PER bancaire</a>.
          </p>

          <h2 id="avant-70">Décès avant 70 ans : le régime de l'article 990 I</h2>
          <p>
            Pour un PER assurantiel dont le titulaire décède avant 70 ans, les sommes versées aux
            bénéficiaires relèvent du prélèvement de l'article 990 I du Code général des impôts, la
            même mécanique que pour une assurance-vie : un abattement de{" "}
            {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par bénéficiaire, puis un
            prélèvement de {pct(V3_AVA_CLAUSE.prelevement990ITaux1)} sur la part taxable jusqu'à{" "}
            {euros(V3_AVA_CLAUSE.prelevement990ISeuil)}, et de {pct(V3_AVA_CLAUSE.prelevement990ITaux2)} au-delà
            (barèmes en vigueur en {HYPOTHESES_MAJ}). C'est l'âge du titulaire <em>au décès</em> qui
            compte, et non l'âge auquel les versements ont été faits, ce qui distingue le PER de
            l'assurance-vie, où l'on regarde l'âge au moment de chaque versement (voir{" "}
            <a href="/guide/assurance-vie-apres-70-ans-fiscalite-succession">l'assurance-vie après 70 ans</a>).
          </p>

          <h2 id="apres-70">Décès après 70 ans : les droits de succession</h2>
          <p>
            Si le titulaire décède après 70 ans, la doctrine administrative (BOFiP) soumet
            l'ensemble des sommes versées aux bénéficiaires du PER aux droits de mutation à titre
            gratuit, avec un abattement global de{" "}
            {euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)} pour l'ensemble des
            bénéficiaires. Le surplus est taxé selon le lien de parenté. Conséquence pratique :
            ouvrir un PER tôt et y laisser dormir un capital au-delà de 70 ans change le terrain
            fiscal de la transmission. Ce n'est pas une raison de fuir le PER, mais une raison de se
            demander, vers 65-70 ans, si l'on conserve le capital sur le plan ou si on le sort
            avant, en connaissance de cause.
          </p>

          <h2 id="exemple">Un exemple chiffré avant 70 ans</h2>
          <p>
            Hypothèse illustrative : un PER assurantiel de {euros(capital)} au décès du titulaire,
            âgé de moins de 70 ans, transmis à parts égales à {nb} bénéficiaires non exonérés,
            chacun recevant {euros(part)}. Après l'abattement de{" "}
            {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)}, la part taxable est de{" "}
            {euros(taxable)} par bénéficiaire, soit un prélèvement d'environ{" "}
            {euros(prelevementParBeneficiaire)} chacun au taux de{" "}
            {pct(V3_AVA_CLAUSE.prelevement990ITaux1)}. Ce calcul est simplifié (il ignore les
            éventuels autres contrats et la situation de chaque bénéficiaire) et ne constitue pas
            une simulation personnalisée.
          </p>

          <h2 id="clause">La clause bénéficiaire : le vrai point de vigilance</h2>
          <p>
            Beaucoup de PER sont ouverts en ligne, en quelques minutes, avec la clause standard du
            contrat, rarement relue ensuite. Or c'est elle qui décide de qui reçoit le capital :
            une clause obsolète (ex-conjoint, enfant décédé, formulation qui exclut un bénéficiaire
            récent) peut conduire à un résultat que le titulaire n'aurait jamais voulu. La clause se
            rédige et se modifie selon les mêmes principes que pour une assurance-vie : voir{" "}
            <a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">comment la rédiger</a>{" "}
            et <a href="/guide/modifier-clause-beneficiaire-assurance-vie-demarche">comment la modifier</a>.
          </p>

          <h2 id="conjoint">Conjoint ou partenaire de Pacs : un cas à part</h2>
          <p>
            Le conjoint survivant et le partenaire de Pacs bénéficient d'une exonération de droits de
            succession (article 796-0 bis du CGI). Pour un couple, le PER est donc d'abord un outil
            de protection du survivant. Le décès du conjoint ouvre en outre l'un des cas de{" "}
            <a href="/guide/deblocage-anticipe-per">déblocage anticipé du PER</a> lorsque c'est le
            survivant qui détient lui-même un plan. Le sujet de la coordination des enveloppes dans
            un couple est traité dans{" "}
            <a href="/guide/epargne-retraite-en-couple-et-transmission">notre guide sur le couple</a>.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Mon PER est-il intégré à ma succession ?</h3>
          <p>
            Pour un PER assurantiel avec clause bénéficiaire, le capital est en règle générale
            versé directement aux bénéficiaires désignés, hors succession civile, tout en pouvant
            être taxé selon les règles ci-dessus. Pour un PER bancaire, il entre en principe dans la
            succession. Les modalités exactes dépendent du contrat.
          </p>
          <h3>Les versements déduits de mon revenu sont-ils repris au décès ?</h3>
          <p>
            Notre lecture : le décès avant liquidation dénoue le plan sans que les versements
            déduits soient réintégrés au revenu du défunt, c'est un des atouts du PER assurantiel
            présentés dans notre guide{" "}
            <a href="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</a>. Les obligations
            déclaratives restent à confirmer avec un notaire ou le gestionnaire du contrat.
          </p>
          <h3>Vaut-il mieux transmettre par le PER ou par l'assurance-vie ?</h3>
          <p>
            Les deux enveloppes n'obéissent pas aux mêmes règles d'âge : un PER dénoué après 70 ans
            relève des droits de succession alors qu'une assurance-vie alimentée avant 70 ans garde
            l'abattement de l'article 990 I. La réponse dépend de l'âge, du patrimoine global, du
            nombre de bénéficiaires, et se traite au cas par cas. Voir aussi{" "}
            <a href="/guide/donation-ou-assurance-vie-transmission">donation ou assurance-vie</a>.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Le PER assurantiel est aussi, dans notre analyse, un outil de transmission, à condition
            de le traiter comme tel : choisir l'enveloppe en connaissance de cause, relire la clause
            bénéficiaire, et se poser la question de l'âge de 70 ans avant que la date ne soit
            dépassée. Ce sont les trois points que nous regardons dans un{" "}
            <a href="/bilan-retraite">bilan retraite</a>, avec la ventilation de vos contrats.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé : chaque situation doit faire l'objet d'une étude individuelle. Les
              abattements et taux cités sont ceux en vigueur en {HYPOTHESES_MAJ}, susceptibles
              d'évoluer, et restent à vérifier avant toute décision (sources : CGI art. 990 I, 757 B
              et 796-0 bis ; BOFiP). Ne confondez pas supports garantis et unités de compte : sur
              ces dernières, le capital transmis dépend des marchés, et les performances passées ne
              préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner
        title="Votre PER est-il bien pensé pour protéger vos proches ?"
        button="Réserver mon bilan retraite gratuit"
        to="/bilan-retraite"
      />
    </>
  );
}
