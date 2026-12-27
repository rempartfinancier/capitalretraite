import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  RENDEMENTS,
  FISCALITE,
  HYPOTHESES_MAJ,
  euros,
  pct,
} from "../components/hypotheses.js";

export default function GuidePeaOuPer() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide retraite</span>
          <h1>PEA ou PER pour préparer sa retraite ?</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> le PEA et le PER assurantiel ne répondent pas au
              même besoin. Le PEA se dépense de votre vivant : il se clôture au décès, sans aucun abattement. Le PER se transmet mieux : si vous décédez avant la liquidation, la déduction obtenue à l'entrée reste acquise et vos bénéficiaires profitent d'un abattement, qui dépend de votre âge au décès. Dans la plupart des cas, vous avez intérêt à détenir les deux.
            </p>
          </div>

          <p>
            On présente souvent le PEA (plan d'épargne en actions) et le PER (plan d'épargne retraite) comme deux concurrents. Ils n'ont pourtant presque rien en commun : ni la fiscalité, ni la disponibilité, ni ce que devient l'argent au décès. Avant de comparer les rendements, demandez-vous donc si vous voulez dépenser ce capital de votre vivant ou le transmettre.
          </p>
          <p>
            Vous hésitez aussi avec l'assurance-vie, le compte-titres ou l'immobilier ? Lisez plutôt notre guide{" "}
            <a href="/guide/meilleure-enveloppe-retraite">quelle est la meilleure enveloppe pour préparer sa retraite ?</a>
          </p>
          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#question">Dépenser ou transmettre ?</a></li>
              <li><a href="#pea">Le PEA, à utiliser de son vivant</a></li>
              <li><a href="#per">Le PER, plus favorable pour transmettre</a></li>
              <li><a href="#tableau">Le comparatif point par point</a></li>
              <li><a href="#verdict">Notre avis</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
            </ol>
          </div>

          <h2 id="question">Dépenser ou transmettre ?</h2>
          <p>
            On compare souvent le PEA et le PER sur la performance ou les frais. Or les deux permettent de détenir des actions et de viser, sur le très long terme, des rendements du même ordre de grandeur. La vraie différence apparaît au décès du titulaire.
          </p>
          <p>
            Le PEA n'a d'avantage fiscal que si vous le videz vous-même. Le PER assurantiel (souscrit auprès d'un assureur, comme la majorité des PER individuels) se transmet au contraire dans de bonnes conditions fiscales.
          </p>

          <h2 id="pea">Le PEA, à utiliser de son vivant</h2>
          <p>
            Le PEA est réservé aux actions européennes et aux fonds éligibles, dont certains ETF (fonds cotés qui répliquent un indice boursier).
            Les versements y sont libres dans la limite d'un plafond de 150 000 € (plafond
            légal en vigueur en {HYPOTHESES_MAJ}), non reconstituable : un retrait ampute
            définitivement cette capacité, il ne « libère » pas de place pour de nouveaux
            versements.
          </p>
          <p>
            La sortie est simple et avantageuse. Passé un délai de{" "}
            {FISCALITE.peaExonerationIRApres} ans, les retraits sont libres et n'entraînent
            plus la clôture du plan ; les plus-values retirées sont exonérées d'impôt sur le
            revenu. Ne restent dus que les prélèvements sociaux (l'ensemble CSG-CRDS appliqué
            aux revenus du capital), au taux de {pct(FISCALITE.prelevementsSociaux.pea)} pour
            le PEA depuis la hausse introduite par la LFSS 2026 (barème en vigueur en{" "}
            {HYPOTHESES_MAJ}). Avant ce délai, un retrait clôture le plan et fait perdre
            l'avantage fiscal. Aucune sortie n'est jamais imposée au barème progressif de
            l'impôt sur le revenu : c'est la grande différence avec le PER.
          </p>
          <p>
            L'avantage s'arrête au décès. Le PEA ne se transmet pas : il est
            clôturé automatiquement le jour du décès de son titulaire, quelles que soient les
            conditions de marché à cet instant précis. Les prélèvements sociaux deviennent
            exigibles sur l'ensemble des plus-values accumulées depuis l'ouverture, et le capital rejoint la succession sans le moindre abattement propre au PEA : il est traité comme n'importe quel autre
            actif, aux droits de succession de droit commun.
          </p>
          <div className="note">
            <p>
              Prévoyez donc de dépenser votre PEA de votre vivant plutôt que de le garder « au cas où » jusqu'à un âge avancé.
            </p>
          </div>
          <p>
            Notre page{" "}
            <a href="/strategies/pea-retraite">le PEA comme outil retraite</a> détaille les
            usages et les pièges du plafond.
          </p>

          <h2 id="per">Le PER, plus favorable pour transmettre</h2>
          <p>
            Avec le PER assurantiel, c'est l'inverse. L'épargne y est bloquée jusqu'à la
            retraite, hors cas de déblocage anticipé prévus par la loi (accidents de la vie,
            achat de la résidence principale). Et sa fiscalité de sortie est réelle : les
            versements volontaires déduits à l'entrée sont réintégrés au barème progressif de
            l'impôt sur le revenu, et les gains générés supportent le PFU (prélèvement
            forfaitaire unique, taxation à taux fixe des revenus du capital), soit{" "}
            {pct(FISCALITE.pfuIR)} d'impôt sur le revenu plus{" "}
            {pct(FISCALITE.prelevementsSociaux.per)} de prélèvements sociaux depuis la LFSS
            2026 (barème en vigueur en {HYPOTHESES_MAJ}). Si vous voulez simplement récupérer votre argent à la retraite, le PEA est donc nettement plus favorable.
          </p>
          <p>
            Le PER se vend surtout comme le placement qui « fait baisser vos impôts ». C'est vrai l'année du versement : la déduction vous fait économiser un montant proportionnel à votre TMI (tranche marginale d'imposition, le taux qui frappe vos derniers euros de revenu). Mais l'impôt est seulement reporté. Les sommes déduites seront réintégrées au barème le jour de la sortie, et personne ne connaît le barème qui s'appliquera dans quinze ou vingt ans. N'ouvrez donc jamais un PER pour cette seule raison.
          </p>
          <p>
            Le PER prend l'avantage en cas de décès avant la liquidation du plan. La déduction obtenue à l'entrée est alors définitivement acquise ; elle n'est jamais réintégrée, même après 70 ans. Les capitaux transmis bénéficient d'un abattement de
            152 500 € par bénéficiaire lorsque le titulaire décède avant 70 ans (règles en vigueur en {HYPOTHESES_MAJ}). C'est l'âge au moment du décès qui compte, alors qu'en assurance-vie c'est l'âge au moment des versements (voir l'article{" "}
            <a href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006307325" target="_blank" rel="noopener noreferrer">
              990 I du Code général des impôts
            </a>{" "}
            ; un résumé pratique est également disponible sur{" "}
            <a href="https://www.service-public.fr/particuliers/vosdroits/F16150" target="_blank" rel="noopener noreferrer">
              service-public.fr
            </a>
            ). Après 70 ans, un abattement global de
            30 500 € s'applique pour l'ensemble des bénéficiaires. Dans les deux cas, les
            gains transmis échappent aux prélèvements sociaux.
          </p>
          <div className="note">
            <p>
              Ces avantages successoraux sont réservés au PER{" "}
              <strong>assurantiel</strong>. Un PER bancaire, ou la plupart des PER collectifs
              d'entreprise (issus d'anciens PERCO), fonctionnent comme un compte-titres : au
              décès, tout entre dans la masse successorale, sans abattement propre. Si vous comptez transmettre votre PER, vérifiez d'abord de quel type il est auprès de votre assureur ou de votre banque.
            </p>
          </div>
          <p>
            Notre page <a href="/strategies/per">la stratégie PER</a> détaille cette mécanique
            de transmission, et le guide{" "}
            <a href="/guide/fiscalite-sortie-per">la fiscalité de sortie du PER</a> explique
            comment est imposée une sortie en capital du vivant du titulaire.
          </p>

          <h2 id="tableau">Le comparatif point par point</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>PEA</th>
                  <th>PER assurantiel</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Versements</td>
                  <td>Libres, plafonnés à 150 000 € (non reconstituable après retrait)</td>
                  <td>Libres, sans plafond de versement (la déduction fiscale, elle, est plafonnée)</td>
                </tr>
                <tr>
                  <td>Disponibilité</td>
                  <td>
                    Retraits libres après {FISCALITE.peaExonerationIRApres} ans ; avant, un
                    retrait clôture le plan
                  </td>
                  <td>Bloqué jusqu'à la retraite, hors cas légaux de déblocage anticipé</td>
                </tr>
                <tr>
                  <td>Fiscalité à l'entrée</td>
                  <td>Aucun avantage : versements non déductibles</td>
                  <td>Versements volontaires déductibles du revenu imposable, dans la limite d'un plafond</td>
                </tr>
                <tr>
                  <td>Fiscalité à la sortie</td>
                  <td>
                    Exonération d'IR après {FISCALITE.peaExonerationIRApres} ans ; PS de{" "}
                    {pct(FISCALITE.prelevementsSociaux.pea)}
                  </td>
                  <td>
                    Versements déduits réintégrés au barème ; gains au PFU ({pct(FISCALITE.pfuIR)}{" "}
                    d'IR + {pct(FISCALITE.prelevementsSociaux.per)} de PS)
                  </td>
                </tr>
                <tr>
                  <td>Sort au décès</td>
                  <td>Clôture forcée ; PS dus sur tous les gains depuis l'origine ; aucun abattement</td>
                  <td>
                    Déduction à l'entrée définitivement acquise ; abattement de 152 500 € par
                    bénéficiaire (décès avant 70 ans, âge apprécié au décès) ou 30 500 € après ;
                    pas de PS sur les gains transmis
                  </td>
                </tr>
                <tr>
                  <td>Univers d'investissement</td>
                  <td>Actions européennes et fonds éligibles (dont certains ETF)</td>
                  <td>Multi-supports : fonds en euros et unités de compte (actions, obligations, immobilier, ETF)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Les montants, taux et abattements de ce tableau sont ceux en vigueur en{" "}
            {HYPOTHESES_MAJ} ; chaque loi de finances peut les faire évoluer. Avec une hypothèse de
            rendement actions long terme de l'ordre de {pct(RENDEMENTS.ucActionsLongTerme.moyen)}{" "}
            par an ({RENDEMENTS.ucActionsLongTerme.periode}, {RENDEMENTS.ucActionsLongTerme.source}),
            la performance brute des supports est comparable dans les deux cas. L'écart vient de ce qui reste après l'impôt de sortie ou les droits de succession. Ces performances passées ne préjugent
            en rien des performances futures.
          </p>

          <h2 id="verdict">Notre avis</h2>
          <p>
            Ouvrez les deux si votre TMI justifie la déduction du PER. À la retraite, dépensez le PEA en premier, puisqu'il perd tout avantage au décès. Gardez plutôt le PER en réserve pour transmettre ou protéger votre famille, quitte à ne jamais le liquider.
          </p>
          <p>
            Cet ordre peut changer selon vos besoins de revenus, votre TMI, votre état de santé et votre famille. Nous l'expliquons dans notre page sur{" "}
            <a href="/strategies/decumulation">l'ordre de décaissement à la retraite</a>.
          </p>
          <p>
            Notre guide{" "}
            <a href="/guide/meilleure-enveloppe-retraite">quelle est la meilleure enveloppe pour la retraite ?</a>{" "}
            les compare à l'assurance-vie, au compte-titres et à l'immobilier. Vous pouvez aussi lire notre présentation de la{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a>, testez
            votre situation avec le <a href="/simulateur-retraite">simulateur retraite</a>{" "}
            (estimation indicative) ou demandez un <a href="/bilan-retraite">bilan retraite</a>.
            Les situations des <a href="/salaries">salariés</a>, des{" "}
            <a href="/independants">indépendants</a> et des{" "}
            <a href="/professions-liberales">professions libérales</a> y sont traitées
            séparément. Dans tous les cas, ni le PEA ni le PER ne garantissent un rendement, et le
            capital investi en actions peut diminuer.
          </p>
          <h2 id="faq">Questions fréquentes</h2>
          <h3>Peut-on ouvrir un PEA et un PER en même temps ?</h3>
          <p>
            Oui, sans aucune restriction. Chacun a ses propres plafonds et sa propre fiscalité.
          </p>
          <h3>Le PER est-il toujours plus intéressant pour la transmission que le PEA ?</h3>
          <p>
            Dans la quasi-totalité des cas, oui, pour le PER assurantiel : c'est le seul des
            deux qui prévoit un abattement dédié et une déduction fiscale définitivement
            acquise au décès. Le PEA ne prévoit aucun avantage successoral et se clôture automatiquement au décès.
          </p>
          <h3>Que devient un PER bancaire au décès, par rapport à un PER assurantiel ?</h3>
          <p>
            Un PER bancaire fonctionne comme un compte-titres ordinaire : à la différence du
            PER assurantiel, il ne bénéficie d'aucun abattement propre et entre intégralement
            dans la masse successorale. Vérifiez donc le type de votre PER avant de compter sur un avantage successoral.
          </p>
          <h3>Peut-on retirer l'argent du PER avant la retraite ?</h3>
          <p>
            Seulement dans les cas de déblocage anticipé prévus par la loi (accidents de la
            vie tels qu'invalidité ou surendettement, ou achat de la résidence principale) :
            hors ces cas, l'épargne reste bloquée jusqu'à la retraite, contrairement au PEA qui
            reste disponible à tout moment moyennant la clôture du plan avant le délai
            d'exonération.
          </p>
          <h3>Faut-il privilégier le PEA ou le PER si l'on n'est pas imposable ?</h3>
          <p>
            La déduction à l'entrée du PER perd une grande partie de son intérêt si la tranche
            marginale d'imposition est nulle ou faible, puisqu'il n'y a alors que peu ou pas
            d'impôt à économiser immédiatement. Le PEA, dont l'avantage se situe entièrement à
            la sortie, passe alors en premier.
          </p>
          <h3>Le plafond de versement du PEA se reconstitue-t-il avec le temps ?</h3>
          <p>
            Non. Un retrait ampute définitivement la capacité de versement de 150 000 €, même des années après.
          </p>

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé : chaque situation doit faire l'objet d'une étude individuelle. Les
              montants, abattements et taux cités sont les barèmes en vigueur en{" "}
              {HYPOTHESES_MAJ}, susceptibles d'évoluer à chaque loi de finances ; les
              rendements mentionnés sont des constats passés et datés, et les performances
              passées ne préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
