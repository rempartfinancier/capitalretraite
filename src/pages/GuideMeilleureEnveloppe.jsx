import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  RENDEMENTS,
  FISCALITE,
  HYPOTHESES_MAJ,
  euros,
  pct,
} from "../components/hypotheses.js";

export default function GuideMeilleureEnveloppe() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Comparatif</span>
          <h1>Quelle est la meilleure enveloppe pour préparer sa retraite ?</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> si vous comptez dépenser vous-même ce capital à la
              retraite, le PEA est le mieux placé grâce à son exonération d'impôt sur le revenu
              après cinq ans. Si vous ne savez pas encore à quoi l'argent servira, prenez une
              assurance-vie : il reste disponible et la fiscalité est douce après huit ans. Si vous
              voulez surtout protéger votre famille, regardez le PER assurantiel. En cas de décès,
              l'impôt économisé à l'entrée est définitivement acquis, et vos proches bénéficient
              d'un abattement successoral.
            </p>
          </div>
          <p>
            Une enveloppe fiscale est le cadre juridique et fiscal qui contient vos placements : un
            PEA, une assurance-vie, un PER ou un compte-titres. Elle ne rapporte rien par elle-même.
            Ce sont les fonds et les titres que vous mettez dedans qui montent ou qui baissent. Son
            choix décide en revanche de l'impôt sur vos retraits, de la disponibilité de votre
            argent et de ce qui se passe le jour de votre décès.
          </p>
          <p>
            Il n'y a donc pas de gagnant toutes catégories, mais il y en a un par objectif, et nous
            expliquons ici pourquoi. Notre avis sur le PER surprendra peut-être : la baisse d'impôt
            à l'entrée est son argument de vente le plus courant, et ce n'est pas celui qui nous
            convainc le plus. Votre tranche d'imposition, votre âge et votre situation familiale
            peuvent bousculer ce classement ; nous disons à chaque fois dans quel sens.
          </p>
          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#question">D'abord, à quoi servira cet argent ?</a></li>
              <li><a href="#pea">Pour consommer un capital à la retraite : le PEA</a></li>
              <li><a href="#assurance-vie">Pour la polyvalence : l'assurance-vie</a></li>
              <li><a href="#per">Pour transmettre et protéger sa famille : le PER assurantiel</a></li>
              <li><a href="#complements">En complément : compte-titres et immobilier</a></li>
              <li><a href="#tableau">Tableau comparatif</a></li>
              <li><a href="#erreurs">Quatre erreurs fréquentes</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre avis</a></li>
            </ol>
          </div>

          <h2 id="question">D'abord, à quoi servira cet argent ?</h2>
          <p>
            Vous pouvez vouloir le dépenser vous-même, sous forme de revenus qui complètent votre
            pension. Vous pouvez aussi épargner pour dans dix ans sans savoir encore pour quoi :
            la retraite, des travaux, un coup de pouce aux enfants. Ou vous voulez qu'il aille à vos
            proches en payant le moins d'impôt possible.
          </p>
          <p>
            Le PEA, l'assurance-vie et le PER sont chacun très bons pour l'un de ces trois usages et
            moins bons pour les autres. Choisissez l'usage d'abord. Si vous découvrez le sujet, notre
            page sur la <a href="/retraite-par-capitalisation">retraite par capitalisation</a> en
            donne le cadre général.
          </p>

          <h2 id="pea">Pour consommer un capital à la retraite : le PEA</h2>
          <p>
            Le PEA (plan d'épargne en actions) est réservé aux actions européennes
            et aux fonds qui y sont éligibles. Après {FISCALITE.peaExonerationIRApres} ans, les
            gains retirés sont exonérés d'impôt sur le revenu. Restent les prélèvements sociaux (l'ensemble CSG-CRDS
            appliqué aux revenus du capital), au taux de{" "}
            {pct(FISCALITE.prelevementsSociaux.pea)} pour le PEA depuis la hausse introduite par
            la LFSS 2026 (barème en vigueur en {HYPOTHESES_MAJ}). Après ces cinq ans, vous retirez
            quand vous voulez sans fermer le plan.
          </p>
          <p>
            Il a deux limites. Les versements sont plafonnés à 150 000 € (plafond légal en vigueur
            en {HYPOTHESES_MAJ}), et retirer de l'argent ne libère pas de place pour de nouveaux
            versements. Surtout, le PEA est automatiquement clôturé au décès de son titulaire, comme
            le rappelle{" "}
            <a
              href="https://www.service-public.fr/particuliers/vosdroits/F2385"
              target="_blank"
              rel="noopener noreferrer"
            >
              service-public.fr
            </a>
            . Les gains échappent
            alors à l'impôt sur le revenu, mais les prélèvements sociaux sont dus sur l'ensemble
            des plus-values (les gains de valeur accumulés depuis l'ouverture), et les titres
            rejoignent la succession sans aucun abattement particulier.
          </p>
          <p>
            C'est pourquoi le PEA est fait pour être dépensé de son vivant. Remplissez-le tôt,
            n'y touchez pas pendant votre vie active, puis servez-vous-en comme première source de
            revenus à la retraite, puisqu'il se transmet mal. Dans le cas général, nous n'avons
            pas mieux à proposer pour cet usage. Il convient moins si vous ne supportez pas de voir
            votre épargne baisser, car il est investi en actions, ou si vous risquez d'avoir besoin
            de l'argent avant cinq ans. Le fonctionnement complet est dans notre page sur{" "}
            <a href="/strategies/pea-retraite">le PEA pour la retraite</a>. Si vous hésitez avec un
            PER, lisez{" "}
            <a href="/guide/pea-ou-per-pour-la-retraite">PEA ou PER pour la retraite</a>.
          </p>

          <h2 id="assurance-vie">Pour la polyvalence : l'assurance-vie</h2>
          <p>
            L'assurance-vie convient à celui qui ne veut pas, ou ne peut pas, encore choisir entre
            ces trois usages. On croit souvent l'argent bloqué pendant huit ans, à tort : un rachat
            (un retrait, partiel ou total) reste possible à tout moment, sauf supports illiquides.
            Le cap des huit ans ne joue que sur l'impôt.
          </p>
          <p>
            On y trouve deux familles de supports. Le fonds en euros a un capital garanti par
            l'assureur, tant que celui-ci ne fait pas faillite ; il est contrôlé par l'
            <a href="https://acpr.banque-france.fr/" target="_blank" rel="noopener noreferrer">
              ACPR
            </a>
            . Ces fonds ont servi en moyenne{" "}
            {pct(RENDEMENTS.fondsEuros.moyen)} en {RENDEMENTS.fondsEuros.periode} (moyenne de
            marché France Assureurs / ACPR, avant prélèvements sociaux), ce qui ne préjuge pas des
            taux futurs. Les unités de compte (UC) ne sont pas garanties et leur valeur fluctue. On
            peut en espérer davantage sur la durée, sans certitude, et y perdre une partie de son
            capital.
          </p>
          <p>
            Après huit ans, une partie des gains retirés chaque année est exonérée d'impôt :
            c'est l'abattement annuel, de {euros(FISCALITE.avAbattementAnnuelSeul)} pour une personne seule ou{" "}
            {euros(FISCALITE.avAbattementAnnuelCouple)} pour un couple soumis à imposition
            commune. Au-delà, un taux réduit de {pct(FISCALITE.avTauxReduitApres8Ans)} s'applique
            sous conditions de versements (barème en vigueur en {HYPOTHESES_MAJ}). Les prélèvements
            sociaux restent à {pct(FISCALITE.prelevementsSociaux.assuranceVie)}, car la hausse de la
            LFSS 2026 n'a pas concerné l'assurance-vie (elle est expliquée sur{" "}
            <a
              href="https://www.service-public.fr/particuliers/actualites"
              target="_blank"
              rel="noopener noreferrer"
            >
              service-public.fr
            </a>
            ). Il n'y a aucun plafond de versement. Au décès, les capitaux issus des versements
            effectués avant 70 ans sont transmis avec un abattement de 152 500 € par bénéficiaire,
            fixé par l'article 990 I du{" "}
            <a
              href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000041471365"
              target="_blank"
              rel="noopener noreferrer"
            >
              Code général des impôts
            </a>{" "}
            (barème en vigueur en {HYPOTHESES_MAJ}).
          </p>
          <p>
            Le même contrat peut donc financer un projet dans dix ans, compléter votre pension ou
            aller à vos enfants. Il n'est le meilleur dans aucun des trois rôles : le PEA fait mieux
            pour les revenus, et le PER assurantiel pour transmettre, à conditions comparables. Mais
            si vous ne deviez ouvrir qu'un contrat sans connaître encore votre projet, ce serait
            celui-là. Pour bien l'utiliser, voyez notre page{" "}
            <a href="/strategies/assurance-vie-retraite">l'assurance-vie pour la retraite</a>.
          </p>

          <h2 id="per">Pour transmettre et protéger sa famille : le PER assurantiel</h2>
          <p>
            Le PER (plan d'épargne retraite) est souvent vendu comme le placement qui fait baisser
            vos impôts. C'est exact l'année du versement : la somme est déductible du revenu
            imposable, et l'économie est proportionnelle à votre TMI (tranche marginale
            d'imposition, le taux qui s'applique à vos derniers euros de revenu). Mais cet impôt est
            seulement reporté. À la sortie, les versements déduits sont imposés au barème, et
            personne ne connaît le barème qui s'appliquera dans quinze ou vingt ans.
          </p>
          <p>
            Le PER nous paraît bien plus intéressant en cas de décès, et on en parle rarement. Si le
            titulaire d'un PER assurantiel décède avant d'avoir liquidé son plan, les sommes déduites
            à l'entrée ne sont jamais réintégrées : l'économie d'impôt est définitivement acquise.
            Les capitaux transmis bénéficient, en cas de décès avant 70 ans, du même abattement de
            152 500 € par bénéficiaire que l'assurance-vie (règles en vigueur en {HYPOTHESES_MAJ}),
            et les gains transmis échappent aux prélèvements sociaux. Pour nous, le PER assurantiel
            sert donc d'abord à protéger sa famille.
          </p>
          <div className="note">
            <p>
              Ces avantages au décès sont réservés au PER <strong>assurantiel</strong>, souscrit
              auprès d'un assureur, comme la majorité des PER individuels. Un PER bancaire (ou la
              plupart des PER collectifs d'entreprise) fonctionne comme un compte-titres : au
              décès, tout entre dans la masse successorale, sans abattement. Commencez par vérifier
              de quel type est le vôtre.
            </p>
          </div>
          <p>
            En contrepartie, l'épargne est bloquée jusqu'à la retraite, hors cas de déblocage
            anticipé prévus par la loi (accidents de la vie, achat de la résidence principale). À la
            sortie en capital, les versements déduits sont imposés et les gains supportent{" "}
            {pct(FISCALITE.prelevementsSociaux.per)} de prélèvements sociaux depuis la LFSS 2026. Le
            PER s'adresse donc à un épargnant imposé dans les tranches hautes qui veut protéger ou
            transmettre. Évitez-le si vous aurez besoin de cet argent pour vivre. Notre page sur{" "}
            <a href="/strategies/per">le PER</a> en détaille le fonctionnement, et le guide{" "}
            <a href="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</a> passe en revue les cas
            où la réponse est non.
          </p>

          <h2 id="complements">En complément : compte-titres et immobilier</h2>
          <p>
            Le CTO (compte-titres ordinaire) n'offre aucun avantage fiscal en cours de route :
            les gains y subissent le prélèvement forfaitaire unique ({pct(FISCALITE.pfuIR)}{" "}
            d'impôt plus {pct(FISCALITE.prelevementsSociaux.cto)} de prélèvements sociaux, barème{" "}
            {HYPOTHESES_MAJ}). En échange, vous versez autant que vous voulez et vous achetez les
            titres que vous voulez. Il est surtout utile pour garder des titres très longtemps et
            préparer une transmission, notamment par démembrement : vous donnez à vos enfants la
            nue-propriété de vos titres (la propriété sans la jouissance) et vous en conservez
            l'usufruit (les revenus) de votre vivant. Ce montage s'étudie avec un professionnel.
          </p>
          <p>
            L'immobilier obéit à une autre logique, celle du crédit et de l'effet de levier. Nous le
            traitons à part, dans notre page{" "}
            <a href="/strategies/immobilier-retraite">immobilier et retraite</a>.
          </p>

          <h2 id="tableau">Tableau comparatif</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Enveloppe</th>
                  <th>Disponibilité</th>
                  <th>Fiscalité à la sortie</th>
                  <th>Plafond de versements</th>
                  <th>Sort au décès</th>
                  <th>À quoi il sert le mieux</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>PEA</td>
                  <td>Retraits libres après {FISCALITE.peaExonerationIRApres} ans (avant : retrait = clôture)</td>
                  <td>Exonération d'IR après {FISCALITE.peaExonerationIRApres} ans ; PS de {pct(FISCALITE.prelevementsSociaux.pea)}</td>
                  <td>150 000 € (non reconstituable après retrait)</td>
                  <td>Clôture forcée ; PS sur tous les gains ; aucun abattement</td>
                  <td>Dépenser son capital de son vivant</td>
                </tr>
                <tr>
                  <td>Assurance-vie</td>
                  <td>Rachats à tout moment (sauf supports illiquides)</td>
                  <td>Après 8 ans : abattement annuel {euros(FISCALITE.avAbattementAnnuelSeul)}/{euros(FISCALITE.avAbattementAnnuelCouple)} ; PS de {pct(FISCALITE.prelevementsSociaux.assuranceVie)}</td>
                  <td>Aucun</td>
                  <td>Abattement de 152 500 € par bénéficiaire (versements avant 70 ans)</td>
                  <td>Garder le choix : projet, retraite ou transmission</td>
                </tr>
                <tr>
                  <td>PER assurantiel</td>
                  <td>Bloqué jusqu'à la retraite (hors déblocages légaux)</td>
                  <td>Versements déduits réintégrés au barème ; gains imposés, PS de {pct(FISCALITE.prelevementsSociaux.per)}</td>
                  <td>Aucun sur les versements (la déduction, elle, est plafonnée)</td>
                  <td>Abattement de 152 500 € par bénéficiaire (décès avant 70 ans) ; déduction définitivement acquise si décès avant liquidation</td>
                  <td>Transmettre et protéger sa famille</td>
                </tr>
                <tr>
                  <td>CTO</td>
                  <td>Disponible à tout moment</td>
                  <td>PFU : {pct(FISCALITE.pfuIR)} d'IR + {pct(FISCALITE.prelevementsSociaux.cto)} de PS</td>
                  <td>Aucun</td>
                  <td>Pas d'abattement propre, mais transmission sans liquidation forcée ; démembrement possible</td>
                  <td>Très long terme, transmission préparée</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Montants et taux en vigueur en {HYPOTHESES_MAJ}. PS : prélèvements sociaux ; IR : impôt
            sur le revenu.
          </p>

          <h2 id="erreurs">Quatre erreurs fréquentes</h2>
          <p>
            <strong>Tout mettre au même endroit.</strong> Sur les réseaux sociaux, on aime désigner
            un gagnant et enterrer les autres. Une retraite bien préparée combine le plus souvent
            deux ou trois de ces contrats, remplis dans un certain ordre et vidés dans un autre.
          </p>
          <p>
            <strong>Ouvrir le contrat avant de savoir à quoi il servira.</strong> Le cas type : on
            ouvre un PER « pour les impôts », puis on découvre à 58 ans que l'argent est
            indisponible et sera imposé à la sortie, alors qu'on en aura besoin pour vivre. Le PER
            n'est pas en cause. Une assurance-vie ou un PEA aurait mieux convenu à ce besoin.
          </p>
          <p>
            <strong>Reprocher au contrat ce qui vient des fonds.</strong> Vous pouvez détenir des
            placements comparables dans les quatre. Quand un contrat déçoit, la cause est presque
            toujours à chercher dans les supports choisis et les frais prélevés.
          </p>
          <p>
            <strong>Oublier la sortie.</strong> À la retraite, l'ordre dans lequel vous videz vos
            contrats compte autant que l'ordre dans lequel vous les avez remplis. Il tient notamment
            à ce que chacun devient au décès : on dépense plutôt en premier ce qui se transmet mal.
            Notre page sur <a href="/strategies/decumulation">la décumulation</a> détaille la
            méthode.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Faut-il choisir une seule enveloppe ou plusieurs à la fois ?</h3>
          <p>
            Plusieurs, dans la grande majorité des cas : un PEA, une assurance-vie et, si votre
            tranche d'imposition le justifie, un PER. Donnez à chacun un usage précis.
          </p>
          <h3>Par quelle enveloppe commencer si on débute ?</h3>
          <p>
            Ouvrez tôt un PEA et une assurance-vie, même avec de petits versements. Vous faites
            ainsi courir les délais fiscaux (cinq ans pour le PEA, huit ans pour l'assurance-vie), et
            vous aurez plus de choix le jour où vous pourrez verser davantage.
          </p>
          <h3>Le PER est-il vraiment utile si je ne suis pas fortement imposé ?</h3>
          <p>
            La baisse d'impôt est plus faible quand la TMI est basse, et il faut accepter le blocage
            de l'argent. La protection de la famille en cas de décès (économie d'impôt acquise,
            abattement successoral) reste valable quelle que soit la TMI. Notre guide{" "}
            <a href="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</a> vous aidera à
            décider.
          </p>
          <h3>Peut-on changer d'avis et transférer son épargne d'une enveloppe à l'autre ?</h3>
          <p>
            Pas par un simple virement sans conséquence fiscale : chacune a ses propres règles de
            transfert ou de clôture. Vous pouvez en revanche laisser l'existant en place et diriger
            vos nouveaux versements vers un autre contrat.
          </p>
          <h3>L'immobilier ne devrait-il pas figurer dans ce classement ?</h3>
          <p>
            Il se compare mal à un PEA ou à un PER, parce qu'il repose sur le crédit et demande une
            gestion bien différente. Nous l'examinons sur notre page{" "}
            <a href="/strategies/immobilier-retraite">immobilier et retraite</a>.
          </p>
          <h3>Que se passe-t-il si je dépasse le plafond de versement du PEA ou du PER ?</h3>
          <p>
            Sur un PEA, tout versement au-delà de 150 000 € est refusé. Sur un PER, vous pouvez
            dépasser le plafond de déduction, mais la part excédentaire n'est plus déductible du
            revenu imposable.
          </p>

          <h3>Quels sont les risques communs à toutes ces enveloppes ?</h3>
          <p>
            Aucune ne garantit de rendement. Les supports en unités de compte, en actions ou en
            immobilier peuvent vous faire perdre une partie du capital. La loi peut aussi changer
            l'impôt et les plafonds en cours de route.
          </p>

          <h2 id="synthese">Notre avis</h2>
          <p>
            Si vous partez de zéro, ouvrez un PEA et une assurance-vie dès maintenant, même avec
            peu d'argent, pour faire courir les délais. Ajoutez un PER assurantiel si vous êtes
            fortement imposé, si vous pouvez vous passer de l'argent jusqu'à la retraite et si vous
            avez une famille à protéger. Une fois le PEA plein, le compte-titres prend le relais
            pour le très long terme.
          </p>
          <p>
            Une TMI basse, un départ proche ou un patrimoine déjà bien garni ailleurs peuvent changer
            cet ordre. Nous pouvons le vérifier avec vos chiffres lors d'un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit</a>.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé. Les montants, abattements et taux cités sont les barèmes en vigueur en{" "}
              {HYPOTHESES_MAJ}, susceptibles d'évoluer à chaque loi de finances : revérifiez-les
              avant de décider. Les performances passées ne préjugent pas des performances futures.
            </p>
          </div>
          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <p>
            Le <a href="/simulateur-retraite">simulateur retraite</a> estime l'écart à combler entre
            vos revenus d'activité et votre future pension. Nous avons aussi des guides propres aux{" "}
            <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>
          <ul>
            <li><a href="/guide/retraite-par-capitalisation-en-france-quelles-enveloppes">Retraite par capitalisation en France : quelles enveloppes ?</a></li>
            <li><a href="/guide/preparer-sa-retraite-guide-complet">Préparer sa retraite : le guide complet</a></li>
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
