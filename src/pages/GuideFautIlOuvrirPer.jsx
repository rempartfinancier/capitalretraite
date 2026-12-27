import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  RENDEMENTS,
  FISCALITE,
  TRANSMISSION,
  HYPOTHESES_MAJ,
  euros,
  pct,
} from "../components/hypotheses.js";

// Grille d'auto-diagnostic des 5 cas où ouvrir un PER est déconseillé —
// utilisée dans le tableau de la section 1-5.
const CAS_NON = [
  {
    situation: "Votre TMI est à 0 % ou 11 %",
    probleme: "La déduction à l'entrée est marginale ou nulle",
    ancre: "#tmi-faible",
  },
  {
    situation: "Vous n'avez pas d'épargne de précaution constituée",
    probleme: "L'argent versé sur un PER est bloqué jusqu'à la retraite",
    ancre: "#precaution",
  },
  {
    situation: "Vous pourriez avoir besoin de ces fonds avant la retraite",
    probleme: "Hors déblocage anticipé légal, l'argent reste indisponible",
    ancre: "#besoin-fonds",
  },
  {
    situation: "« Payer moins d'impôts » est votre seul motif",
    probleme: "La déduction est un report, pas un gain acquis",
    ancre: "#seul-motif",
  },
  {
    situation: "Le contrat proposé est un mauvais contrat",
    probleme: "Frais élevés, gestion pilotée coûteuse, fonds en euros pour seul support",
    ancre: "#mauvais-contrat",
  },
];

