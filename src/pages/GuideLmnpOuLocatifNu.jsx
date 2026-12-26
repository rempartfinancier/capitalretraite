import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  RENDEMENTS,
  FISCALITE,
  IMMO,
  HYPOTHESES_MAJ,
  pct,
} from "../components/hypotheses.js";

export default function GuideLmnpOuLocatifNu() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Immobilier locatif</span>
          <h1>LMNP ou locatif nu : lequel choisir pour la retraite ?</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> les loyers d'un logement nu sont imposés en revenus fonciers,
              ceux d'un meublé en BIC, avec des abattements et des charges déductibles différents. Si
              votre TMI est élevée et que vous gardez le bien longtemps, le LMNP au régime réel a
              généralement l'avantage grâce à l'amortissement. Si votre TMI est modérée ou que vous
              voulez une gestion simple, le nu reste souvent préférable.
            </p>
          </div>
          <p>
            Le logement est le même, le locataire paie un loyer dans les deux cas. Mais selon que vous le
            louez nu ou meublé, ces loyers ne tombent pas dans la même catégorie fiscale. Le calcul
            de l'impôt change, le travail administratif aussi, et souvent le montant qui vous reste
            chaque année.
          </p>
          <p>
            Nous comparons ici ces deux façons de louer en direct, pour vous aider à situer votre propre
            projet. Les SCPI et autres placements en pierre-papier fonctionnent autrement et ne sont
            pas traités dans cet article.
          </p>
          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#locatif-nu">Le locatif nu, imposé en revenus fonciers</a></li>
              <li><a href="#lmnp">Le LMNP, imposé en BIC avec amortissement</a></li>
              <li><a href="#tableau">Tableau comparatif</a></li>
              <li><a href="#trancher">Les trois critères pour choisir</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#conclusion">Quel régime pour quel profil</a></li>
            </ol>
          </div>

          <h2 id="locatif-nu">Le locatif nu, imposé en revenus fonciers</h2>
          <p>
            Les loyers d'un logement non meublé sont des revenus fonciers. Vous avez le choix entre deux
            régimes. Le micro-foncier applique un abattement forfaitaire (une réduction automatique,
            sans justificatif) de 30 % sur les loyers déclarés, sous conditions de plafond de
            recettes ; le solde s'ajoute à vos autres revenus.
          </p>
          <p>
            Le régime réel permet de déduire les charges que vous avez payées : intérêts d'emprunt,
            travaux, taxe foncière, primes d'assurance. Il devient nettement plus avantageux dès que
            ces charges dépassent 30 % des loyers perçus, ce qui est fréquent les premières années
            d'un crédit.
          </p>
          <p>
            Dans les deux cas, le revenu net imposable est soumis au barème de l'impôt sur le revenu, à
            votre TMI (la tranche marginale d'imposition, c'est-à-dire le taux appliqué à la dernière
            tranche de vos revenus). S'y ajoutent les prélèvements sociaux de{" "}
            {pct(FISCALITE.prelevementsSociaux.immobilier)} sur les revenus fonciers (la hausse du
            taux à {pct(FISCALITE.prelevementsSociaux.per)} prévue par la LFSS 2026 pour d'autres
            revenus du capital ne les concerne pas ; barème en vigueur en {HYPOTHESES_MAJ}). Le
            micro-foncier ne s'applique que sous un plafond de recettes annuelles de{" "}
            {IMMO.scpiFiscalite.microFoncierPlafond.toLocaleString("fr-FR")} €. Pour un contribuable dans
            une tranche haute, la charge fiscale totale sur les loyers nets peut ainsi dépasser le
            tiers de la somme perçue. Faites ce calcul avant de signer.
          </p>
          <p>
            Côté rendement, la location nue affiche des taux bruts généralement compris entre{" "}
            {pct(RENDEMENTS.locatifDirect.min)} et {pct(RENDEMENTS.locatifDirect.max)} selon les
            villes (ordres de grandeur {RENDEMENTS.locatifDirect.periode}, observatoires des
            loyers). « Brut » signifie avant vacance locative, travaux, charges non récupérables et
            fiscalité : ce constat passé ne préjuge en rien des loyers ou des prix futurs.
          </p>
          <p>
            Le nu est moins optimisé fiscalement, mais il a deux avantages. La gestion est plus
            légère : pas de mobilier à inventorier, pas de comptabilité BIC à tenir. Et le marché
            est plus large, porté par les familles et les locations de longue durée, avec des
            locataires souvent plus stables que dans le meublé de courte ou moyenne durée.
          </p>

          <h2 id="lmnp">Le LMNP, imposé en BIC avec amortissement</h2>
          <p>
            Un logement est meublé quand le locataire peut y vivre immédiatement, sans apporter ses
            propres meubles. Les loyers relèvent alors des BIC (bénéfices industriels et
            commerciaux), le régime normalement réservé aux activités commerciales. C'est le statut
            de loueur en meublé non professionnel, ou LMNP.
          </p>
          <p>
            Là aussi, vous avez deux options. Le micro-BIC applique un abattement forfaitaire de 50 %
            sur les loyers déclarés, nettement plus généreux que celui du micro-foncier. Le régime
            réel permet de déduire les charges réelles et surtout l'amortissement, une charge
            comptable qui étale le prix du bien et du mobilier sur plusieurs années, sans sortie
            d'argent.
          </p>
          <p>
            Cet amortissement fait la réputation du LMNP au régime réel : il peut effacer une bonne
            partie, parfois la totalité, du revenu locatif imposable pendant plusieurs années. Il a
            aussi ses limites, comme la réintégration des amortissements à la revente, la dépendance
            à un exploitant en résidence gérée ou un cadre fiscal qui a beaucoup bougé récemment.
            Nous les détaillons dans notre guide{" "}
            <a href="/guide/lmnp-risques">LMNP : les risques à connaître avant d'acheter</a>.
          </p>
          <p>
            Le rendement locatif brut du meublé se situe généralement entre{" "}
            {pct(RENDEMENTS.lmnp.min)} et {pct(RENDEMENTS.lmnp.max)} selon les villes (constats{" "}
            {RENDEMENTS.lmnp.periode}, observatoires des loyers). C'est proche du nu : la différence se
            fait surtout après impôt. Là encore, il s'agit d'un constat passé, et ni les loyers ni le
            prix de revente ne sont garantis.
          </p>
          <p>
            À loyers bruts comparables, le régime réel du LMNP est souvent plus favorable
            fiscalement que celui du nu, parce que l'amortissement s'ajoute aux charges déductibles.
            L'avantage grandit avec votre TMI. Il faut toutefois tenir compte de deux points : les loyers meublés supportent des prélèvements
            sociaux de {pct(IMMO.lmnp.psMeuble)} (contre {pct(FISCALITE.prelevementsSociaux.immobilier)}{" "}
            pour le foncier), et le micro-BIC à {IMMO.lmnp.microBicLongueDureeAbattement} % ne
            vaut que sous un plafond de recettes (
            {IMMO.lmnp.microBicLongueDuree.toLocaleString("fr-FR")} € pour les revenus 2025,
            location de longue durée).
          </p>
          <p>
            En échange, vous devez tenir une comptabilité dédiée (bilan simplifié, souvent confié à
            un expert-comptable), gérer et renouveler du mobilier, et accepter un marché locatif
            parfois plus étroit ou avec plus de rotation, selon le type de bien et la zone.
          </p>

          <h2 id="tableau">Tableau comparatif</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>Locatif nu</th>
                  <th>LMNP (meublé)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Régime fiscal des loyers</td>
                  <td>Revenus fonciers (barème + prélèvements sociaux)</td>
                  <td>BIC (bénéfices industriels et commerciaux)</td>
                </tr>
                <tr>
                  <td>Abattement forfaitaire</td>
                  <td>30 % (micro-foncier, sous plafond de recettes)</td>
                  <td>50 % (micro-BIC, sous plafond de recettes)</td>
                </tr>
                <tr>
                  <td>Atout du régime réel</td>
                  <td>Déduction des charges réelles (intérêts, travaux, taxe foncière)</td>
                  <td>Déduction des charges réelles + amortissement du bien et du mobilier</td>
                </tr>
                <tr>
                  <td>Gestion requise</td>
                  <td>Relativement légère : pas de mobilier, pas de comptabilité BIC</td>
                  <td>Plus lourde : mobilier, bilan simplifié, souvent un expert-comptable</td>
                </tr>
                <tr>
                  <td>Rendement brut indicatif</td>
                  <td>
                    {pct(RENDEMENTS.locatifDirect.min)} à {pct(RENDEMENTS.locatifDirect.max)} selon
                    les villes ({RENDEMENTS.locatifDirect.periode})
                  </td>
                  <td>
                    {pct(RENDEMENTS.lmnp.min)} à {pct(RENDEMENTS.lmnp.max)} selon les villes (
                    {RENDEMENTS.lmnp.periode})
                  </td>
                </tr>
                <tr>
                  <td>Marché locatif</td>
                  <td>Plus large : familles, locations de longue durée</td>
                  <td>Souvent plus étroit ou plus rotatif selon la zone et le type de bien</td>
                </tr>
                <tr>
                  <td>Horizon de détention recommandé</td>
                  <td>
                    Fiscalité stable dans le temps, donc moins sensible au moment de la revente : convient
                    aussi à un horizon plus court
                  </td>
                  <td>
                    Horizon long recommandé : l'amortissement joue sur plusieurs années. Une revente
                    précoce en réduit l'intérêt et subit la réforme sur la plus-value (voir{" "}
                    <a href="/guide/lmnp-risques">les risques du LMNP</a>)
                  </td>
                </tr>
                <tr>
                  <td>Pour quel profil</td>
                  <td>Recherche de simplicité, TMI modérée, marché familial local porteur</td>
                  <td>TMI élevée, goût pour la gestion ou exploitant fiable, horizon long</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="note">
            Rendements bruts indicatifs, constatés sur les périodes citées. Aucun de ces deux régimes ne
            garantit les loyers ni le capital investi.
          </div>

          <h2 id="trancher">Les trois critères pour choisir</h2>
          <p>
            Le rendement brut affiché vous aidera peu, puisque les fourchettes du nu et du meublé sont
            voisines. Regardez plutôt trois choses.
          </p>
          <p>
            <strong>Votre TMI.</strong> Plus elle est élevée, plus l'amortissement du LMNP au régime réel
            a de poids, car il efface un revenu qui serait sinon lourdement taxé. À TMI basse,
            l'écart entre les deux régimes se resserre fortement et la simplicité du nu peut
            l'emporter.
          </p>
          <p>
            <strong>Votre goût pour la gestion.</strong> Il faut tenir une comptabilité BIC, s'occuper du
            mobilier et produire un bilan simplifié chaque année. Ce n'est pas compliqué, mais cela
            prend du temps. Si vous n'en avez ni le temps ni l'envie, vous le paierez en frais
            d'expert-comptable, en erreurs de déclaration, ou en revendant au mauvais moment par
            lassitude.
          </p>
          <p>
            <strong>La durée pendant laquelle vous garderez le bien.</strong> Le LMNP au régime réel se
            prévoit sur une longue durée, le temps que l'amortissement produise son effet. Une
            revente précoce peut en réduire l'intérêt, pour des raisons détaillées dans notre guide
            sur{" "}
            <a href="/guide/lmnp-risques">les risques du LMNP</a>. La durée compte aussi pour le locatif nu, mais sa fiscalité est plus stable dans le temps,
            donc moins sensible au moment de la revente.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Peut-on transformer un bien loué nu en LMNP sans le vendre ?</h3>
          <p>
            Oui, il suffit de le meubler selon la liste réglementaire d'équipements exigés et de
            déclarer le changement d'usage aux impôts. Les loyers futurs passent alors en BIC ; ceux que
            vous avez déjà perçus restent des revenus fonciers.
          </p>
          <h3>Le micro-foncier ou le micro-BIC sont-ils toujours plus simples que le régime réel ?</h3>
          <p>
            Plus simples à déclarer, oui. Plus avantageux, pas toujours : dès que les charges réelles (intérêts d'emprunt, travaux) ou l'amortissement dépassent
            l'abattement forfaitaire de 30 % ou 50 %, le régime réel devient plus intéressant malgré
            sa lourdeur comptable.
          </p>
          <h3>Faut-il choisir le même régime pour tous ses biens locatifs ?</h3>
          <p>
            Non. Vous pouvez détenir un bien en location nue et un autre en LMNP, en choisissant pour
            chacun selon son marché local, son financement et la durée pendant laquelle vous pensez
            le garder.
          </p>
          <h3>Le statut LMNP implique-t-il de s'immatriculer comme une entreprise ?</h3>
          <p>
            Vous devez déclarer votre activité et obtenir un numéro SIRET, mais cela ne fait pas de vous
            un professionnel au sens fiscal. Vous restez loueur en meublé non professionnel tant que
            vos recettes et leur part dans vos revenus globaux restent sous certains seuils
            réglementaires.
          </p>
          <h3>Un investisseur avec une TMI basse a-t-il un intérêt à passer en LMNP ?</h3>
          <p>
            Un intérêt limité. L'amortissement efface un revenu qui, à TMI basse, aurait de toute façon
            été peu taxé, alors que la comptabilité du régime réel demande le même travail. La
            simplicité du nu l'emporte souvent dans ce cas.
          </p>
          <h3>Le choix entre nu et meublé est-il définitif ?</h3>
          <p>
            Non, vous pouvez changer, mais chaque passage de l'un à l'autre a des conséquences fiscales :
            déclaration de changement d'usage, sort des amortissements déjà pratiqués côté LMNP.
            Étudiez-les avant de vous décider, et ne changez pas sur une seule mauvaise année.
          </p>

          <h2 id="conclusion">Quel régime pour quel profil</h2>
          <p>
            Un cadre fortement imposé, prêt à suivre la comptabilité ou à confier son bien à un
            exploitant sérieux, a généralement plus à gagner avec le LMNP au régime réel. Un
            épargnant dont la TMI est plus modérée, qui veut rester sur une gestion simple ou qui
            vise un marché locatif familial, a de bonnes raisons de préférer le nu.
          </p>
          <p>
            Une fois ce choix fait, il reste à chiffrer le projet avec les frais de notaire, la gestion
            et les mois sans locataire : notre guide{" "}
            <a href="/guide/combien-coute-un-investissement-locatif">
              combien coûte un investissement locatif
            </a>{" "}
            détaille ce calcul. Nous avons aussi listé{" "}
            <a href="/guide/cinq-erreurs-investissement-locatif-retraite">
              les 5 erreurs les plus coûteuses de l'investissement locatif retraite
            </a>
            . Pour comparer avec les autres façons d'investir dans la pierre à l'approche de la
            retraite, voyez notre page{" "}
            <a href="/strategies/immobilier-retraite">l'immobilier dans la stratégie retraite</a>.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé. Un investissement locatif comporte un risque de perte en capital. Les taux et
              abattements cités sont les barèmes en vigueur en {HYPOTHESES_MAJ}, susceptibles
              d'évoluer à chaque loi de finances ; les performances passées ne préjugent pas des
              performances futures.
            </p>
          </div>
          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/retraite-par-capitalisation">La retraite par capitalisation : panorama des placements</a></li>
            <li><a href="/simulateur-retraite">Simulateur retraite : estimer votre écart de revenu à la retraite</a></li>
            <li><a href="/bilan-retraite">Bilan retraite : faire le point sur votre situation</a></li>
            <li><a href="/guide/immobilier-et-retraite-guide-complet">Immobilier et retraite : le guide complet</a></li>
          </ul>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
