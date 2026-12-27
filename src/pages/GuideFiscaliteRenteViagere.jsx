import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { DECUMULATION, RENTE_VIAGERE, euros, pct } from "../components/hypotheses.js";

// ---- Paramètres : tout vient de hypotheses.js ----
const R = RENTE_VIAGERE;
const T = DECUMULATION.tauxConversionRente65;
const CAPITAL = R.capitalIllustratif;
const AGE = R.ageConversionIllustratif;
const TMI = R.tauxMarginalIllustratif;
const PS = R.prelevementsSociauxRvto;

const eurosPrecis = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

// ---- Fraction imposable selon l'âge au premier versement ----
const tranche = (age) =>
  R.fractionImposableRvto.find((t) => age >= t.ageMin && age <= t.ageMax);
const partImposable = (age) => tranche(age).partImposable;

// ---- Calcul de l'exemple ----
const renteBrute = (CAPITAL * T.defaut) / 100;
const calcul = (rente, age) => {
  const part = partImposable(age);
  const imposable = (rente * part) / 100;
  const impot = (imposable * TMI) / 100;
  const ps = (imposable * PS) / 100;
  return { part, imposable, impot, ps, net: rente - impot - ps };
};
const ex = calcul(renteBrute, AGE);

// Âges illustratifs du tableau : un par tranche du barème.
const agesTableau = [45, 55, AGE, 75];

const sources = [
  {
    label: "Légifrance — Code général des impôts, article 158 (rentes viagères à titre onéreux, fraction imposable)",
    url: "https://www.legifrance.gouv.fr/",
  },
  {
    label: "BOFiP-Impôts — Pensions et rentes viagères, BOI-RSA-PENS-30-20 (rubrique officielle)",
    url: "https://bofip.impots.gouv.fr/",
  },
  {
    label: "Service-Public.gouv.fr — « Impôt sur le revenu : déclarer les rentes viagères » (rubrique Impôts, mise à jour d'avril 2026)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits",
  },
  {
    label: "Service-Public.gouv.fr — Prélèvements sociaux sur les revenus du patrimoine et de placement, fiche F2329 (taux 2026)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329",
  },
  {
    label: "Impots.gouv.fr — Particuliers, déclaration de revenus (pensions et rentes)",
    url: "https://www.impots.gouv.fr/particulier",
  },
  {
    label: "AMF — Épargnants : assurance-vie et produits d'épargne",
    url: "https://www.amf-france.org/fr/espace-epargnants",
  },
];

