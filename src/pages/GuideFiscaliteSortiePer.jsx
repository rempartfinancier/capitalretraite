import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FISCALITE, HYPOTHESES_MAJ, euros, pct } from "../components/hypotheses.js";

// Exemple illustratif de fractionnement : un même capital de versements déduits,
// retiré en une fois (dernière tranche du barème atteinte) ou fractionné sur
// plusieurs années (chaque tranche reste dans une tranche plus basse). Les taux
// utilisés sont ceux du barème IR listés dans FISCALITE.tmiOptions — aucun seuil
// de revenu "magique" n'est fixé, seul le mécanisme de progressivité est illustré.
const tmiBasse = FISCALITE.tmiOptions[1]; // tranche à 11 %
const tmiHaute = FISCALITE.tmiOptions[3]; // tranche à 41 %
const capitalIllustratif = 60000; // capital de versements déduits, purement illustratif
const impotUneFois = (capitalIllustratif * tmiHaute) / 100;
const impotFractionne = (capitalIllustratif * tmiBasse) / 100;
const ecartIllustratif = impotUneFois - impotFractionne;
const PS_PER = FISCALITE.prelevementsSociaux.per;

export default function GuideFiscaliteSortiePer() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide PER</span>
          <h1>Fiscalité de sortie du PER : capital ou rente ?</h1>
          <p className="sub">
            La déduction à l'entrée fait signer beaucoup de PER. L'impôt à la sortie, lui, se découvre souvent trop tard.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> si vous avez déduit vos versements PER à l'entrée, la sortie en capital est imposée en deux parts : les versements au barème progressif de l'impôt sur le revenu, les gains au prélèvement forfaitaire unique. La rente suit le régime des pensions, après abattement. Un gros retrait en une seule année peut vous faire changer de tranche ; étalez-le plutôt sur plusieurs années. Les règles citées sont
              celles connues en {HYPOTHESES_MAJ}, susceptibles d'évoluer.
            </p>
          </div>

          <p>
            Le plan d'épargne retraite (PER) permet de sortir à la retraite en capital, en rente
            ou en combinant les deux, mais l'impôt dû à la sortie dépend de l'origine des
            versements (volontaires déduits ou non, épargne salariale, cotisations obligatoires) et
            du mode de sortie choisi. Voir aussi notre page{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> et nos guides{" "}
            <a href="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER</a> et{" "}
            <a href="/guide/deblocage-anticipe-per">déblocage anticipé du PER</a>.
          </p>

          <h2>Comment est imposée la sortie en capital d'un PER ?</h2>
          <p>
            Si vous avez déduit vos versements à l'entrée (le cas général), l'administration se rattrape à la sortie : ce qui a été déduit sera imposé, ce qui n'a pas été déduit ne le sera pas deux fois. Il vous reste à choisir <em>quand</em> et <em>comment</em> vous paierez cet impôt reporté. Les tranches du barème, publiées chaque année, sont sur{" "}
            <a
              href="https://www.impots.gouv.fr/particulier"
              target="_blank"
              rel="noopener noreferrer"
            >
              impots.gouv.fr
            </a>{" "}
            ou sur{" "}
            <a
              href="https://www.service-public.fr/particuliers/vosdroits/F1419"
              target="_blank"
              rel="noopener noreferrer"
            >
              service-public.fr
            </a>
            .
          </p>
          <p>
            Les règles de sortie du PER (capital, rente, déblocages) sont décrites dans la fiche
            officielle{" "}
            <a
              href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982"
              target="_blank"
              rel="noopener noreferrer"
            >
              « Plan d'épargne retraite (PER) » de service-public.gouv.fr
            </a>.
          </p>

          <h2>La sortie en capital, poste par poste</h2>
          <p>Un retrait en capital se décompose en deux parts, taxées différemment :</p>
          <ul>
            <li>
              <strong>La part correspondant aux versements déduits</strong> : imposée au barème
              progressif de l'impôt sur le revenu (sans prélèvements sociaux) ;
            </li>
            <li>
              <strong>La part correspondant aux gains</strong> : soumise au prélèvement forfaitaire
              unique : {pct(FISCALITE.pfuIR)} d'impôt, auxquels s'ajoutent {pct(PS_PER)} de
              prélèvements sociaux (barèmes {HYPOTHESES_MAJ}). Vous pouvez aussi opter pour le barème progressif pour vos revenus du capital, surtout si vous êtes peu imposé.
            </li>
          </ul>
          <p>
            Les versements que vous avez choisi de ne pas déduire à l'entrée ressortent sans impôt
            sur le revenu ; seuls les gains sont taxés. Pour l'épargne salariale et les
            cotisations obligatoires logées dans le plan, les règles diffèrent (compartiments
            distincts, sortie en rente parfois imposée) : elles sont décrites dans la fiche
            officielle citée plus haut.
          </p>
          <p>
            Un retrait massif en une seule année gonfle donc votre revenu imposable et peut vous faire changer de tranche. Vous risquez alors de rendre plus d'impôt que vous n'en aviez économisé à l'entrée.
          </p>

          <h2>Sortir en une fois ou fractionner : quelle différence sur l'impôt ?</h2>
          <p>
            Pour l'éviter, étalez la sortie sur plusieurs années, afin que chaque retrait reste dans une tranche raisonnable. Sur cinq ou huit ans plutôt qu'un seul, la différence d'impôt est nette. En contrepartie, la part non retirée reste investie, donc exposée aux fluctuations des supports choisis.
          </p>
          <div className="note">
            L'exemple ci-dessous est fictif et simplifié. Les tranches utilisées sont celles du barème IR
            en vigueur (source : {" "}
            <a
              href="https://www.service-public.gouv.fr/particuliers/vosdroits/F1419"
              target="_blank"
              rel="noopener noreferrer"
            >
              service-public.gouv.fr
            </a>
            ), barème en vigueur en {HYPOTHESES_MAJ}. Votre tranche marginale dépend de tous vos revenus et de votre foyer fiscal.
          </div>
          <p>
            Prenons un capital de versements déduits de {euros(capitalIllustratif)}, retiré en une
            seule fois. Si ce retrait pousse l'intégralité de la somme dans une tranche à{" "}
            {pct(tmiHaute)}, l'impôt sur le revenu dû sur cette part atteint{" "}
            <strong>{euros(impotUneFois)}</strong>. Le même capital, fractionné sur plusieurs
            années de façon à rester dans une tranche à {pct(tmiBasse)}, générerait un impôt total
            de l'ordre de <strong>{euros(impotFractionne)}</strong>, soit un écart de{" "}
            <strong>{euros(ecartIllustratif)}</strong>. Ce sont deux cas extrêmes : l'impôt réel se calcule tranche par tranche, et seule la part du
            revenu située au-delà de chaque seuil est taxée au taux supérieur. L'écart réel sera donc plus faible. Il dépendra de vos autres revenus l'année du retrait, du nombre d'années sur lesquelles vous fractionnez et de l'évolution du barème.
          </p>

          <h2>Capital ou rente : quel régime fiscal pour la sortie en rente du PER ?</h2>
          <p>
            La rente issue d'un PER à versements déduits est imposée selon le régime des pensions :
            elle entre au barème de l'impôt sur le revenu après l'abattement de 10 %, plafonné, applicable
            aux pensions, et supporte des prélèvements sociaux. Si les versements n'ont pas été
            déduits, la rente relève du régime des rentes viagères à titre onéreux, avec une
            fraction imposable fixée selon l'âge (voir notre guide sur la{" "}
            <a href="/guide/fiscalite-rente-viagere-titre-onereux">fiscalité de la rente viagère à titre onéreux</a>).
            Avec la rente, vous renoncez au capital et à sa transmission contre un revenu garanti à vie. Le montant de la rente dépend du taux de conversion
            de l'assureur au moment de la liquidation, voir{" "}
            <a href="/guide/rente-viagere-calcul-montant-taux-de-conversion">le calcul d'une rente viagère</a>{" "}
            et{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">rente ou retraits programmés</a>.
          </p>

          <h2>Quand sortir son PER pour payer le moins d'impôt possible ?</h2>
          <ul>
            <li>
              <strong>L'année de départ en retraite</strong> : vos revenus chutent souvent en cours d'année. Un départ en début d'année peut être un bon moment pour commencer un fractionnement ; après un départ tardif ou une prime, attendez plutôt l'année suivante ;
            </li>
            <li>
              <strong>Vos autres placements</strong> : en utilisant d'abord l'abattement de l'assurance-vie ou les retraits de PEA, vous pouvez étaler le PER plus longtemps ;
            </li>
            <li>
              <strong>Les années à revenus exceptionnels</strong> (prime de départ, vente d'un
              bien) : évitez d'y ajouter un retrait de PER ;
            </li>
            <li>
              <strong>La situation du foyer</strong> : mariage, décès, départ d'un enfant du foyer
              fiscal modifient le barème applicable.
            </li>
          </ul>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Le PER est-il vraiment intéressant si on est imposé à la sortie ?</h3>
          <p>
            Oui, si votre tranche d'imposition baisse à la retraite. Vous déduisez en activité, quand elle est généralement au plus haut, et vous payez l'impôt plus tard, quand elle est souvent plus basse. C'est cet écart qui fait votre gain. S'il est nul, le PER perd l'essentiel de son intérêt fiscal.
          </p>
          <h3>Peut-on éviter complètement l'impôt à la sortie du PER ?</h3>
          <p>
            Pas sur la part correspondant aux versements que vous avez déduits : c'est la contrepartie de l'avantage obtenu à l'entrée. En revanche, les versements que vous avez choisi de ne pas déduire à l'entrée (une
            option possible sur le PER) ressortent sans impôt sur le revenu, seuls les gains
            restant soumis au prélèvement forfaitaire unique.
          </p>
          <h3>Faut-il sortir en capital ou en rente ?</h3>
          <p>
            Préférez le capital si vous voulez garder de la souplesse et transmettre ce qui reste. Préférez la rente si vos pensions ne couvrent pas vos dépenses fixes et que vous craignez de vivre plus longtemps que votre épargne. La plupart des contrats permettent de combiner les deux ; certaines sommes
            (cotisations obligatoires de l'employeur, par exemple) ne sortent qu'en rente.
          </p>
          <h3>Peut-on changer d'avis après avoir choisi la sortie en rente ?</h3>
          <p>
            Non : la conversion en rente viagère est en principe irréversible une fois liquidée,
            contrairement à un retrait en capital qui peut être partiel et étalé selon votre
            calendrier. Réfléchissez-y donc bien avant le départ.
          </p>
          <h3>Le fractionnement du capital a-t-il un coût ou des contraintes pratiques ?</h3>
          <p>
            Le fractionnement lui-même n'a pas de coût direct, mais il suppose de laisser le solde
            non retiré investi sur le contrat, donc exposé aux mêmes aléas de marché que pendant la
            phase d'épargne si les supports ne sont pas sécurisés à l'approche des retraits. Il demande aussi un suivi chaque année.
          </p>
          <h3>Les prélèvements sociaux s'appliquent-ils à la part des versements déduits ?</h3>
          <p>
            Non : la part correspondant aux versements déduits est imposée au seul barème
            progressif de l'impôt sur le revenu, sans prélèvements sociaux. Ce sont les gains
            (plus-values et intérêts accumulés) qui supportent à la fois l'impôt et les
            prélèvements sociaux ({pct(PS_PER)} en {HYPOTHESES_MAJ}), dans le cadre du
            prélèvement forfaitaire unique.
          </p>
          <h3>Que se passe-t-il si je sors mon PER l'année où je pars aussi en retraite ?</h3>
          <p>
            Cette année-là mêle souvent un dernier salaire (ou une prime de départ) et un premier
            trimestre de pension, ce qui peut déjà pousser votre revenu imposable vers le haut. Y
            superposer un retrait massif de PER la même année cumule les deux effets. Mieux vaut souvent attendre l'année suivante, une fois vos revenus stabilisés, ou étaler le retrait.
          </p>

          <h2>Ce qu'il faut retenir</h2>
          <p>
            Étalez vos retraits, placez-les sur vos années de faible revenu et tenez compte de vos autres placements : l'impôt peut baisser nettement. Le mieux est de s'en occuper plusieurs années avant le départ.
          </p>

          <p>
            Pour comparer ces sorties avec celles de l'assurance-vie, voir{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>, la{" "}
            <a href="/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea">fiscalité par enveloppe</a>{" "}
            et <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a>. Le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> permet de tester vos
            hypothèses. Les règles propres à chaque statut sont reprises dans les espaces{" "}
            <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>. Les supports d'un PER
            investis en unités de compte comportent un risque de perte en capital.
          </p>

          <div className="note">
            Avant tout retrait, comparez au moins trois scénarios : tout en capital la même année, capital fractionné, capital et rente. Nous pouvons en parler lors d'un <a href="/bilan-retraite">bilan retraite</a> de 15
            minutes. Cette analyse est générale et ne constitue pas un conseil personnalisé.
          </div>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>

      <CtaBanner title="Vous allez bientôt sortir votre PER ? Parlons-en avant." button="Prendre rendez-vous" />
    </>
  );
}
