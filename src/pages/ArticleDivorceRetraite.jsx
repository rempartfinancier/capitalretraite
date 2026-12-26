import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FaqSection, Sommaire, Sources, Tableau } from "../components/Contenu.jsx";
import { euros, pct } from "../components/hypotheses.js";
import { DIVORCE as D, DIVORCE_EXEMPLE as X, eurosCts } from "../components/hypotheses-articles.js";
import { FAQ } from "../lib/articles-dec-faq-divorce.js";

const SP = "https://www.service-public.gouv.fr/particuliers/vosdroits/";
const sources = [
  { label: "Service-Public, règles de partage des biens des époux (F36328, vérifiée le 22 juillet 2025)", url: SP + "F36328" },
  { label: "Service-Public, procédure et coût du partage (F903, vérifiée le 5 août 2025)", url: SP + "F903" },
  { label: "Service-Public, prestation compensatoire (F1760, vérifiée le 23 décembre 2026)", url: SP + "F1760" },
  { label: "Service-Public, impôt de celui qui verse (F446, vérifiée le 20 février 2026)", url: SP + "F446" },
  { label: "Service-Public, impôt de celui qui reçoit (F3170, vérifiée le 15 avril 2026)", url: SP + "F3170" },
  { label: "Service-Public, pension de réversion de l'Assurance retraite (F13104, vérifiée le 1er janvier 2026)", url: SP + "F13104" },
  { label: "Service-Public, montant de la retraite du salarié (F21552, vérifiée le 1er septembre 2026)", url: SP + "F21552" },
  { label: "Service-Public, donations entre époux et divorce (F10892, vérifiée le 6 août 2025)", url: SP + "F10892" },
];

const total = X.epargneUn + X.epargneDeux;
const reductionMax = (D.reductionBase * D.reductionTaux) / 100;
const annuite = X.prestation / D.delaiMaxAnnees;
const gainPayeur = (X.prestation * X.tmiPayeur) / 100;
const impotReceveur = (X.prestation * (1 - D.abattementPension / 100) * X.tmiReceveur) / 100;
const reversion = (X.pensionBaseDefunt * D.reversionTaux) / 100;
const partEx = (reversion * X.dureeMariage1) / (X.dureeMariage1 + X.dureeMariage2);

