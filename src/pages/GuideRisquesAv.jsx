import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  RENDEMENTS,
  FISCALITE,
  GARANTIES,
  HYPOTHESES_MAJ,
  euros,
  pct,
} from "../components/hypotheses.js";

export default function GuideRisquesAv() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Assurance-vie</span>
          <h1>Les risques de l'assurance-vie, expliqués simplement</h1>
          <p className="sub">
            Défaillance de l'assureur, loi Sapin 2, unités de compte, délais de rachat, inflation :
            ce que chaque risque signifie, sa fréquence et comment s'en protéger. Chiffres en
            vigueur en {HYPOTHESES_MAJ}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> l'assurance-vie comporte des risques réels, mais connus et
              gérables. Votre épargne est une créance sur l'assureur, protégée jusqu'à{" "}
              {euros(GARANTIES.fgapPlafondParAssureParAssureur)} par le FGAP en cas de défaillance :
              si votre patrimoine est important, répartissez-le entre plusieurs assureurs. La loi
              Sapin 2 permet un blocage temporaire des rachats en cas de crise grave et avérée ; ce
              pouvoir n'a jamais été activé à l'échelle du marché. Les unités de compte ne garantissent
              pas le capital. Un rachat prend le plus souvent quelques jours à quelques semaines (deux
              mois maximum). Enfin, l'inflation peut ronger peu à peu un capital laissé entièrement en
              fonds en euros.
            </p>
          </div>
          <p>
            On entend sur l'assurance-vie deux discours opposés. Sur les réseaux sociaux, l'argent serait
            « bloqué », l'État pourrait « tout confisquer », l'assureur pourrait « faire faillite du
            jour au lendemain ». Dans certaines plaquettes commerciales, à l'inverse, le mot
            « risque » n'apparaît jamais. Aucun des deux ne vous aide à décider. Pour chaque risque,
            nous expliquons donc d'où il vient, à quel point il est probable et comment vous en
            protéger.
          </p>
          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#creance">Votre épargne est une créance sur l'assureur</a></li>
              <li><a href="#sapin2">La loi Sapin 2 : un blocage possible, jamais activé</a></li>
              <li><a href="#unites-de-compte">Les unités de compte : un capital qui n'est pas garanti</a></li>
              <li><a href="#delais">Les délais de rachat</a></li>
              <li><a href="#risque-silencieux">L'inflation et le fonds en euros</a></li>
              <li><a href="#gestion-pilotee">La gestion pilotée et les sorties au prorata</a></li>
              <li><a href="#tableau-risques">Le tableau récapitulatif des risques</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Comment limiter ces risques</a></li>
            </ol>
          </div>

          <h2 id="creance">Votre épargne est une créance sur l'assureur</h2>
          <p>
            Souscrire une assurance-vie ne revient pas à détenir directement les titres logés dans le
            contrat. Juridiquement, vous détenez une créance sur l'assureur (une somme qu'il s'engage à
            vous devoir). C'est lui qui détient les actifs, à son bilan ou via des supports dédiés.
            Cela ne change rien tant que l'assureur honore ses engagements, ce qui est le cas de
            l'écrasante majorité des contrats commercialisés en France. Mais regardez sa solidité
            financière avant de choisir : c'est de lui que dépend ce que vous récupérerez.
          </p>
          <p>
            Si un assureur fait défaut, le FGAP (Fonds de garantie des assurances de personnes) protège
            les épargnants jusqu'à un plafond
            de {euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assuré et par assureur
            (plafond en vigueur en {HYPOTHESES_MAJ}, révisable). Un patrimoine important logé chez un
            seul assureur n'est donc pas entièrement couvert, d'où l'intérêt, au-delà de certains
            montants, de répartir ses contrats.
          </p>
          <p>
            Le régime luxembourgeois fonctionne autrement. Le « triangle de sécurité » y sépare les actifs
            des souscripteurs de ceux de l'assureur, sous le contrôle du Commissariat aux assurances
            luxembourgeois. Vous restez créancier de l'assureur, mais avec une protection de portée
            différente. Notre guide sur{" "}
            <a href="/guide/assurance-vie-luxembourgeoise">l'assurance-vie luxembourgeoise</a>{" "}
            détaille ce régime, réservé à des situations patrimoniales particulières.
          </p>

          <h2 id="sapin2">La loi Sapin 2 : un blocage possible, jamais activé</h2>
          <p>
            La loi Sapin 2 (2016) a introduit une disposition précise, codifiée à l'article
            L631-2-1 du Code monétaire et financier. En cas de crise grave et avérée du système
            financier, le Haut Conseil de stabilité financière (HCSF) peut limiter ou
            bloquer temporairement les rachats sur les contrats d'assurance-vie. Le but est d'éviter
            qu'une fuite massive des capitaux ne mette en péril les assureurs, et avec eux les
            épargnants restés dans le contrat. À ce jour, ce pouvoir n'a jamais été activé à l'échelle
            du marché depuis son entrée en vigueur, selon les publications et rapports annuels du HCSF
            et de l'Autorité de contrôle prudentiel et de résolution (ACPR), qui suivent chaque année
            la situation du secteur.
          </p>
          <p>
            Souscrire à l'étranger ne met pas forcément à l'abri : une bonne partie des fonds euros
            commercialisés hors de France restent réassurés sur le marché français.
          </p>
          <p>
            Même rare, ce blocage possible suffit pour ne jamais loger toute son épargne de précaution
            (celle qu'il faut pouvoir mobiliser sous quelques jours en cas d'imprévu) en
            assurance-vie. Gardez cette réserve ailleurs ; pour le reste de votre épargne, ce n'est pas
            une raison d'éviter l'assurance-vie.
          </p>

          <h2 id="unites-de-compte">Les unités de compte : un capital qui n'est pas garanti</h2>
          <p>
            C'est le risque le plus courant de l'assurance-vie, et souvent le plus sous-estimé quand on
            ouvre son premier contrat. Tout dépend des supports choisis.
          </p>
          <p>
            Le capital du fonds en euros est garanti par l'assureur, hors faillite de celui-ci. Ce fonds
            a servi en moyenne{" "}
            {pct(RENDEMENTS.fondsEuros.moyen)} en {RENDEMENTS.fondsEuros.periode} (moyenne de
            marché France Assureurs / ACPR, avant prélèvements sociaux), le plus souvent net de frais
            de gestion du contrat. Les taux futurs peuvent être différents. Les unités de compte (UC),
            elles, ne bénéficient d'aucune garantie en capital. Leur valeur monte et descend avec les
            marchés financiers ou immobiliers sur lesquels elles sont investies, et vous pouvez
            récupérer moins que ce que vous avez versé.
          </p>
          <p>
            Le mot « assurance » prête à confusion : il ne protège en rien les unités de compte. On peut
            très bien en avoir accepté à l'ouverture du contrat sans mesurer que leur valeur pouvait
            baisser.
            Pour savoir quelle part d'UC vous convient, partez de la date à laquelle vous aurez besoin
            de l'argent et de la baisse temporaire que vous pourriez supporter sans vendre. N'acceptez
            pas une répartition par défaut.
          </p>

          <h2 id="delais">Les délais de rachat</h2>
          <p>
            L'argent placé en assurance-vie n'est pas bloqué, contrairement à une idée tenace. Un
            rachat, partiel ou total, reste possible à tout moment, sauf en présence de supports
            illiquides. Mais il faut patienter : le plus souvent de quelques jours à quelques semaines,
            le temps que l'assureur traite la demande et, le cas échéant, vende les supports concernés.
            Le délai légal maximal est fixé à deux mois. L'assurance-vie ne remplace donc pas un compte
            courant ou un livret : ne comptez pas dessus pour une dépense imprévue à régler dans
            l'heure.
          </p>

          <h2 id="risque-silencieux">L'inflation et le fonds en euros</h2>
          <p>
            Ce risque touche surtout les épargnants les plus prudents, et il ne se voit pas sur un
            relevé : un fonds en euros affiche un solde stable ou croissant. Mais son rendement moyen a
            été de{" "}
            {pct(RENDEMENTS.fondsEuros.moyen)} en {RENDEMENTS.fondsEuros.periode} (source France
            Assureurs / ACPR, avant prélèvements sociaux), alors que la Banque centrale européenne vise
            une inflation de l'ordre de {pct(RENDEMENTS.inflationLongTerme.moyen)} par an sur le
            long terme. La marge qui reste est très mince, parfois nulle selon les années. Le pouvoir
            d'achat du capital peut ainsi s'éroder doucement, sans qu'aucune ligne du relevé ne
            l'indique.
          </p>
          <p>
            Si vous n'avez pas besoin de cet argent avant de longues années, laisser un capital important
            entièrement en fonds en euros a donc un coût, moins visible que celui d'une baisse de
            marché. Votre horizon permet sans doute d'y ajouter une part de supports plus dynamiques,
            en acceptant leur risque de perte.
          </p>

          <h2 id="gestion-pilotee">La gestion pilotée et les sorties au prorata</h2>
          <p>
            En gestion pilotée, chaque rachat partiel est en principe exécuté au prorata de
            l'ensemble des supports du profil. L'assureur vend un peu de toutes les lignes à la
            fois, y compris les actions quand elles sont au plus bas, sans que vous puissiez choisir.
            Ce n'est pas une raison de refuser par principe toute gestion pilotée, mais vérifiez ce point
            avant de déléguer. Notre guide{" "}
            <a href="/guide/pourquoi-votre-assurance-vie-rapporte-peu">
              pourquoi votre assurance-vie rapporte peu
            </a>{" "}
            détaille ce fonctionnement.

          <h2 id="tableau-risques">Le tableau récapitulatif des risques</h2>
          <p>Les quatre premiers risques, leur fréquence et la façon de s'en protéger :</p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Risque</th>
                  <th>Probabilité / fréquence</th>
                  <th>Comment s'en protéger</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Défaillance de l'assureur (créance non honorée)</td>
                  <td>
                    Très rare en France ; le FGAP couvre jusqu'à{" "}
                    {euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assuré et par assureur
                    en cas de défaillance
                  </td>
                  <td>
                    Choisir un assureur financièrement solide et, au-delà d'un certain montant,
                    répartir son épargne entre plusieurs assureurs
                  </td>
                </tr>
                <tr>
                  <td>Blocage temporaire des rachats (loi Sapin 2)</td>
                  <td>
                    Possibilité légale depuis 2016, jamais activée à ce jour à l'échelle du
                    marché selon les suivis du HCSF et de l'ACPR
                  </td>
                  <td>
                    Ne jamais loger son épargne de précaution exclusivement en assurance-vie ;
                    garder une réserve disponible sous quelques jours ailleurs
                  </td>
                </tr>
                <tr>
                  <td>Perte en capital sur les unités de compte</td>
                  <td>
                    Fréquent et normal : les UC fluctuent à la hausse comme à la baisse selon les
                    marchés, sans garantie de capital
                  </td>
                  <td>
                    Doser la part d'UC selon son horizon et sa tolérance au risque, jamais
                    par défaut ni sur la seule promesse de rendement
                  </td>
                </tr>
                <tr>
                  <td>Délai de traitement d'un rachat</td>
                  <td>
                    Systématique : quelques jours à quelques semaines en pratique, deux mois au
                    maximum légal
                  </td>
                  <td>
                    Ne pas compter sur l'assurance-vie pour une dépense imprévue à régler dans
                    l'heure ; prévoir une épargne de précaution sur un support plus liquide
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Et si mon assureur fait faillite, je perds tout ?</h3>
          <p>
            Pas nécessairement. Le FGAP (Fonds de garantie des assurances de personnes) protège
            chaque assuré jusqu'à {euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assureur
            en cas de défaillance. Au-delà, vous êtes exposé : répartir ses contrats entre plusieurs
            assureurs limite ce risque.
          </p>
          <h3>L'État peut-il bloquer mon argent du jour au lendemain ?</h3>
          <p>
            Pas sans cadre légal. Seul le Haut Conseil de stabilité financière peut activer ce
            pouvoir, et seulement en cas de crise grave et avérée du système financier. Il existe
            depuis 2016 et n'a, à ce jour, jamais été mis en œuvre à l'échelle du marché.
          </p>
          <h3>Le FGAP me protège-t-il complètement, quelle que soit la somme ?</h3>
          <p>
            Non. La protection est plafonnée à{" "}
            {euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assuré et par assureur, et non par
            contrat. Au-delà de ce montant chez un même assureur, le reste ne bénéficie plus de cette
            garantie légale en cas de défaillance. Avec un patrimoine important, mieux vaut donc
            plusieurs compagnies d'assurance.
          </p>
          <h3>Souscrire à l'étranger permet-il d'échapper à la loi Sapin 2 ?</h3>
          <p>
            Non, pas de façon fiable. Une bonne partie des fonds en euros commercialisés hors de
            France reste réassurée sur le marché français, ce qui expose indirectement au même
            risque réglementaire. Cet argument ne suffit pas, à lui seul, pour préférer
            un contrat étranger à un contrat français.
          </p>
          <h3>Puis-je perdre de l'argent même sur un fonds en euros, réputé sans risque ?</h3>
          <p>
            Pas en capital nominal : le fonds en euros garantit le capital, hors défaillance de
            l'assureur. Mais votre pouvoir d'achat peut baisser si le rendement net reste durablement
            inférieur à l'inflation, et votre relevé ne vous le signalera pas.
          </p>
          <h3>Si je dois récupérer mon argent en urgence, combien de temps cela prend-il vraiment ?</h3>
          <p>
            Le plus souvent de quelques jours à quelques semaines, selon l'assureur et
            les supports concernés ; le délai légal maximal est de deux mois. Gardez donc une épargne de
            précaution disponible ailleurs.
          </p>
          <h3>Les unités de compte peuvent-elles me faire perdre tout mon capital ?</h3>
          <p>
            Oui, la perte en capital est possible, et une perte totale n'est pas exclue sur un
            support concentré. Sur un portefeuille diversifié, le risque courant est une baisse
            temporaire ou durable de la valeur du contrat, d'autant plus marquée que la part d'UC
            est élevée et l'horizon court.
          </p>
          <h3>Ces risques changent-ils quelque chose pour préparer sa retraite ?</h3>
          <p>
            Oui : mieux vaut répartir l'épargne entre plusieurs placements et assureurs, et doser les
            unités de compte selon le temps qui vous sépare de la retraite. Voir la page{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a>, puis testez
            plusieurs hypothèses dans le <a href="/simulateur-retraite">simulateur de retraite</a>{" "}
            (illustrations, non prévisions).
          </p>
          <h3>Est-ce que je dois éviter l'assurance-vie à cause de ces risques ?</h3>
          Pas nécessairement. Répartir ses contrats, doser les UC et garder une épargne de précaution
            ailleurs suffit à limiter la plupart de ces risques. À nos yeux, l'assurance-vie reste l'un
            des placements les plus polyvalents du droit français, à condition d'en comprendre le
            fonctionnement.
          </p>

          <h2 id="synthese">Comment limiter ces risques</h2>
          <p>
            Aucun de ces risques ne suffit à écarter l'assurance-vie. Elle peut servir un projet à dix
            ans, un complément de retraite et une transmission organisée, comme nous l'expliquons dans
            notre page{" "}
            <a href="/strategies/assurance-vie-retraite">l'assurance-vie comme outil retraite</a>.
            Prenez simplement quelques précautions :
          </p>
          <ul>
            <li>choisir un assureur solide et, au-delà d'un certain montant, répartir ses contrats ;</li>
            <li>
              doser la part d'unités de compte selon son horizon, sans se laisser guider par la promesse
              de rendement du moment ;
            </li>
            <li>
              loger son épargne de précaution ailleurs qu'en fonds en euros, par exemple sur un support
              disponible sous 48 heures ;
            </li>
            <li>
              savoir ce que coûte son contrat avant de le signer, avec l'aide de notre guide{" "}
              <a href="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</a>.
            </li>
          </ul>
          <p>
            À l'approche de la retraite, il faut aussi réduire progressivement le risque du contrat :
            notre page sur{" "}
            <a href="/strategies/decumulation">la décumulation</a> explique comment faire.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé : chaque situation doit faire l'objet d'une étude individuelle. Les
              montants, plafonds et taux cités (dont le plafond du FGAP) sont ceux en vigueur en{" "}
              {HYPOTHESES_MAJ} et peuvent évoluer : confirmez-les auprès des sources officielles
              avant toute décision. Les rendements mentionnés sont
              des constats passés datés et sourcés, et les performances passées ne préjugent pas
              des performances futures. Les prélèvements sociaux applicables à l'assurance-vie
              restent fixés à {pct(FISCALITE.prelevementsSociaux.assuranceVie)}, un taux que la
              hausse introduite par la LFSS 2026 n'a pas concerné. Pour les textes de référence sur
              la garantie des contrats et la loi Sapin 2, voir les fiches officielles
              de{" "}
              <a
                href="https://www.service-public.fr/particuliers/vosdroits/F32888"
                target="_blank"
                rel="noopener noreferrer"
              >
                service-public.fr sur l'assurance-vie
              </a>{" "}
              et les publications de{" "}
              <a
                href="https://acpr.banque-france.fr/"
                target="_blank"
                rel="noopener noreferrer"
              >
                l'ACPR
              </a>.
            </p>
          </div>
          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/retraite-par-capitalisation">La retraite par capitalisation</a></li>
            <li><a href="/simulateur-retraite">Simulateur de retraite</a></li>
            <li><a href="/bilan-retraite">Bilan retraite gratuit de 15 minutes</a></li>
            <li><a href="/salaries">Espace salariés</a> · <a href="/independants">espace indépendants</a> · <a href="/professions-liberales">espace professions libérales</a></li>
            <li><a href="/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans">Assurance-vie à 55 ans : fonds euros ou UC ?</a></li>
          </ul>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
