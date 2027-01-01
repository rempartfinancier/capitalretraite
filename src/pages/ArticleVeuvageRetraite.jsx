import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FaqSection, Sommaire, Sources, Tableau } from "../components/Contenu.jsx";
import { euros, pct, V3_REG_REVERSION as R } from "../components/hypotheses.js";
import { eurosCts, VEUVAGE as V, VEUVAGE_EXEMPLE as X } from "../components/hypotheses-articles.js";
import { FAQ_VEUVAGE as FAQ } from "../lib/articles-janv27-faq.js";

const SP = "https://www.service-public.gouv.fr/particuliers/vosdroits/";
const sources = [
  { label: "Service-Public, un proche est décédé, toutes les démarches (F16507, vérifiée le 1er octobre 2026)", url: SP + "F16507" },
  { label: "Service-Public, pension de réversion de l'Assurance retraite (F13104, vérifiée le 1er janvier 2026)", url: SP + "F13104" },
  { label: "Service-Public, allocation veuvage (F744, vérifiée le 5 janvier 2026)", url: SP + "F744" },
  { label: "Service-Public, capital décès d'un salarié (F3005, vérifiée le 1er avril 2026)", url: SP + "F3005" },
  { label: "Service-Public, déclaration de succession (F80, vérifiée le 14 septembre 2026)", url: SP + "F80" },
  { label: "Service-Public, plan d'épargne retraite (F34982, vérifiée le 12 octobre 2026)", url: SP + "F34982" },
];

const reversionPleine = (X.pensionBaseDefunt * 12 * R.tauxRegimeGeneral) / 100;
const ressources = (X.salaireBrut * 12 * V.partRevenusActivite) / 100;
const marge = R.plafondRessourcesSeul - ressources;
const reversionVersee = Math.min(reversionPleine, marge);
const reversionCompl = (X.complementaireDefunt * R.tauxAgircArrco) / 100;

