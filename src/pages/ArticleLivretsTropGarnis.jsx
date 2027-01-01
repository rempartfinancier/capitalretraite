import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FaqSection, Sommaire, Sources, Tableau } from "../components/Contenu.jsx";
import { VideoRempart, VIDEOS } from "../components/VideoRempart.jsx";
import { euros, FISCALITE as F, pct, RENDEMENTS, V3_AVA_GARANTIE_DEPOTS as G } from "../components/hypotheses.js";
import { LEP, LIVRETS as L, LIVRETS_EXEMPLE as X } from "../components/hypotheses-articles.js";
import { valeurReelle } from "../lib/capitalisation-calculs.js";
import { FAQ_LIVRETS as FAQ } from "../lib/articles-janv27-faq.js";

const SP = "https://www.service-public.gouv.fr/particuliers/vosdroits/";
const sources = [
  { label: "Service-Public, comparatif des comptes et livrets d'épargne (F34393, vérifiée le 1er août 2026)", url: SP + "F34393" },
  { label: "Service-Public, livret d'épargne populaire (F2367, vérifiée le 1er août 2026)", url: SP + "F2367" },
  { label: "Service-Public, impôt sur les revenus d'épargne (F2613, vérifiée le 1er janvier 2027)", url: SP + "F2613" },
  { label: "Service-Public, prélèvements sociaux sur les placements (F2329, vérifiée le 1er janvier 2027)", url: SP + "F2329" },
  { label: "Fonds de garantie des dépôts et de résolution, garantie des dépôts bancaires", url: "https://www.garantiedesdepots.fr" },
];

const reglementes = L.livretAPlafond + L.lddsPlafond;
const banque = X.total - reglementes;
const reserve = X.depenses * X.moisReserve;
const aGarder = reserve + X.travaux;
const fiscaliteLivret = F.pfuIR + F.prelevementsSociaux.cto;
const netBanque = (X.tauxLivretBanque * (100 - fiscaliteLivret)) / 100;
const inflation = RENDEMENTS.inflationLongTerme.moyen;
const fondsEuros = RENDEMENTS.fondsEuros.moyen;
const netFonds = (fondsEuros * (100 - F.prelevementsSociaux.assuranceVie)) / 100;
const reel = (taux) => Math.round(valeurReelle(banque * Math.pow(1 + taux / 100, X.annees), inflation, X.annees) / 100) * 100;
const deux = (n) => `${n.toLocaleString("fr-FR", { maximumFractionDigits: 2 })} %`;

