import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FaqSection, Sommaire, Sources, Tableau } from "../components/Contenu.jsx";
import { euros, pct } from "../components/hypotheses.js";
import { CREDIT as C, CREDIT_EXEMPLE as X, ecartRemboursement, indemniteRemboursement, LIVRETS as L, mensualiteCredit } from "../components/hypotheses-articles.js";
import { FAQ_CREDIT as FAQ } from "../lib/articles-janv27-faq.js";

const SP = "https://www.service-public.gouv.fr/particuliers/vosdroits/";
const sources = [
  { label: "Service-Public, remboursement anticipé d'un crédit immobilier (F1669, vérifiée le 16 septembre 2026)", url: SP + "F1669" },
  { label: "Service-Public, livret A (F2365, vérifiée le 1er août 2026)", url: SP + "F2365" },
  { label: "Service-Public, impôt sur les revenus locatifs (F1991, vérifiée le 1er janvier 2027)", url: SP + "F1991" },
  { label: "Service-Public, plan d'épargne retraite (F34982, vérifiée le 12 octobre 2026)", url: SP + "F34982" },
];

const cent = (n) => Math.round(n / 100) * 100;
const signe = (n) => `${n > 0 ? "+" : "−"} ${euros(Math.abs(cent(n)))}`;
const ecart = (t) => ecartRemboursement(X.capital, t, X.annees, L.tauxPct);
const mensualite = mensualiteCredit(X.capital, X.taux[1], X.annees);
const part = (revenu) => Math.round((mensualite / revenu) * 100);
const [bas, moyen, haut] = X.taux;

