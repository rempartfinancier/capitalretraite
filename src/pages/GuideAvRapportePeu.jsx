import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { SimulateurCapitalisation } from "../components/Simulateurs.jsx";
import {
  RENDEMENTS,
  FRAIS_TYPES,
  FISCALITE,
  HYPOTHESES_MAJ,
  euros,
  pct,
} from "../components/hypotheses.js";

// Moyenne d'une fourchette { min, max } de hypotheses.js.
const moy = (fourchette) => (fourchette.min + fourchette.max) / 2;

// Frais annuels cumulés typiques (frais du contrat + frais des supports),
// milieu de fourchette — recalculés automatiquement depuis hypotheses.js.
const fraisBancaireAnnuel =
  moy(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle) +
  moy(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports);
const fraisInternetAnnuel =
  moy(FRAIS_TYPES.contratInternet.gestionAnnuelle) +
  moy(FRAIS_TYPES.contratInternet.fraisSupports);

// Capitalisation d'une somme unique à taux constant (hypothèse illustrative).
const croissance = (capital, tauxPct, annees) =>
  capital * Math.pow(1 + tauxPct / 100, annees);

// Rendement du fonds en euros après prélèvements sociaux annuels (taux
// assurance-vie, non concerné par la hausse LFSS 2026 réservée à d'autres
// enveloppes).
const fondsEurosNetPS =
  RENDEMENTS.fondsEuros.moyen * (1 - FISCALITE.prelevementsSociaux.assuranceVie / 100);