export default function ArticleLivretsTropGarnis() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Trop d'argent sur les livrets à 60 ans : que garder, que déplacer</h1>
          <p>Gardez ce qui servira bientôt. Le reste peut travailler un peu plus, sans tout mettre en Bourse.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            Vous avez mis de côté toute votre vie. À 60 ans, il y a 80 000 ou 100 000 € sur vos livrets, et l'on vous
            répète que c'est une erreur. Vous hésitez, parce que cet argent est disponible et ne baisse jamais.
          </p>
          <p>
            Vous avez raison de tenir à une réserve. Sur les livrets, gardez <strong>six mois à un an de dépenses, plus ce que vous
            savez devoir payer dans les trois ans</strong>. Au-delà, commencez par vider le livret ordinaire de
            votre banque, celui qui est imposé et rapporte souvent le moins. Le livret A peut attendre.
          </p>
          <Sommaire
            items={[
              ["trier", "Regardez d'abord sur quel livret dort l'argent"],
              ["garder", "Combien garder ? Un exemple"],
              ["cout", "Ce que l'attente coûte vraiment"],
              ["ou", "Où mettre ce qui dépasse"],
              ["rythme", "À quel rythme"],
              ["rester", "Quand il vaut mieux ne rien changer"],
              ["faq", "Questions fréquentes"],
            ]}
          />

          <h2 id="trier">Regardez d'abord sur quel livret dort l'argent</h2>
          <Tableau
            legende="Taux officiels d'août 2026. Le prochain changement éventuel est attendu en février 2027."
            colonnes={["Livret", "Plafond", "Taux", "Impôt"]}
            lignes={[
              ["Livret d'épargne populaire", euros(LEP.plafond), pct(LEP.tauxPct), "Aucun"],
              ["Livret A", euros(L.livretAPlafond), pct(L.tauxPct), "Aucun"],
              ["LDDS", euros(L.lddsPlafond), pct(L.tauxPct), "Aucun"],
              ["Livret ordinaire de la banque", "Aucun", "Fixé par la banque", `${pct(fiscaliteLivret)} des intérêts`],
            ]}
          />
          <p>
            Le livret d'épargne populaire est souvent oublié, alors qu'il rapporte le plus. Il est réservé aux revenus
            modestes : pour une ouverture en 2026, un revenu fiscal de référence de {euros(LEP.rfrSeul)} au plus pour une personne
            seule et de {euros(LEP.rfrCouple)} pour un couple, en métropole. Vous étiez au-dessus en travaillant ? Revérifiez
            après votre départ, car vos revenus vont baisser. Dans un couple, chacun peut avoir le sien.
          </p>
          <p>
            Regardez aussi si vous avez plus de {euros(G.plafondDepotsParDeposantParEtablissement)} dans une même banque.
            C'est la limite de la garantie des dépôts par client et par établissement. Notre page sur{" "}
            <a href="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite">la garantie des dépôts</a> explique comment
            elle s'applique aux livrets.
          </p>

          <h2 id="garder">Combien garder ? Un exemple</h2>
          <p>
            Cas fictif. Une femme seule de 60 ans possède {euros(X.total)} : un livret A et un LDDS pleins,
            soit {euros(reglementes)}, et {euros(banque)} sur un livret de sa banque à {pct(X.tauxLivretBanque)}. Elle
            dépense {euros(X.depenses)} par mois et doit refaire sa salle de bains et ses fenêtres pour {euros(X.travaux)}.
          </p>
          <p>
            Six mois de dépenses font {euros(reserve)}. Avec les travaux, elle doit garder {euros(aGarder)}. Son livret A et
            son LDDS suffisent, avec une marge de {euros(reglementes - aGarder)}. Elle peut donc déplacer les {euros(banque)} du livret
            de la banque, sans toucher au reste.
          </p>
          <p>
            Six mois suffisent à quelqu'un dont le revenu est assuré. Comptez plutôt un an si votre emploi est fragile, si vous êtes
            indépendant ou si votre toit a trente ans.
          </p>

          <h2 id="cout">Ce que l'attente coûte vraiment</h2>
          <p>
            Après impôt, son livret bancaire lui laisse {deux(netBanque)} par an. Supposons que les prix montent
            de {pct(inflation)} par an, ce qui reste une hypothèse. Dans {X.annees} ans, ses {euros(banque)} auront
            le pouvoir d'achat de {euros(reel(netBanque))} d'aujourd'hui. Sur un livret A, s'il y avait de la place,
            ce serait {euros(reel(L.tauxPct))}.
          </p>
          <p>
            Le livret A protège donc presque votre argent, au taux actuel. Ceux qui vous parlent de ruine exagèrent. Le vrai
            manque à gagner vient du livret imposé, et de l'argent dont vous n'aurez pas besoin avant 75 ans.
          </p>

          <VideoRempart video={VIDEOS.prudents} />

          <h2 id="ou">Où mettre ce qui dépasse</h2>
          <h3>Pour dans cinq à dix ans : le fonds en euros d'une assurance-vie</h3>
          <p>
            Le capital y est garanti par l'assureur, hors frais selon les contrats, et les gains acquis le restent. Avec un
            rendement supposé de {pct(fondsEuros)}, proche de la moyenne récente, il resterait {deux(netFonds)} après prélèvements sociaux
            et avant l'impôt dû au retrait. Dans {X.annees} ans, {euros(banque)} garderaient alors un pouvoir d'achat
            d'environ {euros(reel(netFonds))}. Le rendement change chaque année et peut baisser.
          </p>
          <p>
            Refusez un contrat avec des frais d'entrée : 3 % prélevés à l'ouverture effacent plus d'une année de rendement. L'argent reste
            récupérable, en quelques jours ou semaines. C'est pourquoi la réserve doit rester sur les livrets.
          </p>
          <h3>Pour après 70 ans : une petite part en actions</h3>
          <p>
            Un départ à 64 ans laisse souvent vingt ans ou davantage devant soi. Une partie de l'argent peut donc attendre, et
            supporter des baisses. Mais une perte de 30 ou 40 % en un an est possible. Posez-vous la question en euros : sur 15 000 €,
            accepteriez-vous d'en voir 9 000 € affichés pendant deux ans sans vendre ? Si la réponse est non, réduisez la somme, ou n'y allez pas. La page{" "}
            <a href="/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans">fonds en euros ou unités de compte</a> aide à
            fixer cette part.
          </p>
          <h3>Le PER, seulement si vous êtes encore bien imposé</h3>
          <p>
            Il réduit l'impôt de l'année, puis les sommes déduites sont imposées à la sortie. À 60 ans, l'intérêt dépend surtout de la baisse de
            votre tranche après le départ. À 11 %, laissez tomber dans la plupart des cas. L'argent y est bloqué jusqu'à
            la retraite, sauf exceptions.
          </p>

          <h2 id="rythme">À quel rythme</h2>
          <p>
            Pour le fonds en euros, rien n'oblige à étaler. Pour les actions, des versements répartis sur un an ou deux évitent de tout
            placer juste avant une chute. Cela n'améliore pas le rendement moyen, mais aide à tenir.
          </p>
          <p>
            Ouvrez l'assurance-vie tôt, même avec 1 000 €. La durée du contrat compte pour l'impôt des retraits, qui
            s'allège après huit ans. Et versez de préférence avant 70 ans si vous pensez à vos héritiers, car les règles sont
            moins favorables ensuite.
          </p>

          <h2 id="rester">Quand il vaut mieux ne rien changer</h2>
          <p>
            Vous n'avez que 25 000 € en tout ? C'est votre réserve, laissez-la. Vous vendez votre logement l'an prochain, ou vous
            envisagez d'aider un enfant à acheter ? Attendez aussi. Et s'il vous reste un crédit à plus de 3 %,{" "}
            <a href="/guide/rembourser-credit-immobilier-avant-retraite">le rembourser</a> rapporte davantage que tous
            ces placements sans risque.
          </p>
          <p>
            Méfiez-vous enfin de toute offre qui promet 6 % garantis et disponibles. À l'heure où le livret A est à {pct(L.tauxPct)},
            c'est une arnaque ou un risque qu'on ne vous dit pas.
          </p>

          <FaqSection items={FAQ} />
          <Sources sources={sources} consultees="janvier 2027" />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Combien garder, combien placer ? Partons de vos dépenses." />
    </>
  );
}
