import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FaqSection, Sommaire, Sources, Tableau } from "../components/Contenu.jsx";
import { euros, FISCALITE, pct, PER_PLAFOND } from "../components/hypotheses.js";
import { droitsLigneDirecte, HERITAGE as H, HERITAGE_EXEMPLE as X, LIVRETS as L } from "../components/hypotheses-articles.js";
import { renteDepuisCapital } from "../lib/capitalisation-calculs.js";
import { FAQ_HERITAGE as FAQ } from "../lib/articles-janv27-faq.js";

const SP = "https://www.service-public.gouv.fr/particuliers/vosdroits/";
const sources = [
  { label: "Service-Public, droits de succession selon le lien avec le défunt (F35794, vérifiée le 19 août 2026)", url: SP + "F35794" },
  { label: "Service-Public, déclaration de succession (F80, vérifiée le 14 septembre 2026)", url: SP + "F80" },
  { label: "Service-Public, paiement des droits de succession (F36432, vérifiée le 24 juillet 2025)", url: SP + "F36432" },
  { label: "Service-Public, biens propres et biens communs des époux (F36328, vérifiée le 22 juillet 2025)", url: SP + "F36328" },
  { label: "Service-Public, livret A (F2365, vérifiée le 1er août 2026)", url: SP + "F2365" },
  { label: "Service-Public, plan d'épargne retraite (F34982, vérifiée le 12 octobre 2026)", url: SP + "F34982" },
  { label: "Service-Public, impôt sur les retraits d'assurance-vie (F22414, vérifiée le 15 avril 2026)", url: SP + "F22414" },
];

const droits = droitsLigneDirecte(X.part);
const apresDroits = X.part - droits;
const reste = apresDroits - X.credit - X.reserve;
const plafondPer = (X.salaireNetFrais * PER_PLAFOND.tauxRevenusActivite) / 100;
const complement = renteDepuisCapital(reste, X.rendementReelPct, X.annees);
const arrondi = (n) => Math.round(n / 10) * 10;
const livretsMax = L.livretAPlafond + L.lddsPlafond;