export default function GuideFautIlOuvrirPer() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide PER</span>
          <h1>Faut-il ouvrir un PER ? Les cas où la réponse est non</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> ouvrir un PER n'est pas toujours une bonne idée. La
              réponse est le plus souvent non si votre TMI est à 0 ou 11 %, si vous n'avez pas
              d'épargne de précaution constituée, si vous pourriez avoir besoin de ces fonds avant
              la retraite, si « payer moins d'impôts » est votre seul motif, ou si le contrat
              proposé est mauvais (frais élevés, gestion pilotée coûteuse, fonds en euros comme
              seul support). En revanche, il est intéressant si votre TMI est élevée et doit baisser à la retraite, et pour protéger votre famille en cas de décès.
            </p>
          </div>
          <p>
            On vous a sans doute déjà vanté la déduction fiscale du PER (plan d'épargne retraite, créé par la loi Pacte). Avant de signer, regardez les cas où il vaut mieux s'abstenir : ils sont plus nombreux qu'on ne le croit. La page <a href="/retraite-par-capitalisation">retraite par capitalisation</a> compare le PER aux autres placements, et le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> permet de tester vos
            hypothèses. Aucun placement de ce type ne garantit un rendement : le capital investi sur des
            supports en unités de compte peut baisser.
          </p>
          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#grille">Les 5 signaux qui doivent vous faire hésiter</a></li>
              <li><a href="#tmi-faible">TMI à 0 ou 11 % : la déduction pèse peu</a></li>
              <li><a href="#precaution">Pas d'épargne de précaution constituée</a></li>
              <li><a href="#besoin-fonds">Besoin des fonds avant la retraite</a></li>
              <li><a href="#seul-motif">« Pour payer moins d'impôts » comme seul motif</a></li>
              <li><a href="#mauvais-contrat">Le mauvais contrat</a></li>
              <li><a href="#quand-oui">Dans quels cas ouvrir un PER ?</a></li>
              <li><a href="#transmission">Protéger sa famille et transmettre avec un PER</a></li>
              <li><a href="#enfants">Le cas particulier des enfants majeurs rattachés</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre avis</a></li>
            </ol>
          </div>

          <h2 id="grille">Les 5 signaux qui doivent vous faire hésiter</h2>
          <p>
            Si une seule de ces lignes vous correspond, lisez la section associée avant de décider.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Votre situation</th>
                  <th>Pourquoi c'est un problème</th>
                  <th>Détail</th>
                </tr>
              </thead>
              <tbody>
                {CAS_NON.map((cas) => (
                  <tr key={cas.ancre}>
                    <td>{cas.situation}</td>
                    <td>{cas.probleme}</td>
                    <td><a href={cas.ancre}>Voir la section</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 id="tmi-faible">1. Votre TMI est à 0 ou 11 % : la déduction pèse peu</h2>
          <p>
            Chaque versement volontaire se déduit du revenu
            imposable, dans la limite d'un plafond annuel. L'économie d'impôt immédiate dépend
            directement de votre TMI (tranche marginale d'imposition, le taux qui s'applique à
            votre dernière tranche de revenu) : elle est significative à 30, 41 ou 45 %, elle est
            marginale à 11 %, et elle est nulle si vous n'êtes pas imposable.
          </p>
          <p>
            Or cette déduction reporte l'impôt, elle ne le supprime pas. Les sommes déduites à l'entrée sont réintégrées au revenu imposable le jour où vous les
            retirez, à la retraite ou lors d'un déblocage anticipé. Si votre TMI actuelle est déjà
            basse, vous n'y gagnez presque rien à l'entrée, et rien ne garantit qu'elle sera plus basse encore à la sortie. Vous risquez de bloquer votre épargne pendant des années pour un avantage fiscal proche de zéro, voire négatif si vos revenus ou le barème évoluent.
          </p>

          <h2 id="precaution">2. Vous n'avez pas d'épargne de précaution constituée</h2>
          <p>
            Le PER ne doit jamais être la seule épargne d'un foyer. Les sommes versées y sont
            indisponibles jusqu'à la retraite, hors cas de déblocage anticipé prévus par la loi
            (détaillés au point suivant). Mettez d'abord de côté plusieurs mois de dépenses courantes sur un livret ou un autre support disponible en quelques jours. Sans cette réserve, le moindre imprévu pourrait vous obliger à emprunter alors que votre argent est bloqué.
          </p>

          <h2 id="besoin-fonds">3. Vous pourriez avoir besoin de ces fonds avant la retraite</h2>
          <p>
            Hors les cas légaux ci-dessous, l'argent versé sur un PER est bloqué jusqu'à la
            liquidation de vos droits à la retraite. C'est la contrepartie de l'avantage fiscal. Si vous avez un projet encore flou à dix ou quinze ans, ou si votre situation professionnelle est instable, mieux vaut garder votre argent disponible.
          </p>
          <p>
            La loi prévoit sept cas de déblocage anticipé, tous liés à des accidents de la vie ou
            à l'achat de la résidence principale : le décès du conjoint ou du partenaire de
            Pacs, l'invalidité, la maladie grave d'un enfant à charge, le surendettement, la fin des droits au chômage, la liquidation
            judiciaire de son activité professionnelle, et l'achat de la résidence principale.
            Pour les cinq premiers cas, les versements débloqués ne sont pas réintégrés au revenu imposable, seuls les gains le sont. Pour l'achat de la résidence principale, en
            revanche, comme pour une sortie classique à la retraite, les versements déduits sont
            réintégrés au barème : un déblocage mal anticipé peut faire bondir l'impôt de l'année.
            Notre guide{" "}
            <a href="/guide/deblocage-anticipe-per">déblocage anticipé du PER</a> détaille les sept cas, leur fiscalité respective et les compartiments qui restent bloqués quoi qu'il
            arrive.
          </p>

          <h2 id="seul-motif">4. Ouvrir un PER « pour payer moins d'impôts » : un mauvais calcul, même à TMI élevée</h2>
          <p>
            C'est le motif le plus fréquent. Mais l'impôt est seulement reporté : les sommes versées seront imposées à la sortie, au barème alors en vigueur. La facture arrive quinze ou vingt ans plus tard, et on oublie souvent de vous le dire.
          </p>
          <p>
            Même à 30 % de TMI, ouvrir un PER uniquement pour l'impôt peut être un mauvais calcul. Personne ne connaît le barème de l'impôt dans quinze ou vingt ans, ni ses revenus à ce moment-là : vous pariez sur deux inconnues à la fois. Et une sortie en capital trop massive, en une
            seule fois, peut faire remonter votre TMI l'année du retrait, annulant une partie du
            bénéfice construit pendant des décennies. Nous détaillons ce point dans notre guide{" "}
            <a href="/guide/fiscalite-sortie-per">fiscalité de sortie du PER</a>.
          </p>
          <p>
            Le PER garde un intérêt à cette TMI, mais n'en ouvrez pas un pour la seule réduction d'impôt. Il a d'autres atouts, que nous détaillons plus bas.
          </p>

          <h2 id="mauvais-contrat">5. Le mauvais contrat annule l'avantage</h2>
          <p>
            La performance d'un PER dépend de ses frais et de ses supports. Méfiez-vous de trois choses. D'abord, des frais prélevés sur chaque versement, avant même que l'argent soit investi. Ensuite, une gestion pilotée (une allocation déléguée à l'assureur, qui évolue automatiquement selon l'horizon restant) chargée en frais supplémentaires, parfois peu justifiés au regard du service rendu. Enfin, un choix restreint de fonds,
            souvent orientés vers le fonds en euros, dont le rendement moyen a été de{" "}
            {pct(RENDEMENTS.fondsEuros.moyen)} en {RENDEMENTS.fondsEuros.periode} (
            {RENDEMENTS.fondsEuros.source} ; un constat passé qui ne préjuge pas des rendements
            futurs). Si la retraite est encore loin, un fonds en euros pour seul support immobilise votre argent des années pour un rendement faible. Notre guide{" "}
            <a href="/guide/per-bancaire-frais-gestion-horizon">PER bancaire, frais de gestion et horizon</a>{" "}
            détaille ces pièges contrat par contrat.
          </p>

          <h2 id="quand-oui">Dans quels cas ouvrir un PER ?</h2>
          <p>
            Le PER reste un très bon outil dans deux situations.
          </p>
          <p>
            La première : votre TMI est élevée aujourd'hui et baissera à la retraite. C'est souvent le cas d'un cadre ou d'un fonctionnaire en fin de carrière, dont la pension sera inférieure au salaire. À 30 %, le PER peut convenir à l'un et pas à l'autre, selon l'âge, le patrimoine, les années de carrière qui restent et les placements déjà ouverts. Pour en parler, vous pouvez demander un <a href="/bilan-retraite">bilan retraite</a>.
          </p>
          <p>
            La seconde, dont on parle peu : vous voulez protéger votre famille et transmettre.
          </p>

          <h2 id="transmission">Protéger sa famille et transmettre avec un PER assurantiel</h2>
          <p>
            Cet avantage est réservé au PER <strong>assurantiel</strong> (souscrit auprès d'un
            assureur, cas de la majorité des PER individuels) : un PER bancaire fonctionne comme
            un compte-titres et n'ouvre droit à aucun des mécanismes décrits ci-dessous.
          </p>
          <p>
            Si le titulaire décède avant d'avoir liquidé son PER, les sommes déduites à l'entrée
            ne sont jamais réintégrées au revenu imposable : l'économie d'impôt devient définitive, y compris pour des versements effectués après 70 ans. Les
            capitaux transmis bénéficient en outre d'un abattement de {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par bénéficiaire
            si le décès survient avant les 70 ans du titulaire (règles en vigueur en{" "}
            {HYPOTHESES_MAJ}). C'est l'âge au moment du décès qui compte ; en assurance-vie, c'est la date des versements. Passé 70 ans, l'abattement retombe à {euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)} pour l'ensemble des bénéficiaires. Selon la
            nature du contrat et des sommes transmises, les gains peuvent échapper aux
            prélèvements sociaux, alors qu'ils s'appliquent
            au taux de {pct(FISCALITE.prelevementsSociaux.per)} sur une sortie classique du
            vivant du titulaire (barème {HYPOTHESES_MAJ}).
          </p>
          <div className="note">
            <p>
              Au décès, un PER ouvert tôt peut ainsi effacer une bonne part de l'impôt sur le revenu qui aurait été dû sur les versements, sans prélèvements sociaux sur les gains. Pour nous, le PER assurantiel sert donc d'abord à protéger le conjoint et les enfants.
            </p>
          </div>
          <p>
            Attention tout de même : plus les gains sont élevés, plus la base soumise aux droits de succession peut grossir, sans abattement supplémentaire au-delà des seuils cités. Avant 70 ans, posez-vous la question de laisser l'argent sur le PER ou de le placer ailleurs. La réponse dépend de votre patrimoine, du nombre de bénéficiaires et de leur lien de parenté. Notre page{" "}
            <a href="/strategies/per">stratégie PER</a> et notre guide{" "}
            <a href="/guide/quel-est-le-meilleur-per">quel est le meilleur PER</a> vous aident à choisir un contrat.
          </p>

          <h2 id="enfants">Le cas particulier des enfants majeurs rattachés</h2>
          <p>
            Un enfant majeur rattaché au foyer fiscal peut ouvrir son propre PER : chaque
            versement réduit alors le revenu imposable global du foyer, dans la limite du plafond
            de déduction propre à l'enfant — de l'ordre de{" "}
            {euros(FISCALITE.perPlafondEnfantRattache)} en {HYPOTHESES_MAJ} (ordre de
            grandeur à confirmer sur le site de l'administration fiscale, les plafonds étant
            révisés chaque année). Prenez deux précautions. Identifiez clairement les versements (présent d'usage ou don déclaré). Et anticipez la sortie : si l'enfant débloque le plan pour acheter sa résidence principale, la somme s'ajoutera à son propre revenu, pas à celui des parents. Pensez donc à ce que seront ses impôts dans quelques années. Notre guide{" "}
            <a href="/guide/a-quel-age-commencer-per">à quel âge commencer un PER</a> va plus loin.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Peut-on retirer l'argent d'un PER avant la retraite en cas d'urgence ?</h3>
          <p>
            Seulement dans les sept cas de déblocage anticipé prévus par la loi (décès du conjoint, invalidité, maladie ou accident grave d'un enfant à charge, surendettement, fin des droits au chômage, liquidation judiciaire de son
            activité, achat de la résidence principale). En dehors de ces cas, l'argent reste
            bloqué jusqu'à la retraite.
          </p>
          <h3>Que se passe-t-il si je change d'avis après avoir ouvert un PER ?</h3>
          <p>
            Un délai de renonciation légal existe à la souscription, mais passé ce délai, il n'est
            pas possible de « fermer » un PER pour récupérer l'argent librement : seuls les cas de
            déblocage anticipé ou la liquidation à la retraite permettent une sortie.
          </p>
          <h3>Un PER ouvert « pour l'impôt » à 30 % de TMI est-il toujours une erreur ?</h3>
          <p>
            Non. C'est une bonne affaire si votre TMI baisse nettement à la retraite et si le contrat est peu chargé en frais. Un mauvais contrat peut annuler l'avantage fiscal.
          </p>
          <h3>Faut-il ouvrir un PER si on est proche de la retraite ?</h3>
          <p>
            Cela peut valoir le coup si vous êtes fortement imposé : un versement juste avant la liquidation profite pleinement de la déduction. En revanche, l'épargne aura peu de temps pour fructifier. Regardez aussi comment vous comptez sortir l'argent.
          </p>
          <h3>Le PER est-il plus intéressant que l'assurance-vie pour transmettre à mes enfants ?</h3>
          <p>
            Les deux offrent des abattements successoraux comparables dans certains cas, mais les
            règles diffèrent (âge au décès pour le PER, date des versements pour l'assurance-vie).
            Notre comparatif <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>{" "}
            détaille ces différences.
          </p>
          <h3>Dois-je verser le maximum déductible chaque année ?</h3>
          <p>
            Non. Ne versez que ce dont vous pouvez vous passer jusqu'à la retraite, une fois votre épargne de précaution constituée et vos autres projets financés.
          </p>

          <h2 id="synthese">Notre avis</h2>
          <p>
            N'ouvrez pas un PER seulement pour payer moins d'impôts, sans épargne de précaution, si vous risquez d'avoir besoin de l'argent, ou dans un contrat trop cher : il peut coûter plus qu'il ne rapporte. Ouvrez-en un si votre TMI est élevée et doit baisser à la retraite, ou si vous voulez protéger votre famille ; sur ce second point, il est très sous-estimé. En cas de doute, comparez avec notre{" "}
            <a href="/guide/meilleure-enveloppe-retraite">comparatif des placements retraite</a> et, si besoin, parlez-en à un professionnel.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé : chaque situation doit faire l'objet d'une étude individuelle. Les
              montants, abattements et taux cités sont les barèmes en vigueur en{" "}
              {HYPOTHESES_MAJ}, susceptibles d'évoluer à chaque loi de finances ; les rendements mentionnés sont des constats
              passés datés, et les performances passées ne préjugent pas des performances
              futures.
            </p>
          </div>
          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/plafond-per-versement-avant-31-decembre-2026">Plafond PER et versement avant le 31 décembre 2026</a></li>
            <li><a href="/guide/combien-coute-un-per">Combien coûte un PER ?</a></li>
            <li><a href="/salaries">Espace salariés</a>, <a href="/independants">espace indépendants</a> et <a href="/professions-liberales">espace professions libérales</a> : les règles propres à chaque statut</li>
            <li><a href="/bilan-retraite">Bilan retraite de 15 minutes</a></li>
            <li><a href="/guide/completer-sa-retraite-sans-per">Compléter sa retraite sans PER</a></li>
          </ul>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