export default function ArticleCreditAvantRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Rembourser son crédit immobilier avant la retraite, ou garder son épargne</h1>
          <p>Le taux de votre prêt donne une première réponse. Ce qu'il vous restera sur vos livrets donne la seconde.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            Il vous reste quelques années de crédit, la retraite arrive, et vous avez de quoi rembourser. L'idée de partir
            sans dette est tentante. Votre banquier, lui, vous dit de garder votre prêt parce que le taux est bas.
          </p>
          <p>
            Regardez votre taux. <strong>Au-dessus de 3 %, rembourser est en général le bon choix.</strong> En dessous de {pct(L.tauxPct)}, le taux actuel du livret A, garder l'argent
            vous rapporte un peu plus. Entre les deux, l'écart est si faible que votre tranquillité peut décider. Dans tous
            les cas, ne remboursez pas si cela vide votre réserve.
          </p>
          <Sommaire
            items={[
              ["calcul", "Le calcul sur 60 000 €"],
              ["mensualite", "Ce que la mensualité pèsera à la retraite"],
              ["penalites", "Ce que la banque peut vous facturer"],
              ["argent", "Avec quel argent rembourser"],
              ["partiel", "Rembourser une partie seulement"],
              ["locatif", "Le crédit d'un logement loué"],
              ["faq", "Questions fréquentes"],
            ]}
          />

          <h2 id="calcul">Le calcul sur {euros(X.capital)}</h2>
          <p>
            Un couple fictif doit encore {euros(X.capital)} sur {X.annees} ans et possède la même somme sur des livrets, en plus de sa réserve,
            à {pct(L.tauxPct)} sans impôt. Soit il rembourse tout, puis met chaque mois de côté l'ancienne mensualité.
            Soit il garde ses livrets et s'en sert pour payer les échéances. Qui a le plus d'argent au bout de {X.annees} ans ?
          </p>
          <Tableau
            legende="Avantage du remboursement au terme du prêt, pénalité maximale déduite, hors assurance"
            colonnes={["Taux du crédit", "Mensualité", "Pénalité maximale", "Rembourser rapporte"]}
            lignes={X.taux.map((t) => [
              pct(t),
              euros(mensualiteCredit(X.capital, t, X.annees)),
              euros(indemniteRemboursement(X.capital, t)),
              signe(ecart(t)),
            ])}
          />
          <p>
            À {pct(haut)}, rembourser fait gagner environ {euros(cent(ecart(haut)))}. À {pct(moyen)}, l'avantage tombe à {euros(cent(ecart(moyen)))} en{" "}
            {X.annees} ans, à peine plus de dix euros par mois. À {pct(bas)}, c'est garder son épargne qui rapporte {euros(Math.abs(cent(ecart(bas))))} de plus.
            Aucun de ces écarts ne change une retraite. Ce sont des montants à connaître pour ne pas se laisser impressionner, dans un sens comme
            dans l'autre.
          </p>
          <p>
            Deux choses font pencher vers le remboursement. L'assurance du prêt s'arrête avec lui, et elle coûte
            souvent cher à 60 ans. Et le taux du livret peut baisser, alors que celui d'un crédit à taux fixe ne bouge pas. À
            l'inverse, un placement plus rémunérateur ferait pencher vers l'épargne, mais avec un risque de perte que le
            remboursement n'a pas.
          </p>

          <h2 id="mensualite">Ce que la mensualité pèsera à la retraite</h2>
          <p>
            Reprenons le prêt à {pct(moyen)}, avec ses {euros(mensualite)} par mois. Pour un foyer qui gagne{" "}
            {euros(X.salaireNet)} nets, c'est {part(X.salaireNet)} % du revenu. Le jour où il ne touche plus que{" "}
            {euros(X.retraiteNette)}, la même échéance en prend {part(X.retraiteNette)} %.
          </p>
          <p>
            Faites ce calcul avec vos chiffres. S'il reste de quoi vivre, vous avez le choix. S'il ne reste pas assez, la
            question du taux devient secondaire : il faut réduire ou supprimer la mensualité avant le départ, ou décaler celui-ci. Le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> donne une première idée de votre futur revenu.
          </p>

          <h2 id="penalites">Ce que la banque peut vous facturer</h2>
          <p>
            Le contrat peut prévoir une indemnité. Elle est limitée à {C.iraMoisInterets} mois d'intérêts sur la somme
            remboursée, et elle ne peut pas dépasser {pct(C.iraPctCapital)} du capital restant dû. Elle n'est pas due si vous vendez le logement à cause
            d'une mutation, d'une perte d'emploi ou d'un décès, le vôtre ou celui de votre conjoint. Le départ à la retraite ne figure pas dans cette
            liste.
          </p>
          <p>
            Relisez votre offre de prêt avant d'écrire à la banque. Certains emprunteurs ont négocié la suppression de
            cette indemnité à la signature et l'ont oublié. La banque doit ensuite vous donner gratuitement le
            décompte pour les prêts proposés depuis juillet 2016. Demandez que le remboursement tombe le jour d'une
            échéance, pour éviter des intérêts en plus.
          </p>

          <h2 id="argent">Avec quel argent rembourser</h2>
          <p>
            Prenez d'abord ce qui rapporte le moins : le compte courant trop garni, puis les livrets, en gardant de quoi
            couvrir au moins six mois de dépenses et les travaux déjà prévus. Une toiture à refaire à 66 ans se
            finance mal avec une maison payée et un livret vide. Emprunter de nouveau à cet âge est plus difficile et
            l'assurance plus chère.
          </p>
          <p>
            Soyez plus prudent avec l'assurance-vie. Un contrat de plus de huit ans a des avantages
            fiscaux que vous ne retrouverez pas tout de suite, et un retrait peut être imposé. Comparez avec son rendement net de
            l'an dernier, sans supposer qu'il se répétera.
          </p>
          <p>
            Quant au PER, il reste bloqué jusqu'à la retraite, hors cas prévus par la loi. Le capital que vous sortirez ensuite
            sera en grande partie imposable si vous avez déduit vos versements. Tout retirer la même année pour
            solder un prêt à {pct(bas)} serait une erreur. Les montants sont expliqués dans{" "}
            <a href="/guide/fiscalite-sortie-per">la fiscalité à la sortie du PER</a>.
          </p>
          <p>
            Une <a href="/guide/indemnite-depart-retraite-impot-que-faire">indemnité de départ à la retraite</a> ou un
            héritage conviennent mieux, parce que cet argent n'était pas encore dans votre budget.
          </p>

          <h2 id="partiel">Rembourser une partie seulement</h2>
          <p>
            C'est souvent la meilleure solution quand l'épargne ne couvre pas tout. La banque peut refuser un
            remboursement inférieur à {pct(C.minimumPctPret)} du montant emprunté au départ. Pour un prêt d'origine de 200 000 €, comptez
            donc 20 000 € au moins.
          </p>
          <p>
            Demandez deux simulations, l'une avec une durée plus courte, l'autre avec une mensualité plus basse. Raccourcir fait économiser
            davantage d'intérêts. À l'approche de la retraite, regardez d'abord si la durée peut se terminer avant votre départ. Si
            c'est impossible, la baisse de la mensualité vous aidera plus.
          </p>

          <h2 id="locatif">Le crédit d'un logement loué</h2>
          <p>
            Le raisonnement change, car les intérêts se déduisent des loyers imposables au régime réel. Solder le prêt supprime cette
            déduction et augmente l'impôt. Si vous êtes encore fortement imposé, attendez le départ à la retraite pour refaire le calcul. Notre page sur les{" "}
            <a href="/guide/revenus-locatifs-et-retraite-cumul-impots-cotisations">revenus locatifs à la retraite</a> donne
            les règles d'imposition.
          </p>

          <FaqSection items={FAQ} />
          <Sources sources={sources} consultees="janvier 2027" />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Crédit, épargne, pension : mettons les chiffres côte à côte." />
    </>
  );
}
