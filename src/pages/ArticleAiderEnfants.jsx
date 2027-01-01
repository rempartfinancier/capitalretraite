import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FaqSection, Sommaire, Sources, Tableau } from "../components/Contenu.jsx";
import { euros, pct, TRANSMISSION as T } from "../components/hypotheses.js";
import { ENFANTS as E, ENFANTS_EXEMPLE as X } from "../components/hypotheses-articles.js";
import { renteDepuisCapital } from "../lib/capitalisation-calculs.js";
import { FAQ_ENFANTS as FAQ } from "../lib/articles-janv27-faq.js";

const SP = "https://www.service-public.gouv.fr/particuliers/vosdroits/";
const sources = [
  { label: "Service-Public, don d'une somme d'argent (F36656, vérifiée le 1er janvier 2026)", url: SP + "F36656" },
  { label: "Service-Public, droits de donation (F14203, vérifiée le 13 mai 2026)", url: SP + "F14203" },
  { label: "Service-Public, règles d'une donation (F1404, vérifiée le 5 octobre 2026)", url: SP + "F1404" },
  { label: "Service-Public, pension versée à un enfant majeur (F2, vérifiée le 1er janvier 2027)", url: SP + "F2" },
  { label: "Service-Public, déclaration d'un prêt entre particuliers (F1059, vérifiée le 1er janvier 2027)", url: SP + "F1059" },
  { label: "Service-Public, reconnaissance de dette (F2975, vérifiée le 1er janvier 2027)", url: SP + "F2975" },
  { label: "Service-Public, obligation alimentaire (F2009, vérifiée le 12 décembre 2025)", url: SP + "F2009" },
];

const arrondi = (n) => Math.round(n / 10) * 10;
const parMois = (capital) => arrondi(renteDepuisCapital(capital, X.rendementReelPct, X.annees));
const aideTotale = X.aideMensuelle * 12 * X.anneesAide;
const sansDroits = E.donFamilial + T.abattementDonationParEnfant;

