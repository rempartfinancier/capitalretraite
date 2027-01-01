import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  RETRAITE_PROGRESSIVE_CUMUL,
  RENDEMENTS,
  FRAIS_TYPES,
  FISCALITE,
  HYPOTHESES_MAJ,
  pct,
} from "../components/hypotheses.js";

const R = RETRAITE_PROGRESSIVE_CUMUL;

// Les repères chiffrés viennent de hypotheses.js (datés) ; le détail est dans les guides liés.
const IM = FRAIS_TYPES.immobilierLocatif;
const sources = [
  {
    label: "Service-Public.gouv.fr — Logement : rubrique des fiches pratiques",
    url: "https://www.service-public.gouv.fr/",
  },
  {
    label: "Impots.gouv.fr — Particulier : revenus fonciers, location meublée, impôt sur la fortune immobilière",
    url: "https://www.impots.gouv.fr/particulier",
  },
  {
    label: "Bofip-Impôts — Documentation fiscale officielle (revenus fonciers, BIC, plus-values immobilières)",
    url: "https://bofip.impots.gouv.fr/",
  },
  {
    label: "Légifrance — Code général des impôts et Code civil (usufruit, nue-propriété, succession)",
    url: "https://www.legifrance.gouv.fr/",
  },
  {
    label: "Autorité des marchés financiers — Placements immobiliers collectifs, dont les SCPI : informations pour les épargnants",
    url: "https://www.amf-france.org/",
  },
];