export default function ArticleVeuvageRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Perdre son conjoint à l'approche de la retraite</h1>
          <p>Ce qui presse, ce qui peut attendre, et ce que vous toucherez.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            Vous avez entre 55 et 65 ans, et la personne avec qui vous aviez prévu la suite n'est plus là. Il faut pourtant
            remplir des formulaires, appeler des caisses, retrouver des contrats. Cette page trie ces démarches
            par urgence, pour que vous n'ayez pas à tout porter la même semaine.
          </p>
          <p>
            Demandez la réversion dans l'année qui suit le décès, sinon vous perdez
            des mois de pension. Ne prenez aucune grande décision sur la maison ou l'épargne dans les premières
            semaines. Et refaites votre propre calcul de retraite, car il vient de changer.
          </p>
          <Sommaire
            items={[
              ["semaines", "Les premières semaines"],
              ["reversion", "La réversion, combien et à partir de quand"],
              ["exemple", "Un salaire peut réduire la réversion"],
              ["epargne", "L'épargne de votre conjoint"],
              ["depart", "Faut-il encore partir à la date prévue ?"],
              ["attendre", "Ce qui peut attendre"],
              ["faq", "Questions fréquentes"],
            ]}
          />

          <h2 id="semaines">Les premières semaines</h2>
          <p>
            Prévenez la banque. Elle bloque les comptes ouverts au seul nom du défunt, mais le compte joint continue de
            fonctionner. Si votre salaire ou vos factures passent par un compte à son nom, déplacez-les vite. Au-delà
            de {euros(V.acteNotorieteSeuil)} détenus dans un établissement, la banque demandera un acte de notoriété établi par un notaire.
          </p>
          <p>
            Si votre conjoint travaillait, touchait le chômage ou une pension d'invalidité, la caisse d'assurance
            maladie verse un capital décès de {euros(V.capitalDeces)}. Vous étiez à sa charge ? Demandez-le
            dans le mois pour garder votre priorité. Dans les autres cas, vous
            avez {V.delaiCapitalAnnees} ans. Appelez aussi son employeur : l'entreprise a peut-être un contrat
            de prévoyance qui prévoit un autre capital, et il faut en général le réclamer.
          </p>
          <p>
            Côté logement, si vous y viviez ensemble, vous pouvez y rester gratuitement pendant un an, que vous soyez
            locataires ou propriétaires. Dans le cas d'une location, c'est la succession qui rembourse les loyers.
          </p>

          <h2 id="reversion">La réversion, combien et à partir de quand</h2>
          <p>
            Il faut avoir été marié. À partir de {R.ageMinimum} ans, le régime général verse{" "}
            {pct(R.tauxRegimeGeneral)} de la retraite de base que votre conjoint touchait ou aurait touchée, même s'il
            n'était pas encore retraité. Vos ressources doivent rester
            sous {eurosCts(R.plafondRessourcesSeul)} par an si vous vivez seul (montant de 2026). La retraite
            complémentaire Agirc-Arrco verse {pct(R.tauxAgircArrco)}, sans regarder vos ressources.
          </p>
          <p>
            Une seule demande sur info-retraite.fr part vers tous les régimes. Faites-la
            dans les {V.delaiRetroactiviteMois} mois : la pension peut alors commencer au premier jour du mois qui suit le
            décès. Un an et demi plus tard, les mois écoulés sont perdus. Sans réponse après quatre mois,
            considérez que la demande est refusée et relancez la caisse. Les cas particuliers, remariage ou
            ex-conjoint, sont dans notre guide sur la{" "}
            <a href="/guide/pension-de-reversion-conditions-demarche">pension de réversion</a>.
          </p>

          <h2 id="exemple">Un salaire peut réduire la réversion</h2>
          <p>
            Le calcul surprend souvent. Tant que vous travaillez, {pct(V.partRevenusActivite)} de
            votre salaire brut comptent dans vos ressources. Si le total dépasse le plafond, la réversion de base est
            réduite d'autant. Voici un cas fictif, pour une femme de 58 ans qui gagne {euros(X.salaireBrut)} brut par
            mois et n'a pas d'autre ressource. Son mari avait {euros(X.pensionBaseDefunt)} de retraite de base
            et {euros(X.complementaireDefunt)} de complémentaire.
          </p>
          <Tableau
            legende="Montants bruts, règles et plafonds de 2026"
            colonnes={["Calcul", "Par an", "Par mois"]}
            lignes={[
              [`Réversion de base théorique (${pct(R.tauxRegimeGeneral)})`, euros(reversionPleine), euros(reversionPleine / 12)],
              [`Ressources retenues (${pct(V.partRevenusActivite)} du salaire)`, euros(ressources), euros(ressources / 12)],
              ["Place restante sous le plafond", euros(marge), euros(marge / 12)],
              ["Réversion de base versée", euros(reversionVersee), euros(reversionVersee / 12)],
              ["Réversion complémentaire", euros(reversionCompl * 12), euros(reversionCompl)],
            ]}
          />
          <p>
            Une augmentation de salaire peut donc faire baisser sa réversion. Dans l'autre sens, si ses propres
            pensions sont plus faibles que le salaire retenu, la réversion peut remonter quand elle prendra sa retraite. La caisse peut
            la réviser jusqu'à trois mois après la date où elle touche toutes ses pensions. Ensuite, le montant est figé.
            Signalez donc votre changement de situation sans attendre.
          </p>

          <h2 id="epargne">L'épargne de votre conjoint</h2>
          <p>
            L'assurance-vie va au bénéficiaire désigné, en dehors de la succession. Écrivez à chaque assureur, même si
            vous n'êtes pas certain qu'un contrat existe. Le PER suit une règle proche quand il est ouvert chez un
            assureur, et rejoint la succession quand il s'agit d'un compte-titres. En tant qu'époux, vous ne payez pas
            de droits de succession.
          </p>
          <p>
            Votre propre PER devient disponible : le décès du conjoint figure parmi les cas de{" "}
            <a href="/guide/deblocage-anticipe-per">déblocage anticipé</a>. Ce n'est pas une raison pour le vider.
            Gardez cette possibilité pour un vrai trou de trésorerie, et utilisez d'abord l'épargne courante.
          </p>

          <h2 id="depart">Faut-il encore partir à la date prévue ?</h2>
          <p>
            Vos trimestres et votre pension ne changent pas. Votre budget, si. Le loyer, le chauffage et l'assurance
            de la maison ne sont pas divisés par deux, alors que les revenus chutent souvent bien davantage. Refaites le calcul
            avec une seule pension, la réversion attendue et les dépenses que vous gardez.
          </p>
          <p>
            Certains découvrent qu'il manque quelques centaines d'euros par mois. Travailler un an ou deux de plus peut
            combler une partie de l'écart. D'autres n'ont aucune envie de retourner au bureau, et leurs comptes le
            permettent. Les deux choix se défendent, à condition d'avoir les chiffres sous les yeux. Commencez
            par <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">estimer votre pension</a>.
          </p>

          <h2 id="attendre">Ce qui peut attendre</h2>
          <p>
            La déclaration de succession est à déposer dans les six mois. Pour le reste, prenez votre temps. Vendre la maison, donner de l'argent aux enfants,
            changer toute l'épargne de place : aucune de ces décisions ne gagne à être prise au deuxième mois. Un
            capital reçu peut dormir sur un livret pendant que vous réfléchissez.
          </p>
          <p>
            Une seule chose mérite d'être faite assez tôt, et elle est rapide. Relisez vos propres clauses
            bénéficiaires : votre conjoint y figure probablement encore. Notre page explique comment{" "}
            <a href="/guide/modifier-clause-beneficiaire-assurance-vie-demarche">modifier une clause bénéficiaire</a>.
          </p>

          <FaqSection items={FAQ} />
          <Sources sources={sources} consultees="janvier 2027" />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Besoin d'y voir clair sur votre budget ? Nous pouvons poser les chiffres ensemble." />
    </>
  );
}
