import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { RENDEMENTS, FRAIS_TYPES, HYPOTHESES_MAJ, PER_PLAFOND, euros, pct } from "../components/hypotheses.js";

export default function GuideIndependantsPerMadelin() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Indépendants</span>
          <h1>Retraite des indépendants : PER individuel ou contrat Madelin ?</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> depuis la loi PACTE (2019), le PER individuel (plan
              d'épargne retraite) a largement remplacé le contrat Madelin pour les nouvelles
              souscriptions, car il permet de sortir en capital, alors que le Madelin impose en principe une rente viagère. Si vous n'avez encore rien ouvert, votre choix est donc fait : ce sera un PER. Si vous détenez un Madelin, il reste valable et rien ne vous oblige à le fermer. Vous pouvez le garder ou le transférer vers un PER, après avoir vérifié ses frais et ses garanties.
            </p>
          </div>
          <p>
            Libéral, artisan, commerçant ou gérant majoritaire : votre expert-comptable vous a sans doute prévenu que votre pension sera nettement plus faible que celle d'un salarié à revenu comparable. Vous avez entendu parler du contrat Madelin, que votre associé plus âgé détient peut-être encore, et du PER, sans que la différence entre les deux soit claire.
          </p>
          <p>
            Prenons un cas fictif : un consultant en profession libérale, la quarantaine, a ouvert un contrat Madelin au début de son activité sur les conseils de son assureur. Doit-il continuer à y verser, ouvrir un PER à côté, ou tout transférer ? La question se pose souvent lors d'un changement de statut, d'une très bonne année ou d'un rendez-vous chez l'expert-comptable.
          </p>
          <p>
            Le contrat Madelin (du nom de la loi de 1994 qui l'a créé) est un produit d'épargne
            retraite réservé aux travailleurs non-salariés (TNS), permettant de déduire les
            cotisations du revenu professionnel imposable en contrepartie d'une épargne bloquée
            jusqu'à la retraite. Le PER individuel (créé par la loi PACTE de 2019, applicable
            depuis octobre 2019) reprend le même principe de déduction à l'entrée, avec des règles de sortie et de transfert plus souples.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#pourquoi">Pourquoi un indépendant a-t-il besoin d'une épargne retraite dédiée ?</a></li>
              <li><a href="#madelin">Le contrat Madelin : ce qu'il reste après la loi PACTE</a></li>
              <li><a href="#per-tns">Le PER individuel pour un indépendant : ce qui a changé</a></li>
              <li><a href="#comparatif">Madelin ou PER : le tableau comparatif</a></li>
              <li><a href="#transfert">Faut-il transférer un ancien contrat Madelin vers un PER ?</a></li>
              <li><a href="#plafond">Quel plafond de déduction fiscale pour un indépendant ?</a></li>
              <li><a href="#gerant-majoritaire">Le cas du gérant majoritaire assimilé TNS</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">En résumé</a></li>
            </ol>
          </div>

          <p>Pour les professions libérales en particulier, notre guide <Link to="/professions-liberales/per-madelin-liberaux">PER ou Madelin pour un libéral</Link> détaille le cas des caisses spécifiques.</p>
          <h2 id="pourquoi">Pourquoi un indépendant a-t-il besoin d'une épargne retraite dédiée ?</h2>
          <p>
            Un salarié cumule plusieurs étages de retraite sans y penser : le régime de base, un
            régime complémentaire obligatoire (Agirc-Arrco), et souvent un dispositif d'épargne
            retraite d'entreprise (PER collectif ou ancien Perco) alimenté en partie par
            l'employeur, parfois complété par un abondement. L'indépendant, lui, cotise sur une
            assiette généralement plus étroite, à des taux et des plafonds différents selon son
            régime d'affiliation (Sécurité sociale des indépendants pour les artisans-commerçants,
            caisses spécifiques pour certaines professions libérales), et personne ne lui verse d'abondement.
          </p>
          <p>
            Ses revenus varient aussi souvent d'une année sur l'autre. La pension est plus difficile à prévoir, et il lui faut une épargne qu'il puisse moduler : verser davantage une bonne année, réduire ou suspendre une année plus difficile. Le régime de base des indépendants suit des règles de calcul
            proches de celles du régime général (trimestres requis, surcote et décote) ; notre guide sur la{" "}
            <a href="/guide/surcote-decote-retraite">surcote et la décote à la retraite</a> s'applique donc, sous réserve des règles propres à votre caisse.
          </p>
          <p>
            C'est pour combler ce manque que le législateur a créé le contrat Madelin en 1994. Le principe n'a pas changé depuis : l'indépendant épargne de lui-même pour sa retraite et déduit ses versements, un peu comme le salarié profite de cotisations patronales qui ne figurent pas sur son revenu imposable.
          </p>

          <h2 id="madelin">Le contrat Madelin : ce qu'il reste après la loi PACTE</h2>
          <p>
            Chaque année, l'indépendant
            verse des cotisations (souvent avec un engagement de régularité, contractuel à
            l'origine), déductibles de son revenu professionnel imposable dans la limite d'un
            plafond propre au statut TNS (voir plus bas). Deux contraintes s'y attachent.
          </p>
          <p>
            La première est la sortie : un contrat Madelin classique ne se dénoue, à la
            retraite, qu'en rente viagère (un revenu régulier versé jusqu'au décès du souscripteur,
            calculé à partir du capital constitué et d'un taux de conversion qui dépend de l'âge de
            liquidation). La sortie en capital y est, sauf exceptions limitées prévues par la
            réglementation (invalidité, cessation d'activité à la suite d'une liquidation
            judiciaire, par exemple), pratiquement fermée. C'est la grande différence avec le PER.
          </p>
          <p>
            La seconde, moins connue, concerne les versements : les contrats Madelin d'origine imposaient une cotisation minimale régulière, sous peine de pénalités ou de réduction de garanties. Cela convient mal à des revenus qui fluctuent. Les contrats plus récents ont assoupli cette clause.
          </p>
          <p>
            Depuis le 1er octobre 2020 et l'application de la loi PACTE, plus aucun nouveau contrat Madelin n'est commercialisé : le PER individuel l'a remplacé. Les contrats ouverts avant restent pleinement valables. Rien ne vous oblige à les liquider ni à les transférer : un Madelin ancien peut continuer à recevoir des versements et à produire ses effets
            jusqu'à la retraite, exactement selon les conditions prévues au contrat d'origine.
          </p>

          <h2 id="per-tns">Le PER individuel pour un indépendant : ce qui a changé</h2>
          <p>
            Le PER individuel fonctionne comme le Madelin pour l'essentiel : versements déductibles
            du revenu professionnel imposable, épargne bloquée jusqu'à la retraite sauf cas de
            déblocage anticipé prévus par la loi (acquisition de la résidence principale,
            invalidité, décès du conjoint, maladie ou accident grave d'un enfant à charge, surendettement, expiration des droits au chômage,
            cessation d'activité à la suite d'une liquidation judiciaire). Il est plus souple sur deux points.
          </p>
          <p>
            D'abord la sortie : à la retraite, un PER individuel peut se dénouer en capital, en
            rente viagère, ou en un mélange des deux, au choix du titulaire au moment du départ.
            C'est utile si vous voulez solder un emprunt professionnel, aider un enfant, ou retirer votre épargne à votre rythme plutôt que de toucher une rente calculée une fois pour toutes. Notre page sur la{" "}
            <a href="/guide/fiscalite-sortie-per">fiscalité de sortie du PER</a> détaille l'impôt sur le capital et sur la rente, selon que les versements ont été
            déduits ou non à l'entrée.
          </p>
          <p>
            Ensuite le transfert : un PER individuel peut être transféré vers un autre PER
            individuel ou vers un PER d'entreprise si l'indépendant change de statut (par exemple
            en devenant salarié), avec des frais de transfert encadrés par la réglementation et
            généralement dégressifs avec l'ancienneté du contrat. Les règles de transfert du Madelin étaient moins précises à l'origine.
          </p>
          <p>
            Au quotidien, un PER individuel récent ressemble beaucoup à une assurance-vie. À l'ouverture, l'épargne est placée par défaut en gestion pilotée, qui la sécurise progressivement à l'approche de la retraite ; vous pouvez choisir la gestion libre et sélectionner vous-même les unités de compte. Notre comparatif{" "}
            <a href="/guide/gestion-pilotee-ou-gestion-libre">gestion pilotée ou gestion libre</a>{" "}
            vaut aussi pour un PER d'indépendant. On y trouve les mêmes supports : fonds en euros (capital garanti par l'assureur, hors
            faillite de celui-ci, pour un rendement modeste, de l'ordre de {pct(RENDEMENTS.fondsEuros.moyen)}{" "} en moyenne de marché en {RENDEMENTS.fondsEuros.periode}) et unités de compte (capital non garanti, en contrepartie d'une
            espérance de rendement supérieure sur longue durée ; les grands indices actions mondiaux ont délivré, historiquement et sur 20 à 30 ans, des moyennes annualisées de
            l'ordre de {pct(RENDEMENTS.ucActionsLongTerme.min)} à {pct(RENDEMENTS.ucActionsLongTerme.max)},
            les performances passées ne préjugeant jamais des performances futures).
          </p>
          <p>
            Les frais varient fortement selon le distributeur. Ceux d'un réseau bancaire traditionnel sont souvent plus élevés, de l'ordre de {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.min)}{" "}
            à {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max)} de gestion par an. Un contrat en ligne coûte moins cher et propose davantage de fonds indiciels (ETF) à frais réduits. Notre guide{" "}
            <a href="/guide/combien-coute-un-per">combien coûte un PER</a> passe en revue tous les frais à vérifier avant de signer.
          </p>

          <h2 id="comparatif">Madelin ou PER : le tableau comparatif</h2>
          <p>
            Les différences, critère par critère, pour un travailleur non salarié.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>Contrat Madelin</th>
                  <th>PER individuel</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Commercialisation</td>
                  <td>Fermée aux nouvelles souscriptions depuis la bascule PACTE ; les contrats existants restent valables</td>
                  <td>Seul produit de ce type ouvert à la souscription pour un TNS aujourd'hui</td>
                </tr>
                <tr>
                  <td>Sortie à la retraite</td>
                  <td>Rente viagère, sauf cas de déblocage anticipé exceptionnels</td>
                  <td>Capital, rente viagère, ou un mélange des deux, au choix du titulaire</td>
                </tr>
                <tr>
                  <td>Déduction fiscale à l'entrée</td>
                  <td>Oui, plafond propre au statut TNS</td>
                  <td>Oui, plafond de même nature (voir section dédiée ci-dessous)</td>
                </tr>
                <tr>
                  <td>Cas de déblocage anticipé</td>
                  <td>Limités (invalidité, cessation d'activité par liquidation judiciaire notamment)</td>
                  <td>Plus nombreux, incluant l'achat de la résidence principale</td>
                </tr>
                <tr>
                  <td>Transfert vers un autre contrat</td>
                  <td>Possible vers un PER, conditions et frais à étudier au cas par cas</td>
                  <td>Cadre de transfert encadré par la réglementation, frais dégressifs avec l'ancienneté</td>
                </tr>
                <tr>
                  <td>Gestion par défaut</td>
                  <td>Variable selon le contrat d'origine, souvent une gestion libre historique</td>
                  <td>Gestion pilotée par défaut à l'ouverture, sauf option contraire du souscripteur</td>
                </tr>
                <tr>
                  <td>Régularité des versements</td>
                  <td>Historiquement plus contraignante (cotisation régulière attendue)</td>
                  <td>Versements libres, sans engagement de régularité</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Regardez d'abord la ligne sur la sortie. Pour choisir entre capital et rente, nos guides sur les{" "}
            <a href="/guide/inconvenients-rente-viagere">inconvénients de la rente viagère</a> et
            sur le choix entre{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">rente ou retraits programmés</a>{" "}
            détaillent les deux options.
          </p>

          <h2 id="transfert">Faut-il transférer un ancien contrat Madelin vers un PER ?</h2>
          <p>
            Pas sans avoir lu le contrat, et méfiez-vous de quiconque vous répond sans l'avoir regardé. Le transfert peut avoir un vrai intérêt : récupérer la liberté de sortie en capital, simplifier une
            épargne retraite dispersée sur plusieurs anciens contrats, ou accéder à une gamme de
            supports plus large et moins coûteuse que celle d'un vieux contrat.
          </p>
          <p>
            Il peut aussi vous coûter : des frais de transfert, qui varient sensiblement d'un assureur à l'autre, et la perte d'une garantie de taux minimum ou de l'ancienneté du contrat. Un Madelin ancien peut aussi comporter des garanties de prévoyance associées (invalidité, décès)
            qu'un transfert vers un PER pur ne reproduit pas forcément à l'identique.
          </p>
          <p>
            Relevez donc quatre choses sur votre contrat : les frais réels, la garantie de taux éventuelle, la clause bénéficiaire et les options de sortie. Mettez-les en face des conditions du transfert. Si vous voulez le faire avec nous, venez avec votre relevé Madelin à un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit</a>.
          </p>

          <h2 id="plafond">Quel plafond de déduction fiscale pour un indépendant ?</h2>
          <p>
            Un travailleur non salarié a son propre plafond, plus large que celui des salariés. Son montant est révisé chaque année.
          </p>
          <p>
            Il se calcule en pourcentage du bénéfice professionnel imposable (le revenu que dégage votre activité avant impôt sur le revenu), avec un taux renforcé sur la tranche de revenu la plus élevée. Ce pourcentage est borné par le plafond annuel de la sécurité sociale (le PASS), un montant de référence fixé chaque année par arrêté. Votre plafond dépend donc à la fois de votre revenu et de la valeur du PASS de l'année.
          </p>
          <p>
            Plus votre revenu professionnel est élevé, plus vous pouvez déduire, dans la limite du plafond global fixé par la loi. Le calcul exact dépend aussi de la déduction déjà utilisée au titre d'un contrat d'entreprise
            si l'indépendant cumule plusieurs statuts dans l'année.
          </p>
          <p>
            Ordre de grandeur (estimation en {HYPOTHESES_MAJ}, à confirmer) : le plafond applicable
            aux travailleurs non salariés correspond en général à 10 % du bénéfice imposable
            (retenu dans la limite de 8 PASS), auxquels s'ajoutent 15 % de la part du bénéfice
            comprise entre 1 et 8 PASS. Avec le PASS 2025 de {euros(PER_PLAFOND.pass2025)}, base des
            versements de 2026, le maximum théorique serait donc d'environ{" "}
            {euros(Math.round(PER_PLAFOND.pass2025 * 1.85))}, et le plancher de{" "}
            {euros(Math.round((PER_PLAFOND.pass2025 * PER_PLAFOND.tauxPlancherPass) / 100))}. Un
            indépendant dont le bénéfice est inférieur à 1 PASS reste sur la seule quotité de 10 %.
            Le montant qui fait foi est celui de votre avis d'impôt.
          </p>
          <div className="note">
            <p>
              Le plafond est recalculé chaque année en fonction du PASS et évolue avec la
              réglementation. Pour le chiffre exact applicable à l'année en cours, consultez{" "}
              <a href="https://www.urssaf.fr" target="_blank" rel="noopener noreferrer">urssaf.fr</a>{" "}
              ou{" "}
              <a href="https://www.service-public.fr" target="_blank" rel="noopener noreferrer">service-public.fr</a>,
              ou faites calculer votre plafond exact par votre expert-comptable à partir de votre
              revenu professionnel de l'année de référence.
            </p>
          </div>
          <p>
            Sur un PER, la part de plafond non utilisée une année peut
            se reporter sur les années suivantes (trois ans pour les plafonds de 2023 à 2025, cinq
            ans à partir de celui de 2026, selon la réglementation en vigueur en {HYPOTHESES_MAJ}).
            C'est précieux quand vos revenus varient : une bonne année, vous versez davantage en utilisant les plafonds laissés de côté. Les règles de report
            des anciens contrats Madelin diffèrent ; elles se vérifient sur votre avis d'impôt et
            avec votre expert-comptable. Recalculez votre versement chaque année plutôt que de reconduire le même chiffre.
          </p>

          <h2 id="gerant-majoritaire">Le cas du gérant majoritaire assimilé TNS</h2>
          <p>
            Le gérant majoritaire de SARL (ou de société assimilée), affilié au régime des
            travailleurs non-salariés au même titre qu'un artisan ou un commerçant, suit des règles
            de calcul de plafond proches de celles décrites plus haut, avec des particularités
            propres à la rémunération de gérance qui ne relèvent pas toujours du même traitement
            qu'un bénéfice professionnel classique. Faites vérifier l'assiette du calcul par votre expert-comptable : selon ce qu'elle retient (rémunération, dividendes éventuels, charges sociales afférentes), votre plafond peut varier sensiblement.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Puis-je encore ouvrir un contrat Madelin aujourd'hui ?</h3>
          <p>
            Non : depuis le 1er octobre 2020, date d'application de la loi PACTE, plus aucun nouveau
            contrat Madelin n'est commercialisé. Pour ouvrir une épargne retraite déductible, vous vous tournerez donc vers un PER individuel.
          </p>
          <h3>Mon contrat Madelin va-t-il disparaître ou devenir obligatoire à transférer ?</h3>
          <p>
            Non, un Madelin déjà ouvert reste pleinement valable et continue de produire ses effets
            selon les conditions d'origine. Rien n'oblige son titulaire à le transférer vers un PER.
          </p>
          <h3>Puis-je sortir en capital d'un vieux contrat Madelin ?</h3>
          <p>
            En principe non, sauf cas de déblocage anticipé prévus par la réglementation
            (invalidité, cessation d'activité par liquidation judiciaire, notamment). La sortie
            normale à la retraite d'un Madelin classique se fait en rente viagère ; c'est
            précisément ce qui pousse certains indépendants à envisager un transfert vers un PER.
          </p>
          <h3>Le plafond de déduction d'un indépendant est-il plus élevé que celui d'un salarié ?</h3>
          <p>
            Il suit un calcul différent, combinant un pourcentage du revenu professionnel et une
            référence au plafond annuel de la sécurité sociale (PASS) ; selon le niveau de revenu,
            il peut être plus favorable ou plus proche de celui d'un salarié. Faites le calcul avec votre expert-comptable.
          </p>
          <h3>Un PER individuel pour indépendant a-t-il les mêmes frais qu'un PER pour salarié ?</h3>
          <p>
            La structure de frais dépend du distributeur (banque traditionnelle, courtier en ligne,
            assureur), et votre statut n'y change rien. Comparez les grilles tarifaires avant de signer : voir notre guide{" "}
            <a href="/guide/combien-coute-un-per">combien coûte un PER</a>.
          </p>
          <h3>Que se passe-t-il pour mon PER-TNS si je cesse mon activité indépendante ?</h3>
          <p>
            Le capital vous reste acquis et reste investi ; il peut être transféré vers un
            autre PER (individuel ou d'entreprise, si vous devenez salarié) dans le cadre de
            transfert prévu par la réglementation. La sortie à la retraite obéit ensuite aux mêmes
            règles que pour tout PER individuel.
          </p>
          <h3>Un gérant majoritaire doit-il choisir un PER-TNS ou un PER classique ?</h3>
          <p>
            Un gérant majoritaire assimilé TNS relève du même régime de déduction que les autres
            indépendants pour son PER individuel ; le calcul du plafond suit des règles proches,
            avec des particularités liées à l'assiette de sa rémunération de gérance à faire
            vérifier au cas par cas.
          </p>

          <h2 id="synthese">En résumé</h2>
          <p>
            Si vous n'avez encore rien ouvert, le Madelin n'est plus une option. Demandez-vous plutôt si un PER vous convient, et à quel prix. Nos guides{" "}
            <a href="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER</a> et{" "}
            <a href="/guide/a-quel-age-commencer-per">à quel âge commencer un PER</a> vous y aideront.
          </p>
          <p>
            Si vous détenez un Madelin, ne le fermez pas par principe. Relevez ses frais, ses garanties et ses options de sortie, puis choisissez : le garder tel quel, ouvrir un PER à côté pour pouvoir sortir en capital, ou le transférer. Et faites recalculer votre plafond de déduction tous les ans. Notre guide{" "}
            <a href="/guide/meilleure-enveloppe-retraite">la meilleure enveloppe retraite</a> compare le PER aux autres placements. Et si votre conjoint est fonctionnaire, lisez aussi notre guide sur la{" "}
            <a href="/guide/retraite-fonctionnaires-completer">retraite des fonctionnaires</a>.
          </p>
          <p>
            Ne misez pas toute votre retraite sur un PER. Une partie des indépendants y ajoute de l'immobilier locatif ou des SCPI (sociétés civiles de placement immobilier) ; sur ce sujet,{" "}
            <a href="https://scpirentable.fr" target="_blank" rel="noopener noreferrer">scpirentable.fr</a>{" "}
            propose une analyse dédiée.
          </p>
          <div className="note">
            <p>
              Cet article décrit des mécanismes généraux applicables aux travailleurs non-salariés ;
              il ne constitue pas un conseil en investissement personnalisé ni un conseil fiscal ou
              social individualisé. Le plafond de déduction exact, les conditions de transfert d'un
              contrat Madelin et le traitement du statut de gérant majoritaire dépendent de votre
              situation précise et doivent être vérifiés avec votre expert-comptable et, pour la
              partie investissement, lors d'un{" "}
              <a href="/bilan-retraite">bilan retraite gratuit</a>. Les chiffres de rendement et de
              frais cités sont des constats passés datés ou des ordres de grandeur ; les performances passées ne préjugent pas des performances futures, et tout capital
              garanti l'est par l'assureur, hors faillite de celui-ci.
            </p>
          </div>
          <p>
            Pour chiffrer l'effort d'épargne nécessaire, vous pouvez utiliser le{" "}
            <a href="/simulateur-retraite">simulateur retraite</a> ; le cadre général est présenté
            dans notre page sur la <a href="/retraite-par-capitalisation">retraite par
            capitalisation</a> et dans l'espace <a href="/independants">indépendants</a>, ainsi que
            dans l'espace <a href="/professions-liberales">professions libérales</a> pour les
            professions réglementées. Les salariés trouveront l'équivalent dans l'espace{" "}
            <a href="/salaries">salariés</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner
        title="Indépendant : faites le point sur votre retraite avec un professionnel"
        button="Réserver mon bilan retraite gratuit"
        to="/bilan-retraite"
      />
    </>
  );
}