export default function ArticleHeritageRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Hériter à 55 ou 60 ans, que faire de cet argent pour sa retraite</h1>
          <p>Payer ce qui est dû, garder une réserve, puis décider sans se presser. L'ordre compte plus que le placement.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            La plupart des gens héritent de leurs parents à un âge où leur propre retraite se dessine déjà. L'argent
            arrive en plein deuil, souvent après des mois de notaire, et le banquier appelle la même semaine avec une
            idée de placement.
          </p>
          <p>
            Vous pouvez le laisser patienter. Mettez la somme sur des livrets, réglez les droits et les dettes, et
            donnez-vous quelques mois. À 58 ans, attendre un trimestre ne change presque rien à votre retraite. Bloquer
            150 000 € dans un produit mal compris, si.
          </p>
          <Sommaire
            items={[
              ["droits", "D'abord, ce qui revient au fisc"],
              ["exemple", "Un exemple, du notaire à la retraite"],
              ["dettes", "Rembourser le crédit, souvent une bonne idée"],
              ["placer", "Placer le reste selon la date où vous en aurez besoin"],
              ["maison", "Vous héritez d'une maison, pas d'un compte"],
              ["couple", "Gardez la trace de l'origine"],
              ["faq", "Questions fréquentes"],
            ]}
          />

          <h2 id="droits">D'abord, ce qui revient au fisc</h2>
          <p>
            Chaque enfant reçoit {euros(H.abattementEnfant)} de chaque parent sans payer de droits. Au-dessus, le barème
            démarre à 5 % et atteint vite 20 %. Les donations reçues du même parent au cours des{" "}
            quinze dernières années réduisent cet abattement, ce qui surprend souvent ceux qui avaient oublié une aide
            reçue pour acheter leur logement.
          </p>
          <p>
            La déclaration se dépose dans les {H.delaiDeclarationMois} mois pour un décès en France, et les droits se
            paient en même temps. Après douze mois, la majoration est de 10 %. Si l'argent n'est pas disponible, vous pouvez demander à payer en{" "}
            {H.fractionnement.versements} fois sur un an, ou en {H.fractionnement.versementsIlliquide} fois sur{" "}
            {H.fractionnement.anneesIlliquide} ans quand la succession se compose au moins pour moitié de biens difficiles à vendre,
            comme un immeuble. Il faut alors l'accord de tous les héritiers, une garantie, et des intérêts s'ajoutent.
          </p>

          <h2 id="exemple">Un exemple, du notaire à la retraite</h2>
          <p>
            Cas fictif. Une salariée de 58 ans reçoit {euros(X.part)} de sa mère, sans donation antérieure. Il lui reste{" "}
            {euros(X.credit)} de crédit immobilier et elle n'a presque rien de côté.
          </p>
          <Tableau
            legende="Montants arrondis à l'euro"
            colonnes={["Étape", "Montant", "Il reste"]}
            lignes={[
              ["Somme reçue", euros(X.part), euros(X.part)],
              ["Droits de succession", `− ${euros(droits)}`, euros(apresDroits)],
              ["Remboursement du crédit", `− ${euros(X.credit)}`, euros(apresDroits - X.credit)],
              ["Réserve sur livret", `− ${euros(X.reserve)}`, euros(reste)],
            ]}
          />
          <p>
            Il lui reste donc {euros(reste)} pour sa retraite. Que représente cette somme ? Étalée sur {X.annees} ans,
            avec un rendement de {pct(X.rendementReelPct)} par an au-dessus de l'inflation et des frais, elle fournit
            environ {euros(arrondi(complement))} par mois, avant impôt. Ce rendement est une hypothèse, rien ne le garantit. Mais l'ordre de
            grandeur aide à décider. Un héritage de cette taille améliore une retraite, il ne la remplace pas.
          </p>

          <h2 id="dettes">Rembourser le crédit, souvent une bonne idée</h2>
          <p>
            Une mensualité qui disparaît avant la retraite, c'est un besoin de revenu en moins, tous les mois et sans
            aucun risque. Si votre taux est nettement supérieur à celui des livrets, remboursez. S'il est
            très bas, comparez d'abord : notre page sur{" "}
            <a href="/guide/rembourser-credit-immobilier-avant-retraite">le remboursement du crédit avant la retraite</a>{" "}
            fait le calcul à trois taux différents.
          </p>

          <h2 id="placer">Placer le reste selon la date où vous en aurez besoin</h2>
          <p>
            L'argent dont vous aurez besoin dans les deux ou trois ans reste sur les livrets. Le livret A et le LDDS
            acceptent ensemble {euros(livretsMax)} par personne, à {pct(L.tauxPct)}, sans impôt.
            Si les vôtres sont déjà pleins, voyez{" "}
            <a href="/guide/trop-d-argent-livrets-a-60-ans">que faire du surplus</a>.
          </p>
          <p>
            Pour les dépenses de vos dix premières années de retraite, l'assurance-vie fait bien le travail, avec une
            bonne part de fonds en euros. Après huit ans, les retraits profitent d'un abattement annuel
            de {euros(FISCALITE.avAbattementAnnuelSeul)} de gains pour une personne
            seule, {euros(FISCALITE.avAbattementAnnuelCouple)} pour un couple. À 58 ans, ouvrir un
            contrat dès maintenant, même peu garni, fait courir ce délai.
          </p>
          <p>
            Seul l'argent que vous ne toucherez pas avant dix ou quinze ans peut prendre le risque des actions. Il peut perdre
            beaucoup en quelques mois. Entrez en plusieurs fois si une baisse juste après vous empêcherait de
            dormir, et lisez comment{" "}
            <a href="/guide/securiser-son-capital-avant-la-retraite-glissement-progressif">réduire le risque à l'approche du départ</a>.
          </p>
          <p>
            Le PER mérite un calcul à part. Avec {euros(X.salaireNetFrais)} de revenus d'activité, la déduction est de l'ordre
            de {euros(plafondPer)} par an, plus les plafonds non utilisés des années précédentes. Verser{" "}
            {euros(100000)} d'un coup n'aurait donc pas de sens pour notre salariée. Alimenter le plan chaque année
            jusqu'au départ, avec l'argent de l'héritage, en a davantage si elle est imposée à 30 % ou plus. Les détails
            sont dans{" "}
            <a href="/guide/verser-sur-son-per-juste-avant-la-retraite">verser sur son PER juste avant la retraite</a>.
          </p>

          <h2 id="maison">Vous héritez d'une maison, pas d'un compte</h2>
          <p>
            C'est fréquent, et plus délicat. À plusieurs, chaque décision importante demande de s'entendre. Posez la
            question franchement : l'auriez-vous achetée ? Une maison de famille à trois heures de route
            coûte une taxe foncière, une assurance et des travaux, au moment où vos revenus vont baisser.
          </p>
          <p>
            La louer peut donner un revenu de retraite, à condition de retirer les charges, l'impôt et les mois vides
            avant de se réjouir du loyer. Si le compte n'y est pas et que personne n'y vit, vendre n'a rien d'une trahison.
          </p>

          <h2 id="couple">Gardez la trace de l'origine</h2>
          <p>
            Sans contrat de mariage, ce que vous recevez par succession vous reste propre. Encore faut-il pouvoir le
            prouver des années plus tard. Conservez l'acte, faites arriver l'argent sur un compte à votre nom, et
            demandez au notaire comment noter l'origine des fonds si vous financez un bien commun. Cela évite bien
            des disputes en cas de <a href="/guide/divorce-apres-55-ans-retraite-epargne">divorce</a> ou de
            succession.
          </p>
          <p>
            Dernière chose. Une partie de cet argent pourrait aussi aider vos enfants. Pensez-y après avoir chiffré
            votre retraite, et dans cet ordre. Nous avons calculé{" "}
            <a href="/guide/aider-ses-enfants-sans-abimer-sa-retraite">ce qu'un don enlève à votre revenu</a>.
          </p>

          <FaqSection items={FAQ} />
          <Sources sources={sources} consultees="janvier 2027" />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un héritage à placer ? Calculons d'abord ce dont vous aurez besoin." />
    </>
  );
}
