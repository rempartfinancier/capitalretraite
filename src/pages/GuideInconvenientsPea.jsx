import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FISCALITE, HYPOTHESES_MAJ, RENDEMENTS, pct } from "../components/hypotheses.js";

export default function GuideInconvenientsPea() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">PEA</span>
          <h1>Les inconvénients du PEA, et pourquoi il reste utile pour la retraite</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> le PEA a six limites. Les versements sont plafonnés. Un retrait
              avant {FISCALITE.peaExonerationIRApres} ans ferme le plan. On ne peut y loger que des
              actions européennes. Il est clôturé au décès, sans abattement successoral. Ses frais
              varient selon l'établissement. Et il demande de tenir bon quand les marchés baissent.
              Aucune n'est rédhibitoire quand on la connaît, et le PEA reste l'un des placements les
              plus efficaces pour se constituer des revenus de retraite que l'on dépensera soi-même.
            </p>
          </div>
          <p>
            Nous parlons souvent du PEA (plan d'épargne en actions) pour préparer la retraite. Il a aussi
            des défauts, et mieux vaut les connaître avant d'ouvrir un plan que de les découvrir au
            moment d'un retrait ou d'une succession. Nous les prenons un par un, avec la façon de
            limiter chacun.
          </p>
          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#plafond">Des versements plafonnés</a></li>
              <li><a href="#cinq-ans">Avant 5 ans, un retrait clôture le plan</a></li>
              <li><a href="#univers">Un choix de placements limité</a></li>
              <li><a href="#deces">Au décès, le plan est clôturé</a></li>
              <li><a href="#frais">Des frais variables selon l'établissement</a></li>
              <li><a href="#discipline">Un plan qui demande de la discipline</a></li>
              <li><a href="#tableau">Les six inconvénients en un tableau</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Pourquoi le PEA garde son intérêt</a></li>
            </ol>
          </div>

          <h2 id="plafond">Des versements plafonnés</h2>
          <p>
            Le PEA est plafonné à 150 000 € de versements par personne (plafond légal en vigueur en{" "}
            {HYPOTHESES_MAJ}). Un couple peut donc verser jusqu'à 300 000 € en ouvrant chacun son
            propre plan. Seul l'argent que vous versez est compté : les gains accumulés dans le PEA peuvent
            dépasser ce montant sans aucune limite. Un plan ouvert tôt et alimenté jusqu'au plafond
            peut donc valoir, des années plus tard, largement plus que 150 000 €, si les supports
            détenus ont progressé, ce que rien ne garantit. Les épargnants qui souhaitent aller plus loin peuvent ouvrir en
            complément un PEA-PME, dédié aux petites et moyennes entreprises ; ses versements
            s'ajoutent à ceux du PEA classique, dans la limite d'un total cumulé de 225 000 € par
            personne pour les deux plans (règle en vigueur en {HYPOTHESES_MAJ}).
          </p>

          <h2 id="cinq-ans">Avant 5 ans, un retrait clôture le plan</h2>
          <p>
            Retirer de l'argent avant les {FISCALITE.peaExonerationIRApres} ans du plan entraîne, sauf exceptions légales (licenciement, invalidité ou mise à la
            retraite anticipée du titulaire, notamment), la clôture du PEA. Les gains retirés sont alors imposés comme ceux d'un compte-titres ordinaire (prélèvement forfaitaire
            unique de {FISCALITE.pfuIR} % au titre de l'impôt sur le revenu, hors prélèvements sociaux), et
            l'avantage fiscal attaché à l'ancienneté est perdu. Pour vous en prémunir, « prenez date » le plus tôt possible : ouvrez le plan dès que
            vous le pouvez, même avec un versement modeste. Le délai
            de {FISCALITE.peaExonerationIRApres} ans court alors pendant que vous n'avez pas besoin
            de l'argent. Une fois ce cap franchi, les retraits n'entraînent plus la fermeture du plan.
          </p>

          <h2 id="univers">Un choix de placements limité</h2>
          <p>
            Le PEA n'accueille que des actions européennes et des fonds éligibles à ce cadre. On n'y trouve
            ni fonds en euros, ni obligations pour la partie prudente, ni support à capital garanti :
            tout l'argent investi est exposé aux actions. Dans une assurance-vie, vous pouvez mettre
            une partie de l'épargne à l'abri quand un besoin approche. Dans un PEA, soit l'argent reste
            investi en actions, soit il en sort.
          </p>
          <p>
            Un PEA peut donc beaucoup baisser. Les grands indices actions européens et mondiaux ont déjà
            perdu, à plusieurs reprises, plusieurs dizaines de pourcents de leur valeur avant de se
            redresser sur la durée. Les rendements moyens de long terme observés pour les supports
            actions ({pct(RENDEMENTS.ucActionsLongTerme.min)} à {pct(RENDEMENTS.ucActionsLongTerme.max)}{" "}
            par an sur {RENDEMENTS.ucActionsLongTerme.periode}) ne s'obtiennent qu'en restant investi pendant ces épisodes, et rien ne dit qu'ils se
            reproduiront. Si votre horizon est court, ou si vous devez financer une dépense à une date
            précise, vous risquez de devoir vendre au mauvais moment. Dans ce cas, le PEA n'est pas le
            bon placement.
          </p>
          <p>
            Les indices mondiaux ou américains (type S&amp;P 500 ou MSCI World) ne sont pas directement éligibles au PEA,
            faute d'être composés d'actions européennes. Ils n'y sont accessibles qu'au travers
            d'ETF à réplication synthétique, des fonds cotés qui cherchent à reproduire la performance d'un
            indice sans en détenir les titres. Le fonds détient un panier d'actions européennes, ce qui
            respecte la règle d'éligibilité du PEA, et échange sa performance contre celle de l'indice
            visé, par un contrat conclu avec une contrepartie financière. Le mécanisme fonctionne, avec
            deux réserves. Il expose à un risque de contrepartie : tout dépend de la solidité de
            l'établissement avec lequel le contrat est conclu. Et il repose sur une tolérance
            réglementaire que les textes encadrant le PEA n'ont pas conçue à l'origine pour cet usage.
            Mieux vaut le savoir avant de placer tout son plan sur ce type de support.
          </p>

          <h2 id="deces">Au décès, le plan est clôturé</h2>
          <p>
            C'est la limite la plus lourde du PEA, et la moins connue. Au décès du titulaire, le plan est
            automatiquement clôturé : il ne peut ni continuer, ni passer au nom d'un héritier. Les
            prélèvements sociaux restent exigibles sur l'ensemble des plus-values
            accumulées depuis l'origine du plan, au taux applicable au PEA, soit{" "}
            {pct(FISCALITE.prelevementsSociaux.pea)} depuis la hausse introduite par la LFSS 2026
            (barème en vigueur en {HYPOTHESES_MAJ}). Les titres qu'il contenait rejoignent ensuite le
            compte-titres ordinaire du défunt et entrent dans la masse successorale au même titre que
            n'importe quel autre actif. Ils ne bénéficient d'aucun abattement particulier, à la différence
            de l'assurance-vie ou du PER assurantiel.
          </p>
          <p>
            Mieux vaut donc dépenser son PEA de son vivant et compter sur d'autres contrats pour
            transmettre. Cela joue sur l'ordre dans lequel vous puiserez dans vos placements à la
            retraite. Le comparatif{" "}
            <a href="/guide/pea-ou-per-pour-la-retraite">PEA ou PER pour la retraite</a> revient sur cette différence.
          </p>

          <h2 id="frais">Des frais variables selon l'établissement</h2>
          <p>
            Les frais de tenue de compte, de courtage et d'arbitrage d'un PEA ne sont pas fixés par
            la loi : ils dépendent de l'établissement choisi. Les écarts d'un acteur à l'autre peuvent
            peser significativement sur la performance nette, surtout cumulés sur les dix ou vingt ans
            que dure une épargne retraite. Le PEA lui-même ne coûte rien de plus qu'un autre support ;
            tout dépend de l'endroit où vous l'ouvrez. Notre guide{" "}
            <a href="/guide/pea-banque-ou-courtier">PEA banque ou courtier</a> détaille ces écarts et
            les critères à comparer avant d'ouvrir un plan.
          </p>

          <h2 id="discipline">Un plan qui demande de la discipline</h2>
          <p>
            Le PEA offre un cadre fiscal, et vous laisse le soin de choisir les placements. L'avantage
            obtenu après {FISCALITE.peaExonerationIRApres} ans ne corrige ni une épargne mal
            diversifiée, ni une vente au pire moment pendant une baisse de marché. Un plan rempli de
            quelques lignes concentrées, ou vidé dans la panique pendant une correction, donnera un
            résultat décevant, même peu imposé. Diversifiez les supports, gardez vos positions quand le
            marché recule, et ne cherchez pas à deviner le point d'entrée idéal. Si vous savez que vous
            aurez du mal à le faire, mettez moins d'argent dans le PEA et davantage sur des supports
            moins exposés.
          </p>

          <h2 id="tableau">Les six inconvénients en un tableau</h2>
          <p>
            Pour chaque limite, ce qu'elle change pour vous et ce que vous pouvez faire.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Inconvénient</th>
                  <th>Impact</th>
                  <th>Parade</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Plafond de versements strict</td>
                  <td>150 000 € par personne, au-delà impossible de continuer à verser sur ce PEA</td>
                  <td>Ouvrir un PEA-PME en complément (plafond cumulé de 225 000 €), ou un PEA au nom du conjoint</td>
                </tr>
                <tr>
                  <td>Clôture en cas de retrait avant {FISCALITE.peaExonerationIRApres} ans</td>
                  <td>Clôture du plan et gains imposés au régime du compte-titres, sauf exceptions légales</td>
                  <td>« Prendre date » tôt : ouvrir le plan dès que possible, même avec un petit versement</td>
                </tr>
                <tr>
                  <td>Univers d'investissement restreint</td>
                  <td>Exposition aux seules actions européennes, aucune poche sécurisée possible</td>
                  <td>Compléter avec une assurance-vie ou un PER pour la partie prudente de l'épargne</td>
                </tr>
                <tr>
                  <td>Clôture automatique au décès</td>
                  <td>Le plan ne se transmet pas ; les titres rejoignent la succession sans abattement propre</td>
                  <td>Prévoir une assurance-vie ou un PER pour ce que l'on veut transmettre</td>
                </tr>
                <tr>
                  <td>Frais variables selon l'établissement</td>
                  <td>Écarts significatifs sur la performance nette, cumulés sur dix ou vingt ans</td>
                  <td>Comparer les grilles tarifaires avant l'ouverture (voir notre guide banque ou courtier)</td>
                </tr>
                <tr>
                  <td>Discipline de gestion exigeante</td>
                  <td>Une allocation mal diversifiée ou des retraits paniques en baisse annulent l'avantage fiscal</td>
                  <td>Diversifier les supports, tenir sa position en phase de baisse, être accompagné en cas de doute</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Puis-je éviter la clôture du PEA au décès du titulaire ?</h3>
          <p>
            Non. La clôture au décès est une règle légale, sur laquelle aucun contrat ne peut revenir. Vous
            pouvez en revanche vous y préparer, par exemple en gardant à côté du PEA une assurance-vie
            ou un PER, dont le traitement successoral est plus favorable. La transmission ne repose
            alors pas sur le PEA.
          </p>
          <h3>Le PEA-PME présente-t-il les mêmes inconvénients que le PEA classique ?</h3>
          <p>
            Oui, presque tous : même contrainte de durée de {FISCALITE.peaExonerationIRApres}{" "}
            ans avant retrait sans clôture, même sort au décès, même exposition aux seules actions
            (ici des petites et moyennes entreprises européennes, par nature plus volatiles que les
            grandes capitalisations). Ses versements peuvent s'ajouter à ceux du PEA classique,
            dans la limite d'un plafond cumulé de 225 000 € pour les deux plans. Toutes les autres limites
            décrites ici s'appliquent à lui aussi.
          </p>
          <h3>Que deviennent les titres d'un PEA après la clôture au décès ?</h3>
          <p>
            Ils rejoignent le compte-titres ordinaire du défunt et entrent dans la masse successorale
            au même titre que n'importe quel autre actif financier, sans abattement particulier. Les
            héritiers reçoivent des titres en compte-titres ordinaire. Ils ne peuvent pas reprendre le
            PEA ni continuer à profiter de son régime.
          </p>
          <h3>Un retrait après {FISCALITE.peaExonerationIRApres} ans a-t-il des conséquences sur le plan ?</h3>
          <p>
            Non : une fois ce cap franchi, les retraits, partiels ou totaux, n'entraînent plus la
            fermeture du plan et ne sont plus soumis à l'impôt sur le revenu sur la part de gains
            retirée. Seuls les prélèvements sociaux restent dus. Passé ce délai, vous disposez donc de
            l'argent quand vous voulez.
          </p>
          <h3>Le plafond de versements inclut-il les gains accumulés ?</h3>
          <p>
            Non : le plafond de 150 000 € porte uniquement sur les sommes versées. Un PEA alimenté jusqu'au
            plafond peut valoir bien davantage des années plus tard, si les supports détenus ont pris de
            la valeur, ce qui n'est jamais garanti.
          </p>
          <h3>Faut-il renoncer au PEA à cause de ces inconvénients ?</h3>
          <p>
            Pas dans le cas général. Pour la plupart des épargnants, le PEA reste le moyen le plus efficace
            de se constituer des revenus de retraite à dépenser de son vivant. Complétez-le par une
            assurance-vie ou un PER pour ce qu'il ne fait pas, à commencer par la transmission.
          </p>
          <h3>Le risque de perte en capital du PEA est-il différent de celui d'un compte-titres ordinaire ?</h3>
          <p>
            Non, le risque de marché est identique à exposition égale : le PEA ne protège pas le capital.
            Il se distingue d'un compte-titres ordinaire par sa fiscalité et par les titres qu'il
            accepte. Le niveau de risque, lui, vient des placements que vous y mettez.
          </p>

          <h2 id="synthese">Pourquoi le PEA garde son intérêt</h2>
          <p>
            Malgré ces six limites, le PEA reste à nos yeux, dans le cas général, le placement le plus
            efficace pour se constituer des revenus de retraite que l'on dépensera soi-même. Après{" "}
            {FISCALITE.peaExonerationIRApres} ans, les gains retirés sont exonérés d'impôt sur le
            revenu, et vous retirez ce que vous voulez, quand vous voulez, sans fermer le plan. Ouvert
            tôt, alimenté avec régularité et laissé tranquille pendant la vie active, il devient à la
            retraite un complément de revenu particulièrement souple. Il convient moins bien si vous
            aurez besoin de l'argent dans moins de {FISCALITE.peaExonerationIRApres} ans, si une forte
            baisse vous ferait tout vendre, ou si vous cherchez d'abord à transmettre. Notre page{" "}
            <a href="/strategies/pea-retraite">le PEA comme outil retraite</a> explique comment s'en servir, et le comparatif{" "}
            <a href="/guide/meilleure-enveloppe-retraite">quelle est la meilleure enveloppe pour la
            retraite ?</a> replace le PEA dans l'ensemble des solutions disponibles.
          </p>
          <p>
            Pour situer le PEA dans une épargne de{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a>, vous pouvez
            estimer l'écart entre votre future pension et vos besoins avec le{" "}
            <a href="/simulateur-retraite">simulateur retraite</a>, puis faire le point sur votre
            situation avec le <a href="/bilan-retraite">bilan retraite</a>. Selon votre statut,
            consultez aussi nos espaces <a href="/salaries">salariés</a>,{" "}
            <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé : chaque situation doit faire l'objet d'une étude individuelle. Les
              montants, plafonds et taux cités sont les barèmes en vigueur en {HYPOTHESES_MAJ},
              susceptibles d'évoluer à chaque loi de finances ; les éléments de marché mentionnés
              sont des constats passés datés, et les performances passées ne préjugent pas des
              performances futures.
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
