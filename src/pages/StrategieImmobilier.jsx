import { Link } from "react-router-dom";
import { BriqueBandeau } from "../components/Parcours.jsx";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { RENDEMENTS, FISCALITE, FRAIS_TYPES, IMMO, pct } from "../components/hypotheses.js";

export default function StrategieImmobilier() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Immobilier</span>
          <h1>L'immobilier dans la stratégie retraite : le flux plutôt que la pierre</h1>
          <p className="sub">
            SCPI, location meublée, location nue, démembrement : ce que chaque solution peut rapporter
            à la retraite, avec ses frais, ses impôts et sa gestion.
          </p>
        </div>
      </section>
      <BriqueBandeau id="immobilier" />

      <section className="section">
        <div className="container prose">
          <h2>La SCPI à crédit : préparer un revenu futur en empruntant</h2>
          <p>
            Une SCPI (société civile de placement immobilier, souvent surnommée
            « pierre-papier ») met en commun l'épargne de nombreux investisseurs pour acheter
            et gérer un parc immobilier : bureaux, commerces, santé, logistique, résidentiel.
            Chaque associé perçoit sa quote-part des loyers sans rien gérer. La société de
            gestion s'occupe de tout, et se rémunère pour cela.
          </p>
          <p>
            En achetant des parts à crédit à 48-52 ans, vous faites financer par l'emprunt un
            revenu qui se libère quand le crédit s'éteint, idéalement autour du départ en
            retraite. Les loyers remboursent une partie des mensualités pendant la vie active,
            puis deviennent un complément de revenu. Le mécanisme est séduisant. Il suppose de
            bien choisir ses SCPI, de comprendre leur fiscalité et d'accepter les risques
            propres à la pierre-papier (revenus et capital non garantis, liquidité limitée).
          </p>
          <p>
            La SCPI convient bien à qui veut un revenu régulier sans aucune gestion locative,
            et intéresse surtout à l'approche de la retraite. Avant d'acheter, examinez de
            près les frais d'entrée (historiquement de l'ordre
            de {pct(FRAIS_TYPES.scpiEntree.min)} à {pct(FRAIS_TYPES.scpiEntree.max)} sur les
            SCPI classiques) et la qualité réelle du patrimoine détenu. N'y concentrez jamais
            une part excessive de votre épargne. Les écarts de qualité entre SCPI sont
            majeurs, et le choix du véhicule fait presque tout le résultat.
          </p>
          <p>
            Le taux de distribution (le revenu annuel versé, rapporté au prix de la part)
            moyen des SCPI s'est établi à {pct(IMMO.scpiMarche.tauxDistribution2025)} en 2025
            (ASPIM/IEIF), les moyennes par stratégie allant
            de {pct(IMMO.scpiMarche.tauxDistributionStrategieMin)} à {pct(IMMO.scpiMarche.tauxDistributionStrategieMax)}.
            Les distributions futures peuvent être plus basses, le prix des parts peut
            baisser, parfois fortement, et vous n'êtes jamais certain de pouvoir revendre au
            moment voulu.
          </p>
          <p>
            Notre guide <Link to="/guide/scpi-preparer-sa-retraite">SCPI et
            retraite</Link> reprend les chiffres de marché 2025 et 2026, les frais et les
            risques de liquidité. Deux autres pages détaillent les choix qui pèsent le
            plus : <Link to="/guide/scpi-a-credit-ou-comptant">SCPI à crédit ou au
            comptant</Link> et <Link to="/guide/scpi-assurance-vie-ou-per">SCPI en direct, en
            assurance-vie ou dans un PER</Link>. Pour l'impôt,
            voyez <Link to="/guide/scpi-fiscalite-revenus-plus-values">la fiscalité des
            SCPI</Link> (revenus fonciers, revenus étrangers, plus-values, IFI).
          </p>
          <p>
            Nous n'analysons pas ici les SCPI une par une. Pour comparer les véhicules
            immobiliers entre eux,
            consultez <a href="https://immobilierpassif.com" target="_blank" rel="noopener noreferrer">immobilierpassif.com</a>.
            Pour une analyse SCPI par SCPI, ou pour souscrire avec accompagnement, rendez-vous
            sur <a href="https://scpirentable.fr" target="_blank" rel="noopener noreferrer">scpirentable.fr</a>.
          </p>

          <h2>Le LMNP : louer en meublé et réduire l'impôt sur les loyers</h2>
          <p>
            Le LMNP (loueur en meublé non professionnel) est un statut fiscal. Il s'applique
            dès lors que vous louez un logement meublé (équipé pour qu'un locataire puisse y
            vivre immédiatement) sans en faire votre activité principale. Vos loyers ne
            relèvent alors pas des revenus fonciers (la catégorie d'imposition des loyers de
            locations nues) mais des bénéfices industriels et commerciaux (BIC). Vous avez
            deux options : le micro-BIC, qui applique un abattement forfaitaire sur les loyers
            sans rien déclarer d'autre, ou le régime réel, qui permet de déduire toutes les
            charges effectivement payées, comme les intérêts d'emprunt, les travaux, les
            assurances ou les honoraires de comptabilité.
          </p>
          <p>
            L'intérêt du régime réel tient à l'amortissement comptable : chaque année, une
            fraction du prix du bien et du mobilier est comptée en charge, pour refléter leur
            usure théorique. Cette charge ne vous coûte rien en trésorerie, mais elle réduit
            le revenu imposable tiré des loyers, et le neutralise parfois pendant plusieurs
            années.
          </p>
          <p>
            En contrepartie, les amortissements peuvent être réintégrés à la revente, la
            gestion est plus active qu'avec une SCPI, il faut une comptabilité dédiée et vous
            dépendez du marché locatif local. Demandez-vous aussi si vous aurez envie de gérer
            un bien à 70 ans.
          </p>
          <p>
            L'amortissement est réellement efficace, et c'est pour cette raison que sa
            fiscalité évolue. La réforme adoptée en 2025 réintègre les amortissements déduits
            dans le calcul de la plus-value imposable à la revente. Elle pénalise d'abord les
            investisseurs qui revendent tôt : une revente précoce peut transformer une partie
            de l'avantage fiscal accumulé en supplément d'impôt, alors que l'impact relatif
            diminue sur une détention très longue. Si vous pensez revendre au bout de quelques
            années, le LMNP a donc perdu une partie de son attrait.
          </p>
          <p>
            Dans le LMNP dit « géré », en résidences de services (étudiantes, seniors,
            tourisme), un exploitant prend la gestion en charge via un bail commercial. Vous
            n'avez plus à vous occuper du quotidien, mais tout repose sur la solidité de
            l'exploitant, l'emplacement et le type de résidence. Examinez ces trois points de
            près avant de signer.
          </p>
          <p>
            Notre guide <Link to="/guide/lmnp-risques">les risques du LMNP</Link> détaille ces
            points, et <Link to="/guide/lmnp-ou-locatif-nu">LMNP ou locatif nu</Link> compare
            les deux régimes si vous hésitez encore. Deux pages complètent le
            sujet : <Link to="/guide/lmnp-residence-geree-retraite">le LMNP en résidence
            gérée</Link> (senior, EHPAD, étudiante)
            et <Link to="/guide/lmnp-reforme-amortissement-plus-value">l'amortissement et la
            plus-value à la revente</Link>.
          </p>
          <p>
            La location meublée dégage un rendement locatif brut généralement compris
            entre {pct(RENDEMENTS.lmnp.min)} et {pct(RENDEMENTS.lmnp.max)} selon les villes
            (constats {RENDEMENTS.lmnp.periode}, observatoires des loyers). Il faut encore en
            retirer la vacance locative (les périodes sans locataire), les travaux, les
            charges non récupérables, les frais de gestion et l'impôt. Ce que vous encaissez
            réellement est systématiquement inférieur.
          </p>
          <div className="note">
            Le cadre fiscal de la location meublée a évolué récemment et peut encore changer : vérifiez
            les règles citées ici (régimes déclaratifs, amortissements, plus-values) à la date de votre
            projet. Cette analyse est générale et ne constitue pas un conseil en investissement
            personnalisé.
          </div>

          <h2>L'immobilier locatif en direct : intéressant à crédit, plus lourd à la retraite</h2>
          <p>
            Vous achetez un logement, vous le louez nu (non meublé) et vous percevez des
            loyers. Ces loyers sont imposés en revenus fonciers, selon deux régimes : le
            micro-foncier, qui applique un abattement forfaitaire de 30 % sur les loyers
            déclarés (sous conditions de plafond), ou le régime réel, qui déduit les charges
            effectivement payées (intérêts d'emprunt, travaux, taxe foncière). Le solde
            s'ajoute à vos autres revenus et subit votre TMI (tranche marginale d'imposition,
            le taux qui frappe la dernière tranche de vos revenus), plus les prélèvements
            sociaux de {pct(FISCALITE.prelevementsSociaux.immobilier)}. Ce taux, applicable
            aux revenus fonciers, n'est pas concerné par la hausse de la LFSS 2026.
          </p>
          <p>
            Pendant la vie active, le locatif en direct a un atout que peu de placements
            financiers peuvent égaler : l'effet de levier du crédit. Vous investissez l'argent
            de la banque avec un apport limité, pendant que les loyers remboursent une partie
            des mensualités. L'assurance emprunteur (l'assurance décès-invalidité exigée par
            la banque) ajoute une protection souvent sous-estimée, puisqu'elle solde le
            capital restant dû en cas de coup dur et met la famille à l'abri de cette dette.
          </p>
          <p>
            À la retraite, le crédit est remboursé et l'effet de levier disparaît. Il reste la
            gestion (locataires, vacance, travaux, déclarations), qui pèse à 75 ans, et une
            fiscalité lourde : les loyers s'ajoutent à la pension et sont imposés au barème,
            prélèvements sociaux en sus.
          </p>
          <p>
            Certains repères mis en avant dans les contenus de vulgarisation sont trompeurs.
            Le prix au mètre carré ne dit rien de la rentabilité d'une opération. Chercher à
            tout prix un « cash-flow positif » (exiger que les loyers dépassent la mensualité
            dès le premier jour) conduit souvent à de mauvais choix. Quant à l'accumulation de
            biens en série, elle n'est plus accessible au commun des épargnants depuis les
            règles d'endettement du HCSF (Haut Conseil de stabilité financière), qui
            plafonnent le taux d'effort à 35 %. Notre
            guide <Link to="/guide/cinq-erreurs-investissement-locatif-retraite">les 5 erreurs
            les plus coûteuses de l'investissement locatif</Link> revient sur ces points.
          </p>
          <p>
            Jugez un bien sur ce qu'il vous laisse après impôt et charges, rapporté à l'argent
            réellement sorti de votre poche. À titre d'illustration, un bien payé comptant qui
            affiche 5 % bruts peut, une fois déduits taxe foncière, charges, entretien et
            impôts, ne laisser que 2 à 3 % nets. Le résultat varie selon les villes et votre
            imposition. Notre
            guide <Link to="/guide/combien-coute-un-investissement-locatif">combien coûte
            réellement un investissement locatif</Link> détaille ce calcul poste par poste.
          </p>
          <p>
            Les rendements locatifs bruts constatés en location nue se situent, selon les
            villes,
            entre {pct(RENDEMENTS.locatifDirect.min)} et {pct(RENDEMENTS.locatifDirect.max)} ({RENDEMENTS.locatifDirect.periode},
            observatoires des loyers), avant vacance, travaux, charges et fiscalité. Ni les
            loyers ni la valeur du bien ne sont garantis.
          </p>

          <h2>SCPI, LMNP, locatif direct : le comparatif</h2>
          <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Critère</th>
                <th>SCPI</th>
                <th>LMNP (meublé)</th>
                <th>Locatif nu en direct</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Ticket d'entrée</td>
                <td>Faible : quelques centaines d'euros la part</td>
                <td>Élevé : le prix d'un logement (crédit possible)</td>
                <td>Élevé : le prix d'un logement (crédit possible)</td>
              </tr>
              <tr>
                <td>Gestion requise</td>
                <td>Aucune : déléguée à la société de gestion, qui se rémunère en frais</td>
                <td>Réelle : locataires, mobilier, comptabilité. Délégable à un exploitant (résidences gérées)</td>
                <td>Réelle : locataires, travaux, déclarations. Délégable à une agence, contre honoraires</td>
              </tr>
              <tr>
                <td>Liquidité</td>
                <td>Limitée : revente des parts non garantie, dépendante du marché</td>
                <td>Faible : vendre un bien prend des mois</td>
                <td>Faible : vendre un bien prend des mois</td>
              </tr>
              <tr>
                <td>Fiscalité des revenus</td>
                <td>Revenus fonciers : barème (TMI) + prélèvements sociaux de {pct(FISCALITE.prelevementsSociaux.immobilier)}</td>
                <td>BIC : l'amortissement du régime réel peut réduire fortement la part imposable</td>
                <td>Revenus fonciers : micro-foncier (abattement 30 %) ou régime réel</td>
              </tr>
              <tr>
                <td>Rendement indicatif (brut, non garanti)</td>
                <td>
                  {pct(IMMO.scpiMarche.tauxDistributionStrategieMin)} à{" "}
                  {pct(IMMO.scpiMarche.tauxDistributionStrategieMax)} de taux de distribution
                  selon les stratégies, 2025 (ASPIM/IEIF)
                </td>
                <td>
                  {pct(RENDEMENTS.lmnp.min)} à {pct(RENDEMENTS.lmnp.max)} bruts selon les villes
                  ({RENDEMENTS.lmnp.periode})
                </td>
                <td>
                  {pct(RENDEMENTS.locatifDirect.min)} à {pct(RENDEMENTS.locatifDirect.max)} bruts
                  selon les villes ({RENDEMENTS.locatifDirect.periode})
                </td>
              </tr>
              <tr>
                <td>Risques principaux</td>
                <td>Baisse du prix de part, revenus non garantis, liquidité pouvant se gripper, frais d'entrée</td>
                <td>Vacance, défaillance de l'exploitant (en géré), évolution fiscale, revente longue</td>
                <td>Vacance, impayés, travaux, concentration du capital sur un seul bien</td>
              </tr>
              <tr>
                <td>Pour quel profil</td>
                <td>Recherche d'un revenu régulier sans gestion, en acceptant frais et liquidité limitée</td>
                <td>Investisseur prêt à s'impliquer, ou à sélectionner rigoureusement un exploitant, sur un horizon long</td>
                <td>Patrimoine en construction pendant la vie active, avec du temps et de l'énergie pour gérer</td>
              </tr>
            </tbody>
          </table>
          </div>
          <div className="note">
            Rendements bruts indicatifs, constatés sur les périodes citées. Aucun de ces supports ne
            garantit le capital investi.
          </div>
          <p>
            On peut aussi se constituer un capital sans immobilier. Notre
            guide <Link to="/guide/immobilier-locatif-ou-assurance-vie">immobilier locatif ou
            assurance-vie</Link> compare l'effet de levier du crédit à la souplesse d'une
            assurance-vie sans emprunt, pour choisir selon votre goût pour la gestion et votre
            besoin d'argent disponible.
          </p>

          <h2>L'usufruit temporaire : acheter du revenu pour une durée choisie</h2>
          <p>
            En achetant l'usufruit temporaire de parts de SCPI (5, 10, 15 ans), vous payez à
            prix décoté un flux de revenus pour une période définie. Cela peut servir à
            couvrir les années entre un départ anticipé et la liquidation des pensions. À
            l'échéance, l'usufruit s'éteint et le capital n'est pas récupéré : n'y mettez que
            l'argent destiné à être consommé pendant cette période.
          </p>

          <h2>La nue-propriété : préparer la transmission en même temps que la retraite</h2>
          <p>
            À l'inverse, vous pouvez acheter la nue-propriété d'un bien ou de parts de SCPI.
            Vous payez un prix réduit et vous récupérez la pleine propriété à l'échéance.
            Entre-temps, vous ne touchez aucun revenu, donc vous ne payez pas d'impôt sur ces
            revenus. Le capital n'est pas garanti (le prix des parts peut baisser) et la
            revente avant l'échéance est difficile. Cette solution convient à ceux qui n'ont
            pas besoin de revenus immédiats et pensent déjà à la transmission.
          </p>
          <p>
            Si vous hésitez avec le PER pour protéger votre famille, le
            guide <Link to="/guide/per-ou-immobilier-locatif">PER ou immobilier locatif pour
            transmettre</Link> compare cette solution à l'abattement successoral du PER
            assurantiel. Le
            guide <Link to="/guide/demembrement-nue-propriete-retraite">démembrement et
            nue-propriété</Link> détaille le barème fiscal, l'usufruit temporaire et la
            donation avec réserve d'usufruit.
          </p>

          <h2>Les limites de l'immobilier</h2>
          <ul>
            <li>Il n'offre aucune garantie de revenu ni de valeur : vacance, impayés et cycles de marché existent ;</li>
            <li>Il est peu liquide : on ne vend pas un bien ou des parts de SCPI en quelques jours sans concession sur le prix ;</li>
            <li>Sa fiscalité (revenus fonciers, impôt sur la fortune immobilière ou IFI) peut réduire fortement le rendement net, surtout si votre TMI est élevée.</li>
          </ul>
          <p>
            Avant d'acheter, demandez-vous quelle part de vos revenus futurs doit venir de
            l'immobilier, et sous quelle forme.
          </p>

          <h2>Que faire de son immobilier une fois à la retraite ?</h2>
          <p>
            Vous pouvez garder, déléguer, vendre ou transmettre. Notre
            guide <Link to="/guide/immobilier-a-la-retraite-revenus-transmission">immobilier à
            la retraite : revenus, vente et transmission</Link> traite l'effet des loyers sur
            la CSG des pensions, la plus-value et les options de transmission. Pour convertir
            un patrimoine en revenus réguliers, voyez aussi notre page
            sur <Link to="/strategies/decumulation">la décumulation</Link> (l'organisation des
            retraits et de la consommation du patrimoine à la retraite).
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><Link to="/guide/immobilier-et-retraite-guide-complet">Immobilier et retraite : le guide complet</Link></li>
          </ul>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>

            <CtaBanner title="Quelle place pour l'immobilier dans vos revenus de retraite ?" button="Prendre rendez-vous" />
    </>
  );
}