export default function GuideAvRapportePeu() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Assurance-vie</span>
          <h1>Pourquoi votre assurance-vie rapporte si peu, et comment le vérifier</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> quand une assurance-vie rapporte peu, le problème vient
              presque toujours de ce qu'elle contient et de ce qu'elle coûte. On retrouve trois
              causes : trop de fonds en euros pour un projet à long terme, des frais prélevés à
              trois niveaux (entrée, gestion, supports) qui totalisent
              couramment {pct(fraisBancaireAnnuel)} par an sur un contrat bancaire, et une gestion
              pilotée standardisée qui ajoute son propre coût. Tout cela se vérifie sur votre
              relevé, en cinq étapes détaillées plus bas, et se corrige souvent sans fermer le
              contrat.
            </p>
          </div>
          <p>
            Votre contrat a peut-être dix ou quinze ans. Vous avez versé régulièrement, sans rien
            faire d'imprudent, et pourtant le relevé annuel progresse à peine. C'est une situation
            courante, et elle s'explique.
          </p>
          <p>
            Cet article se lit en une vingtaine de minutes, sans connaissances préalables : les termes
            techniques sont définis au passage. Il montre où va votre argent, pourquoi tant de
            contrats produisent si peu, et comment examiner le vôtre. Si vous nous rencontrez
            ensuite, vous aurez déjà fait une bonne partie du diagnostic.
          </p>
          <p>
            L'assurance-vie reste l'un des placements les plus souples en France. Mais deux contrats
            qui portent ce nom peuvent donner des résultats très différents, selon les fonds qu'on y
            a mis et les frais qu'on y prélève.
          </p>
          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#mecanique">Où va votre argent quand vous versez sur une assurance-vie ?</a></li>
              <li><a href="#fonds-euros">Le fonds en euros : ce que coûte la sécurité sur vingt ans</a></li>
              <li><a href="#supports">Fonds actions, fonds obligataires : que propose votre contrat ?</a></li>
              <li><a href="#frais">Quels frais payez-vous, et combien ?</a></li>
              <li><a href="#gestion-pilotee">La gestion pilotée : son coût et ses limites</a></li>
              <li><a href="#simulateur">Simulateur : mêmes versements, frais différents</a></li>
              <li><a href="#audit">Comment auditer votre contrat en 20 minutes ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Que faire de votre contrat ?</a></li>
            </ol>
          </div>

          <h2 id="mecanique">Où va votre argent quand vous versez sur une assurance-vie ?</h2>
          <p>
            L'assurance-vie est un cadre fiscal et juridique dans lequel on loge des placements, comme
            le PEA (plan d'épargne en actions) ou le PER (plan d'épargne retraite). Quand vous versez
            1 000 €, l'assureur les répartit entre deux grandes familles de supports, selon vos
            instructions ou selon le profil qu'on vous a attribué.
          </p>
          <p>
            La première est le fonds en euros, le support historique des contrats français.
            L'assureur y investit votre argent principalement en obligations (des prêts consentis
            à des États et à de grandes entreprises, rémunérés par un intérêt) et vous garantit le
            capital. Cette garantie est portée par l'assureur lui-même : elle vaut donc hors
            faillite de celui-ci. Les intérêts crédités chaque année sont définitivement acquis,
            c'est l'« effet cliquet ». En contrepartie, le rendement est modeste.
          </p>
          <p>
            La seconde regroupe les unités de compte (UC) : fonds actions, fonds obligataires, fonds
            immobiliers, ETF (des fonds cotés en bourse qui répliquent un indice, c'est-à-dire un
            panier représentatif d'un marché, à frais réduits). Leur valeur monte et descend, et le
            capital n'est pas garanti. C'est la contrepartie d'une espérance de rendement supérieure
            sur la durée. L'assureur garantit seulement le nombre de parts que vous détenez, jamais
            leur valeur.
          </p>
          <p>
            Contrairement à une idée répandue, l'argent d'une assurance-vie n'est pas « bloqué huit
            ans ». Un rachat (un retrait, partiel ou total) est possible à tout moment, sauf supports
            illiquides. Les huit ans ne changent que l'impôt sur les gains. Pour voir la place de ce
            contrat dans une préparation de retraite, lisez notre page{" "}
            <a href="/strategies/assurance-vie-retraite">l'assurance-vie comme outil retraite</a>.
          </p>

          <h2 id="fonds-euros">Le fonds en euros : ce que coûte la sécurité sur vingt ans</h2>
          <p>
            En {RENDEMENTS.fondsEuros.periode}, le rendement moyen des fonds en euros s'est établi
            autour de {pct(RENDEMENTS.fondsEuros.moyen)} net de frais de gestion, avant
            prélèvements sociaux, avec de grands écarts d'un contrat à l'autre (de{" "}
            {pct(RENDEMENTS.fondsEuros.min)} à {pct(RENDEMENTS.fondsEuros.max)} ; moyenne de
            marché, données France Assureurs / ACPR). Les taux futurs peuvent être différents.
          </p>
          <p>
            Deux repères aident à situer ce chiffre. La Banque centrale européenne vise une
            inflation de {pct(RENDEMENTS.inflationLongTerme.moyen)} par an. Et les grands indices
            actions mondiaux (type MSCI World) ont rapporté{" "}
            {pct(RENDEMENTS.ucActionsLongTerme.min)} à {pct(RENDEMENTS.ucActionsLongTerme.max)} par
            an en moyenne sur 20 à 30 ans, dividendes réinvestis et avant frais. Cette moyenne de
            très long terme a été obtenue au prix d'années fortement négatives, et rien ne la
            garantit pour l'avenir.
          </p>
          <p>
            Il faut aussi compter avec les prélèvements sociaux (la CSG et la CRDS appliquées aux
            revenus du capital). Sur le fonds en euros, ils sont prélevés chaque année sur les
            intérêts crédités, même si vous ne retirez rien. Leur taux est
            de {pct(FISCALITE.prelevementsSociaux.assuranceVie)} en assurance-vie, qui n'est pas
            concernée par la hausse à 18,6 % introduite par la LFSS 2026 pour d'autres placements. Ce
            qui se capitalise chaque année est donc inférieur au taux affiché.
          </p>
          <p>
            Prenons 10 000 € et des taux constants, pour l'exemple. D'un côté, le taux moyen des fonds
            en euros constaté en {RENDEMENTS.fondsEuros.periode} ; de
            l'autre, {pct(RENDEMENTS.ucActionsLongTerme.min)}, le bas de la fourchette historique des
            actions mondiales sur longue période.
          </p>
          <table>
            <thead>
              <tr>
                <th>Hypothèse illustrative (10 000 € au départ)</th>
                <th>Après 10 ans</th>
                <th>Après 15 ans</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Fonds en euros à {pct(RENDEMENTS.fondsEuros.moyen)} (taux moyen {RENDEMENTS.fondsEuros.periode}), avant prélèvements sociaux</td>
                <td>{euros(croissance(10000, RENDEMENTS.fondsEuros.moyen, 10))}</td>
                <td>{euros(croissance(10000, RENDEMENTS.fondsEuros.moyen, 15))}</td>
              </tr>
              <tr>
                <td>Le même fonds en euros, après les {pct(FISCALITE.prelevementsSociaux.assuranceVie)} de prélèvements sociaux annuels</td>
                <td>{euros(croissance(10000, fondsEurosNetPS, 10))}</td>
                <td>{euros(croissance(10000, fondsEurosNetPS, 15))}</td>
              </tr>
              <tr>
                <td>Support dynamique à {pct(RENDEMENTS.ucActionsLongTerme.min)} (capital non garanti, avant frais et fiscalité de rachat)</td>
                <td>{euros(croissance(10000, RENDEMENTS.ucActionsLongTerme.min, 10))}</td>
                <td>{euros(croissance(10000, RENDEMENTS.ucActionsLongTerme.min, 15))}</td>
              </tr>
            </tbody>
          </table>
          <p>
            À quinze ans, l'écart approche{" "}
            {euros(
              croissance(10000, RENDEMENTS.ucActionsLongTerme.min, 15) -
                croissance(10000, fondsEurosNetPS, 15)
            )}
            , soit environ{" "}
            {Math.round(
              ((croissance(10000, RENDEMENTS.ucActionsLongTerme.min, 15) -
                croissance(10000, fondsEurosNetPS, 15)) /
                10000) *
                100
            )}{" "}
            % de la somme de départ. Le calcul est théorique : aucun rendement réel n'est linéaire, et
            le support dynamique peut connaître des années de forte baisse. Il donne tout de même une
            idée de ce que l'argent laissé sur le fonds en euros aurait pu produire ailleurs.
          </p>
          <p>
            Le fonds en euros n'est pas non plus disponible du jour au lendemain, contrairement à un
            livret réglementé. Un rachat prend en pratique plusieurs jours à deux semaines, et
            l'assureur dispose d'un délai légal pouvant aller jusqu'à deux mois, fixé par le Code des
            assurances. Les démarches et les recours en cas de dépassement sont expliqués sur{" "}
            <a
              href="https://www.service-public.fr/particuliers/vosdroits/F32574"
              target="_blank"
              rel="noopener noreferrer"
            >
              service-public.fr
            </a>
            .
          </p>
          <p>
            Le fonds en euros est donc un bon produit souvent mal employé. Pour un besoin certain et
            daté (des travaux dans deux ans, un apport dans trois), il est parfaitement adapté. Pour
            préparer une retraite à quinze ou vingt ans, il condamne l'épargne à courir derrière
            l'inflation. Les profils standardisés dits « prudents » ou « équilibrés », qui laissent
            la plus grande partie d'un contrat en fonds en euros pendant des décennies, sont surtout
            commodes à vendre.
          </p>
          <p>
            Ne confondez pas fonds en euros et fonds obligataires. Le premier est la version la plus
            sécurisée, et la moins rémunératrice, d'un placement en obligations. Les seconds peuvent
            viser davantage, au prix d'un capital non garanti.
          </p>

          <h2 id="supports">Fonds actions, fonds obligataires : que propose votre contrat ?</h2>
          <p>
            Parmi les unités de compte, deux grandes catégories dominent. Les fonds obligataires sont
            des paniers d'obligations gérés collectivement.
            Sur {RENDEMENTS.fondsObligataires.periode}, leurs rendements à l'échéance se situaient
            à peu près entre {pct(RENDEMENTS.fondsObligataires.min)}{" "}
            et {pct(RENDEMENTS.fondsObligataires.max)} (fonds investment grade euro, c'est-à-dire de
            qualité dite d'investissement). Le capital n'est pas garanti : la valeur d'un fonds
            obligataire peut baisser quand les taux d'intérêt montent.
          </p>
          <p>
            Les fonds actions sont des paniers d'actions d'entreprises. La moyenne
            de {pct(RENDEMENTS.ucActionsLongTerme.min)}{" "}
            à {pct(RENDEMENTS.ucActionsLongTerme.max)} par an citée plus haut pour les indices
            mondiaux, avant frais, inclut des chutes de 30 à 50 % certaines années.
          </p>
          <p>
            Au-delà de la catégorie, regardez la qualité et le coût des fonds proposés par votre
            contrat. Un contrat bancaire met généralement en avant des fonds « maison », gérés par la
            société de gestion du même groupe. Leurs frais annuels,
            de {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.min)} à{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.max)}, s'ajoutent à ceux du
            contrat.
          </p>
          <p>
            Une partie de ces fonds pratique le closet indexing, ou « gestion indicielle déguisée » :
            le fonds facture une gestion active, où un gérant est censé choisir les titres et
            s'écarter de l'indice, mais il suit cet indice de très près. Vous payez une expertise et
            vous recevez une copie. Un ETF, lui, réplique ouvertement l'indice et facture ce
            travail de {pct(FRAIS_TYPES.contratInternet.fraisSupports.min)}{" "}
            à {pct(FRAIS_TYPES.contratInternet.fraisSupports.max)} par an.
          </p>
          <p>
            Faut-il fuir tous les fonds chers ? Non, et nous nous écartons là d'un discours répandu sur
            les réseaux. Certains fonds coûteux créent durablement de la valeur une fois leurs frais
            déduits. Ils sont simplement minoritaires : la très grande majorité des fonds maison ont
            des concurrents qui font mieux pour moins cher. Comparez donc la performance nette de
            frais, et demandez-vous ce que chaque euro de frais vous rapporte.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Support</th>
                  <th>Capital garanti ?</th>
                  <th>Ordre de grandeur constaté (daté)</th>
                  <th>Frais annuels typiques</th>
                  <th>Rôle dans une stratégie retraite</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Fonds en euros</td>
                  <td>Oui, par l'assureur (hors faillite de celui-ci)</td>
                  <td>{pct(RENDEMENTS.fondsEuros.moyen)} en moyenne en {RENDEMENTS.fondsEuros.periode}, avant prélèvements sociaux</td>
                  <td>Inclus dans le taux servi (net de frais de gestion)</td>
                  <td>Réserve pour un besoin certain à 3-4 ans</td>
                </tr>
                <tr>
                  <td>Fonds obligataires</td>
                  <td>Non, la valeur fluctue</td>
                  <td>{pct(RENDEMENTS.fondsObligataires.min)} à {pct(RENDEMENTS.fondsObligataires.max)} à l'échéance ({RENDEMENTS.fondsObligataires.periode})</td>
                  <td>Variable selon le fonds : lire le DIC (le document d'informations clés du fonds, détaillé plus bas)</td>
                  <td>Intermédiaire entre sécurité et rendement</td>
                </tr>
                <tr>
                  <td>Fonds actions « maison »</td>
                  <td>Non</td>
                  <td>Marché actions : {pct(RENDEMENTS.ucActionsLongTerme.min)} à {pct(RENDEMENTS.ucActionsLongTerme.max)} annualisés sur 20-30 ans, avant frais</td>
                  <td>{pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.min)} à {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.max)}</td>
                  <td>Croissance à long terme, à condition de vérifier la performance nette</td>
                </tr>
                <tr>
                  <td>ETF actions</td>
                  <td>Non</td>
                  <td>Mêmes marchés, mêmes indices</td>
                  <td>{pct(FRAIS_TYPES.contratInternet.fraisSupports.min)} à {pct(FRAIS_TYPES.contratInternet.fraisSupports.max)}</td>
                  <td>Croissance à long terme à coût réduit (tous les contrats n'en référencent pas)</td>
                </tr>
                <tr>
                  <td>Gestion pilotée (délégation des choix à un gérant)</td>
                  <td>Selon les supports sous-jacents</td>
                  <td>Dépend du profil retenu</td>
                  <td>Surcoût de {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} à {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)}, en plus des frais des fonds</td>
                  <td>Délégation « clé en main » : lire la section dédiée ci-dessous</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Les rendements de ce tableau sont des constats passés datés ou des moyennes historiques.
          </p>

          <h2 id="frais">Quels frais payez-vous, et combien ?</h2>
          <p>
            Le plus souvent, votre contrat supporte trois sortes de frais. Aucun ne paraît énorme pris
            isolément. Additionnés chaque année pendant vingt ans, ils changent le résultat.
          </p>
          <ul>
            <li>
              <strong>Les frais d'entrée</strong> (ou frais sur versement) : prélevés une fois,
              sur chaque versement. De {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.min)} à{" "}
              {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.max)} dans les réseaux bancaires
              traditionnels, contre {pct(FRAIS_TYPES.contratInternet.entree.min)} sur les contrats
              internet. Verser 10 000 € avec{" "}
              {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.max)} de frais d'entrée, c'est
              n'en investir que{" "}
              {euros(10000 * (1 - FRAIS_TYPES.contratBancaireTraditionnel.entree.max / 100))}.
            </li>
            <li>
              <strong>Les frais de gestion annuels du contrat</strong> : prélevés chaque année par
              l'assureur sur l'encours (le capital présent sur le contrat). De{" "}
              {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.min)} à{" "}
              {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max)} dans les contrats
              bancaires traditionnels, contre {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.min)}{" "}
              à {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.max)} sur les contrats internet.
            </li>
            <li>
              <strong>Les frais des supports</strong> : prélevés chaque année à l'intérieur de
              chaque fonds, avant même le calcul de sa performance. Ce sont les moins visibles : ils ne
              figurent pas dans la grille tarifaire de votre contrat, mais dans le DIC de chaque
              fonds (document d'informations clés, parfois appelé KID). Tout fonds doit publier cette
              fiche standardisée européenne de deux ou trois pages ; cherchez-y la ligne « frais
              courants ». De{" "}
              {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.min)} à{" "}
              {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.max)} pour des fonds
              maison classiques, {pct(FRAIS_TYPES.contratInternet.fraisSupports.min)} à{" "}
              {pct(FRAIS_TYPES.contratInternet.fraisSupports.max)} pour des ETF.
            </li>
          </ul>
          <p>
            S'y ajoutent parfois des frais d'arbitrage, prélevés quand vous changez de support :
            de {pct(FRAIS_TYPES.contratBancaireTraditionnel.arbitrage.min)} à{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.arbitrage.max)} du montant déplacé. Ils sont
            souvent gratuits en ligne.
          </p>
          <p>
            Faisons l'addition en milieu de fourchette. Un contrat bancaire traditionnel investi en
            fonds maison cumule environ {pct(fraisBancaireAnnuel)} de frais annuels (contrat et
            supports) ; un contrat internet en ETF revient autour
            de {pct(fraisInternetAnnuel)}. Prenons le même rendement brut dans les deux
            cas, {pct(RENDEMENTS.ucActionsLongTerme.moyen)}, la moyenne annualisée historique des
            marchés actions mondiaux, jamais garantie. En 15 ans, 50 000 € deviendraient environ{" "}
            {euros(croissance(50000, RENDEMENTS.ucActionsLongTerme.moyen - fraisBancaireAnnuel, 15))}{" "}
            avec le premier contrat et{" "}
            {euros(croissance(50000, RENDEMENTS.ucActionsLongTerme.moyen - fraisInternetAnnuel, 15))}{" "}
            avec le second. L'écart approche{" "}
            {euros(
              croissance(50000, RENDEMENTS.ucActionsLongTerme.moyen - fraisInternetAnnuel, 15) -
                croissance(50000, RENDEMENTS.ucActionsLongTerme.moyen - fraisBancaireAnnuel, 15)
            )}
            , sans un centime de risque supplémentaire. Le calcul suppose un taux constant ; vous
            pouvez le refaire avec vos propres chiffres dans le simulateur plus bas.
          </p>
          <p>
            Ces frais ne sont pas une escroquerie. Ils financent des agences, des équipes, des
            services, et un contrat présenté comme gratuit se paie généralement ailleurs : moins de
            service, ou des coûts moins visibles. Payer se justifie quand un accompagnement réel
            (répartition construite, ajustements dans le temps, optimisation fiscale et successorale)
            rapporte davantage qu'il ne coûte. C'est beaucoup plus discutable pour un contrat souscrit
            il y a quinze ans et jamais revu depuis.
          </p>

          <h2 id="gestion-pilotee">La gestion pilotée : son coût et ses limites</h2>
          <p>
            Avec la gestion pilotée (on parle aussi de gestion profilée ou sous mandat), vous déléguez
            les choix d'investissement. Vous répondez à un questionnaire, on vous classe dans un
            profil prudent, équilibré ou dynamique, et l'assureur ou une société de gestion répartit
            et ajuste vos supports à votre place.
          </p>
          <p>
            Vouloir déléguer est légitime : personne n'est obligé de se passionner pour la répartition
            de son épargne entre actions, obligations et fonds en euros. Nos réserves portent sur ce
            produit standardisé, pour deux raisons.
          </p>
          <p>
            La première est son coût. Le mandat ajoute de l'ordre
            de {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} à{" "}
            {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)} par an aux frais du contrat et à ceux des
            fonds sélectionnés, souvent des fonds maison. Le total annuel dépasse alors
            les {pct(fraisBancaireAnnuel)} évoqués plus haut et atteint, en milieu de fourchette,
            environ{" "}
            {pct(fraisBancaireAnnuel + moy(FRAIS_TYPES.gestionPiloteeSurcout))} par an.
          </p>
          <p>
            La seconde, rarement expliquée, est sa rigidité. Chaque retrait est prélevé
            proportionnellement sur toutes les lignes du profil. Si celui-ci contient 70 % d'actions,
            chaque rachat est financé à 70 % par une vente d'actions, que la Bourse soit au plus haut
            ou en plein repli. Vous ne pouvez pas puiser d'abord dans la partie prudente et laisser
            aux actions le temps de remonter. Même avec de bons gérants, le produit peut ainsi vous
            faire vendre au mauvais moment.
          </p>
          <p>
            De plus, ces profils sont calés une fois pour toutes sur un questionnaire et évoluent
            rarement avec vos projets. Ce défaut coûte particulièrement cher à l'approche de la
            retraite, quand le calendrier des retraits devient précis.
          </p>
          <p>
            Si vous êtes en gestion pilotée, vérifiez au moins ces deux points, le coût total et la
            façon dont les retraits sont prélevés. La méthode est détaillée plus bas.
          </p>

          <h2 id="simulateur">Simulateur : mêmes versements, frais différents</h2>
          <p>
            Le simulateur reproduit une capitalisation en assurance-vie, fiscalité de sortie après huit
            ans comprise. Entrez d'abord les frais annuels totaux de votre contrat actuel (la méthode
            pour les additionner est juste après), puis recommencez en ne changeant que ce chiffre,
            à versements et durée identiques. L'écart entre les deux résultats est ce que vous coûtent
            les frais.
          </p>
          <SimulateurCapitalisation enveloppe="av" />

          <h2 id="audit">Comment auditer votre contrat en 20 minutes ?</h2>
          <p>
            Prenez votre dernier relevé annuel et les conditions générales du contrat, également
            disponibles dans votre espace client en ligne, puis suivez ces cinq étapes.
          </p>
          <ol>
            <li>
              <strong>Retrouvez le relevé annuel de situation.</strong> L'assureur l'envoie chaque
              année. Vous y trouverez la valeur du contrat, la répartition par support et les
              mouvements de l'année.
            </li>
            <li>
              <strong>Lisez le taux servi par votre fonds en euros l'an dernier.</strong>{" "}
              Comparez-le à la moyenne de marché ({pct(RENDEMENTS.fondsEuros.moyen)} en{" "}
              {RENDEMENTS.fondsEuros.periode}) : nettement au-dessus, dans la moyenne, ou en
              dessous ?
            </li>
            <li>
              <strong>Additionnez les frais.</strong> Frais sur versement, frais
              de gestion annuels et frais d'arbitrage figurent dans la grille tarifaire ; les
              « frais courants » de chaque fonds, dans son DIC. Le total annuel obtenu est le
              chiffre à entrer dans le simulateur ci-dessus.
            </li>
            <li>
              <strong>Identifiez ce que vous détenez.</strong> Quelle part en fonds en euros,
              quelle part en unités de compte ? Des fonds maison ou des supports externes ? Une
              gestion libre ou pilotée ? Les réponses expliquent l'essentiel de la performance passée
              de votre contrat.
            </li>
            <li>
              <strong>Vérifiez la clause bénéficiaire.</strong> Elle désigne qui recevra le capital en
              cas de décès. Assurez-vous qu'elle correspond à votre situation familiale actuelle, et
              préférez des pourcentages à des montants fixes : la valeur du contrat évolue, un
              montant figé non.
            </li>
          </ol>
          <div className="note">
            <p>
              Si votre contrat a plus de huit ans, ne le clôturez pas sur un coup de tête. Son ancienneté
              a de la valeur : les gains rachetés bénéficient d'un abattement annuel (une fraction de
              gains exonérée d'impôt chaque année)
              de {euros(FISCALITE.avAbattementAnnuelSeul)} pour une personne seule
              ou {euros(FISCALITE.avAbattementAnnuelCouple)} pour un couple soumis à imposition
              commune, et d'un taux réduit de {pct(FISCALITE.avTauxReduitApres8Ans)}{" "}
              sous conditions (barème en vigueur en {HYPOTHESES_MAJ}). Dans bien des cas, mieux vaut
              réorienter les versements et les supports au sein du contrat existant, ou ouvrir un
              second contrat à côté.
            </p>
          </div>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Comment savoir si mon assurance-vie rapporte « peu » par rapport à la moyenne ?</h3>
          <p>
            Comparez le taux net de votre fonds en euros, indiqué sur votre relevé annuel, à la
            moyenne de marché ({pct(RENDEMENTS.fondsEuros.moyen)} en {RENDEMENTS.fondsEuros.periode}
            ). Pour la part investie en unités de compte, additionnez les frais d'entrée, de gestion
            et des supports. Si votre fonds en euros est nettement sous la moyenne, ou si vos frais
            cumulés dépassent {pct(fraisBancaireAnnuel)} par an sans accompagnement identifiable en
            contrepartie, le contrat mérite un audit.
          </p>
          <h3>Est-ce ma faute si mon contrat a peu rapporté ?</h3>
          <p>
            Non, dans l'immense majorité des cas. Le problème vient surtout des profils standardisés
            dits « prudents » ou « équilibrés » proposés par défaut, et du manque d'information sur
            les frais réels.
          </p>
          <h3>Dois-je clôturer mon contrat pour en ouvrir un meilleur ?</h3>
          <p>
            Rarement. Au-delà de huit ans, l'ancienneté fiscale a de la valeur. Le plus souvent, on
            réoriente les futurs versements et, si possible, les supports existants au sein du même
            contrat, ou l'on ouvre un second contrat à côté sans fermer le premier.
          </p>
          <h3>Un contrat à 100 % en unités de compte est-il forcément meilleur qu'un contrat en fonds euros ?</h3>
          <p>
            Non. Le capital n'y est pas garanti et la valeur peut baisser, parfois fortement, au
            moment où vous avez besoin de l'argent. La bonne répartition dépend de la date à laquelle
            vous utiliserez cette épargne et des baisses que vous êtes prêt à supporter.
          </p>
          <h3>Combien coûte un audit de mon contrat auprès d'un professionnel ?</h3>
          <p>
            Le bilan retraite que nous proposons est gratuit et ne vous engage à rien : vous venez
            avec votre relevé annuel, nous reprenons ensemble le taux servi, les frais et les
            supports détenus.
          </p>
          <h3>La fiscalité après huit ans s'applique-t-elle même si je ne retire rien ?</h3>
          <p>
            Non. L'abattement et le taux réduit après huit ans ne s'appliquent qu'au moment d'un
            rachat, sur les gains effectivement retirés. Tant que vous ne retirez rien, aucun impôt
            sur le revenu n'est dû. Seuls les prélèvements sociaux sur le fonds en euros sont prélevés
            chaque année, même sans retrait.
          </p>

          <h2 id="synthese">Que faire de votre contrat ?</h2>
          <p>
            Si votre assurance-vie a peu rapporté, vous trouverez probablement l'explication dans
            cette liste : trop de fonds en euros ({pct(RENDEMENTS.fondsEuros.moyen)} en moyenne
            en {RENDEMENTS.fondsEuros.periode}, avant prélèvements sociaux) pour un projet lointain,
            des fonds maison bien plus chers que des ETF comparables, ou une gestion pilotée qui
            ajoute ses frais.
          </p>
          <p>
            Tout cela se corrige : les supports se remplacent, les versements se
            réorientent, les frais se renégocient parfois. L'assurance-vie garde de vrais atouts pour
            préparer une retraite, avec une fiscalité adoucie après huit ans, des rachats libres et
            des avantages successoraux. Commencez par comparer vos frais réels
            aux {pct(fraisBancaireAnnuel)} par an d'un contrat bancaire courant, puis la part de
            fonds en euros avec la date à laquelle vous aurez besoin de l'argent.
          </p>
          <p>
            Cet article décrit le marché en général. Votre contrat, lui, s'examine ligne à ligne :
            taux servi, frais réels, supports détenus, clause bénéficiaire. C'est ce que nous faisons
            avec vous pendant le <a href="/bilan-retraite">bilan retraite gratuit</a>. Venez avec votre
            relevé annuel ; nous ne partons pas du principe qu'il faut clôturer.
          </p>
          <p>
            Pour élargir le sujet, lisez notre page{" "}
            <a href="/strategies/assurance-vie-retraite">assurance-vie et retraite</a>, le comparatif{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a> et, pour la
            période où le capital doit devenir un revenu, notre guide sur{" "}
            <a href="/strategies/decumulation">la décumulation</a>.
          </p>
          <div className="note">
            <p>
              Cette analyse ne constitue pas un conseil en investissement personnalisé ; les
              chiffres cités sont des constats passés datés ou des hypothèses illustratives, et
              les performances passées ne préjugent pas des performances futures.
            </p>
          </div>
          <p>
            À voir aussi : le <a href="/retraite-par-capitalisation">panorama de la retraite par capitalisation</a>, le <a href="/simulateur-retraite">simulateur de retraite</a> pour faire le calcul avec vos propres hypothèses, et les espaces dédiés aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
