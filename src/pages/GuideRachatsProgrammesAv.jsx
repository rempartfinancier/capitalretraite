import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  RACHATS_PROGRAMMES,
  FISCALITE,
  AV_RACHAT,
  euros,
  pct,
} from "../components/hypotheses.js";

// ---- Paramètres : tout vient de hypotheses.js ----
const R = RACHATS_PROGRAMMES;
const duree = AV_RACHAT.dureeTauxReduitAnnees;
const abattementSeul = FISCALITE.avAbattementAnnuelSeul;
const abattementCouple = FISCALITE.avAbattementAnnuelCouple;
const tauxPS = FISCALITE.prelevementsSociaux.assuranceVie;

const pct1 = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 1 }) + " %";
const eurosPrecis = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

// ---- Exemple : part de gains = rachat × (1 − primes non remboursées / valeur) ----
const valeur = R.valeurContratIllustrative;
const primes = R.primesNonRembourseesIllustratives;
const mensuel = R.montantMensuelIllustratif;
const nbRachats = 12;
const partGainsContrat = (1 - primes / valeur) * 100; // 28 %
const gainsParRachat = (montant) => (montant * (1 - primes / valeur));
const rachatAnnuel = (montant) => montant * nbRachats;
const gainsAnnuels = (montant) => gainsParRachat(montant) * nbRachats;
const psAnnuels = (montant) => (gainsAnnuels(montant) * tauxPS) / 100;
const depassementAbattement = (montant, abattement) =>
  Math.max(gainsAnnuels(montant) - abattement, 0);
const tauxRetraitAnnuel = (montant) => (rachatAnnuel(montant) / valeur) * 100;
const multiples = [0.5, 1, 1.5, 2];

const sources = [
  {
    label:
      "Service-Public.gouv.fr — Impôt sur le revenu : comment sont imposés les revenus d'un contrat d'assurance-vie ? Fiche F22414, vérifiée le 15 avril 2026 (acompte, dispense d'acompte, abattement)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22414",
  },
  {
    label:
      "BOFiP — BOI-RPPM-RCM-20-10-20-50, produits des bons ou contrats de capitalisation et d'assurance-vie : calcul du produit imposable d'un rachat partiel (version en vigueur depuis le 30 juin 2022)",
    url: "https://bofip.impots.gouv.fr/bofip/3951-PGP.html",
  },
  {
    label:
      "BOFiP — BOI-RPPM-RCM-20-15, modalités d'imposition à l'impôt sur le revenu (version en vigueur depuis le 21 juin 2021)",
    url: "https://bofip.impots.gouv.fr/bofip/11224-PGP.html",
  },
  {
    label:
      "impots.gouv.fr — Les revenus mobiliers (mise à jour du 8 avril 2026) : prélèvements sociaux applicables aux produits d'assurance-vie",
    url: "https://www.impots.gouv.fr/particulier/les-revenus-mobiliers",
  },
  {
    label:
      "Légifrance — Code de la sécurité sociale, art. L. 136-8, IV, 4° (version en vigueur depuis le 27 juin 2026) : prélèvements sociaux sur les produits des contrats d'assurance-vie",
    url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051287395",
  },
  {
    label: "AMF — Épargnants : assurance-vie et placements (rubrique grand public)",
    url: "https://www.amf-france.org",
  },
];

