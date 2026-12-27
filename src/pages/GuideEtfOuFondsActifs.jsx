import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FRAIS_TYPES, HYPOTHESES_MAJ, pct } from "../components/hypotheses.js";

export default function GuideEtfOuFondsActifs() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Comparatif</span>
          <h1>ETF ou fonds de gestion active : lequel choisir pour sa retraite ?</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            Sur les réseaux sociaux, les uns jurent que la gestion active est morte et que seuls
            les ETF valent la peine (ce sont des fonds cotés qui répliquent un indice boursier sans
            chercher à le battre). Les autres défendent tous les fonds actifs en passant vite sur
            leurs frais et leurs échecs. Nous ne suivons ni les uns ni les autres. Il existe de bons
            et de mauvais ETF, de bons fonds actifs, et des fonds actifs qui ne justifient pas leur
            prix.
          </p>
          <p>
            Si vous préparez votre <a href="/retraite-par-capitalisation">retraite par
            capitalisation</a> avec un PER, une assurance-vie ou un PEA, vous devrez choisir les
            fonds à mettre dedans. Nous comparons ici les deux familles sur les frais, la
            diversification, le comportement en cas de baisse et la lisibilité. Dans les deux cas,
            un support actions comporte un risque de perte en capital.
          </p>
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> pour la plupart des épargnants, l'ETF à bas coût est
              difficile à battre sur la partie principale d'un portefeuille actions destiné à la
              retraite. Un fonds actif facture ses frais plus élevés chaque année, qu'il fasse
              mieux que l'indice ou non. La gestion active garde de l'intérêt pour une partie de
              l'épargne, les obligations notamment, ou à travers quelques rares fonds qui
              s'écartent franchement de leur indice. Les deux peuvent cohabiter dans un même
              contrat.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#definitions">ETF et gestion active : fonctionnement et frais</a></li>
              <li><a href="#chiffre-choc">Les gérants actifs battent-ils leur indice ?</a></li>
              <li><a href="#limites-etf">Les limites des ETF</a></li>
              <li><a href="#gestion-active">Quand un fonds actif se défend</a></li>
              <li><a href="#comment-choisir">Que choisir pour votre portefeuille ?</a></li>
              <li><a href="#tableau">Tableau comparatif</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
            </ol>
          </div>

          <h2 id="definitions">ETF et gestion active : fonctionnement et frais</h2>
          <p>
            Un ETF (exchange-traded fund, ou fonds coté) réplique un indice (un panier prédéfini
            de titres censé représenter un marché, comme le CAC 40 ou le MSCI World). Il achète
            les mêmes valeurs, dans les mêmes proportions, sans en écarter aucune. Personne n'a à
            choisir les titres, et cela se voit dans le prix : les frais courants des grands ETF
            actions sont de l'ordre de {pct(FRAIS_TYPES.etf.fraisCourants.min)} à{" "}
            {pct(FRAIS_TYPES.etf.fraisCourants.max)} par an ({HYPOTHESES_MAJ}). Le chiffre exact
            de chaque fonds figure dans son document d'informations clés.
          </p>
          <p>
            Dans un fonds de gestion active, une équipe retient les titres qu'elle juge les plus
            prometteurs et en écarte d'autres, dans l'espoir de faire mieux que l'indice de
            référence après ses propres frais. Ce travail se paie : les frais courants des fonds
            actions de gestion active distribués en France vont le plus souvent de{" "}
            {pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.min)} à{" "}
            {pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.max)} par an ({HYPOTHESES_MAJ}).
            Un fonds actif part donc avec un handicap. Il doit faire nettement mieux que l'indice
            avant frais pour simplement arriver au même résultat qu'un ETF. Ces frais sont prélevés
            à l'intérieur du fonds, sur sa valeur : vous ne les verrez pas passer sur votre compte,
            et il faut aller les chercher dans la documentation.
          </p>

          <h2 id="chiffre-choc">Les gérants actifs battent-ils leur indice ?</h2>
          <p>
            En majorité, non. Sur longue période, la plupart des gérants actifs font moins bien que
            leur indice de référence, une fois leurs frais déduits. Ce constat vient des études{" "}
            <a href="https://www.spglobal.com/spdji/en/research-insights/spiva/" target="_blank" rel="noopener noreferrer">
              SPIVA (S&amp;P Indices Versus Active, publiées par S&amp;P Dow Jones Indices)
            </a>
            , qui font référence sur le sujet, et il se retrouve d'une édition à l'autre depuis
            qu'elles existent. <strong>Le pourcentage exact varie selon la zone géographique, la
            classe d'actifs, l'horizon et le millésime du rapport</strong> : pour le connaître,
            ouvrez l'édition SPIVA la plus récente.
          </p>
          <p>
            Ce chiffre se lit avec trois réserves. La première tient à la méthode : ces études
            opposent souvent des fonds actifs mesurés nets de frais à des indices bruts, qui ne
            supportent aucun coût de gestion, de transaction ni de distribution. Cela gonfle le
            nombre de fonds classés perdants. La deuxième joue dans l'autre sens. Les fonds qui
            ferment ou fusionnent en cours d'étude, souvent parce qu'ils ont mal performé, sortent
            de l'échantillon final et n'apparaissent plus comme des échecs, ce qui embellit le bilan
            des survivants.
          </p>
          <p>
            La troisième concerne ce que l'on range sous le nom de gestion active. Certains fonds
            répliquent leur indice de très près tout en facturant le tarif d'une vraie sélection de
            titres : c'est le « closet indexing ». L'épargnant paie les frais d'un fonds actif et
            obtient la performance de l'indice moins ces frais. Cette catégorie est celle qui pèse
            le plus lourd dans les statistiques défavorables à la gestion active.
          </p>
          <p>
            Pour nous, le constat général tient : en moyenne, battre son indice net de frais est
            difficile. Mais une moyenne où se mêlent sélection de titres et closet indexing ne dit
            rien des fonds qui s'écartent nettement de leur indice. Elle porte aussi sur des données
            passées, et les performances passées ne préjugent pas des performances futures.
          </p>
          <h2 id="limites-etf">Les limites des ETF</h2>
          <p>
            Un ETF achète tout l'indice, les entreprises en forte croissance comme celles en
            déclin, dans les proportions prévues. Vous êtes donc souvent moins diversifié que le nom
            du fonds ne le laisse croire. Les grands indices actions mondiaux sont aujourd'hui
            concentrés à plus de 60 % sur les États-Unis (estimation, {HYPOTHESES_MAJ} ; la part
            exacte varie selon l'indice et figure sur la fiche publiée par son fournisseur). Avec un
            seul ETF « Monde », vous misez donc surtout sur l'économie américaine. Ce n'est pas
            forcément une erreur, à condition de le savoir avant d'acheter.
          </p>
          <p>
            Un ETF ne protège pas non plus des baisses de marché. Il suit l'indice dans les deux
            sens et ne peut ni réduire l'exposition ni sécuriser des gains. Un gérant actif, en
            théorie, le peut : il lui est possible de vendre une partie de ses titres, ou d'écarter
            un secteur qui l'inquiète. Encore faut-il qu'il le fasse au bon moment, et rien ne le
            garantit.
          </p>
          <p>
            Enfin, un ETF ne décide de rien à votre place. C'est à vous, ou à votre conseiller, de
            choisir l'indice, la part qu'il occupera dans le portefeuille, le rythme des versements
            et le moment de vendre. Gérer « passivement » demande donc quelques décisions au départ,
            puis la discipline de s'y tenir quand les marchés baissent.
          </p>

          <h2 id="gestion-active">Quand un fonds actif se défend</h2>
          <p>
            On cite le plus souvent les obligations, ces titres de dette émis par des États ou des
            entreprises. Leur marché est moins uniforme que les grands indices actions, et le choix
            des émetteurs, des échéances et des niveaux de risque de crédit peut y faire une
            différence plus marquée.
          </p>
          <p>
            Il existe aussi, en actions notamment, des fonds dits de conviction. Leurs équipes
            s'écartent nettement de l'indice de référence, font des choix tranchés et publient un
            historique cohérent avec le risque pris. Ils sont rares et souvent plus chers que la
            moyenne. Prenez pour les choisir autant de soin qu'ils disent en mettre à choisir leurs
            titres : un historique flatteur sur quelques années ne garantit rien pour la décennie
            suivante. C'est un rappel que{" "}
            <a
              href="https://www.amf-france.org/fr/espace-epargnants/comprendre-les-produits-financiers/les-performances-passees-ne-prejugent-pas-des-performances-futures"
              target="_blank"
              rel="noopener noreferrer"
            >
              l'Autorité des marchés financiers impose à juste titre
            </a>{" "}
            sur toute communication de performance.
          </p>

          <h2 id="comment-choisir">Que choisir pour votre portefeuille ?</h2>
          <p>
            Pour la plus grosse part de vos actions, nous partirions d'ETF à bas coût. L'écart de
            frais constaté plus haut se paie chaque année, que le gérant ait fait mieux que l'indice
            ou non, et il se compose avec le temps. Sur les plusieurs décennies que dure une épargne
            retraite, il devient très difficile à rattraper.
          </p>
          <p>
            La gestion active peut trouver sa place à côté, sur une partie limitée de l'épargne : des
            fonds obligataires, ou un fonds de conviction dont vous avez étudié l'historique et les
            frais. Si vous n'avez ni le temps ni l'envie de faire ce tri, vous pouvez vous en passer
            pour les actions.
          </p>
          <p>
            Un ETF mal choisi, ou qui occupe une place démesurée, ne vaut pourtant pas mieux qu'un
            fonds actif cher qui se contente de suivre son indice de loin. Avant d'acheter un fonds,
            quel qu'il soit, regardez ce qu'il contient, ce qu'il coûte par an et la part de votre
            épargne que vous voulez y mettre. Demandez-vous aussi à quoi il sert à côté de ceux que
            vous avez déjà : deux fonds qui suivent le même indice font double emploi.
          </p>

          <h2 id="tableau">Tableau comparatif</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>ETF (gestion passive)</th>
                  <th>Fonds de gestion active</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Frais courants annuels</td>
                  <td>
                    Environ {pct(FRAIS_TYPES.etf.fraisCourants.min)} à{" "}
                    {pct(FRAIS_TYPES.etf.fraisCourants.max)} ({HYPOTHESES_MAJ})
                  </td>
                  <td>
                    Le plus souvent {pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.min)} à{" "}
                    {pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.max)} ({HYPOTHESES_MAJ})
                  </td>
                </tr>
                <tr>
                  <td>Objectif affiché</td>
                  <td>Répliquer la performance d'un indice, à la hausse comme à la baisse</td>
                  <td>Faire mieux que son indice de référence après ses propres frais</td>
                </tr>
                <tr>
                  <td>Risque spécifique</td>
                  <td>Concentration subie de l'indice répliqué ; aucune protection en baisse de marché</td>
                  <td>Risque que la gestion ne soit active que de nom (closet indexing) pour le prix d'une vraie sélection</td>
                </tr>
                <tr>
                  <td>Transparence</td>
                  <td>Composition et méthode connues et publiées en continu</td>
                  <td>Stratégie et choix du gérant à examiner fonds par fonds, sur la durée</td>
                </tr>
                <tr>
                  <td>Pour quel usage</td>
                  <td>Partie principale du portefeuille actions, large et peu coûteuse</td>
                  <td>Une part limitée : obligations, ou fonds de conviction bien choisis</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Reste à choisir où loger ces fonds. Notre{" "}
            <a href="/guide/meilleure-enveloppe-retraite">
              comparatif PER, PEA et assurance-vie
            </a>{" "}
            part de votre objectif : dépenser ce capital, garder de la souplesse ou transmettre. La page sur{" "}
            <a href="/strategies/pea-retraite">le PEA pour la retraite</a> explique comment y
            détenir des ETF ou des fonds actions, et le guide{" "}
            <a href="/guide/pea-banque-ou-courtier">PEA : banque ou courtier</a>, pourquoi le même
            fonds coûte plus ou moins cher selon l'établissement. Si vous avez déjà un contrat,
            commencez par{" "}
            <a href="/guide/pourquoi-votre-assurance-vie-rapporte-peu">
              pourquoi votre assurance-vie rapporte si peu
            </a>
            .
          </p>
          <p>
            Le <a href="/simulateur-retraite">simulateur de retraite</a> montre l'effet des frais
            sur la durée de votre choix, et nous pouvons en parler lors d'un{" "}
            <a href="/bilan-retraite">bilan retraite de 15 minutes</a>. Nous avons aussi des guides
            par statut : <a href="/salaries">salariés</a>,{" "}
            <a href="/independants">indépendants</a>,{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Un ETF protège-t-il des baisses de marché ?</h3>
          <p>
            Non. Un ETF baisse avec son indice, sans rien vendre avant le repli. Pour limiter la perte, il faut avoir réduit la part
            des actions avant le repli, vous-même ou avec un professionnel, ou détenir à côté un
            support construit pour amortir les mouvements de marché. Un ETF indiciel classique
            n'est pas conçu pour cela.
          </p>
          <h3>ETF ou gestion active, que choisir pour son PER ?</h3>
          <p>
            Un plan d'épargne retraite (PER) se garde en général longtemps, et l'ETF à bas coût
            convient bien à la plus grosse part des actions. La gestion active peut compléter, sur
            les obligations ou avec quelques fonds de conviction choisis avec soin. Encore faut-il
            avoir ouvert un bon contrat : notre{" "}
            <a href="/guide/quel-est-le-meilleur-per">comparatif sur le PER</a> détaille les
            critères pour en juger.
          </p>
          <h3>Un fonds actif plus cher est-il toujours moins performant qu'un ETF ?</h3>
          <p>
            Pas toujours. Sur longue période et après frais, les fonds actifs qui font mieux sont
            l'exception. Certains fonds de conviction battent durablement leur indice, mais il est
            difficile de savoir à l'avance lesquels, et quelques bonnes années ne garantissent rien
            pour la décennie suivante. Étudiez le fonds lui-même, sans vous fier à la réputation
            d'une marque ou d'un gérant.
          </p>
          <h3>Le closet indexing, c'est grave ?</h3>
          <p>
            C'est une mauvaise affaire, et vous risquez de la faire sans le savoir : vous payez le
            tarif d'une gestion active pour un fonds qui copie son indice de très près, sans réel
            travail de sélection. Avant de souscrire, regardez si le fonds s'est écarté de
            son indice de référence dans la durée (un indicateur appelé « active share » le mesure
            parfois). Plus l'écart est faible, moins les frais se justifient.
          </p>
          <h3>Faut-il tout mettre en ETF et ne jamais toucher à la gestion active ?</h3>
          <p>
            Non. Dans la plupart des cas, la partie principale des actions gagne à être investie en
            ETF à bas coût. Pour les obligations, dont le marché est moins uniforme, ou pour une part
            limitée placée sur un fonds de conviction bien choisi, un fonds actif peut se justifier.
          </p>
          <h3>Comment vérifier si un fonds actif justifie vraiment ses frais ?</h3>
          <p>
            Comparez sa performance nette de frais à celle de son indice de référence sur plusieurs
            cycles de marché, au moins cinq à dix ans : une seule bonne année ne prouve rien.
            Vérifiez aussi qu'il s'écarte de son indice au lieu de le suivre de près. Le document
            d'informations clés (DIC) et le prospectus indiquent l'indice de référence retenu et les
            frais courants prélevés.
          </p>

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé. Les frais et la composition des indices cités sont des ordres de
              grandeur observés en {HYPOTHESES_MAJ}, à vérifier fonds par fonds avant de décider.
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
