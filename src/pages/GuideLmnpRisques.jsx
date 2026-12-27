import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  RENDEMENTS,
  FISCALITE,
  IMMO,
  HYPOTHESES_MAJ,
  pct,
} from "../components/hypotheses.js";

export default function GuideLmnpRisques() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Location meublée</span>
          <h1>LMNP : les risques à connaître avant d'acheter</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> en LMNP, l'amortissement réduit bel et bien l'impôt sur les
              loyers. En face, il y a six risques : la dépendance à un exploitant, un marché de
              revente plus étroit, la vacance, le coût de la comptabilité, la gestion quand vous louez
              en direct, et une réforme récente (loi de finances pour 2025) qui alourdit l'impôt sur la
              plus-value à la revente. Ce surcoût varie avec la durée de détention et le montant
              amorti.
            </p>
          </div>
          <p>
            Le statut LMNP (loueur en meublé non professionnel) sert beaucoup à vendre de
            l'immobilier, surtout en résidence de services. Les brochures mettent en avant
            l'amortissement et l'impôt allégé, et parlent beaucoup plus rarement des risques. Aucun
            n'interdit d'acheter, mais mieux vaut les connaître avant de signer. Nous les prenons
            un par un, avec ce que vous pouvez faire pour chacun.
          </p>
          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#amortissement">L'amortissement et le coût du régime réel</a></li>
              <li><a href="#reforme">La réforme fiscale : ce qu'elle change à la revente</a></li>
              <li><a href="#exploitant">La dépendance à l'exploitant</a></li>
              <li><a href="#liquidite">Une revente plus difficile</a></li>
              <li><a href="#vacance">Vacance locative et comptabilité</a></li>
              <li><a href="#direct">Le LMNP en direct, hors résidence gérée</a></li>
              <li><a href="#tableau">Les six risques en un tableau</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Faut-il quand même acheter en LMNP ?</a></li>
            </ol>
          </div>

          <h2 id="amortissement">L'amortissement et le coût du régime réel</h2>
          <p>
            L'amortissement permet de déduire chaque année, du revenu locatif imposable, une
            fraction de la valeur du bien et du mobilier, alors que vous n'avez rien déboursé
            cette année-là. C'est légal, et c'est ce qui rend le statut si populaire : l'impôt sur
            les loyers peut être effacé en bonne partie, voire en totalité, pendant plusieurs
            années.
          </p>
          <p>
            Il existe toutefois deux régimes fiscaux, et un seul donne droit à l'amortissement. Le micro-BIC (régime
            simplifié des bénéfices industriels et commerciaux) applique un abattement forfaitaire
            de {IMMO.lmnp.microBicLongueDureeAbattement} % sur les loyers perçus (sous un plafond de recettes de{" "}
            {IMMO.lmnp.microBicLongueDuree.toLocaleString("fr-FR")} € pour les revenus 2025, en
            location de longue durée), sans aucune formalité comptable. C'est simple, mais souvent
            moins avantageux dès que les charges réelles ou l'amortissement dépassent ce forfait.
            Le régime réel permet de déduire les charges effectives et d'amortir le bien. En
            échange, il exige une vraie comptabilité, avec bilan et liasse fiscale, généralement
            confiée à un professionnel.
          </p>

          <h2 id="reforme">La réforme fiscale : ce qu'elle change à la revente</h2>
          <p>
            Quand vous revendez un bien loué en LMNP au régime réel, les amortissements déduits
            pendant la détention sont désormais réintégrés dans le calcul de la plus-value. La base
            taxable augmente. Auparavant, ils n'étaient pas pris en compte : vous gagniez pendant la
            location sans rien rendre à la vente.
          </p>
          <p>
            Cette réintégration résulte de l'article 84 de la loi de finances pour 2025
            (loi n° 2025-127 du 14 février 2025) et vise les cessions intervenues à partir de la
            mi-février 2025. Le prix d'achat retenu pour calculer la plus-value est diminué des
            amortissements déduits, et la plus-value imposable augmente d'autant. Des
            exceptions existent pour certaines résidences (étudiantes, médico-sociales,
            résidences-services pour personnes âgées ou handicapées sous conditions) ; les résidences
            de tourisme et d'affaires paraissent concernées.
          </p>
          <p>
            L'effet pèse surtout sur les reventes précoces, quand les abattements pour durée de
            détention sont encore faibles : l'exonération d'impôt sur le revenu sur la plus-value
            n'est complète qu'après {IMMO.scpiFiscalite.pvExonerationIRAnnees} ans de détention, et celle des
            prélèvements sociaux après {IMMO.scpiFiscalite.pvExonerationPSAnnees} ans. Il s'atténue ensuite avec
            la durée. Un exemple chiffré et simplifié, qui n'est pas une prévision, figure dans{" "}
            <a href="/guide/lmnp-reforme-amortissement-plus-value">
              LMNP : amortissement et plus-value, ce que change la réintégration à la revente
            </a>
            . Les règles peuvent encore bouger : des dispositions sur l'amortissement en
            meublé figuraient au projet de loi de finances pour 2027, non adopté à la date de
            cette page ({IMMO.maj}).
          </p>
          <div className="note">
            <p>
              Avant d'acheter en LMNP au régime réel, ou de vendre un bien que vous détenez déjà,
              faites chiffrer cet impôt par un professionnel (expert-comptable, notaire ou
              conseiller en gestion de patrimoine), selon la date de vente que vous envisagez. Il
              doit figurer dans le calcul de rentabilité dès l'achat.
            </p>
          </div>

          <h2 id="exploitant">La dépendance à l'exploitant</h2>
          <p>
            Dans une résidence de services gérée (étudiante, senior ou de tourisme), votre locataire
            est un exploitant. Vous signez avec lui un bail commercial, il sous-loue les logements
            et vous reverse un loyer, généralement garanti par contrat pendant la durée du bail. On
            vous vend de la tranquillité : pas de locataire à chercher, pas de logement vide à
            gérer.
          </p>
          <p>
            En échange, vous dépendez entièrement de cette société. Si elle a des difficultés
            financières, le loyer peut être retardé, réduit, voire interrompu. Au renouvellement
            du bail, elle est en position de force pour demander une baisse, surtout si la
            résidence a mal vieilli ou si le marché local s'est dégradé. Et changer d'exploitant,
            en cours de bail ou à son terme, suppose de convaincre l'ensemble des
            copropriétaires-bailleurs de la résidence. Cela peut prendre du temps et n'aboutit pas
            toujours.
          </p>

          <h2 id="liquidite">Une revente plus difficile</h2>
          <p>
            Un bien en résidence gérée a moins d'acheteurs possibles qu'un logement classique :
            presque uniquement d'autres investisseurs. Avant de faire une offre, ils regardent la
            durée du bail restante, le loyer, la solidité de l'exploitant et le rendement net. La
            vente peut donc traîner, en particulier si le bail arrive à échéance ou si
            l'exploitant traverse une période difficile, deux situations qui coïncident souvent.
          </p>
          <p>
            Le LMNP en direct se revend en principe plus facilement, puisqu'il intéresse aussi
            bien un investisseur qu'un futur occupant. Dans les deux cas, vendre un logement loué
            prend plus de temps que vendre un placement coté. Si vous comptez sur cette somme pour
            une date précise de votre retraite, mettez le bien en vente bien avant.
          </p>

          <h2 id="vacance">Vacance locative et comptabilité</h2>
          <p>
            Même garanti par un bail commercial, un loyer peut baisser ou s'interrompre :
            l'exploitant fait défaut ou renégocie, ou, en location directe, le logement reste vide
            entre deux locataires. Prévoyez ces périodes sans loyer dans votre calcul de
            rentabilité dès l'achat.
          </p>
          <p>
            Au régime réel, il faut aussi tenir une comptabilité : bilan, compte de résultat,
            liasse fiscale. La plupart des propriétaires la confient à un expert-comptable, pour
            un coût annuel de quelques centaines à un millier d'euros environ, selon le cabinet et
            la complexité du dossier (estimation indicative de décembre 2026, non contractuelle ;
            demandez un devis). C'est une charge comme la taxe foncière ou l'assurance du bien, à
            compter dans le rendement net.
          </p>

          <h2 id="direct">Le LMNP en direct, hors résidence gérée</h2>
          <p>
            Le LMNP ne se limite pas aux résidences de services : il s'applique à tout logement
            meublé loué en direct, sans bail commercial ni exploitant intermédiaire. Vous ne dépendez
            plus d'une société, mais vous récupérez tout le travail : chercher le locataire, faire
            les états des lieux, gérer les impayés, entretenir le logement, remplacer le mobilier.
            Vous pouvez le confier à une agence, qui prendra des honoraires. Si vous n'avez ni le
            temps ni l'envie de vous en occuper, comptez ces honoraires dans le rendement net avant
            d'acheter. Notre guide{" "}
            <a href="/guide/lmnp-ou-locatif-nu">LMNP ou locatif nu</a> compare les deux modes de
            location.
          </p>
          <p>
            Le rendement locatif brut constaté en meublé se
            situe, selon les villes, autour de {pct(RENDEMENTS.lmnp.moyen)} en moyenne
            (fourchette {pct(RENDEMENTS.lmnp.min)} à {pct(RENDEMENTS.lmnp.max)}, observatoires des
            loyers {RENDEMENTS.lmnp.periode}). C'est un chiffre avant vacance, travaux et impôt : le
            rendement net de votre projet sera différent, et rien n'assure que les loyers de votre
            ville suivront la même pente.
          </p>

          <h2 id="tableau">Les six risques en un tableau</h2>
          <p>
            Pour chaque risque, son origine et ce que vous pouvez faire avant d'acheter.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Risque</th>
                  <th>Mécanisme</th>
                  <th>Contre-mesure</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Charge comptable du régime réel</td>
                  <td>
                    Seul le régime réel donne accès à l'amortissement, mais il exige bilan et
                    liasse fiscale, généralement confiés à un expert-comptable
                  </td>
                  <td>Budgéter ce coût récurrent dès le calcul de rentabilité initial</td>
                </tr>
                <tr>
                  <td>Réforme fiscale sur la plus-value de revente</td>
                  <td>
                    Les amortissements pratiqués sont désormais réintégrés dans le calcul de la
                    plus-value imposable à la revente, ce qui alourdit la fiscalité, surtout en
                    cas de revente précoce
                  </td>
                  <td>
                    Faire vérifier l'impact par un professionnel du chiffre avant d'acheter ou de
                    vendre ; consulter l'exemple chiffré de notre guide sur la réintégration
                  </td>
                </tr>
                <tr>
                  <td>Dépendance à l'exploitant</td>
                  <td>
                    En résidence gérée, le loyer dépend de la solidité financière de l'exploitant
                    et de sa position de force au renouvellement du bail commercial
                  </td>
                  <td>
                    Étudier la solidité de l'exploitant avant achat ; savoir que changer
                    d'exploitant suppose l'accord de l'ensemble des copropriétaires-bailleurs
                  </td>
                </tr>
                <tr>
                  <td>Revente lente, peu d'acheteurs</td>
                  <td>
                    Un bien en résidence gérée se revend surtout à d'autres investisseurs, qui
                    scrutent le bail restant et la solidité de l'exploitant
                  </td>
                  <td>Prévoir un délai de revente plus long avant la date où l'argent sera nécessaire</td>
                </tr>
                <tr>
                  <td>Vacance locative</td>
                  <td>
                    Même garanti par bail commercial, un loyer n'est jamais à l'abri d'une
                    défaillance, d'une renégociation ou d'une vacance en direct
                  </td>
                  <td>Intégrer une hypothèse de vacance réaliste au calcul de rentabilité dès l'achat</td>
                </tr>
                <tr>
                  <td>Gestion à votre charge en LMNP direct</td>
                  <td>
                    Hors résidence gérée, la recherche de locataire, les impayés et l'entretien
                    reviennent à l'investisseur ou à une agence rémunérée
                  </td>
                  <td>
                    Chiffrer le temps passé ou les honoraires d'une agence avant de choisir la location
                    en direct
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Le LMNP est-il plus risqué que le locatif nu ?</h3>
          <p>
            Pas plus, mais ses risques sont différents. En location nue, vous ne dépendez pas d'un
            exploitant et la comptabilité est plus légère, mais vous n'avez pas droit à
            l'amortissement. La comparaison complète est dans{" "}
            <a href="/guide/lmnp-ou-locatif-nu">LMNP ou locatif nu</a>.
          </p>
          <h3>Peut-on éviter tous ces risques en investissant en LMNP via une SCPI plutôt qu'en direct ?</h3>
          <p>
            Une partie seulement. Une SCPI répartit la vacance et la gestion sur de nombreux biens,
            mais elle a ses propres risques : des frais d'entrée et des parts parfois longues à
            revendre. Pour creuser le sujet, voir{" "}
            <a href="https://scpirentable.fr">scpirentable.fr</a>.
          </p>
          <h3>Faut-il éviter les résidences de services à cause du risque exploitant ?</h3>
          <p>
            Non, mais étudiez ce risque avant l'achat. Vérifiez à chaque fois la solidité financière
            de l'exploitant, son ancienneté sur ce type de résidence et les conditions du bail
            commercial.
          </p>
          <h3>La réintégration des amortissements à la revente s'applique-t-elle au micro-BIC ?</h3>
          <p>
            Non. La réforme ne concerne que le régime réel, le seul où l'on amortit le bien. Au
            micro-BIC, vous n'avez rien à réintégrer à la revente, mais vous n'avez pas non plus
            profité de l'amortissement pendant la location.
          </p>
          <h3>Un bien LMNP mal choisi peut-il devenir invendable ?</h3>
          <p>
            Invendable, le mot est excessif. Mais si l'exploitant est fragile ou si le bail arrive à
            échéance, un bien en résidence gérée peut mettre très longtemps à se vendre, et à un
            prix nettement négocié à la baisse.
          </p>
          <h3>Faut-il renoncer au LMNP à cause de l'incertitude sur la réforme fiscale ?</h3>
          <p>
            Pas nécessairement. L'avantage fiscal pendant la location existe toujours ; ce qui est
            incertain, c'est l'impôt à la revente, selon votre durée de détention et d'éventuelles
            évolutions de la loi. Faites-le vérifier par un professionnel avant de vous engager, et
            prévoyez de garder le bien longtemps plutôt que de le revendre vite.
          </p>

          <h2 id="synthese">Faut-il quand même acheter en LMNP ?</h2>
          <p>
            Oui, si vous comptez garder le bien longtemps : l'amortissement reste un avantage
            significatif, et la réforme pèse moins après de longues années de détention. Si vous
            pensez revendre au bout de quelques années, ou si vous ne voulez ni dépendre d'un
            exploitant ni vous occuper d'un locataire, le LMNP vous convient mal. Dans tous les
            cas, regardez aussi quelle part de votre patrimoine est déjà dans la pierre.
          </p>
          <p>
            Pour la suite, nos guides{" "}
            <a href="/guide/combien-coute-un-investissement-locatif">
              combien coûte un investissement locatif
            </a>{" "}
            et <a href="/guide/cinq-erreurs-investissement-locatif-retraite">
              cinq erreurs sur l'investissement locatif à la retraite
            </a>{" "}
            donnent les coûts et les erreurs à éviter. La page{" "}
            <a href="/strategies/immobilier-retraite">immobilier et retraite</a> compare le LMNP
            aux autres façons d'investir dans la pierre, et le guide de la{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> aux autres
            placements. Pour savoir combien il vous manquera, utilisez le{" "}
            <a href="/simulateur-retraite">simulateur retraite</a> ou prenez rendez-vous pour un{" "}
            <a href="/bilan-retraite">bilan retraite</a>.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé. Les loyers et la valeur du bien ne sont jamais garantis : vous pouvez ne
              pas récupérer tout le capital investi. Les montants et taux cités sont ceux en
              vigueur en {HYPOTHESES_MAJ}, notamment les prélèvements sociaux, de{" "}
              {pct(FISCALITE.prelevementsSociaux.immobilier)} sur les revenus fonciers et de{" "}
              {pct(IMMO.lmnp.psMeuble)} sur les revenus de location meublée. Ils peuvent changer à
              chaque loi de finances. Les rendements mentionnés sont des constats passés, qui ne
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