export default function ArticleAiderEnfants() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Aider ses enfants financièrement sans abîmer sa propre retraite</h1>
          <p>Combien pouvez-vous donner ? Traduisez la somme en revenu mensuel perdu, puis décidez.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            Votre fils cherche un apport pour acheter, ou votre fille traverse un divorce. Vous avez 60 ans et de quoi les
            aider. La question que vous n'osez pas poser à voix haute, c'est : et moi, après ?
          </p>
          <p>
            Posez-la. <strong>Ne donnez que ce que vous pourriez perdre sans changer de vie.</strong> Vos enfants peuvent
            emprunter pour un logement. Personne ne vous prêtera pour financer vos vieux jours, et si l'argent
            manque, c'est vers eux que vous vous tournerez.
          </p>
          <Sommaire
            items={[
              ["prix", "Ce qu'un don vous coûte chaque mois"],
              ["test", "Trois vérifications avant de dire oui"],
              ["forme", "Donner, prêter ou payer une dépense"],
              ["impots", "Ce qui se donne sans impôt"],
              ["mensuel", "L'aide mensuelle, celle qui s'installe"],
              ["fratrie", "Et les autres enfants ?"],
              ["faq", "Questions fréquentes"],
            ]}
          />

          <h2 id="prix">Ce qu'un don vous coûte chaque mois</h2>
          <p>
            Une somme donnée à 60 ans, c'est un revenu que vous n'aurez pas à la retraite. Pour mesurer l'effort, nous avons étalé
            chaque montant sur {X.annees} ans, avec un rendement supposé de {pct(X.rendementReelPct)} par an après frais et inflation, avant impôt.
          </p>
          <Tableau
            legende="Exemples fictifs, en euros d'aujourd'hui. Le rendement n'est pas garanti."
            colonnes={["Aide", "Somme totale", "Revenu en moins à la retraite"]}
            lignes={[
              ["Un coup de main ponctuel", euros(15000), `${euros(parMois(15000))} par mois`],
              [`${euros(X.aideMensuelle)} par mois pendant ${X.anneesAide} ans`, euros(aideTotale), `${euros(parMois(aideTotale))} par mois`],
              ["Un apport pour un logement", euros(X.don), `${euros(parMois(X.don))} par mois`],
              ["Un apport important", euros(sansDroits), `${euros(parMois(sansDroits))} par mois`],
            ]}
          />
          <p>
            {euros(parMois(X.don))} par mois en moins, pour certains, ce sont les vacances. Pour d'autres, c'est le
            chauffage. Le même don de {euros(X.don)} peut donc être raisonnable chez vous et imprudent chez votre voisin.
          </p>

          <h2 id="test">Trois vérifications avant de dire oui</h2>
          <p>
            <strong>Votre budget de retraite tient-il sans cet argent ?</strong> Comparez votre pension estimée à vos dépenses. S'il
            manque 400 € par mois et que cette épargne devait les fournir, elle n'est pas disponible. Notre page{" "}
            <a href="/guide/combien-retirer-par-mois-capital-retraite">combien retirer par mois de son capital</a> permet de faire le calcul.
          </p>
          <p>
            <strong>Vous reste-t-il une réserve ?</strong> Au moins six mois de dépenses, plus les travaux et la voiture à
            remplacer. Elle ne se donne pas et ne se prête pas.
          </p>
          <p>
            <strong>Et si l'un de vous deux mourait, ou devenait dépendant ?</strong> Le survivant vivra avec une seule pension,
            parfois complétée par une réversion. Une aide à domicile ou un Ehpad se paie sur des années. Refaites le calcul dans
            ce cas, même si c'est désagréable.
          </p>
          <p>
            Si une des réponses vous gêne, donnez moins, ou plus tard. Une fois acceptée, une donation ne se reprend pas
            parce que votre situation a changé.
          </p>

          <h2 id="forme">Donner, prêter ou payer une dépense</h2>
          <p>
            <strong>Le don</strong> convient quand vous êtes sûr de ne pas avoir besoin de la somme. Il est simple et peut
            se faire par virement. C'est à l'enfant de le déclarer, dans le mois.
          </p>
          <p>
            <strong>Le prêt</strong> convient quand vous voulez récupérer l'argent avant votre départ. Faites-le par écrit : à partir
            de {euros(E.pretEcrit)}, sans document, vous aurez du mal à prouver la dette. Notez la somme en chiffres et en lettres, les dates de
            remboursement et l'intérêt s'il y en a un. Au-delà de {euros(E.pretDeclaration)} dans l'année, votre enfant doit déclarer
            le prêt avec ses revenus, même sans intérêts.
          </p>
          <p>
            Soyez franc avec vous-même. Si vous savez que vous ne réclamerez jamais un retard, c'est un don. Comptez-le comme
            perdu dans votre budget.
          </p>
          <p>
            <strong>Se porter caution</strong> ne coûte rien le jour de la signature, et c'est bien le piège. Si votre
            enfant ne paie plus, la banque ou le propriétaire peut s'adresser à vous, peut-être dix ans après votre départ à la retraite. Lisez la durée et le
            montant maximal avant de signer.
          </p>

          <h2 id="impots">Ce qui se donne sans impôt</h2>
          <p>
            Deux exonérations s'ajoutent pour un enfant. Si vous avez moins de {E.ageDonateur} ans et que l'enfant est majeur, vous pouvez
            lui donner {euros(E.donFamilial)} en argent. En plus, chaque parent dispose de {euros(T.abattementDonationParEnfant)} par enfant,
            quel que soit le bien donné. Les deux se renouvellent tous les {T.renouvellementDonationAnnees} ans. Cela fait{" "}
            {euros(sansDroits)} par parent et par enfant.
          </p>
          <p>
            Pour la plupart des familles, l'impôt n'est donc pas un obstacle. Ne donnez pas davantage que prévu
            sous prétexte que c'est exonéré. Un cadeau d'anniversaire ou de mariage, proportionné à vos moyens, ne se
            déclare pas.
          </p>
          <p>
            L'exonération supplémentaire créée en 2025 pour acheter un logement ou financer une rénovation énergétique était prévue
            jusqu'au 31 décembre 2026. Nous n'avons pas trouvé de texte officiel qui la prolonge. Demandez à un notaire avant de compter dessus.
          </p>
          <p>
            Rien ne presse si l'enfant n'a pas de besoin immédiat. Une assurance-vie dont il est bénéficiaire garde l'argent à votre
            disposition et lui revient ensuite. La comparaison est faite dans{" "}
            <a href="/guide/donation-ou-assurance-vie-transmission">donation ou assurance-vie</a>.
          </p>

          <h2 id="mensuel">L'aide mensuelle, celle qui s'installe</h2>
          <p>
            C'est celle qu'on surveille le moins. On aide « le temps que ça aille mieux », et cinq ans plus tard le
            virement part toujours. À {euros(X.aideMensuelle)} par mois, vous aurez versé {euros(aideTotale)}. Fixez une date de fin dès le départ, au plus tard celle
            de votre retraite.
          </p>
          <p>
            Si votre enfant majeur n'a pas de quoi vivre et n'est plus sur votre déclaration, l'aide peut se déduire de vos
            revenus, jusqu'à {euros(E.pensionMajeur)} par enfant pour 2026. S'il vit chez vous, un forfait de {euros(E.forfaitHebergement)} couvre
            le logement et les repas. Gardez les preuves. Votre enfant devra déclarer la somme de son côté.
          </p>
          <p>
            Payer directement une dépense précise, comme un loyer pendant six mois ou une formation, a un avantage : tout le monde
            sait quand l'aide s'arrête.
          </p>

          <h2 id="fratrie">Et les autres enfants ?</h2>
          <p>
            Dites-le-leur. Un don caché finit souvent par se savoir au moment de la succession, quand vous n'êtes plus là pour
            expliquer. Si l'un a reçu {euros(X.don)} à 30 ans et pas les autres, le notaire devra en tenir compte, et la valeur retenue
            peut surprendre s'il a acheté un logement avec. Pour une somme importante, demandez-lui comment organiser un partage de votre vivant.
          </p>
          <p>
            Vos enfants aussi ont une obligation envers vous. La loi prévoit qu'ils aident leurs parents dans le besoin. En
            préservant votre retraite, vous leur évitez d'avoir un jour à vous verser une pension. L'argument est bon à rappeler si la
            somme proposée les déçoit.
          </p>

          <FaqSection items={FAQ} />
          <Sources sources={sources} consultees="janvier 2027" />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Combien pouvez-vous donner sans manquer plus tard ? Chiffrons-le." />
    </>
  );
}
