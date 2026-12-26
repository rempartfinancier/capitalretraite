import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  RENDEMENTS,
  FISCALITE,
  FRAIS_TYPES,
  HYPOTHESES_MAJ,
  euros,
  pct,
} from "../components/hypotheses.js";

export default function GuidePeaOuAv() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Comparaison</span>
          <h1>PEA ou assurance-vie : lequel choisir pour la retraite ?</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> pour investir en actions à frais réduits et
              consommer ce capital à la retraite, commencez par le PEA. Pour garder une part
              sécurisée, retirer à tout moment ou transmettre avec un abattement, prenez
              l'assurance-vie. Le PEA se clôture au décès, sans abattement propre. Rien
              n'empêche d'avoir les deux : ils se complètent souvent très bien.
            </p>
          </div>

          <p>
            Sur les réseaux sociaux, on est prié de choisir son camp : le PEA (plan d'épargne en
            actions) ou l'assurance-vie. Le débat fait de l'audience, mais il aide peu à préparer
            une retraite, car les deux produits ne servent pas à la même chose.
          </p>
          <p>
            Le PEA est fait pour accumuler des actions pendant la vie active, puis pour être
            dépensé à la retraite. L'assurance-vie couvre des besoins plus variés, d'un projet à
            cinq ans à une transmission aux petits-enfants. Nous détaillons les règles de chacun,
            puis nous disons lequel choisir selon ce que vous visez.
          </p>
          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#pea">Le PEA : investir en actions sur longue durée</a></li>
              <li><a href="#av">L'assurance-vie : plus de choix, et une transmission à part</a></li>
              <li><a href="#idee-recue">L'argent de l'assurance-vie est-il vraiment bloqué ?</a></li>
              <li><a href="#tableau">Le comparatif en un tableau</a></li>
              <li><a href="#verdict">Lequel choisir selon votre objectif</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
            </ol>
          </div>

          <h2 id="pea">Le PEA : investir en actions sur longue durée</h2>
          <p>
            Le PEA est réservé aux actions européennes et aux fonds qui y sont éligibles. Après{" "}
            {FISCALITE.peaExonerationIRApres} ans de détention, les gains sortis du plan
            échappent totalement à l'impôt sur le revenu. Il reste à payer les prélèvements
            sociaux (l'ensemble CSG-CRDS appliqué aux revenus du capital), au taux de{" "}
            {pct(FISCALITE.prelevementsSociaux.pea)} pour le PEA depuis la hausse introduite par
            la LFSS 2026 (barème en vigueur en {HYPOTHESES_MAJ}). Les frais peuvent être très
            bas, par exemple si vous y logez des ETF (fonds indiciels cotés) actions. Sur toute
            une carrière, cette économie compte.
          </p>
          <p>
            En échange, le choix est limité aux actions : ni fonds euros, ni poche obligataire,
            ni immobilier collectif. Les versements sont plafonnés à 150 000 €, et un retrait ne
            redonne pas de place : ce que vous avez versé puis retiré reste décompté (plafond
            légal en vigueur en {HYPOTHESES_MAJ}). Le PEA est aussi un mauvais outil de
            transmission. Il est clôturé de plein droit au décès du titulaire. L'impôt sur le
            revenu reste écarté, mais les prélèvements sociaux s'appliquent à toutes les
            plus-values accumulées depuis l'ouverture, et le solde entre dans la succession sans
            abattement dédié.
          </p>
          <p>
            Le bon usage en découle : remplir le PEA tôt, ne pas y toucher pendant la vie
            active, puis en faire sa première source de revenus à la retraite. Autant le
            dépenser en premier, puisqu'il se transmet mal. Son cadre légal est fixé par le{" "}
            <a href="https://www.legifrance.gouv.fr/codes/id/LEGISCTA000006168156/" target="_blank" rel="noopener noreferrer">
              Code monétaire et financier
            </a>{" "}
            (articles L221-30 et suivants). Notre page{" "}
            <a href="/strategies/pea-retraite">le PEA pour la retraite</a> explique comment s'en
            servir, et un autre guide aide à choisir où l'ouvrir :{" "}
            <a href="/guide/pea-banque-ou-courtier">PEA en banque ou chez un courtier</a>.
          </p>

          <h2 id="av">L'assurance-vie : plus de choix, et une transmission à part</h2>
          <p>
            Un contrat d'assurance-vie n'a pas de plafond de versement et peut contenir deux
            familles de supports. Le fonds en euros a un capital garanti par l'assureur, donc tant
            que celui-ci ne fait pas faillite. Il a servi en moyenne{" "}
            {pct(RENDEMENTS.fondsEuros.moyen)} en {RENDEMENTS.fondsEuros.periode} (moyenne de
            marché France Assureurs / ACPR, avant prélèvements sociaux), un résultat passé qui
            n'engage pas les années suivantes. Les unités de compte (UC) donnent accès aux
            actions, à l'obligataire et à l'immobilier collectif, notamment aux SCPI. Leur valeur
            fluctue et rien ne la garantit.
          </p>
          <p>
            Après huit ans, les gains rachetés bénéficient d'un abattement annuel de{" "}
            {euros(FISCALITE.avAbattementAnnuelSeul)} pour une personne seule ou{" "}
            {euros(FISCALITE.avAbattementAnnuelCouple)} pour un couple soumis à imposition
            commune, puis d'un taux réduit de {pct(FISCALITE.avTauxReduitApres8Ans)} au-delà de
            cet abattement, sous conditions de versements (barème en vigueur en{" "}
            {HYPOTHESES_MAJ}). Les prélèvements sociaux y restent à{" "}
            {pct(FISCALITE.prelevementsSociaux.assuranceVie)} : la hausse de la LFSS 2026 a touché
            le PEA, mais pas l'assurance-vie.
          </p>
          <p>
            Au décès, les capitaux issus de versements effectués avant 70 ans sont transmis avec
            un abattement de 152 500 € par bénéficiaire (barème en vigueur en {HYPOTHESES_MAJ}).
            Ils vont aux personnes désignées dans la clause bénéficiaire, que le souscripteur
            rédige de son vivant. Ce régime successoral est encadré par le{" "}
            <a href="https://www.legifrance.gouv.fr/codes/id/LEGISCTA000006155868/" target="_blank" rel="noopener noreferrer">
              Code des assurances
            </a>{" "}
            (notamment son article L132-12 sur le principe hors succession).
          </p>
          <p>
            Notre page <a href="/strategies/assurance-vie-retraite">l'assurance-vie pour la
            retraite</a> explique comment répartir l'argent entre fonds en euros et unités de
            compte selon la date où vous en aurez besoin. Si votre contrat actuel vous déçoit,
            regardez d'abord ses supports et ses frais : la cause est presque toujours là. Le
            guide{" "}
            <a href="/guide/pourquoi-votre-assurance-vie-rapporte-peu">
              pourquoi votre assurance-vie rapporte peu
            </a>{" "}
            montre où les trouver.
          </p>

          <h2 id="idee-recue">L'argent de l'assurance-vie est-il vraiment bloqué ?</h2>
          <p>
            Non, l'argent placé en assurance-vie n'est pas bloqué huit ans, même si on l'entend
            partout. Un rachat (un retrait, partiel ou total) reste possible à tout moment, sauf
            en présence de supports illiquides. L'ancienneté du contrat ne joue que sur l'impôt
            dû sur les gains retirés. Un contrat ouvert depuis deux ans se rachète exactement
            comme un contrat ouvert depuis vingt ans ; seule la note fiscale diffère.
          </p>
          <p>
            C'est le PEA qui est le plus contraignant. Un retrait avant{" "}
            {FISCALITE.peaExonerationIRApres} ans ferme le plan, et chaque retrait, même passé ce
            délai, réduit définitivement ce que vous pourrez encore y verser. L'assurance-vie
            n'impose aucune de ces deux limites. Avant de choisir, demandez-vous donc quand vous
            aurez besoin de cet argent, et quel impôt s'appliquera à ce moment-là.
          </p>

          <h2 id="tableau">Le comparatif en un tableau</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>PEA</th>
                  <th>Assurance-vie</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Plafond de versements</td>
                  <td>150 000 € (non reconstituable après retrait)</td>
                  <td>Aucun</td>
                </tr>
                <tr>
                  <td>Supports disponibles</td>
                  <td>Actions européennes et fonds éligibles uniquement</td>
                  <td>Fonds euros sécurisé, unités de compte (actions, obligataire, immobilier collectif)</td>
                </tr>
                <tr>
                  <td>Disponibilité de l'argent</td>
                  <td>
                    Retraits libres après {FISCALITE.peaExonerationIRApres} ans ; avant, un
                    retrait clôture le plan
                  </td>
                  <td>Rachats à tout moment, quelle que soit l'ancienneté (sauf supports illiquides)</td>
                </tr>
                <tr>
                  <td>Fiscalité des retraits</td>
                  <td>
                    Exonération d'IR après {FISCALITE.peaExonerationIRApres} ans
                  </td>
                  <td>
                    Abattement annuel après 8 ans de {euros(FISCALITE.avAbattementAnnuelSeul)}/
                    {euros(FISCALITE.avAbattementAnnuelCouple)}, puis taux réduit de{" "}
                    {pct(FISCALITE.avTauxReduitApres8Ans)}
                  </td>
                </tr>
                <tr>
                  <td>Prélèvements sociaux</td>
                  <td>{pct(FISCALITE.prelevementsSociaux.pea)} (LFSS 2026)</td>
                  <td>{pct(FISCALITE.prelevementsSociaux.assuranceVie)} (non concerné par la hausse LFSS 2026)</td>
                </tr>
                <tr>
                  <td>Frais typiques</td>
                  <td>Potentiellement très bas sur des ETF, hors frais de courtage</td>
                  <td>
                    De {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.min)} à{" "}
                    {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.max)} de frais de gestion
                    annuels sur un contrat en ligne, à{" "}
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.min)} à{" "}
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max)} sur un
                    contrat bancaire traditionnel, hors frais des supports (données{" "}
                    {HYPOTHESES_MAJ}, à vérifier contrat par contrat)
                  </td>
                </tr>
                <tr>
                  <td>Sort au décès</td>
                  <td>Clôture forcée ; PS sur tous les gains depuis l'origine ; aucun abattement</td>
                  <td>Abattement de 152 500 € par bénéficiaire (versements avant 70 ans)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ces montants et taux sont ceux en vigueur en {HYPOTHESES_MAJ}. Chaque loi de finances
            peut les modifier.
          </p>

          <h2 id="verdict">Lequel choisir selon votre objectif</h2>
          <p>
            <strong>Vous voulez investir en actions pendant votre vie active et dépenser ce
            capital à la retraite.</strong> Commencez par le PEA. Ses frais peuvent être très bas,
            ses gains échappent à l'impôt sur le revenu une fois le délai de détention passé, et son
            défaut à la transmission vous gêne peu si vous comptez le vider vous-même.
          </p>
          <p>
            <strong>Vous voulez sécuriser une partie du capital, changer de supports en cours de
            route ou préparer une transmission en gardant l'argent disponible.</strong>{" "}
            L'assurance-vie convient mieux, et le fonds en euros n'existe pas dans un PEA.
          </p>
          <p>
            Beaucoup d'épargnants ont intérêt à détenir les deux. Il reste alors à savoir lequel
            remplir d'abord, puis lequel vider en premier. L'ordre change avec votre âge, votre
            TMI (tranche marginale d'imposition, le taux qui frappe vos derniers euros de revenu)
            et ce que vous souhaitez transmettre. Le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit</a> sert à poser ces chiffres. Si vous
            hésitez aussi avec le PER ou le compte-titres, lisez{" "}
            <a href="/guide/meilleure-enveloppe-retraite">quelle est la meilleure enveloppe pour
            préparer sa retraite ?</a> Vous débutez sur le sujet ? Notre présentation de
            la <a href="/retraite-par-capitalisation">retraite par capitalisation</a> en donne les
            bases, et le <a href="/simulateur-retraite">simulateur retraite</a> estime l'écart
            entre vos pensions futures et vos besoins.
          </p>
          <p>
            Votre statut compte aussi : les{" "}
            <a href="/salaries">salariés</a>, les <a href="/independants">indépendants</a> et les{" "}
            <a href="/professions-liberales">professions libérales</a> n'ont ni les mêmes
            régimes obligatoires, ni les mêmes possibilités de déduction fiscale. Quel que soit
            votre choix, les actions comportent un risque de perte en capital, dans un PEA comme
            dans des unités de compte.
          </p>
          <h2 id="faq">Questions fréquentes</h2>
          <h3>Peut-on avoir un PEA et une assurance-vie en même temps ?</h3>
          <p>
            Oui, sans restriction. Chacun a ses propres règles de versement et sa propre
            fiscalité, et il est courant de détenir les deux pour préparer sa retraite.
          </p>
          <h3>L'assurance-vie est-elle vraiment bloquée pendant huit ans ?</h3>
          <p>
            Non. Un rachat reste possible à tout moment, quelle que soit l'ancienneté du contrat,
            sauf supports illiquides. Les huit ans ne changent que l'impôt sur les gains retirés.
          </p>
          <h3>Le PEA permet-il d'investir hors d'Europe ?</h3>
          <p>
            Non, le PEA est réservé aux actions de sociétés européennes et à certains fonds
            éligibles qui respectent ce critère de composition. Pour investir hors d'Europe,
            les unités de compte d'une assurance-vie offrent un choix plus large.
          </p>
          <h3>Que se passe-t-il si je retire de l'argent du PEA avant les cinq ans ?</h3>
          <p>
            Un retrait avant ce délai entraîne en principe la clôture du plan et la perte de son
            avantage fiscal. Il existe des exceptions légales limitées, par exemple certains cas
            de création ou reprise d'entreprise ou de licenciement. En assurance-vie, un rachat
            partiel ne clôture jamais le contrat.
          </p>
          <h3>Faut-il privilégier le PEA ou l'assurance-vie pour transmettre un capital ?</h3>
          <p>
            L'assurance-vie. Elle prévoit un abattement dédié par bénéficiaire, alors que le PEA
            se clôture au décès et rejoint la succession selon les règles de droit commun, sans
            abattement propre.
          </p>
          <h3>Les frais d'un contrat d'assurance-vie sont-ils négociables ?</h3>
          <p>
            Les frais d'entrée le sont souvent, en particulier en réseau bancaire et quand le
            montant versé est significatif. Les frais de gestion annuels se négocient moins
            fréquemment, mais rien n'empêche de poser la question avant de signer.
          </p>

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé : chaque situation doit faire l'objet d'une étude individuelle. Les
              montants, abattements et taux cités sont les barèmes en vigueur en{" "}
              {HYPOTHESES_MAJ}, susceptibles d'évoluer à chaque loi de finances ; les rendements
              mentionnés sont des constats passés datés, et les performances passées ne
              préjugent pas des performances futures.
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
