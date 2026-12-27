import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { CONSEIL, HYPOTHESES_MAJ, euros, pct } from "../components/hypotheses.js";

export default function GuideCoutConseiller() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide</span>
          <h1>Combien coûte un conseiller en gestion de patrimoine ?</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> un conseiller en gestion de patrimoine se rémunère
              par rétrocessions (une part des frais du produit souscrit, de l'ordre de{" "}
              {pct(CONSEIL.retrocessionAnnuelleTypique.min)} à{" "}
              {pct(CONSEIL.retrocessionAnnuelleTypique.max)} par an sur l'encours), par
              honoraires (souvent de {euros(CONSEIL.honorairesBilanPatrimonial.min)} à{" "}
              {euros(CONSEIL.honorairesBilanPatrimonial.max)} pour un bilan patrimonial), ou par
              un mélange des deux (données {HYPOTHESES_MAJ}, à vérifier auprès de chaque cabinet). Aucun
              modèle n'est en soi plus vertueux. Méfiez-vous surtout d'un conseiller qui ne répond pas
              clairement à la question « combien touchez-vous exactement ? ».
            </p>
          </div>

          <p>
            La question est légitime, et elle reçoit rarement une réponse claire, parce que la profession
            préfère éviter le sujet. Trois modèles coexistent. Chacun a ses propres conflits
            d'intérêts, y compris celui qui semble le plus vertueux sur le papier. Nous les décrivons
            tous les trois, défauts compris.
          </p>
          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#modeles">Les trois modèles de rémunération</a></li>
              <li><a href="#retrocessions">Les rétrocessions, comprises dans les frais du produit</a></li>
              <li><a href="#honoraires">Les honoraires, facturés directement</a></li>
              <li><a href="#mixte">Le modèle mixte</a></li>
              <li><a href="#comparatif">Le comparatif des trois modèles</a></li>
              <li><a href="#bancaire">Le conseiller bancaire n'est pas un CGP</a></li>
              <li><a href="#valeur">Ce que vaut un bon conseil</a></li>
              <li><a href="#questions">Les 5 questions à poser avant de signer</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre avis</a></li>
            </ol>
          </div>

          <h2 id="modeles">Les trois modèles de rémunération</h2>
          <p>
            Un conseiller en gestion de patrimoine (CGP) ne travaille jamais gratuitement. Reste à savoir
            comment vous le payez. Trois modèles se rencontrent sur le marché français : les
            rétrocessions, les honoraires, et un mélange des deux, parfois au sein d'un même cabinet.
            Aucun n'est en soi vertueux ou condamnable, mais le conflit d'intérêts ne se loge pas au
            même endroit. Il faut comprendre où il se trouve pour poser les bonnes questions, que nous
            listons plus bas.
          </p>

          <h2 id="retrocessions">Les rétrocessions, comprises dans les frais du produit</h2>
          <p>
            Une rétrocession, c'est la part des frais d'un produit financier (assurance-vie, PER, fonds,
            produit structuré) que son fournisseur (assureur, société de gestion, promoteur) reverse
            au conseiller qui l'a fait souscrire. Le client ne reçoit aucune facture séparée : les
            frais sont déjà dans le contrat, et une partie repart vers le conseiller. C'est le modèle
            le plus répandu en France, et il explique une phrase qu'on entend souvent : « mon
            conseiller ne me coûte rien ». Elle est fausse, puisque le client paie à travers les frais
            du produit. Sur une assurance-vie ou un PER, cette rétrocession
            annuelle se situe en ordre de grandeur entre{" "}
            {pct(CONSEIL.retrocessionAnnuelleTypique.min)} et{" "}
            {pct(CONSEIL.retrocessionAnnuelleTypique.max)} de l'encours géré par an ({CONSEIL.source}).
            Ce taux s'ajoute aux autres frais du contrat, détaillés dans notre guide{" "}
            <a href="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</a>,
            il ne s'y substitue pas.
          </p>
          <p>
            Le conflit d'intérêts est évident : un conseiller rémunéré par rétrocessions peut être tenté
            de privilégier les produits qui le rémunèrent le mieux, plutôt que ceux qui servent le
            mieux l'intérêt du client. Deux choses permettent de le surveiller. Le conseiller peut dire
            ce qu'il touche exactement (la question figure dans la liste plus bas). Et la
            réglementation impose une information sur les frais, avec le document d'informations clés,
            ou DIC, remis avant toute souscription, qui doit permettre au client de les identifier.
          </p>

          <h2 id="honoraires">Les honoraires, facturés directement</h2>
          <p>
            Le second modèle facture le conseil directement, au forfait ou au temps passé,
            indépendamment des produits souscrits ensuite. Il est plus lisible, car la facture est
            explicite et ne se déduit pas des frais d'un contrat. Un conseiller
            rémunéré exclusivement en conseiller en investissements financiers (CIF — statut
            réglementé qui encadre l'activité de conseil sur les produits financiers) au forfait
            d'honoraires n'a, en théorie, aucun intérêt direct à recommander un produit plutôt
            qu'un autre. En ordre de grandeur, un bilan patrimonial facturé à l'acte se situe
            entre {euros(CONSEIL.honorairesBilanPatrimonial.min)} et{" "}
            {euros(CONSEIL.honorairesBilanPatrimonial.max)} selon la complexité du dossier et le
            cabinet ({CONSEIL.source}). Un suivi annuel, quand il est facturé séparément, se paie au
            forfait ou en pourcentage de l'encours, selon les règles de chaque structure.
          </p>
          <p>
            On entend souvent que les honoraires garantissent l'indépendance. Ils n'éliminent pourtant
            pas les conflits d'intérêts, ils en changent la nature. Un conseiller facturé au temps
            passé peut être tenté d'allonger le nombre de rendez-vous ou la complexité perçue d'un
            dossier. Un forfait fixe peut, à l'inverse, inciter à consacrer moins de temps au client
            une fois le forfait encaissé. C'est vrai pour un conseiller en gestion de patrimoine comme
            pour n'importe quelle profession fondée sur le conseil.
          </p>

          <h2 id="mixte">Le modèle mixte</h2>
          <p>
            De nombreux cabinets combinent les deux : des honoraires sur certaines missions (bilan
            patrimonial, organisation d'une transmission) et des rétrocessions sur les produits mis en
            place ensuite. Cette organisation est courante et n'a rien de suspect en elle-même, à condition que vous
            sachiez ce que vous payez d'un côté et de l'autre.
          </p>
          <p>
            Quel que soit son mode de facturation, un conseiller doit pouvoir répondre avec précision à
            une question simple : combien touchez-vous si je souscris ce contrat ? S'il élude, hésite
            ou reste vague, c'est ce silence qui pose problème, plus que le modèle qu'il pratique. La
            réglementation impose cette information : le document d'informations clés de chaque produit
            détaille les frais prélevés, et le conseiller doit pouvoir préciser, en complément, ce qui
            lui en revient.
          </p>

          <h2 id="comparatif">Le comparatif des trois modèles</h2>
          <p>
            Un tableau à garder sous les yeux avant un premier rendez-vous. Aucune colonne n'est « la
            bonne » dans l'absolu : regardez surtout la dernière, qui dit quoi demander.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Modèle</th>
                  <th>Comment ça marche</th>
                  <th>Ordre de grandeur</th>
                  <th>Conflit d'intérêt typique</th>
                  <th>Ce qu'il faut demander</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Rétrocessions</td>
                  <td>
                    Une part des frais du produit souscrit (assurance-vie, PER, fonds) est
                    reversée au conseiller par l'assureur ou la société de gestion
                  </td>
                  <td>
                    De l'ordre de {pct(CONSEIL.retrocessionAnnuelleTypique.min)} à{" "}
                    {pct(CONSEIL.retrocessionAnnuelleTypique.max)} de l'encours par an
                  </td>
                  <td>Tentation de privilégier les produits les mieux rémunérés plutôt que les plus adaptés</td>
                  <td>Le détail des rétrocessions perçues sur le contrat proposé (visible dans le DIC)</td>
                </tr>
                <tr>
                  <td>Honoraires</td>
                  <td>Le conseil est facturé directement, au forfait ou au temps passé, indépendamment des produits souscrits</td>
                  <td>
                    De l'ordre de {euros(CONSEIL.honorairesBilanPatrimonial.min)} à{" "}
                    {euros(CONSEIL.honorairesBilanPatrimonial.max)} pour un bilan patrimonial
                  </td>
                  <td>Tentation d'allonger le temps facturé, ou à l'inverse de minimiser le suivi une fois le forfait encaissé</td>
                  <td>Le périmètre exact couvert par le forfait, et ce qui est facturé en plus</td>
                </tr>
                <tr>
                  <td>Modèle mixte</td>
                  <td>Honoraires sur certaines missions (bilan, ingénierie) combinés à des rétrocessions sur les produits mis en place ensuite</td>
                  <td>Combinaison des deux fourchettes ci-dessus, dans des proportions propres à chaque cabinet</td>
                  <td>Les deux conflits précédents peuvent coexister si la répartition n'est pas explicite</td>
                  <td>La part exacte d'honoraires et de rétrocessions sur votre dossier précis</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ces montants sont des repères de marché ({CONSEIL.source}). Demandez toujours une confirmation
            écrite au cabinet que vous consultez.
          </p>

          <h2 id="bancaire">Le conseiller bancaire n'est pas un CGP</h2>
          <p>
            Le conseiller de votre agence bancaire n'est pas un conseiller en gestion de patrimoine
            indépendant. C'est un salarié de son établissement, souvent soumis à des objectifs
            commerciaux définis par sa direction, et il ne peut distribuer que les contrats
            d'assurance-vie, les fonds et les PER proposés par sa banque ou son groupe. Cela ne dit rien
            de sa compétence, mais son choix de produits est plus étroit que celui d'un cabinet ayant
            accès à plusieurs partenaires.
          </p>
          <p>
            Quelqu'un qui ne peut proposer qu'une gamme fermée ne peut pas la comparer à ce qui existe
            ailleurs. Le produit n'est pas forcément inadapté pour autant. Posez-lui les mêmes
            questions sur sa rémunération et sur son choix de produits qu'à n'importe quel conseiller,
            bancaire ou indépendant.
          </p>

          <h2 id="valeur">Ce que vaut un bon conseil</h2>
          <p>
            On entend aussi le discours inverse : tout conseil payant serait une mauvaise affaire à côté
            d'une épargne gérée seul. Nous ne sommes pas d'accord. Les frais d'un accompagnement se
            jugent face à ce qu'il vous fait gagner, ou éviter de perdre, une fois ces frais déduits. Un
            conseil bon marché qui ne change rien à votre situation reste une dépense inutile.
          </p>
          <p>
            Un conseiller peut être utile sur trois points. Le premier est la gestion du risque : limiter
            les pertes dans les phases difficiles compte autant que profiter des phases favorables. Le
            deuxième est la tenue dans les baisses de marché. Un investisseur seul qui cède à la panique
            et vend au plus bas peut détruire, en une décision, davantage de valeur que dix années
            d'honoraires cumulés. Le troisième est l'organisation du patrimoine : choisir les bons
            contrats, rédiger une clause bénéficiaire d'assurance-vie adaptée à la famille, anticiper
            une transmission. Ces décisions s'improvisent mal et engagent plusieurs décennies. Un
            conseiller vaut son prix quand ce qu'il apporte dépasse ce qu'il facture, et cela se vérifie
            dossier par dossier.
          </p>
          <div className="note">
            <p>
              Tous les frais ne se valent pas pour autant. Un cabinet incapable d'expliquer sa
              rémunération, ou dont le conseil se limite à la vente d'un produit sans stratégie
              globale derrière, ne mérite pas les siens.
            </p>
          </div>

          <h2 id="questions">Les 5 questions à poser avant de signer</h2>
          <p>
            Ces questions font partie des obligations réglementaires d'information de tout conseiller. Un
            professionnel sérieux s'attend à ce qu'on les lui pose.
          </p>
          <ol>
            <li>
              <strong>Comment êtes-vous rémunéré, exactement ?</strong> Par rétrocessions, par
              honoraires, ou par un mélange des deux, et dans quelles proportions sur votre dossier précis.
            </li>
            <li>
              <strong>Les rétrocessions sont-elles incluses, et sur quels produits ?</strong> Si
              oui, à combien s'élèvent-elles sur le contrat qui vous est proposé ? L'information figure dans
              le document d'informations clés du produit.
            </li>
            <li>
              <strong>Êtes-vous indépendant au sens réglementaire, ou non ?</strong> Le statut de
              CIF, le nombre de partenaires avec lesquels le cabinet travaille et l'éventuelle
              appartenance à un réseau bancaire ou assurantiel conditionnent l'étendue réelle des
              produits pouvant vous être proposés.
            </li>
            <li>
              <strong>Qu'est-ce qui est précisément compris dans vos honoraires ?</strong> Un
              bilan patrimonial ponctuel, un suivi annuel, un accompagnement illimité : le contenu varie
              fortement d'un cabinet à l'autre et doit être écrit noir sur blanc.
            </li>
            <li>
              <strong>Quel suivi assurez-vous une fois le contrat signé ?</strong> Fréquence des
              points de situation, réactivité si votre vie change ou si les marchés baissent, et ce qui est
              inclus ou facturé en plus.
            </li>
          </ol>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Un conseiller rémunéré par rétrocessions coûte-t-il plus cher qu'un conseiller à honoraires ?</h3>
          <p>
            Pas nécessairement : dans le modèle par rétrocessions, le coût est intégré aux frais
            du produit plutôt que facturé à part, ce qui rend la comparaison directe difficile.
            Pour comparer, demandez le montant exact des rétrocessions perçues sur le contrat proposé et
            mettez-le en face d'un devis d'honoraires équivalent.
          </p>
          <h3>Le conseil est-il gratuit si mon conseiller ne me facture rien directement ?</h3>
          <p>
            Non. Si aucune facture ne vous est adressée, c'est presque toujours parce que le
            conseiller est rémunéré par rétrocessions, prélevées sur les frais du produit que
            vous payez indirectement. Le coût existe, il est moins visible.
          </p>
          <h3>Peut-on négocier les honoraires d'un bilan patrimonial ?</h3>
          <p>
            Cela dépend des cabinets : certains pratiquent un tarif fixe, d'autres ajustent selon
            la complexité du dossier ou la relation dans la durée. Rien n'empêche de demander un
            devis détaillé avant de s'engager, comme pour toute prestation de conseil.
          </p>
          <h3>Un CIF peut-il être rémunéré par rétrocessions ?</h3>
          <p>
            Oui, le statut de conseiller en investissements financiers (CIF) n'impose pas un
            modèle de rémunération unique : un CIF peut percevoir des rétrocessions, des
            honoraires, ou combiner les deux, sous réserve de respecter ses obligations
            d'information et d'agir dans l'intérêt du client.
          </p>
          <h3>Comment vérifier ce qu'un conseiller touche réellement sur mon contrat ?</h3>
          <p>
            Le document d'informations clés (DIC) remis avant toute souscription détaille les
            frais du produit, dont une partie peut revenir au distributeur. Le conseiller doit
            par ailleurs pouvoir préciser, sur demande, le montant ou le taux qui lui revient
            personnellement sur le contrat proposé.
          </p>
          <h3>Faut-il se méfier d'un conseiller qui refuse de détailler sa rémunération ?</h3>
          <p>
            Oui. Quel que soit le modèle, un professionnel sérieux explique comment il est payé. Une
            réponse évasive est un signal d'alerte plus fiable que le modèle de rémunération lui-même.
          </p>

          <h2 id="synthese">Notre avis</h2>
          <p>
            Ne choisissez pas, et n'écartez pas, un conseiller sur son seul mode de rémunération. Écartez
            en revanche celui qui ne répond pas clairement à ces cinq questions. Ces mêmes questions, nous vous invitons à nous les poser
            directement : c'est précisément l'objet d'un premier échange, sans engagement, où nous
            détaillons notre mode de fonctionnement avant toute recommandation.
          </p>
          <p>
            Sur les frais des contrats eux-mêmes, nos guides détaillent{" "}
            <a href="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</a>{" "}
            poste par poste, expliquent{" "}
            <a href="/guide/pourquoi-votre-assurance-vie-rapporte-peu">pourquoi une assurance-vie
            peut rapporter peu</a>, et vous aident à identifier{" "}
            <a href="/guide/quel-est-le-meilleur-per">quel est le meilleur PER</a> selon votre profil.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé : chaque situation doit faire l'objet d'une étude individuelle. Les
              obligations d'information mentionnées (document d'informations clés, statut de CIF)
              sont des cadres réglementaires génériques ; les conditions précises d'un contrat ou
              d'un mandat de conseil doivent toujours être vérifiées auprès du professionnel
              concerné avant toute décision.
            </p>
          </div>
          <p>
            À lire aussi : le <a href="/retraite-par-capitalisation">panorama de la retraite par capitalisation</a>, le <a href="/simulateur-retraite">simulateur de retraite</a> pour faire le calcul avec vos propres hypothèses, et les espaces dédiés aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner
        title="Posez-nous ces cinq questions, sans engagement."
        button="Bilan retraite gratuit (15 min)"
        to="/bilan-retraite"
      />
    </>
  );
}
