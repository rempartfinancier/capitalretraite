import { Link } from "react-router-dom";
import { BriqueBandeau } from "../components/Parcours.jsx";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { RENDEMENTS, FRAIS_TYPES, FISCALITE, HYPOTHESES_MAJ, euros, pct } from "../components/hypotheses.js";
import { SimulateurCapitalisation } from "../components/Simulateurs.jsx";

export default function StrategieAssuranceVie() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Assurance-vie</span>
          <h1>L'assurance-vie comme outil retraite : la souplesse d'abord</h1>
          <p className="sub">
            Le PER (Plan d'épargne retraite) bloque l'argent jusqu'à la retraite, l'assurance-vie non.
            C'est pour cela qu'elle occupe une place centrale dans beaucoup de stratégies.
          </p>
        </div>
      </section>
      <BriqueBandeau id="av" />

      <section className="section">
        <div className="container prose">
          <h2>Pourquoi l'assurance-vie a sa place dans une stratégie retraite</h2>
          <p>
            Contrairement au PER, l'assurance-vie reste disponible à tout moment : un rachat
            partiel (un retrait, dans le vocabulaire de l'assurance) est possible sans
            condition d'âge. En échange, vous n'avez pas de déduction fiscale à l'entrée.
            C'est un bon compromis si vous n'êtes pas certain de pouvoir vous passer de cet
            argent jusqu'à la retraite.
          </p>

          <h2>Ce qu'il y a à l'intérieur d'un contrat : les supports</h2>
          <p>
            On lit souvent sur les réseaux sociaux que « l'assurance-vie ne rapporte rien ».
            Il est vrai que beaucoup de contrats déçoivent. Mais l'assurance-vie n'est qu'une
            enveloppe, c'est-à-dire un cadre fiscal et juridique : le rendement vient des
            supports que vous y mettez et de la façon dont ils sont gérés. Avant de juger
            votre contrat, regardez donc ce qu'il contient.
          </p>

          <h3>Le fonds en euros : un capital garanti, un rendement limité</h3>
          <p>
            Le fonds en euros est le support sécurisé du contrat. L'assureur y garantit le
            capital versé (hors faillite de sa part) et les intérêts crédités chaque année
            sont définitivement acquis : c'est l'effet cliquet. Pour tenir cette garantie, il
            investit très majoritairement en obligations (des prêts consentis aux États et aux
            grandes entreprises), ce qui limite mécaniquement le rendement.
          </p>
          <p>
            Un détail est souvent découvert trop tard : les prélèvements sociaux (la part des
            prélèvements sur les revenus du capital qui finance la protection sociale) sont
            retenus chaque année sur les intérêts du fonds en euros, que vous retiriez
            l'argent ou non. Leur taux est
            de {pct(FISCALITE.prelevementsSociaux.assuranceVie)} en assurance-vie. La hausse à
            18,6 % appliquée par la LFSS 2026 à d'autres placements ne la concerne pas.
          </p>
          <p>
            En {RENDEMENTS.fondsEuros.periode}, les fonds en euros ont servi
            de {pct(RENDEMENTS.fondsEuros.min)} à {pct(RENDEMENTS.fondsEuros.max)} selon les
            contrats, pour une moyenne de marché autour
            de {pct(RENDEMENTS.fondsEuros.moyen)} (France Assureurs / ACPR, rendement net de
            frais de gestion, avant prélèvements sociaux). L'assureur fixe ce taux chaque
            année et il n'est jamais connu d'avance.
          </p>
          <p>
            Le fonds en euros tient sa promesse : le capital ne baisse jamais en valeur
            affichée. Mais un rendement durablement proche de la cible d'inflation
            de {pct(RENDEMENTS.inflationLongTerme.moyen)} de la Banque centrale européenne ne
            laisse presque aucun gain réel, et il passe nettement en dessous dès que les prix
            accélèrent, comme en 2022-2023. Votre capital perd alors du pouvoir d'achat sans
            qu'aucune moins-value n'apparaisse sur le relevé annuel.
          </p>
          <p>
            L'argent n'est pas non plus disponible du jour au lendemain. Un rachat prend en
            pratique de quelques jours à deux semaines, et le délai légal peut atteindre deux
            mois : ce n'est pas l'endroit où garder son épargne de précaution. Le fonds en
            euros convient bien à l'argent dont vous aurez besoin avec certitude dans moins de
            trois à quatre ans, ou à la part d'un capital que vous sécurisez à l'approche d'un
            projet ou de la retraite. Pour un horizon de dix ou vingt ans, il y a généralement
            mieux à faire.
          </p>
          <div className="note">
            Depuis 2016, la loi Sapin 2 permet aux autorités financières de limiter temporairement les
            rachats sur les contrats d'assurance-vie en cas de crise grave menaçant la stabilité du
            secteur. À notre connaissance, ce dispositif n'a jamais été activé. S'il l'était un jour, ce
            serait pour protéger collectivement les épargnants. Notre guide{" "}
            <Link to="/guide/risques-assurance-vie">les risques réels de l'assurance-vie</Link> passe
            ce sujet et les autres risques en revue.
          </div>

          <h3>Les unités de compte : plus de rendement possible, sans garantie</h3>
          <p>
            Les unités de compte (UC) désignent tous les autres supports du contrat : fonds
            investis en actions, en obligations d'entreprises, en immobilier collectif… Leur
            valeur suit celle des marchés. Le capital n'est pas garanti et fluctue à la hausse
            comme à la baisse : l'assureur s'engage sur le nombre d'unités que vous détenez,
            jamais sur leur prix.
          </p>
          <p>
            Historiquement, la performance de long terme des contrats est venue des unités de
            compte, et surtout des supports actions. Encore faut-il bien les choisir. Entre un
            ETF (fonds indiciel coté, qui réplique un indice de marché pour quelques dixièmes
            de point de frais par an) et certains fonds « maison » nettement plus chargés pour
            un résultat souvent inférieur, l'écart capitalisé sur quinze ou vingt ans devient
            considérable. Notre
            article <Link to="/guide/pourquoi-votre-assurance-vie-rapporte-peu">pourquoi votre
            assurance-vie rapporte peu</Link> le montre en détail.
          </p>
          <p>
            Attention aussi à ne pas confondre fonds obligataire et fonds en euros : le
            premier n'offre aucune garantie en capital, mais peut viser en contrepartie un
            rendement supérieur.
          </p>
          <p>
            Quelle part mettre en unités de compte ? Celle qui peut baisser sans compromettre
            vos projets. Elle dépend de la date à laquelle vous aurez besoin de l'argent et
            des variations que vous supportez sans vendre. Copier l'allocation de quelqu'un
            d'autre n'a donc pas grand intérêt.
          </p>
          <p>
            Les grands indices actions mondiaux ont dégagé des performances de l'ordre
            de {pct(RENDEMENTS.ucActionsLongTerme.min)} à {pct(RENDEMENTS.ucActionsLongTerme.max)} par
            an ({RENDEMENTS.ucActionsLongTerme.periode}, dividendes réinvestis, avant frais et
            fiscalité), au prix de fortes variations et d'années négatives parfois sévères.
            Les fonds obligataires de qualité affichaient
            en {RENDEMENTS.fondsObligataires.periode} des rendements à l'échéance (le
            rendement obtenu si les obligations sont conservées jusqu'à leur terme) de l'ordre
            de {pct(RENDEMENTS.fondsObligataires.min)} à {pct(RENDEMENTS.fondsObligataires.max)},
            sans garantie du capital. Le risque est élevé pour les actions, modéré pour
            l'obligataire.
          </p>

          <h3>Gestion libre ou gestion pilotée</h3>
          <p>
            La plupart des contrats proposent les deux. En gestion libre, vous choisissez
            vous-même les supports et décidez des arbitrages (les transferts d'un support vers
            un autre, réalisés au sein du contrat sans déclencher d'imposition). En gestion
            pilotée, dite aussi profilée ou sous mandat, vous déléguez ces décisions à un
            gérant, qui applique un profil type : « prudent », « équilibré » ou « dynamique ».
          </p>
          <p>
            Vouloir déléguer se comprend très bien : personne n'est obligé de devenir son
            propre gérant pour préparer sa retraite. Mais la gestion pilotée standard, telle
            qu'elle est distribuée à grande échelle, a deux faiblesses. Elle coûte cher : au
            surcoût du mandat, de l'ordre
            de {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} à {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)} par
            an selon nos hypothèses, s'ajoutent les frais des fonds sous-jacents, rarement les
            moins chers du marché. Et le profil type ignore votre horizon, vos autres avoirs
            et votre fiscalité.
          </p>
          <p>
            Le danger le plus documenté se trouve au moment des retraits. Dans un profil
            packagé, toute sortie s'effectue au prorata de l'ensemble des supports : pour
            récupérer une somme, vous vendez en même temps vos actions et vos obligations,
            même si les actions traversent un creux et qu'il aurait suffi de puiser dans la
            partie prudente. Un simple besoin d'argent peut alors vous faire vendre au pire
            moment.
          </p>
          <p>
            La gestion libre évite ce problème, mais elle demande une méthode : définir son
            allocation, la tenir, la sécuriser progressivement. Vous pouvez aussi la
            construire avec un professionnel, sans entrer dans un profil standard. Notre
            guide <Link to="/guide/gestion-pilotee-ou-gestion-libre">gestion pilotée ou
            gestion libre</Link> compare les deux modes,
            et <Link to="/guide/conseiller-ou-gerer-seul-sa-retraite">faut-il un conseiller,
            ou peut-on gérer seul</Link> vous aide à voir si un accompagnement se justifie.
          </p>

          <h3>Simulateur : le poids des frais sur 15 ans</h3>
          <p>
            Le simulateur ci-dessous capitalise un versement mensuel sur la durée de votre
            choix, puis applique la fiscalité d'un rachat après 8 ans. Essayez ceci : gardez
            le même rendement hypothétique, faites passer les frais annuels
            de {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.max)} (contrat en ligne
            économe)
            à {pct( FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.min + FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.min )} (ordre
            de grandeur d'un contrat bancaire traditionnel, frais des supports inclus), et
            comparez le capital à 15 ans.
          </p>
          <p>
            Les frais ne disent pas tout. Ce qui compte à la fin est la performance nette de
            frais et d'impôt, et le service rendu en face. Un contrat un peu plus cher peut se
            défendre s'il s'accompagne d'un vrai conseil. Un contrat chargé sans aucun
            service, difficilement.
          </p>
          <SimulateurCapitalisation enveloppe="av" />

          <h3>Les supports d'un contrat comparés</h3>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Support</th>
                  <th>Garantie du capital</th>
                  <th>Rendement indicatif (constat daté)</th>
                  <th>Niveau de risque</th>
                  <th>Horizon indicatif</th>
                  <th>Frais typiques</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Fonds en euros</td>
                  <td>Oui, par l'assureur (hors faillite de celui-ci), avec effet cliquet</td>
                  <td>
                    {pct(RENDEMENTS.fondsEuros.moyen)} en moyenne en {RENDEMENTS.fondsEuros.periode},
                    avant prélèvements sociaux
                  </td>
                  <td>Faible sur le capital ; risque réel : l'inflation</td>
                  <td>Besoin certain à moins de 3-4 ans, poche de sécurisation</td>
                  <td>Frais de gestion du contrat (rendement affiché déjà net de ces frais)</td>
                </tr>
                <tr>
                  <td>UC obligataires</td>
                  <td>Non : capital non garanti</td>
                  <td>
                    {pct(RENDEMENTS.fondsObligataires.min)} à {pct(RENDEMENTS.fondsObligataires.max)}{" "}
                    à l'échéance ({RENDEMENTS.fondsObligataires.periode})
                  </td>
                  <td>Modéré : le capital peut baisser</td>
                  <td>3 à 8 ans</td>
                  <td>Frais du fonds + frais de gestion du contrat</td>
                </tr>
                <tr>
                  <td>UC actions (fonds et ETF)</td>
                  <td>Non : fluctue à la hausse comme à la baisse</td>
                  <td>
                    {pct(RENDEMENTS.ucActionsLongTerme.min)} à {pct(RENDEMENTS.ucActionsLongTerme.max)}{" "}
                    par an ({RENDEMENTS.ucActionsLongTerme.periode}, avant frais)
                  </td>
                  <td>Élevé : baisses marquées possibles</td>
                  <td>8 ans et plus</td>
                  <td>
                    ETF : {pct(FRAIS_TYPES.contratInternet.fraisSupports.min)} à{" "}
                    {pct(FRAIS_TYPES.contratInternet.fraisSupports.max)} par an ; fonds
                    classiques : {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.min)} à{" "}
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.max)}
                  </td>
                </tr>
                <tr>
                  <td>Gestion pilotée</td>
                  <td>Non, sauf part logée en fonds en euros</td>
                  <td>Selon profil : pas de référence unique</td>
                  <td>Selon profil ; sorties au prorata de tous les supports</td>
                  <td>Tous horizons en théorie ; rigidité en pratique</td>
                  <td>
                    Surcoût de mandat de {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} à{" "}
                    {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)} par an, en sus des frais des
                    fonds sous-jacents
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Rendements constatés sur les périodes mentionnées, issus des hypothèses du site
            révisées en {HYPOTHESES_MAJ}. Ils ne disent rien des rendements à venir.
          </p>

          <div className="note">
            <strong>Votre contrat actuel rapporte-t-il ce qu'il devrait ?</strong> Frais empilés,
            fonds « maison », gestion pilotée par défaut : l'article{" "}
            <Link to="/guide/pourquoi-votre-assurance-vie-rapporte-peu">
              pourquoi votre assurance-vie rapporte peu
            </Link>{" "}
            explique, poste par poste, d'où vient la déception et comment lire les documents de votre
            contrat. Pour la grille de frais complète, voir{" "}
            <Link to="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</Link>.
            Pour choisir entre contrat bancaire, en ligne ou conseillé selon votre profil, voir{" "}
            <Link to="/guide/meilleure-assurance-vie-retraite">
              quelle est la meilleure assurance-vie
            </Link>
            .
          </div>

          <h2>Les rachats programmés : en tirer un revenu régulier</h2>
          <p>
            À la retraite, l'assurance-vie peut verser un complément de revenu régulier grâce
            aux rachats partiels programmés : vous définissez un montant et une fréquence,
            l'assureur exécute. Chaque rachat n'est imposé que sur sa part de gains, la part
            de capital retiré n'est pas taxée. C'est l'un des moyens les plus souples de
            consommer son capital à la retraite (la phase qu'on appelle décumulation), et il
            se combine bien avec d'autres sources de revenus. Pour chiffrer cette part de
            gains et l'impôt correspondant,
            voyez <Link to="/guide/rachat-partiel-assurance-vie-imposition">notre guide sur
            l'imposition d'un rachat partiel</Link>, avec trois cas détaillés.
          </p>

          <h2>La fiscalité après 8 ans</h2>
          <p>
            Passé le huitième anniversaire du contrat, les rachats bénéficient d'un abattement
            annuel sur les gains : {euros(FISCALITE.avAbattementAnnuelSeul)} pour une personne
            seule, {euros(FISCALITE.avAbattementAnnuelCouple)} pour un couple soumis à
            imposition commune (barème en vigueur à la date de rédaction, {HYPOTHESES_MAJ}).
            En ajustant le montant des rachats programmés à cet abattement, vous pouvez
            toucher un revenu dont la part imposable est faible, voire nulle certaines années.
          </p>

          <h2>La transmission</h2>
          <p>
            Les capitaux versés avant 70 ans bénéficient d'un cadre successoral spécifique,
            avec un abattement par bénéficiaire désigné. Si vous avez déjà un patrimoine
            constitué, ce point compte au moment de choisir vos placements : un PER liquidé
            n'offre pas les mêmes possibilités. Notre
            guide <Link to="/guide/donation-ou-assurance-vie-transmission">donation ou
            assurance-vie pour transmettre</Link> compare cette solution à la donation
            classique. Les deux se complètent souvent.
          </p>

          <h2>La rente viagère, en option</h2>
          <p>
            Un contrat d'assurance-vie peut être converti en rente viagère : un revenu versé à
            vie par l'assureur (garantie portée par l'assureur, hors faillite de celui-ci), en
            contrepartie de l'abandon définitif du capital. Vous touchez ce revenu tant que
            vous vivez, quel que soit l'âge atteint. En revanche, le capital n'est plus
            transmissible aux héritiers, et le montant de la rente est figé à la conversion
            par les tables de mortalité de l'assureur. La rente convient donc mal à qui tient
            à transmettre. La page sur
            la <Link to="/strategies/decumulation">décumulation</Link> la compare aux
            retraits.
          </p>

          <h2>Et l'assurance-vie luxembourgeoise ?</h2>
          <p>
            Pour la grande majorité des épargnants, un très bon contrat français reste plus
            efficace et moins chargé en frais. Le contrat luxembourgeois s'étudie surtout pour
            les expatriés, certaines situations internationales ou patrimoniales spécifiques,
            et des encours élevés, souvent plusieurs centaines de milliers d'euros.
          </p>
          <p>
            Il protège mieux le souscripteur, grâce au « triangle de sécurité » (les actifs
            sont séparés auprès d'une banque dépositaire, sous le contrôle du régulateur) et
            au « super-privilège » (le souscripteur est un créancier prioritaire en cas de
            défaillance de l'assureur). Il donne aussi accès à un univers d'investissement
            élargi et reste neutre fiscalement pour un résident français. Notre
            guide <Link to="/guide/assurance-vie-luxembourgeoise">l'assurance-vie
            luxembourgeoise, pour qui et pourquoi</Link> détaille ce triangle de sécurité et
            corrige une idée reçue fréquente sur l'avantage fiscal pour un résident français.
            Nous y consacrons aussi un
            site : <a href="https://assurancevie.lu" target="_blank" rel="noopener noreferrer">assurancevie.lu</a>.
          </p>

          <h2>Les limites de l'assurance-vie</h2>
          <ul>
            <li>Pas de déduction fiscale à l'entrée : le PER garde cet avantage pour les TMI (tranches marginales d'imposition) élevées ;</li>
            <li>
              Le rendement des fonds en euros varie chaque année et n'est jamais garanti par avance.
              Nous ne publions aucune projection de rendement ;
            </li>
            <li>Les unités de compte exposent le capital aux fluctuations des marchés ;</li>
            <li>Les frais (versement, gestion, arbitrage) diffèrent fortement d'un contrat à l'autre.</li>
          </ul>

          <p>
            Beaucoup de profils peuvent combiner PER et assurance-vie. Reste à savoir combien mettre sur
            chacun : notre comparatif{" "}
            <Link to="/guide/per-vs-assurance-vie-retraite">PER vs assurance-vie retraite</Link> vous y aide.
          </p>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>

            <CtaBanner title="Votre assurance-vie est-elle adaptée à votre retraite ?" button="Prendre rendez-vous" />

    </>
  );
}