export default function GuidePilierImmobilierRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide complet</span>
          <h1>Immobilier et retraite : le guide complet</h1>
          <p className="sub">
            Faut-il en acheter, sous quelle forme, avec ou sans crédit, avec quel impôt, et que faire du
            bien une fois à la retraite. Mis à jour le {R.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> l'immobilier peut financer une partie de votre retraite,
              mais il demande du temps, se revend lentement et peut perdre de la valeur. Vous pouvez
              louer un logement en direct, nu ou meublé, acheter des parts de SCPI ou investir en
              nue-propriété. Ce guide résume chaque solution, son financement, sa fiscalité et ses
              risques, puis renvoie vers l'article qui la traite en détail.
            </p>
            <p>
              <strong>Les rendements ({HYPOTHESES_MAJ}) :</strong> les rendements locatifs
              bruts constatés se situent, selon les villes, autour de {pct(RENDEMENTS.locatifDirect.min)} à{" "}
              {pct(RENDEMENTS.locatifDirect.max)} en location nue et de {pct(RENDEMENTS.lmnp.min)} à{" "}
              {pct(RENDEMENTS.lmnp.max)} en meublé ; le taux de distribution moyen des SCPI publié
              pour {RENDEMENTS.scpi.periode} était d'environ {pct(RENDEMENTS.scpi.moyen)}. Ce sont
              des chiffres bruts et passés (estimations de marché), avant vacance, travaux, frais et
              fiscalité. Rien ne garantit qu'ils se maintiendront.
            </p>
          </div>

          <p>
            Prenons un exemple fictif : un couple de cinquante ans, propriétaire de sa résidence
            principale, pense à un deuxième bien « pour la retraite ». Il peut louer en direct ou
            acheter des parts de SCPI, emprunter ou non, agir maintenant ou attendre. Chaque choix a
            des conséquences sur l'impôt, le budget et la famille.
          </p>
          <p>
            Lisez les parties dans l'ordre si le sujet est nouveau pour vous, ou allez directement à celle
            qui vous concerne.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#pourquoi">Pourquoi (ou pourquoi pas) de l'immobilier pour sa retraite ?</a></li>
              <li><a href="#vehicule">Location directe, SCPI ou démembrement : que choisir ?</a></li>
              <li><a href="#financer">Comment financer : comptant ou à crédit ?</a></li>
              <li><a href="#fiscalite">Quelle fiscalité pour les revenus et la revente ?</a></li>
              <li><a href="#risques">Quels risques et quelle liquidité ?</a></li>
              <li><a href="#retraite">Et à la retraite : revenus, vente, transmission ?</a></li>
              <li><a href="#checklist">Les questions à se poser avant d'acheter</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre avis</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <h2 id="pourquoi">Pourquoi (ou pourquoi pas) de l'immobilier pour sa retraite ?</h2>
          <p>
            Un loyer versé régulièrement ressemble à un complément de pension, et un bien se transmet. En
            face, il y a des coûts, du temps de gestion et une revente qui peut être longue. Demandez-vous
            donc d'abord si l'immobilier a sa place dans votre patrimoine, et ce que le même argent
            donnerait dans une assurance-vie ou un PER.
          </p>
          <p>
            Raisonnez en revenu net. À l'achat, les frais de notaire dans l'ancien représentent environ{" "}
            {pct(IM.fraisNotaireAncien.min)} à {pct(IM.fraisNotaireAncien.max)} du prix (estimation,{" "}
            {HYPOTHESES_MAJ}). Une gestion locative déléguée coûte de {pct(IM.fraisGestionLocative.min)} à {pct(IM.fraisGestionLocative.max)}{" "}
            des loyers, sans compter la taxe foncière, les charges non récupérables, la vacance et les
            travaux.
          </p>
          <p>
            Les indépendants et les professionnels libéraux, dont la pension de base est souvent plus
            faible que celle d'un salarié, envisagent fréquemment l'immobilier comme complément : voir
            nos pages{" "}
            <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>. La page{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> présente les autres
            placements.
          </p>
          <ul>
            <li><a href="/strategies/immobilier-retraite">Stratégie immobilier-retraite : le flux plutôt que la pierre</a></li>
            <li><a href="/guide/immobilier-locatif-ou-assurance-vie">Immobilier locatif ou assurance-vie pour préparer sa retraite</a></li>
            <li><a href="/guide/per-ou-immobilier-locatif">PER ou immobilier locatif : lequel privilégier pour transmettre</a></li>
            <li><a href="/guide/cinq-erreurs-investissement-locatif-retraite">Les 5 erreurs les plus coûteuses de l'investissement locatif retraite</a></li>
            <li><a href="/guide/combien-coute-un-investissement-locatif">Combien coûte réellement un investissement locatif</a></li>
            <li><a href="/guide/combien-faut-il-epargner-pour-la-retraite">Combien épargner pour sa retraite : la place de l'immobilier dans le total</a></li>
          </ul>

          <h2 id="vehicule">Location directe, SCPI ou démembrement : que choisir ?</h2>
          <p>
            Tout dépend du temps que vous voulez y consacrer, de la somme dont vous disposez et du
            moment où vous avez besoin d'un revenu.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Solution</th>
                  <th>Principe</th>
                  <th>Implication</th>
                  <th>À lire</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Location nue ou meublée en direct</td>
                  <td>Vous achetez un logement et le louez vous-même</td>
                  <td>Forte (gestion, travaux, vacance)</td>
                  <td><a href="/guide/lmnp-ou-locatif-nu">LMNP ou locatif nu</a></td>
                </tr>
                <tr>
                  <td>SCPI</td>
                  <td>Vous détenez des parts d'un portefeuille immobilier géré par une société</td>
                  <td>Faible (délégation), mais revenu variable</td>
                  <td><a href="/guide/scpi-preparer-sa-retraite">SCPI et retraite</a></td>
                </tr>
                <tr>
                  <td>Démembrement (nue-propriété)</td>
                  <td>Vous achetez la nue-propriété, l'usufruit revenant à un tiers pour une durée</td>
                  <td>Très faible pendant le démembrement, pas de revenu avant la fin</td>
                  <td><a href="/guide/demembrement-nue-propriete-retraite">Démembrement et nue-propriété</a></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            <strong>Location meublée (LMNP).</strong> Le statut séduit par son régime fiscal. Avant de
            vous décider, regardez aussi ce qui se passe à la revente et, en résidence gérée, si
            l'exploitant est solide :
          </p>
          <ul>
            <li><a href="/guide/lmnp-ou-locatif-nu">LMNP ou locatif nu : lequel choisir pour la retraite ?</a></li>
            <li><a href="/guide/lmnp-reforme-amortissement-plus-value">LMNP : amortissement et plus-value, réintégration à la revente</a></li>
            <li><a href="/guide/lmnp-residence-geree-retraite">LMNP en résidence gérée : senior, EHPAD, étudiante</a></li>
            <li><a href="/guide/lmnp-risques">LMNP : les risques à connaître avant d'acheter</a></li>
          </ul>
          <p>
            <strong>SCPI.</strong> Une société gère les immeubles à votre place. Le revenu n'est pas
            garanti, la valeur des parts varie et la revente est parfois longue. Vous pouvez détenir
            les parts en direct, dans une assurance-vie ou dans un PER, et l'impôt ne sera pas le même.
          </p>
          <ul>
            <li><a href="/guide/scpi-preparer-sa-retraite">SCPI et retraite : comment s'en servir pour préparer ses revenus</a></li>
            <li><a href="/guide/scpi-assurance-vie-ou-per">SCPI en direct, en assurance-vie ou dans un PER</a></li>
            <li><a href="/guide/scpi-fiscalite-revenus-plus-values">Fiscalité des SCPI : revenus fonciers, revenus étrangers, plus-values, IFI</a></li>
          </ul>
          <p>
            Nous ne comparons pas ici les sociétés de gestion ni les SCPI une par une. Des sites spécialisés
            le font, comme{" "}
            <a href="https://immobilierpassif.com" target="_blank" rel="noopener noreferrer">immobilierpassif.com</a>{" "}
            ou{" "}
            <a href="https://scpirentable.fr" target="_blank" rel="noopener noreferrer">scpirentable.fr</a>.
          </p>
          <p>
            <strong>Démembrement.</strong> En achetant la nue-propriété, vous n'avez pas de revenus
            imposables pendant la durée du démembrement. En échange, l'argent est bloqué et ne
            rapporte rien avant la fin :{" "}
            <a href="/guide/demembrement-nue-propriete-retraite">démembrement et nue-propriété pour préparer sa retraite</a>.
          </p>

          <h2 id="financer">Comment financer : comptant ou à crédit ?</h2>
          <p>
            Le crédit permet d'acheter plus que ce que l'épargne autorise. Il amplifie aussi les pertes si
            le loyer ou le prix du bien déçoivent, et la mensualité reste due même quand le logement est
            vide. À l'approche de la retraite, regardez la date de la dernière échéance : après votre
            départ, vous rembourserez avec des revenus plus faibles.
          </p>
          <ul>
            <li><a href="/guide/scpi-a-credit-ou-comptant">SCPI à crédit ou au comptant : que change l'emprunt à l'approche de la retraite</a></li>
            <li><a href="/guide/combien-coute-un-investissement-locatif">Combien coûte un investissement locatif : frais, charges, fiscalité</a></li>
            <li><a href="/guide/cinq-erreurs-investissement-locatif-retraite">Les erreurs de financement à éviter</a></li>
          </ul>

          <h2 id="fiscalite">Quelle fiscalité pour les revenus et la revente ?</h2>
          <p>
            Une location vide produit des revenus fonciers, une location meublée des bénéfices industriels
            et commerciaux. Dans les deux cas, vous payez l'impôt sur le revenu et les prélèvements
            sociaux. S'y ajoutent un impôt sur l'éventuelle plus-value à la revente et parfois l'impôt sur la fortune
            immobilière. Les règles dépendent du type d'investissement, de la durée de détention et du
            statut du bien.
          </p>
          <p>
            Les plafonds, les régimes et les taux changent régulièrement : faites vérifier la règle
            applicable à votre cas par l'administration fiscale ou un professionnel avant de vous
            décider. Les revenus fonciers et immobiliers supportent des prélèvements sociaux de {pct(FISCALITE.prelevementsSociaux.immobilier)} ({HYPOTHESES_MAJ}), taux
            distinct de celui des revenus de placements financiers.
          </p>
          <ul>
            <li><a href="/guide/scpi-fiscalite-revenus-plus-values">Fiscalité des SCPI</a></li>
            <li><a href="/guide/lmnp-reforme-amortissement-plus-value">LMNP : amortissement et plus-value</a></li>
            <li><a href="/guide/lmnp-ou-locatif-nu">LMNP ou locatif nu : lecture fiscale comparée</a></li>
            <li><a href="/guide/per-ou-immobilier-locatif">PER ou immobilier locatif : lecture fiscale et transmission</a></li>
          </ul>

          <h2 id="risques">Quels risques et quelle liquidité ?</h2>
          <p>
            Un logement se vend en plusieurs mois, parfois avec une décote. Entre-temps, les loyers peuvent
            baisser, le bien peut rester vide et des travaux peuvent devenir nécessaires. Le risque est plus fort
            encore si tout votre argent est dans un seul bien ou une seule ville. Les parts de SCPI sont
            moins faciles à revendre qu'un placement coté en Bourse, et leur valeur peut baisser.
          </p>
          <p>
            Les frais de souscription des SCPI classiques se situent historiquement
            entre {pct(FRAIS_TYPES.scpiEntree.min)} et {pct(FRAIS_TYPES.scpiEntree.max)} du prix de
            la part (certaines SCPI récentes affichent 0 % à l'entrée avec des frais de gestion plus
            élevés). Il faut donc plusieurs années de détention pour les amortir, et la revente peut se
            faire sous le prix de souscription.
          </p>
          <ul>
            <li><a href="/guide/cinq-erreurs-investissement-locatif-retraite">Les 5 erreurs les plus coûteuses de l'investissement locatif</a></li>
            <li><a href="/guide/lmnp-risques">LMNP : les risques à connaître avant d'acheter</a></li>
            <li><a href="/guide/lmnp-residence-geree-retraite">Résidence gérée : ce que vaut ce revenu pour la retraite</a></li>
            <li><a href="/guide/immobilier-locatif-ou-assurance-vie">Immobilier locatif ou assurance-vie : lequel se récupère le plus facilement ?</a></li>
          </ul>

          <h2 id="retraite">Et à la retraite : revenus, vente, transmission ?</h2>
          <p>
            Une fois à la retraite, vous pouvez garder le bien et ajouter les loyers à vos pensions, le
            vendre, le donner ou le démembrer. Les loyers sont imposés avec vos pensions. Si vous voulez
            transmettre, préparez-le à l'avance, en tenant compte de vos autres placements.
          </p>
          <ul>
            <li><a href="/guide/immobilier-a-la-retraite-revenus-transmission">Immobilier à la retraite : revenus complémentaires, vente et transmission</a></li>
            <li><a href="/guide/demembrement-nue-propriete-retraite">Démembrement et nue-propriété</a></li>
            <li><a href="/guide/donation-ou-assurance-vie-transmission">Donation ou assurance-vie : transmettre à ses enfants</a></li>
            <li><a href="/guide/epargne-retraite-en-couple-et-transmission">Épargne retraite en couple et transmission</a></li>
            <li><a href="/strategies/decumulation">Décumulation : convertir son capital en revenus</a></li>
            <li><a href="/guide/ordre-de-decaissement-retraite">Ordre de décaissement : quelle place pour l'immobilier</a></li>
          </ul>

          <h2 id="checklist">Les questions à se poser avant d'acheter</h2>
          <ol>
            <li>L'immobilier a-t-il sa place dans mon patrimoine, ou suis-je déjà concentré sur ma résidence principale ?</li>
            <li>Suis-je prêt à gérer un bien, ou vaut-il mieux déléguer ?</li>
            <li>Le revenu attendu couvre-t-il charges, impôts et vacance, avec une marge de prudence ?</li>
            <li>Que se passe-t-il si je dois vendre dans cinq ans ?</li>
            <li>Mon financement reste-t-il supportable si mes revenus baissent à la retraite ?</li>
            <li>Quelle fiscalité à l'entrée, en cours de détention et à la revente ?</li>
            <li>Comment le bien sera-t-il transmis, et à qui ?</li>
          </ol>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>L'immobilier est-il un bon placement pour la retraite ?</h3>
          <p>
            Il peut l'être en complément d'autres placements, si vous avez du temps devant vous et de quoi
            supporter quelques mois sans loyer ou une baisse de valeur. Il convient moins si votre
            patrimoine se résume déjà à votre logement ou si vous risquez de devoir vendre vite.
          </p>
          <h3>Vaut-il mieux investir en direct ou en SCPI ?</h3>
          <p>
            La location directe demande du temps et tout repose sur un seul bien. La SCPI répartit
            l'argent entre plusieurs immeubles et s'occupe de la gestion, mais le revenu n'est pas
            garanti. Voir{" "}
            <a href="/guide/scpi-preparer-sa-retraite">SCPI et retraite</a> et{" "}
            <a href="/guide/lmnp-ou-locatif-nu">LMNP ou locatif nu</a>.
          </p>
          <h3>Peut-on investir à crédit juste avant la retraite ?</h3>
          <p>
            C'est possible, mais une partie du crédit se remboursera sur votre pension, donc avec des
            revenus plus faibles. Nous faisons le calcul dans{" "}
            <a href="/guide/scpi-a-credit-ou-comptant">le guide sur la SCPI à crédit</a>.
          </p>
          <h3>Le LMNP est-il toujours avantageux ?</h3>
          <p>
            Non. L'impôt à la revente, la solidité de l'exploitant en résidence gérée et les règles
            récentes peuvent réduire son intérêt. Voir{" "}
            <a href="/guide/lmnp-reforme-amortissement-plus-value">LMNP : amortissement et plus-value</a>{" "}
            et <a href="/guide/lmnp-risques">LMNP : les risques</a>.
          </p>
          <h3>Immobilier ou assurance-vie : lequel choisir ?</h3>
          <p>
            L'immobilier peut verser un revenu régulier, l'assurance-vie se récupère plus facilement, et
            les deux ne se transmettent pas de la même façon. On les combine souvent. Notre
            comparaison{" "}
            <a href="/guide/immobilier-locatif-ou-assurance-vie">immobilier locatif ou assurance-vie</a>{" "}
            en détaille les critères.
          </p>
          <h3>Quel rendement attendre d'un investissement locatif pour la retraite ?</h3>
          <p>
            Aucun rendement n'est garanti. Les rendements bruts constatés ({HYPOTHESES_MAJ}) vont d'environ {pct(RENDEMENTS.locatifDirect.min)} à{" "}
            {pct(RENDEMENTS.lmnp.max)} selon la ville et le statut ; le rendement net, après
            vacance, travaux, charges et fiscalité, est sensiblement plus bas.
          </p>
          <h3>Faut-il rembourser son crédit avant de partir à la retraite ?</h3>
          <p>
            C'est plus confortable, car la même mensualité pèse plus lourd sur une pension que sur un
            salaire. Avec un taux bas et une épargne suffisante, on peut toutefois préférer garder son
            crédit. Le <a href="/simulateur-retraite">simulateur de retraite</a> aide à estimer la
            baisse de revenus, et notre page{" "}
            <a href="/guide/rembourser-credit-immobilier-avant-retraite">rembourser son crédit ou garder son épargne</a>{" "}
            compare les deux choix.
          </p>
          <h3>Que faire du bien locatif à la retraite ?</h3>
          <p>
            Vous pouvez le conserver, le vendre, le donner ou le démembrer. Les conséquences fiscales et
            familiales de chaque choix sont détaillées dans{" "}
            <a href="/guide/immobilier-a-la-retraite-revenus-transmission">immobilier à la retraite</a>.
          </p>

          <h2 id="synthese">Notre avis</h2>
          <p>
            L'immobilier a sa place dans une retraite s'il ne représente pas tout votre patrimoine, si vous
            avez chiffré le revenu net avant d'acheter et si vous pouvez attendre pour revendre. Quand
            l'une de ces conditions manque, un placement plus facile à récupérer vous rendra
            probablement plus de services.
          </p>
          <p>
            Avant de chercher un bien, estimez vos besoins avec le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> et parcourez le{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">guide complet pour préparer sa retraite</a>.
            Si vous préférez en parler avec nous, réservez un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>.
          </p>

          <h2>Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/scpi-ou-lmnp-pour-completer-sa-retraite">SCPI ou LMNP pour compléter sa retraite</a></li>
            <li><a href="/guide/comment-choisir-une-scpi-checklist">Comment choisir une SCPI : la check-list</a></li>
            <li><a href="/guide/revenus-locatifs-et-retraite-cumul-impots-cotisations">Revenus locatifs et retraite : cumul, impôts, cotisations</a></li>
            <li><a href="/guide/investir-100000-euros-pour-la-retraite">Investir 100 000 € pour la retraite</a></li>
            <li><a href="/guide/preparer-sa-retraite-guide-complet">Préparer sa retraite : le guide complet</a></li>
            <li><a href="/strategies/immobilier-retraite">Stratégie immobilier-retraite</a></li>
            <li><a href="/guide/meilleure-enveloppe-retraite">Quelle est la meilleure enveloppe pour préparer sa retraite ?</a></li>
            <li><a href="/guides">Tous nos guides retraite</a></li>
          </ul>

          <h2 id="sources">Sources officielles</h2>
          <p>Sources consultées en novembre 2026 :</p>
          <ul>
            {sources.map((src) => (
              <li key={src.url}>
                <a href={src.url} target="_blank" rel="noopener noreferrer">
                  {src.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="note">
            <p>
              Ce guide est général et ne constitue pas un conseil personnalisé ni une
              recommandation d'investissement. L'immobilier, en direct comme via des parts de
              société, comporte un risque de perte en capital, de vacance et d'illiquidité ; les
              performances passées ne préjugent pas des performances futures. La fiscalité évolue
              : vérifiez-la auprès de l'administration ou d'un professionnel.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Un achat immobilier en vue pour votre retraite ?" />
    </>
  );
}