export default function ArticleDivorceRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Divorcer après 55 ans, ce que cela change pour votre retraite</h1>
          <p>L'épargne se partage, les trimestres non. Voici ce qu'il faut regarder avant de signer.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            À 35 ans, un divorce coûte cher mais il reste trente ans pour s'en remettre. À 58 ans, le calcul est
            différent. La maison est presque payée, l'épargne est à peu près constituée, et il faut soudain faire
            vivre deux foyers avec ce qui était prévu pour un seul.
          </p>
          <p>
            On se concentre volontiers sur le logement. C'est normal, c'est là qu'on vit. Mais une autre question pèsera bien plus longtemps, celle de l'écart entre les deux pensions. Elle doit être posée pendant la procédure. Après, il est trop tard.
          </p>
          <Sommaire
            items={[
              ["trimestres", "Chacun garde ses trimestres"],
              ["epargne", "Comment l'épargne se partage"],
              ["per", "Le cas délicat du PER"],
              ["prestation", "La prestation compensatoire se joue maintenant"],
              ["impot", "En une fois ou sur huit ans, l'impôt n'est pas le même"],
              ["reversion", "Un ex-conjoint garde un droit à la réversion"],
              ["avant-de-signer", "Avant de signer"],
              ["faq", "Questions fréquentes"],
            ]}
          />

          <h2 id="trimestres">Chacun garde ses trimestres</h2>
          <p>
            Votre retraite de base se calcule à partir de vos salaires et de votre durée d'assurance. Le divorce n'y
            touche pas. Celui qui a travaillé à temps plein pendant quarante ans repart avec une carrière complète,
            et celui qui s'est arrêté pour les enfants, ou qui a suivi les mutations de l'autre, repart avec la
            sienne, trous compris.
          </p>
          <p>
            Tant que le couple tenait, les deux pensions s'additionnaient et personne ne regardait qui apportait
            quoi. Imaginez 2 400 € d'un côté et 1 100 € de l'autre. Ensemble, cela fait 3 500 € par mois. Séparés, l'un
            s'en sort et l'autre peine à payer un loyer. Avant toute discussion, chacun a donc intérêt à sortir son
            estimation depuis son compte sur info-retraite.fr, et à{" "}
            <a href="/guide/verifier-releve-de-carriere-retraite">contrôler son relevé de carrière</a>.
          </p>

          <h2 id="epargne">Comment l'épargne se partage</h2>
          <p>
            Sans contrat de mariage, vous êtes en communauté. L'argent économisé pendant le mariage appartient aux
            deux et se partage par moitié, même s'il dort sur un compte ouvert au nom d'un seul. Peu importe qui
            gagnait le plus. En revanche, ce que vous possédiez avant de vous marier, ou reçu par succession ou
            donation, vous revient, à condition de pouvoir le prouver. Retrouvez les relevés et les actes : à défaut
            de preuve, la discussion est mal engagée.
          </p>
          <p>
            Prenons un exemple fictif. Pendant leur mariage, l'un a mis {euros(X.epargneUn)} de côté sur ses
            comptes et l'autre {euros(X.epargneDeux)}. Le total est de {euros(total)}, chacun doit donc repartir avec{" "}
            {euros(total / 2)}. S'y ajoute un droit de partage de {pct(D.droitPartage)}, soit{" "}
            {euros((total * D.droitPartage) / 100)} si l'on ne partage que cette épargne, sans compter les honoraires.
          </p>
          <p>
            Avec une séparation de biens, chacun conserve en principe ce qui est à lui. Le notaire ou l'avocat doit
            alors regarder de près les biens achetés à deux et les remboursements faits avec l'argent de l'autre.
          </p>

          <h2 id="per">Le cas délicat du PER</h2>
          <p>
            Un PER alimenté pendant quinze ans avec les revenus du ménage peut représenter une grosse somme, et on ne
            peut pas simplement en verser la moitié à l'autre. Le divorce ne figure pas dans la liste des cas de{" "}
            <a href="/guide/deblocage-anticipe-per">déblocage anticipé</a>. L'argent reste donc bloqué, alors que sa
            valeur peut compter dans les comptes entre époux.
          </p>
          <p>
            Comment compter, justement ? Les fiches officielles que nous avons lues ne le disent pas, et la réponse
            peut varier selon le contrat et l'origine des versements. Nous préférons vous le dire que d'inventer une
            règle. Demandez au notaire d'écrire noir sur blanc le traitement retenu pour chaque contrat
            d'épargne retraite, et ne laissez pas ce sujet pour la fin.
          </p>

          <h2 id="prestation">La prestation compensatoire se joue maintenant</h2>
          <p>
            Elle sert à compenser la chute de niveau de vie provoquée par le divorce. Le juge regarde la durée du
            mariage, l'âge, la santé, le patrimoine, mais aussi les choix professionnels faits pour la famille et la
            pension de retraite prévisible de chacun. Un temps partiel de dix ans pour élever les enfants a sa place
            dans le dossier, chiffres à l'appui.
          </p>
          <p>
            Il faut la demander pendant la procédure. En consentement mutuel, elle doit être écrite dans la
            convention. Si les pensions sont très déséquilibrées et que personne n'en parle, le silence se paiera
            pendant toute la retraite.
          </p>
          <p>
            Dans le principe, elle prend la forme d'un capital, versé d'un coup ou étalé sur {D.delaiMaxAnnees} ans au
            plus. La rente viagère reste exceptionnelle. Celui qui verse doit bien mesurer l'engagement à l'approche
            de la retraite : si ses revenus chutent, il pourra demander à réaménager les échéances du capital, mais
            pas à en réduire le total. Et s'il décède, le solde est prélevé sur sa succession.
          </p>

          <h2 id="impot">En une fois ou sur huit ans, l'impôt n'est pas le même</h2>
          <p>
            Mieux vaut connaître ce point avant de négocier. Versé dans les douze mois qui suivent le divorce
            définitif, le capital ouvre droit à une réduction d'impôt de {pct(D.reductionTaux)}, calculée sur{" "}
            {euros(D.reductionBase)} au maximum. Celui qui reçoit ne paie rien. Au-delà de douze mois, tout
            s'inverse : les sommes sont déductibles pour l'un et imposables pour l'autre.
          </p>
          <p>
            Voici ce que cela donne pour un capital fictif de {euros(X.prestation)}, avec un payeur imposé à{" "}
            {pct(X.tmiPayeur)} et un bénéficiaire à {pct(X.tmiReceveur)}, tranches supposées stables pendant toute la
            durée.
          </p>
          <Tableau
            colonnes={["", "Versé dans les 12 mois", `Étalé sur ${D.delaiMaxAnnees} ans (${euros(annuite)} par an)`]}
            lignes={[
              ["Économie d'impôt du payeur", euros(reductionMax), `${euros(gainPayeur)} au total`],
              ["Impôt du bénéficiaire", euros(0), `environ ${euros(impotReceveur)} au total`],
            ]}
          />
          <p>
            L'étalement arrange ici le payeur, et il coûte à l'autre. Rien n'interdit d'en tenir compte dans le
            montant négocié. Attention toutefois si le payeur part en retraite au bout de deux ans : sa tranche peut
            baisser, et l'avantage fiscal avec. Quant au bénéficiaire, il dépend pendant huit ans de la solvabilité
            de son ex-époux. À montant comparable, un capital reçu tout de suite a une vraie valeur de tranquillité.
          </p>

          <h2 id="reversion">Un ex-conjoint garde un droit à la réversion</h2>
          <p>
            Le divorce n'efface pas tout. Pour la retraite de base des salariés, l'époux divorcé est traité comme
            un époux survivant : il peut demander {pct(D.reversionTaux)} de la pension de base du défunt à partir de{" "}
            {D.reversionAge} ans, même s'il vit de nouveau en couple. Il y a une condition de ressources, fixée en 2026
            à {eurosCts(D.reversionPlafondSeul)} par an pour une personne seule et{" "}
            {eurosCts(D.reversionPlafondCouple)} pour un couple.
          </p>
          <p>
            Si le défunt s'était remarié, la réversion est partagée selon la durée de chaque mariage. Supposons une
            pension de base de {euros(X.pensionBaseDefunt)} par mois, un premier mariage de {X.dureeMariage1} ans et un
            second de {X.dureeMariage2} ans. La réversion totale est de {euros(reversion)} par mois. L'ex-époux en reçoit{" "}
            {euros(partEx)}, le veuf ou la veuve {euros(reversion - partEx)}, si tous deux remplissent les conditions.
          </p>
          <p>
            Les régimes complémentaires ont leurs propres règles, notamment en cas de remariage. Vérifiez auprès de
            chaque caisse, et voyez notre guide sur la{" "}
            <a href="/guide/pension-de-reversion-conditions-demarche">pension de réversion</a>. Une réversion dépend
            de vos ressources futures et du décès de quelqu'un d'autre. Mieux vaut ne pas bâtir son budget dessus.
          </p>

          <h2 id="avant-de-signer">Avant de signer</h2>
          <p>
            Refaites votre budget de retraite tout seul. Avec une seule pension, un seul loyer ou une seule taxe
            foncière, et l'épargne qui vous reste après partage. S'il manque quelque chose, il vaut mieux le savoir
            pendant que la négociation est ouverte. Garder la maison en échange de toute l'épargne financière est
            tentant, mais une maison ne paie pas les courses. On peut très bien être propriétaire et à court d'argent.
          </p>
          <p>
            Relisez ensuite vos contrats. La donation au dernier vivant tombe automatiquement avec le divorce, sauf
            volonté contraire de celui qui l'a consentie. La{" "}
            <a href="/guide/modifier-clause-beneficiaire-assurance-vie-demarche">
              clause bénéficiaire d'une assurance-vie
            </a>{" "}
            demande une vérification à part, surtout si votre ex-époux y est désigné par son nom.
          </p>
          <p>
            Cet article donne des repères généraux. Le régime matrimonial, les preuves et les montants changent tout,
            et c'est le travail de l'avocat et du notaire. Un professionnel de l'épargne peut intervenir à côté, pour
            chiffrer ce que chaque proposition donne une fois à la retraite.
          </p>

          <FaqSection items={FAQ} />
          <Sources sources={sources} />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Divorce en cours ? Faisons le point sur votre future retraite." />
    </>
  );
}