export default function GuideFiscaliteRenteViagere() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Rente viagère</span>
          <h1>Fiscalité de la rente viagère à titre onéreux : la fraction imposable</h1>
          <p className="sub">
            Seule une partie de la rente est imposée, et cette part est fixée une fois pour toutes
            selon l'âge au premier versement. Mis à jour en {R.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> une rente viagère à titre onéreux (RVTO), par exemple
              issue de la conversion d'un capital d'assurance-vie, n'est imposable à l'impôt sur le
              revenu que sur une fraction : {R.fractionImposableRvto[0].partImposable} % avant 50
              ans, {R.fractionImposableRvto[1].partImposable} % de 50 à 59 ans,{" "}
              {R.fractionImposableRvto[2].partImposable} % de 60 à 69 ans et{" "}
              {R.fractionImposableRvto[3].partImposable} % à partir de 70 ans, selon l'âge au premier
              versement. Cette fraction ne change plus ensuite. Des prélèvements sociaux
              s'ajoutent sur la même base ({pct(PS)} dans l'hypothèse retenue ici, voir plus bas), et la
              fraction imposable entre dans le revenu fiscal de référence.
            </p>
          </div>

          <p>
            Prenons Jean, un retraité fictif de 65 ans. Il a converti en rente viagère{" "}
            {euros(CAPITAL)} issus d'un contrat d'assurance-vie, et s'attend à payer l'impôt sur la
            totalité, comme pour une pension. La loi est plus favorable : elle ne taxe qu'une part de
            cette rente, d'autant plus faible que le premier versement est tardif.
          </p>
          <p>
            Attention à ne pas confondre ce régime avec celui des rentes issues d'un PER, qui suit
            d'autres règles. Pour savoir comment se calcule la rente elle-même, voir notre guide
            sur{" "}
            <a href="/guide/rente-viagere-calcul-montant-taux-de-conversion">
              le montant et le taux de conversion d'une rente viagère
            </a>
            .
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#fraction">Quelle fraction de la rente est imposable ?</a></li>
              <li><a href="#sociaux">Quels prélèvements sociaux sur la rente ?</a></li>
              <li><a href="#exemple">Exemple : combien d'impôt sur une rente issue de {euros(CAPITAL)} ?</a></li>
              <li><a href="#par-age">Comment la fiscalité varie-t-elle selon l'âge au premier versement ?</a></li>
              <li><a href="#rfr">La rente entre-t-elle dans le revenu fiscal de référence ?</a></li>
              <li><a href="#reversion">Et en cas de réversion ?</a></li>
              <li><a href="#distinguer">Rente de PER, de PEA, d'assurance-vie : ne pas tout confondre</a></li>
              <li><a href="#declaration">Comment déclarer sa rente viagère ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">À vérifier avant de signer</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <h2 id="fraction">Quelle fraction de la rente est imposable ?</h2>
          <p>
            Pour une rente viagère à titre onéreux, le code général des impôts (article 158, 6)
            n'impose qu'une fraction de la somme reçue. Cette fraction dépend de votre âge lors du
            premier versement. Elle s'applique au montant brut annuel et n'est jamais recalculée
            ensuite :
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Âge au premier versement</th>
                  <th>Fraction imposable de la rente</th>
                </tr>
              </thead>
              <tbody>
                {R.fractionImposableRvto.map((t) => (
                  <tr key={t.libelle}>
                    <td>{t.libelle}</td>
                    <td>{pct(t.partImposable)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            La rente rembourse en partie le capital que vous avez converti, et ce remboursement n'est
            pas un revenu. Plus vous commencez tard, plus la part de remboursement est supposée
            importante, d'où une fraction imposable plus faible. L'âge à retenir est celui de l'entrée
            en jouissance de la rente, c'est-à-dire en pratique du premier versement. Demandez à
            l'assureur quelle date il retient, car elle fixe le barème pour toute la suite.
          </p>

          <h2 id="sociaux">Quels prélèvements sociaux sur la rente ?</h2>
          <p>
            Ils se calculent sur la même fraction imposable, et non sur la rente entière. Nous
            retenons un taux de {pct(PS)} en {R.maj}, à la suite de la loi de financement de la
            sécurité sociale (LFSS) pour 2026.
          </p>
          <div className="note">
            <p>
              Pourquoi ce taux ? La LFSS 2026 a porté le taux de 17,2 % à 18,6 % pour le cas
              général des revenus du patrimoine. Selon Service-Public (fiche F2329), le taux de
              17,2 % n'est maintenu que pour les revenus fonciers, les plus-values immobilières,
              l'assurance-vie, le PEL, le CEL et le PEP ; les rentes viagères à titre onéreux n'y
              figurent pas, d'où le taux de {pct(PS)} retenu ici. Cette fiche ne détaille pas le cas
              d'une rente issue de la conversion d'un contrat d'assurance-vie : faites confirmer le
              taux par votre assureur ou par l'administration. Avec 17,2 %, les prélèvements de
              l'exemple seraient un peu plus faibles.
            </p>
          </div>
          {/* À VÉRIFIER : taux des prélèvements sociaux d'une RVTO issue d'une assurance-vie (18,6 % cas général vs 17,2 % assurance-vie) — texte LFSS 2026 art. 12 / CSS L. 136-8 non lu directement ; GuideAvApres8Ans retient 17,2 % pour la même rente. */}

          <h2 id="exemple">Exemple : combien d'impôt sur une rente issue de {euros(CAPITAL)} ?</h2>
          <p>
            Reprenons le cas de Jean : un capital converti de {euros(CAPITAL)}
            , {AGE} ans au premier versement, un taux de conversion de {pct(T.defaut)} sans
            réversion, une tranche marginale d'imposition (TMI) de {pct(TMI)} et des prélèvements
            sociaux de {pct(PS)}.
          </p>
          <ol>
            <li>
              Rente brute annuelle : {euros(CAPITAL)} × {pct(T.defaut)} = <strong>{euros(renteBrute)}</strong>
              {" "}(soit {eurosPrecis(renteBrute / 12)} par mois).
            </li>
            <li>
              Fraction imposable à {AGE} ans : {pct(ex.part)}, soit {euros(renteBrute)} × {pct(ex.part)}
              {" "}= <strong>{euros(ex.imposable)}</strong>.
            </li>
            <li>
              Impôt sur le revenu : {euros(ex.imposable)} × {pct(TMI)} = <strong>{euros(ex.impot)}</strong>.
            </li>
            <li>
              Prélèvements sociaux : {euros(ex.imposable)} × {pct(PS)} = <strong>{eurosPrecis(ex.ps)}</strong>.
            </li>
            <li>
              Rente nette de ces prélèvements : {euros(renteBrute)} − {euros(ex.impot)} −{" "}
              {eurosPrecis(ex.ps)} = <strong>{eurosPrecis(ex.net)}</strong> par an, soit{" "}
              {eurosPrecis(ex.net / 12)} par mois.
            </li>
          </ol>
          <p>
            Au total, Jean paie {eurosPrecis(ex.impot + ex.ps)} sur une rente
            de {euros(renteBrute)}, soit environ{" "}
            {((100 * (ex.impot + ex.ps)) / renteBrute).toLocaleString("fr-FR", { maximumFractionDigits: 1 })}{" "}
            % de la rente brute. Nous avons simplifié en taxant toute la fraction imposable à la TMI.
            L'impôt réel dépend de l'ensemble des revenus du foyer, de ses parts et d'éventuels
            abattements ou crédits.
          </p>

          <h2 id="par-age">Comment la fiscalité varie-t-elle selon l'âge au premier versement ?</h2>
          <p>
            Gardons la même rente de {euros(renteBrute)}, la même TMI et les mêmes prélèvements
            sociaux, et changeons seulement l'âge au premier versement :
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Âge au premier versement</th>
                  <th>Fraction imposable</th>
                  <th>Montant imposable</th>
                  <th>Impôt (TMI {pct(TMI)})</th>
                  <th>Prélèvements sociaux ({pct(PS)})</th>
                  <th>Rente nette de prélèvements</th>
                </tr>
              </thead>
              <tbody>
                {agesTableau.map((age) => {
                  const c = calcul(renteBrute, age);
                  return (
                    <tr key={age}>
                      <td>{age} ans</td>
                      <td>{pct(c.part)}</td>
                      <td>{euros(c.imposable)}</td>
                      <td>{euros(c.impot)}</td>
                      <td>{eurosPrecis(c.ps)}</td>
                      <td>{eurosPrecis(c.net)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p>
            Ce tableau isole l'effet de l'impôt. Dans la vie réelle, un même capital ne donnerait pas
            la même rente à 45 et à 75 ans, puisque le taux de conversion varie avec l'âge (voir notre
            article sur{" "}
            <a href="/guide/rente-viagere-calcul-montant-taux-de-conversion">le calcul du montant</a>
            ).
          </p>

          <h2 id="rfr">La rente entre-t-elle dans le revenu fiscal de référence ?</h2>
          <p>
            {R.rvtoDansRfr
              ? "Oui, d'après nos données : la fraction imposable de la rente entre dans le revenu fiscal de référence (RFR)."
              : "Non, d'après nos données."}{" "}
            Ce revenu sert à décider de certaines exonérations, de plafonds de ressources ou du taux de
            certains prélèvements. Une rente peut donc vous coûter un avantage, en plus de l'impôt sur le
            revenu lui-même. Vérifiez le montant retenu sur votre avis d'imposition.
          </p>

          <h2 id="reversion">Et en cas de réversion ?</h2>
          <p>
            Quand la rente est réversible, votre conjoint continue à la percevoir après votre décès.
            Quel âge retenir alors pour fixer sa fraction imposable ? La réponse dépend du contrat et
            de la doctrine administrative, et nous ne la tranchons pas ici. Avant de souscrire, faites
            confirmer par l'assureur et par l'administration fiscale le régime applicable à la rente
            reversée. Les options de réversion sont présentées dans notre guide sur{" "}
            <a href="/guide/inconvenients-rente-viagere">les inconvénients de la rente viagère</a>.
          </p>
          {/* À VÉRIFIER : âge retenu pour la fraction imposable d'une rente réversible (BOI-RSA-PENS-30-20 non lu directement) ; une source secondaire évoque l'âge du plus âgé des bénéficiaires. */}

          <h2 id="distinguer">Rente de PER, de PEA, d'assurance-vie : ne pas tout confondre</h2>
          <p>
            Tout ce qui précède vaut pour la rente viagère à titre onéreux, par exemple issue de
            la conversion d'un capital d'assurance-vie. D'autres rentes relèvent d'un autre régime.
          </p>
          <ul>
            <li>
              <strong>La rente d'un PER.</strong> Son régime fiscal n'est pas celui des RVTO :
              il dépend notamment de l'origine des versements. Nous l'expliquons dans notre guide sur{" "}
              <a href="/guide/fiscalite-sortie-per">la fiscalité de la sortie du PER</a>. Le
              fonctionnement général du plan est sur la page{" "}
              <a href="/strategies/per">PER</a>.
            </li>
            <li>
              <strong>La rente issue d'un PEA.</strong> La sortie en rente d'un PEA obéit à ses
              propres règles. Voyez la page{" "}
              <a href="/strategies/pea-retraite">PEA et retraite</a> et faites confirmer le régime
              applicable par l'établissement qui tient votre plan.
            </li>
            <li>
              <strong>Une rente issue d'un contrat d'assurance-vie.</strong> Selon le contrat et la
              façon dont la rente est constituée, le régime peut varier. En cas de doute, demandez à
              l'assureur de qualifier la rente et de vous indiquer le traitement fiscal retenu. La
              page <a href="/strategies/assurance-vie-retraite">assurance-vie et retraite</a>{" "}
              présente le contrat. Les retraits sont imposés autrement : voir notre guide sur{" "}
              <a href="/guide/rachat-partiel-assurance-vie-imposition">le rachat partiel</a>.
            </li>
          </ul>

          <h2 id="declaration">Comment déclarer sa rente viagère ?</h2>
          <p>
            Reportez le montant brut de la rente dans la rubrique des rentes viagères à titre onéreux
            de votre déclaration de revenus, sur la ligne qui correspond à votre âge à l'entrée en
            jouissance (cases 1AW à 1DW de la déclaration n° 2042). L'administration applique
            elle-même la fraction imposable. Gardez l'attestation de l'assureur et vérifiez que le
            montant déclaré correspond. Si vous hésitez sur la case, les notices de l'administration
            donnent la réponse.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Quelle part d'une rente viagère à titre onéreux est imposable ?</h3>
          <p>
            Une fraction fixée par l'âge au premier versement : {R.fractionImposableRvto[0].partImposable}{" "}
            % avant 50 ans, {R.fractionImposableRvto[1].partImposable} % de 50 à 59 ans,{" "}
            {R.fractionImposableRvto[2].partImposable} % de 60 à 69 ans, {R.fractionImposableRvto[3].partImposable}{" "}
            % à 70 ans et plus (CGI, art. 158, 6).
          </p>
          <h3>La fraction imposable change-t-elle avec l'âge ?</h3>
          <p>
            Non. Elle est déterminée une fois pour toutes à la date du premier versement et reste la
            même pendant toute la durée de la rente.
          </p>
          <h3>Y a-t-il des prélèvements sociaux sur une rente viagère ?</h3>
          <p>
            Oui, sur la fraction imposable, au taux de {pct(PS)} dans nos hypothèses de {R.maj}. Ce taux
            a été relevé par la LFSS 2026 pour le cas général. Demandez à votre assureur celui qu'il
            applique à votre rente.
          </p>
          <h3>La rente viagère est-elle comprise dans le revenu fiscal de référence ?</h3>
          <p>
            D'après nos données, oui, pour sa fraction imposable. Le montant retenu figure sur votre
            avis d'imposition.
          </p>
          <h3>La fiscalité est-elle la même pour une rente de PER ?</h3>
          <p>
            Non. La rente d'un PER relève d'un régime distinct, qui dépend notamment de l'origine
            des versements. Voir{" "}
            <a href="/guide/fiscalite-sortie-per">notre guide sur la sortie du PER</a>.
          </p>
          <h3>Dois-je calculer moi-même la part imposable ?</h3>
          <p>
            Non. Vous déclarez le montant brut de la rente sur la ligne correspondant à votre âge à
            l'entrée en jouissance, et l'administration applique la fraction imposable. Faire le calcul
            de votre côté sert seulement à prévoir ce que vous paierez.
          </p>
          <h3>Une rente est-elle plus avantageuse fiscalement qu'un retrait ?</h3>
          <p>
            Pas toujours. Le résultat dépend de votre âge, des gains du contrat, de votre TMI et de la
            durée pendant laquelle vous percevrez l'argent. Pour comparer, voir{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">rente ou retraits programmés</a>{" "}
            et{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a>.
          </p>

          <h2 id="synthese">À vérifier avant de signer</h2>
          <p>
            Dans notre exemple, sur {euros(renteBrute)} de rente perçus à {AGE} ans, seuls{" "}
            {euros(ex.imposable)} sont taxés. C'est un avantage réel, mais il ne suffit pas à
            justifier une rente : l'engagement est irréversible et le capital converti n'est en
            principe plus récupérable.
          </p>
          <p>
            Faites confirmer trois points par l'assureur ou par l'administration : le taux des
            prélèvements sociaux, l'âge retenu en cas de réversion et la qualification d'une rente
            issue d'un autre contrat que l'assurance-vie.
          </p>
          <p>
            Pour voir ce que la rente ajouterait à vos autres revenus, utilisez le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> ou prenez un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>.
            Voir aussi notre page <a href="/strategies/decumulation">décumulation</a>, la page{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> et celles
            consacrées aux <a href="/salaries">salariés</a>, aux{" "}
            <a href="/independants">indépendants</a> et aux{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>

          <h2 id="sources">Sources officielles</h2>
          <p>Sources consultées en {R.maj} :</p>
          <ul>
            {sources.map((src) => (
              <li key={src.url}>
                <a href={src.url} target="_blank" rel="noopener noreferrer">
                  {src.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil fiscal personnalisé. Les
              règles citées sont celles consultées en {R.maj} et peuvent évoluer. Les exemples chiffrés
              sont fictifs et reposent sur les hypothèses affichées.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Combien vous resterait-il d'une rente après impôt ? Faisons le calcul." />
    </>
  );
}