export default function GuideRachatsProgrammesAv() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Assurance-vie</span>
          <h1>Rachats programmés d'assurance-vie : mettre en place un revenu régulier à la retraite</h1>
          <p className="sub">
            Un virement automatique depuis votre contrat, comme un complément de pension. Mis à jour
            en {R.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> avec un rachat programmé, l'assureur prélève automatiquement un
              montant (ou un pourcentage) sur votre contrat et le verse sur votre compte, à la fréquence
              choisie ({R.frequencesCourantes.join(", ")} selon les contrats). Seule la part de
              gains de chaque rachat est imposée, pas le capital restitué. Le revenu n'est pas
              garanti : si vous retirez plus que ce que le contrat produit, il finit par s'épuiser.
              Il réduit aussi le capital transmis aux bénéficiaires.
            </p>
          </div>

          <p>
            Prenons un exemple composite, qui ne correspond à aucun cas réel. Hélène, 64 ans, vient de
            prendre sa retraite. Elle détient un contrat d'assurance-vie de{" "}
            {euros(valeur)}, ouvert depuis plus de {duree} ans, dont les primes non remboursées
            s'élèvent à {euros(primes)}. Sa pension couvre la plus grande partie de ses dépenses, mais
            elle voudrait {euros(mensuel)} de plus par mois, sans avoir à y penser.
          </p>
          <p>
            Le rachat programmé fait exactement cela. Il ne vous dit pas, en revanche, combien retirer ni
            quel support vendre. Cet article explique son fonctionnement, les réglages à contrôler dans
            votre contrat et les pièges. Pour la fiscalité en détail, voyez notre guide sur{" "}
            <a href="/guide/rachat-partiel-assurance-vie-imposition">
              l'imposition d'un rachat partiel d'assurance-vie
            </a>{" "}
            ; nous l'appliquons ici à un revenu régulier.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#principe">Qu'est-ce qu'un rachat programmé d'assurance-vie ?</a></li>
              <li><a href="#mise-en-place">Comment mettre en place des rachats programmés ?</a></li>
              <li><a href="#supports">Quels supports vendre, et que devient le fonds en euros ?</a></li>
              <li><a href="#exemple">Combien d'impôt sur {euros(mensuel)} de rachat programmé par mois ?</a></li>
              <li><a href="#acompte">Acompte et dispense d'acompte</a></li>
              <li><a href="#erreurs">Quelles erreurs éviter ?</a></li>
              <li><a href="#rente">Rachats programmés ou rente viagère ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Avant de programmer vos retraits</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <h2 id="principe">Qu'est-ce qu'un rachat programmé d'assurance-vie ?</h2>
          <p>
            Un rachat est le retrait d'une partie de l'épargne d'un contrat. Le rachat programmé
            l'automatise : vous fixez un montant, une fréquence et un compte de destination, et
            l'assureur exécute l'ordre jusqu'à ce que vous le modifiiez ou l'arrêtiez. La fréquence
            peut être mensuelle, trimestrielle, semestrielle ou annuelle. Chaque contrat ne les propose
            pas toutes ; reportez-vous à ses conditions générales.
          </p>
          <p>
            Contrairement à une rente viagère, le contrat reste le vôtre : le capital demeure
            disponible, transmissible, et vous gardez la main sur le montant. En échange, rien ne
            garantit que le revenu dure aussi longtemps que vous. Notre comparaison{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">rente viagère ou retraits programmés</a>{" "}
            pèse les deux solutions. Pour la place de ces retraits parmi vos autres revenus, lisez aussi
            notre page sur{" "}
            <a href="/strategies/decumulation">la décumulation</a> et celle sur l'<a href="/strategies/assurance-vie-retraite">assurance-vie comme
            outil de retraite</a>.
          </p>

          <h2 id="mise-en-place">Comment mettre en place des rachats programmés ?</h2>
          <p>
            La mise en place est généralement simple, mais les options varient d'un assureur à l'autre.
            Réglez ces points dans l'ordre.
          </p>
          <ol>
            <li>
              <strong>Choisir entre un montant fixe et un pourcentage.</strong> Un montant fixe
              donne un revenu prévisible, mais il pèse davantage si la valeur du contrat baisse.
              Avec un pourcentage, le revenu varie et se réduit automatiquement quand le contrat
              recule. Tous les contrats ne proposent pas les deux formules.
            </li>
            <li>
              <strong>Fixer la fréquence.</strong> Des rachats fréquents lissent le revenu, des rachats
              espacés réduisent le nombre d'opérations. Calez-vous d'abord sur votre rythme de
              dépenses.
            </li>
            <li>
              <strong>Désigner les supports vendus</strong> (voir la section suivante) et le compte
              bancaire de destination, à votre nom.
            </li>
            <li>
              <strong>Vérifier les conditions du contrat</strong> : montant minimum par rachat,
              éventuels frais, préavis de modification, possibilité de suspendre sans frais. Vous les
              trouverez dans les conditions générales ou la notice ; sinon, demandez à l'assureur.
            </li>
            <li>
              <strong>Prévoir une revue régulière</strong>, au moins chaque année, de la valeur du
              contrat, du montant retiré et de vos besoins. Un réglage jamais relu cesse vite d'être
              adapté.
            </li>
          </ol>

          <h2 id="supports">Quels supports vendre, et que devient le fonds en euros ?</h2>
          <p>
            Quand le contrat mêle fonds en euros et unités de compte, il faut aussi décider sur quoi
            prélever. Selon les contrats, le rachat programmé peut être réparti au prorata des supports,
            ou imputé sur un support désigné. Certains permettent d'y ajouter des arbitrages
            automatiques, c'est-à-dire des transferts entre supports. Les conditions générales précisent
            les options disponibles.
          </p>
          <ul>
            <li>
              <strong>Prélèvement au prorata.</strong> Il conserve la répartition d'origine du
              contrat, mais vend aussi des unités de compte lors des périodes de baisse.
            </li>
            <li>
              <strong>Prélèvement sur le fonds en euros.</strong> Il évite de vendre des supports
              en baisse, mais vide plus vite le fonds en euros. L'assureur garantit le capital de ce
              fonds, avec une portée qui dépend du contrat ; son rendement, lui, n'est pas garanti
              d'une année sur l'autre.
            </li>
            <li>
              <strong>Réserve de sécurité réalimentée.</strong> Certains épargnants gardent plusieurs
              années de retraits sur le fonds en euros et le regarnissent périodiquement en vendant
              des unités de compte. Avant de les imiter, regardez les frais d'arbitrage éventuels, le
              risque de perte en capital sur les unités de compte et la fiscalité à chaque rachat.
            </li>
          </ul>
          <p>
            Si vous avez d'autres placements que ce contrat, commencez par vous demander dans quel ordre y
            puiser : c'est l'objet de notre guide sur{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement à la retraite</a>.
          </p>

          <h2 id="exemple">Combien d'impôt sur {euros(mensuel)} de rachat programmé par mois ?</h2>
          <p>
            Il faut d'abord calculer la part de gains, comme l'explique notre{" "}
            <a href="/guide/rachat-partiel-assurance-vie-imposition">guide sur le rachat partiel</a>
            . Seule est taxée la fraction du rachat qui correspond aux gains
            du contrat : <strong>rachat × (1 − primes non remboursées ÷ valeur du contrat)</strong>.
          </p>
          <div className="note">
            <p>
              Hypothèses de l'exemple : contrat ouvert depuis plus de {duree} ans,
              valeur de {euros(valeur)}, primes non remboursées de {euros(primes)}, toutes versées à
              compter du {AV_RACHAT.datePivotPrimes} ; {nbRachats} rachats mensuels de{" "}
              {euros(mensuel)} ; prélèvements sociaux à {pct(tauxPS)}, supposés non encore prélevés
              sur ces gains ; contribuable sans autre produit d'assurance-vie dans l'année. Nous
              gardons une valeur constante pour simplifier. Dans la vie du contrat, elle varie avec
              les marchés et les rachats, et la part de gains change d'un mois sur l'autre.
            </p>
          </div>
          <ol>
            <li>
              Part de gains du contrat : 1 − {euros(primes)} ÷ {euros(valeur)} ={" "}
              <strong>{pct1(partGainsContrat)}</strong>.
            </li>
            <li>
              Gains inclus dans chaque rachat : {euros(mensuel)} × {pct1(partGainsContrat)} ={" "}
              <strong>{euros(gainsParRachat(mensuel))}</strong>.
            </li>
            <li>
              Sur {nbRachats} mois : {euros(rachatAnnuel(mensuel))} retirés, dont{" "}
              <strong>{euros(gainsAnnuels(mensuel))}</strong> de gains.
            </li>
            <li>
              Abattement annuel après {duree} ans : {euros(abattementSeul)} pour une personne seule,{" "}
              {euros(abattementCouple)} pour un couple soumis à imposition commune. Ici, les gains
              de {euros(gainsAnnuels(mensuel))} sont inférieurs à l'un comme à l'autre : aucun
              impôt sur le revenu sur cette part, sous les hypothèses posées.
            </li>
            <li>
              Les prélèvements sociaux, eux, ne bénéficient pas de l'abattement :{" "}
              {euros(gainsAnnuels(mensuel))} × {pct(tauxPS)} ={" "}
              <strong>{eurosPrecis(psAnnuels(mensuel))}</strong> sur l'année.
            </li>
          </ol>
          <p>
            Le seuil de {euros(AV_RACHAT.seuilPrimesTauxReduit)} de primes non remboursées, qui
            conditionne le taux d'impôt réduit, est ici dépassé. Cela ne change rien au résultat,
            puisque l'abattement absorbe tous les gains, mais ce seuil compte dès que les gains
            dépassent l'abattement (le détail est dans le guide sur le rachat partiel). Le tableau
            reprend le même calcul pour d'autres montants mensuels :
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Rachat mensuel</th>
                  <th>Retiré sur l'année</th>
                  <th>Part de la valeur du contrat</th>
                  <th>Gains de l'année</th>
                  <th>Prélèvements sociaux</th>
                  <th>Gains au-delà de l'abattement (personne seule)</th>
                  <th>Gains au-delà de l'abattement (couple)</th>
                </tr>
              </thead>
              <tbody>
                {multiples.map((m) => {
                  const montant = mensuel * m;
                  return (
                    <tr key={m}>
                      <td>{euros(montant)}</td>
                      <td>{euros(rachatAnnuel(montant))}</td>
                      <td>{pct1(tauxRetraitAnnuel(montant))}</td>
                      <td>{euros(gainsAnnuels(montant))}</td>
                      <td>{eurosPrecis(psAnnuels(montant))}</td>
                      <td>{euros(depassementAbattement(montant, abattementSeul))}</td>
                      <td>{euros(depassementAbattement(montant, abattementCouple))}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p>
            Les deux dernières colonnes donnent les gains qui seraient soumis à l'impôt sur le revenu. Le
            taux, forfaitaire ou barème, dépend de l'ancienneté du contrat, des primes versées et de
            votre choix à la déclaration. Si les gains pèsent davantage dans votre contrat que dans
            l'exemple, la part imposable sera plus élevée à retrait égal.
          </p>

          <h2 id="acompte">Acompte et dispense d'acompte</h2>
          <p>
            À chaque rachat, l'assureur retient les prélèvements sociaux et, en principe, un acompte
            d'impôt sur la part de gains. L'impôt définitif est calculé l'année suivante à partir de
            la déclaration de revenus, et l'abattement n'intervient qu'à ce moment. Avec un revenu
            régulier, l'acompte prélevé chaque mois peut donc dépasser l'impôt final ; il vous est
            alors restitué.
          </p>
          <p>
            Vous pouvez demander à être dispensé de l'acompte si le revenu fiscal de référence
            de l'avant-dernière année est inférieur à {euros(AV_RACHAT.rfrDispenseAcompteSeul)} pour
            une personne seule ou à {euros(AV_RACHAT.rfrDispenseAcompteCouple)} pour un couple soumis
            à imposition commune. La demande doit parvenir à l'assureur au plus tard le{" "}
            {AV_RACHAT.dateLimiteDemandeDispense} de l'année qui précède le rachat (fiche F22414 de
            Service-Public). L'impôt reste dû : vous évitez seulement de l'avancer. Vérifiez les
            conditions exactes auprès de l'assureur et de l'administration fiscale.
          </p>

          <h2 id="erreurs">Quelles erreurs éviter ?</h2>
          <ul>
            <li>
              <strong>Retirer trop vite.</strong> Dans notre exemple, {euros(mensuel)} par mois
              représentent {pct1(tauxRetraitAnnuel(mensuel))} de la valeur du contrat chaque année. Si
              le contrat ne produit pas assez pour compenser, le capital s'érode, et d'autant plus vite
              que les marchés reculent au début des retraits.
            </li>
            <li>
              <strong>Vider le contrat sans s'en rendre compte.</strong> Un ordre à montant fixe continue
              de s'exécuter tant que le contrat le permet. Quand la valeur devient insuffisante, la
              suite dépend du contrat (rachat du solde, blocage, clôture). Renseignez-vous avant, et
              surveillez la valeur.
            </li>
            <li>
              <strong>Oublier la clause bénéficiaire.</strong> Elle ne transmet que ce qui reste sur le
              contrat. Si celui-ci se vide peu à peu, vos bénéficiaires recevront moins : tenez-en
              compte, et relisez la clause à chaque changement de situation familiale.
            </li>
            <li>
              <strong>Ignorer l'impôt prélevé en cours d'année.</strong> L'acompte et les
              prélèvements sociaux réduisent la somme reçue. Un rachat de {euros(mensuel)}{" "}
              brut ne donne pas {euros(mensuel)} nets sur le compte.
            </li>
            <li>
              <strong>Croire que la part de gains reste fixe.</strong> Elle évolue avec la valeur du
              contrat : une bonne année la fait monter, une mauvaise la fait baisser, et les rachats
              réduisent peu à peu le poids des primes restantes.
            </li>
            <li>
              <strong>Ne pas relire les conditions du contrat.</strong> Frais, minimum, fréquences,
              suspension : chaque assureur a ses règles.
            </li>
          </ul>

          <h2 id="rente">Rachats programmés ou rente viagère ?</h2>
          <p>
            Les deux produisent un revenu régulier, mais ne couvrent pas le même risque. La rente
            viagère garantit un revenu à vie en échange du capital. Le rachat programmé laisse le
            capital disponible, mais c'est vous qui supportez les baisses de marché et le risque de
            vivre plus longtemps que votre épargne. Les arguments de chaque côté sont dans notre guide{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">rente viagère ou retraits programmés</a>{" "}
            et dans celui consacré aux{" "}
            <a href="/guide/inconvenients-rente-viagere">inconvénients de la rente viagère</a>. Pour
            fixer un montant qui tienne dans la durée, notre
            guide <a href="/guide/combien-retirer-par-mois-capital-retraite">combien retirer par mois de son capital retraite</a>{" "}
            propose une méthode.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Qu'est-ce qu'un rachat programmé en assurance-vie ?</h3>
          <p>
            C'est un ordre permanent par lequel l'assureur retire automatiquement un montant du
            contrat et le verse sur votre compte, à la fréquence choisie. Les fréquences courantes
            sont mensuelle, trimestrielle, semestrielle ou annuelle selon les contrats.
          </p>
          <h3>Un rachat programmé est-il imposé différemment d'un rachat ponctuel ?</h3>
          <p>
            Non. Chaque versement est un rachat partiel et suit les mêmes règles : seule la part de
            gains est imposée, après application éventuelle de l'abattement annuel. Voir notre
            guide sur{" "}
            <a href="/guide/rachat-partiel-assurance-vie-imposition">l'imposition d'un rachat partiel</a>.
          </p>
          <h3>Peut-on modifier ou arrêter un rachat programmé ?</h3>
          <p>
            En général oui, par demande à l'assureur, avec un éventuel délai de prise en compte
            prévu au contrat. Les conditions générales précisent les modalités.
          </p>
          <h3>Combien d'impôt sur un rachat programmé de {euros(mensuel)} par mois ?</h3>
          <p>
            Dans notre exemple simplifié, les gains de l'année ({euros(gainsAnnuels(mensuel))}) sont
            inférieurs à l'abattement de {euros(abattementSeul)} : pas d'impôt sur le revenu sur
            cette part, mais {eurosPrecis(psAnnuels(mensuel))} de prélèvements sociaux. Le résultat change
            avec la part de gains de votre contrat et vos autres rachats de l'année.
          </p>
          <h3>Qu'est-ce que la dispense d'acompte ?</h3>
          <p>
            C'est la possibilité, sous condition de revenu fiscal de référence, de demander à
            l'assureur de ne pas prélever d'acompte d'impôt à chaque rachat. Le seuil est de{" "}
            {euros(AV_RACHAT.rfrDispenseAcompteSeul)} pour une personne seule et de{" "}
            {euros(AV_RACHAT.rfrDispenseAcompteCouple)} pour un couple ; la demande est à faire avant
            le {AV_RACHAT.dateLimiteDemandeDispense} de l'année précédente.
          </p>
          <h3>Que se passe-t-il quand le contrat est vide ?</h3>
          <p>
            Cela dépend du contrat : le dernier rachat peut le solder, et il est alors clôturé. Lisez les
            conditions générales avant de programmer des montants élevés.
          </p>
          <h3>Les rachats programmés réduisent-ils la somme transmise à mes héritiers ?</h3>
          <p>
            Oui : ce qui est retiré sort du contrat et n'est plus transmis par la clause
            bénéficiaire. Si transmettre compte pour vous, décidez du montant à laisser avant de fixer
            celui des retraits.
          </p>
          <h3>Vaut-il mieux retirer sur le fonds en euros ou sur les unités de compte ?</h3>
          <p>
            Le fonds en euros évite de vendre des unités de compte en baisse, mais il s'épuise plus vite.
            Le prorata conserve la répartition d'origine, au risque de vendre au mauvais moment. Le
            choix dépend des options du contrat, de vos autres ressources et des baisses de valeur que
            vous acceptez.
          </p>

          <h2 id="synthese">Avant de programmer vos retraits</h2>
          <p>
            Le rachat programmé convient bien à qui veut un complément régulier sans céder son capital,
            surtout sur un contrat de plus de {duree} ans, grâce à l'abattement annuel. Il convient
            moins si vous cherchez un revenu garanti à vie : le niveau de retrait reste sous votre
            responsabilité, et le contrat peut s'épuiser.
          </p>
          <p>
            Avant de vous lancer, vérifiez la part de gains du contrat (pour évaluer
            l'impôt), le total annuel des retraits rapporté à sa valeur (pour savoir s'il tiendra) et
            ses règles (supports prélevés, frais, arrêt). Notre{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> estime l'écart à
            combler entre pension et revenu visé, et le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> permet d'en parler avec
            nous. La page{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> situe
            l'assurance-vie parmi les autres placements, et les espaces{" "}
            <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a> détaillent la pension à
            laquelle ce revenu s'ajoute selon votre statut.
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé. L'assurance-vie
              comporte un risque de perte en capital sur les unités de compte ; les
              performances passées ne préjugent pas des performances futures. Les règles fiscales
              citées sont celles publiées en {R.maj} et peuvent évoluer. Les exemples chiffrés sont
              composites et ne correspondent à aucun cas réel. Les modalités des rachats programmés
              dépendent de chaque contrat : référez-vous à vos conditions générales et faites confirmer
              votre situation fiscale.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Quel revenu régulier tirer de votre assurance-vie ? Parlons-en." />
    </>
  );
}
