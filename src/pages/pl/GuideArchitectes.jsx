import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros, PER_PLAFOND } from "../../components/hypotheses.js";
import { PL_S03 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideArchitectes.meta.js";

const fr = (n, d = 2) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const nb = (n) => n.toLocaleString("fr-FR");

// Points et pension annuelle d'une année de cotisation, selon le barème CIPAV 2026 (hypothèses illustratives)
function pointsAnnee(revenu) {
  const pass = PER_PLAFOND.pass2026;
  const t1 = Math.min(revenu, pass) / C.base.euroParPointT1;
  const t2 = Math.min(revenu, pass * 5) / C.base.euroParPointT2;
  const pointsBase = Math.min(t1, C.base.pointsMaxT1) + Math.min(t2, C.base.pointsMaxT2);
  const cotCompl =
    (Math.min(revenu, pass) * C.complementaire.taux1) / 100 +
    (Math.max(0, Math.min(revenu, pass * C.complementaire.multiplePassMax) - pass) * C.complementaire.taux2) / 100;
  const pointsCompl = cotCompl / C.complementaire.valeurAchatPoint;
  const pensionBase = pointsBase * C.base.valeurServicePoint;
  const pensionCompl = pointsCompl * C.complementaire.valeurServicePoint;
  return { pointsBase, cotCompl, pointsCompl, pensionBase, pensionCompl, pensionAn: pensionBase + pensionCompl };
}

export default function GuideArchitectes() {
  const pass = PER_PLAFOND.pass2026;
  const n = C.exemples.annees;
  const lignesExemples = [C.exemples.revenuA, C.exemples.revenuB].map((revenu) => {
    const p = pointsAnnee(revenu);
    const pensionCarriere = p.pensionAn * n;
    return { revenu, p, pensionCarriere, mensuel: pensionCarriere / 12, ratio: (pensionCarriere / revenu) * 100 };
  });
  const [exA, exB] = lignesExemples;

  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="Base et complémentaire, points, rachat de trimestres, cumul : comment se construit la retraite d'un architecte affilié à la CIPAV, et où se situent les marges pour la compléter."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un architecte libéral cotise à la CIPAV pour un régime de base et un régime complémentaire, tous deux en points. En {C.annee}, le complémentaire se calcule à {C.complementaire.taux1} % du revenu jusqu'à 1 PASS puis {C.complementaire.taux2} % jusqu'à {C.complementaire.multiplePassMax} PASS, selon la CIPAV. La pension dépend de la carrière et de la valeur du point : un complément d'épargne est souvent à étudier.
          </EnBref>
          <Sommaire
            items={[
              ["affiliation", "Un architecte relève-t-il de la CIPAV ?"],
              ["regimes", "Comment fonctionnent la base et le complémentaire ?"],
              ["points", "Que donne une année de cotisation en points ?"],
              ["pension", "Comment passer des points à la pension ?"],
              ["age", "À quel âge et à quelles conditions partir ?"],
              ["rachat", "Peut-on racheter des trimestres ?"],
              ["micro", "Et en micro-entreprise ?"],
              ["cumul", "Que devient le cumul emploi-retraite ?"],
              ["completer", "Comment compléter sa retraite d'architecte ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="CIPAV">
            Caisse interprofessionnelle de prévoyance et d'assurance vieillesse : section de la CNAVPL qui gère la retraite de base, la retraite complémentaire et la prévoyance invalidité-décès de plusieurs professions libérales, dont les architectes.
          </Definition>

          <h2 id="affiliation">Un architecte relève-t-il de la CIPAV ?</h2>
          <Reponse>
            Oui, pour l'exercice libéral. La CIPAV couvre notamment les architectes, architectes d'intérieur, économistes de la construction et géomètres-experts. L'affiliation est automatique, selon le code APE déclaré à la création de l'activité (7111Z pour un architecte). Un architecte salarié relève en principe du régime général et non de la CIPAV (règle de droit commun, à confirmer selon la situation).
          </Reponse>
          <p>
            Le statut juridique ne change pas la caisse, mais il change les cotisations et les droits : régime réel (entreprise individuelle, EURL, gérant majoritaire de SELARL…) ou micro-entreprise. Voir aussi <LienPL slug="societe-exercice-selarl-sasu-retraite" />. Les mêmes principes valent pour les autres professions de la caisse ; le cas du consultant ou du freelance est détaillé dans <LienPL slug="consultants-freelances-retraite-cipav" />.
          </p>

          <h2 id="regimes">Comment fonctionnent la base et le complémentaire ?</h2>
          <Reponse>
            La retraite obligatoire d'un architecte libéral repose sur deux régimes fonctionnant en points, tous deux gérés par la CIPAV : un régime de base, commun à toutes les professions libérales, et un régime complémentaire propre à la caisse. À cela s'ajoute une prévoyance invalidité-décès obligatoire. Une seule demande de retraite suffit pour les deux régimes.
          </Reponse>
          <Tableau
            legende={`Barème CIPAV ${C.annee} pour un professionnel libéral au régime réel (source : CIPAV)`}
            colonnes={["Élément", "Régime de base", "Régime complémentaire"]}
            lignes={[
              [
                "Assiette et taux",
                `Tranche 1 jusqu'à 1 PASS (${euros(pass)}), tranche 2 jusqu'à 5 PASS ; taux fixés chaque année, à vérifier dans la fiche de la CIPAV (la fiche CIPAV 2026 et la CNAVPL ne donnent pas le même taux de tranche 1 : voir le guide sur les cotisations)`,
                `${C.complementaire.taux1} % jusqu'à 1 PASS, sans assiette minimale ; ${C.complementaire.taux2} % entre 1 et ${C.complementaire.multiplePassMax} PASS`,
              ],
              [
                "Prix d'acquisition",
                `1 point pour ${fr(C.base.euroParPointT1)} € de revenu (tranche 1) ; 1 point pour ${nb(C.base.euroParPointT2)} € (tranche 2)`,
                `${fr(C.complementaire.valeurAchatPoint)} € le point`,
              ],
              [
                "Plafond de points par an",
                `${C.base.pointsMaxT1} (tranche 1) + ${C.base.pointsMaxT2} (tranche 2) = ${C.base.pointsMaxT1 + C.base.pointsMaxT2}`,
                "Pas de plafond de points",
              ],
              [
                "Valeur de service du point",
                `${fr(C.base.valeurServicePoint, 4)} € de pension annuelle`,
                `${fr(C.complementaire.valeurServicePoint)} € de pension annuelle`,
              ],
            ]}
          />
          <p>
            La prévoyance invalidité-décès est financée à hauteur de {fr(C.prevoyance.tauxRegimeReel, 1)} % du revenu au régime réel ; elle donne droit, selon la CIPAV, à une pension d'invalidité, une rente de conjoint, un capital décès et une rente enfant. Pour la logique d'ensemble des étages, voir <LienPL slug="cotisations-retraite-liberaux-regimes" />. Le régime de base valide aussi des trimestres : {nb(C.base.revenuParTrimestre)} € de revenu net d'activité par trimestre en {C.annee}, dans la limite de quatre par an.
          </p>

          <h2 id="points">Que donne une année de cotisation en points ?</h2>
          <Reponse>
            Chaque année, le revenu net d'activité achète des points aux deux régimes : au complémentaire, la cotisation est divisée par le prix du point ({fr(C.complementaire.valeurAchatPoint)} € en {C.annee}) ; au régime de base, le nombre de points dépend du revenu, avec un maximum de {C.base.pointsMaxT1 + C.base.pointsMaxT2} points par an. Les points sont d'abord provisoires, puis définitifs après régularisation.
          </Reponse>
          <p>
            La CIPAV illustre le calcul avec un revenu de 40 000 € : environ 450 points de base et 75,9 points complémentaires pour l'année. Ce même mécanisme, appliqué aux deux revenus ci-dessous, donne l'ordre de grandeur suivant.
          </p>
          <Tableau
            legende={`Points acquis en une année de cotisation, barème CIPAV ${C.annee} (illustration, revenu net d'activité supposé)`}
            colonnes={["Revenu annuel", "Points de base", "Cotisation complémentaire", "Points complémentaires"]}
            lignes={lignesExemples.map((l) => [
              euros(l.revenu),
              fr(l.p.pointsBase, 1),
              euros(l.p.cotCompl),
              fr(l.p.pointsCompl, 1),
            ])}
          />

          <h2 id="pension">Comment passer des points à la pension ?</h2>
          <Reponse>
            La pension annuelle brute est le total des points acquis multiplié par la valeur de service du point en vigueur à la liquidation, puis ajusté par le taux de liquidation (plein, minoré ou majoré). La CIPAV applique ce calcul séparément à la base et au complémentaire. Les valeurs du point évoluent chaque année.
          </Reponse>
          <p>
            <strong>Exemple illustratif</strong> (hypothèses : revenu net d'activité constant de {euros(exA.revenu)} puis de {euros(exB.revenu)} pendant {n} ans, barème et valeurs du point {C.annee} supposés inchangés, taux plein, pension brute avant prélèvements sociaux et impôt) : une année à {euros(exA.revenu)} représente environ {euros(exA.p.pensionBase)} de pension de base et {euros(exA.p.pensionCompl)} de complémentaire, soit environ {euros(exA.pensionCarriere)} par an sur {n} ans ({euros(exA.mensuel)} par mois, soit environ {Math.round(exA.ratio)} % du revenu de référence). À {euros(exB.revenu)}, on obtient environ {euros(exB.pensionCarriere)} par an ({euros(exB.mensuel)} par mois, soit environ {Math.round(exB.ratio)} %). Ce n'est ni une projection ni une promesse : les revenus d'un architecte varient d'une année à l'autre, la valeur du point change, et les droits réels se lisent sur le relevé de carrière.
          </p>
          <p>
            Pour situer ces ordres de grandeur dans l'ensemble des professions libérales, voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />. Aucune statistique officielle de pension moyenne propre aux architectes n'a été retrouvée dans les documents de la CIPAV consultés : l'exemple ci-dessus est donc un calcul illustratif, non une moyenne observée. Selon le Conseil d'orientation des retraites (COR), les pensions des assurés de la CIPAV sont inférieures à celles de plusieurs autres caisses libérales ; la formulation exacte est à lire dans le rapport du COR.
          </p>
          <p>
            Détail utile : lorsque le total de points complémentaires est inférieur à {C.complementaire.seuilVfuPoints} points, la CIPAV verse la retraite complémentaire sous forme de versement forfaitaire unique, équivalent à {C.complementaire.vfuAnnees} fois le montant brut annuel, au lieu d'une rente.
          </p>

          <h2 id="age">À quel âge et à quelles conditions partir ?</h2>
          <Reponse>
            Il faut avoir cessé son activité (sauf cumul emploi-retraite) et avoir l'âge d'ouverture des droits, qui dépend de l'année de naissance. Le taux plein exige en plus la durée d'assurance requise ; sinon la pension de base est minorée de {fr(C.liquidation.minorationParTrimestre)} % par trimestre manquant. À {C.liquidation.ageTauxPleinSansDuree} ans, le taux plein est acquis sans condition de durée.
          </Reponse>
          <p>
            Côté complémentaire, la CIPAV prévoit un taux majoré de {C.liquidation.majorationReportComplPct} % par année pleine de report au-delà de {C.liquidation.ageTauxPleinSansDuree} ans pour les assurés comptant {C.liquidation.anneesAffiliationReport} années d'affiliation, et une majoration de {C.liquidation.majorationEnfants3Pct} % pour trois enfants élevés, d'après la fiche CIPAV 2026 ; les conditions exactes sont précisées par la caisse. Les âges d'ouverture des droits et les durées d'assurance par génération sont fixés par la loi et ont évolué récemment : le tableau à jour se consulte sur le site de la CIPAV ou sur notre guide <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">âge de départ et durée d'assurance</Link>. Pour mesurer l'effet d'un départ plus tôt ou plus tard, voir <Link to="/guide/surcote-decote-retraite">surcote et décote</Link>.
          </p>

          <h2 id="rachat">Peut-on racheter des trimestres ?</h2>
          <Reponse>
            Oui, sous conditions : selon la CIPAV, il faut avoir au moins {C.rachat.ageMin} ans et moins de {C.rachat.ageMaxExclu} ans, ne pas avoir liquidé sa pension de base et ne pas avoir déjà racheté {C.rachat.maxTrimestres} trimestres dans le régime de base des libéraux. Le coût suit un barème fixé par arrêté, selon l'âge et les revenus des trois dernières années.
          </Reponse>
          <p>
            Deux options existent : racheter des trimestres seuls, pour réduire ou annuler la minoration liée à une durée d'assurance insuffisante, ou des trimestres et des points, ce qui augmente aussi le montant de la pension. Le rachat est un arbitrage de coût, de fiscalité et d'horizon, à examiner selon la situation : voir <LienPL slug="rachat-trimestres-points-liberaux" /> et <Link to="/guide/combien-coute-rachat-trimestres-retraite">combien coûte un rachat de trimestres</Link>.
          </p>

          <h2 id="micro">Et en micro-entreprise ?</h2>
          <Reponse>
            En micro-entreprise, l'architecte verse à l'Urssaf un forfait social de {fr(C.microEntrepreneur.tauxForfaitSocial)} % du chiffre d'affaires en {C.annee}, hors versement libératoire. Une partie finance la retraite de base ({fr(C.microEntrepreneur.repartitionBasePct, 1)} % du forfait) et une autre la retraite complémentaire ({fr(C.microEntrepreneur.repartitionComplPct, 1)} %). Les droits sont calculés sur le chiffre d'affaires, non sur le bénéfice.
          </Reponse>
          <p>
            Un trimestre se valide par tranche de {nb(C.microEntrepreneur.caParTrimestre)} € de chiffre d'affaires en {C.annee} : il faut donc {nb(C.microEntrepreneur.ca4Trimestres)} € pour valider quatre trimestres, et aucun trimestre n'est validé en dessous de {nb(C.microEntrepreneur.caParTrimestre)} €. Le régime réel et la micro-entreprise ne conduisent pas aux mêmes droits, ni à la même charge de cotisations ; le cas des consultants et freelances en micro-entreprise est traité dans <LienPL slug="consultants-freelances-retraite-cipav" />.
          </p>

          <h2 id="cumul">Que devient le cumul emploi-retraite ?</h2>
          <Reponse>
            Tout assuré peut cumuler pension et activité, sous deux formes. Le cumul intégral, sans plafond de revenus, suppose d'avoir liquidé toutes ses pensions à taux plein, par la durée ou à 67 ans. Sinon, le cumul est partiel, avec un plafond de revenus. La CIPAV annonce de nouvelles règles pour les départs à compter du 1er janvier 2027.
          </Reponse>
          <p>
            Le plafond de revenus du cumul partiel n'est pas chiffré ici : la page de la CIPAV consultée renvoie encore à un plafond exprimé en PASS 2025, et les règles de 2027 n'ont pas été lues. Le montant à retenir se vérifie auprès de la CIPAV avant toute décision.
          </p>
          <p>
            En cumul intégral, la poursuite d'activité peut ouvrir de nouveaux droits, donnant lieu à une seconde retraite de base et à une seconde retraite complémentaire à demander à la CIPAV. Pour un architecte qui envisage de ralentir progressivement, voir notre guide <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">cumul emploi-retraite</Link> et <Link to="/guide/retraite-progressive-ou-cumul-emploi-retraite">retraite progressive ou cumul</Link>.
          </p>

          <h2 id="completer">Comment compléter sa retraite d'architecte ?</h2>
          <Reponse>
            Quatre pistes existent, chacune avec ses contreparties : le plan d'épargne retraite (PER), dont les versements peuvent être déductibles dans des limites annuelles ; l'assurance-vie ; l'immobilier locatif ou les SCPI ; et le rachat de trimestres. Le Madelin n'est plus souscriptible depuis le {C.madelinFermeture}. Le choix dépend de l'horizon, de la fiscalité et du risque accepté.
          </Reponse>
          <Tableau
            legende="Pistes pour compléter la pension CIPAV : avantages et contreparties (pédagogique, non personnalisé)"
            colonnes={["Piste", "Ce qu'elle apporte", "Contreparties à examiner"]}
            lignes={[
              [
                "PER individuel",
                "Déduction possible des versements du revenu imposable, dans la limite d'un plafond annuel (règles propres aux indépendants, détaillées dans le guide PER et Madelin)",
                "Capital bloqué jusqu'à la retraite (sauf cas de déblocage anticipé), fiscalité à la sortie, frais, risque de perte en capital sur les supports en unités de compte",
              ],
              [
                "Assurance-vie",
                "Disponibilité du capital, fiscalité allégée après 8 ans, transmission",
                "Pas de déduction à l'entrée, frais, rendement non garanti sur les unités de compte",
              ],
              [
                "Immobilier locatif, SCPI",
                "Revenus complémentaires potentiels à la retraite",
                "Illiquidité, vacance, charges, fiscalité des revenus fonciers, risque de moins-value",
              ],
              [
                "Rachat de trimestres",
                "Réduction de la minoration, hausse possible de la pension selon l'option",
                "Coût immédiat, plafond de 12 trimestres, gain dépendant de la durée de retraite",
              ],
            ]}
          />
          <p>
            Le plafond de déduction du PER d'un indépendant dépend de ses revenus et n'est pas chiffré ici. Pour le détail du PER et de ses substituts, voir <LienPL slug="per-madelin-liberaux" />, ainsi que nos guides <Link to="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour un indépendant</Link> et <Link to="/guide/completer-sa-retraite-sans-per">compléter sa retraite sans PER</Link>. Pour situer une épargne éventuelle face à un objectif de revenus, le <Link to="/simulateur-retraite">simulateur retraite</Link> donne un premier ordre de grandeur, et le <Link to="/bilan-retraite">bilan retraite</Link> permet d'en discuter avec un conseiller. Comparer les caisses : <LienPL slug="comparatif-caisses-retraite-liberaux" />.
          </p>

          <ARetenir
            points={[
              `La CIPAV gère, pour l'architecte libéral, une retraite de base et une retraite complémentaire en points ; en ${C.annee}, le point vaut ${fr(C.base.valeurServicePoint, 4)} € de pension annuelle en base et ${fr(C.complementaire.valeurServicePoint)} € en complémentaire.`,
              `Le complémentaire est proportionnel au revenu : ${C.complementaire.taux1} % jusqu'à 1 PASS, puis ${C.complementaire.taux2} % jusqu'à ${C.complementaire.multiplePassMax} PASS.`,
              "La pension est le reflet de la carrière : revenus, durée, âge de départ et valeur du point, qui n'est garantie pour aucune année future.",
              "Rachat de trimestres, cumul emploi-retraite et épargne complémentaire sont des arbitrages, chacun avec un coût, une fiscalité et des risques.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "CIPAV — Cotiser pour acquérir des droits", url: "https://www.lacipav.fr/cotiser-pour-acquerir-des-droits-retraite-prevoyance" },
              { label: "CIPAV — Comment est calculée ma retraite ?", url: "https://www.lacipav.fr/calcul-retraite" },
              { label: "CIPAV — Qui est assuré à la CIPAV ?", url: "https://www.lacipav.fr/qui-est-assure-a-la-cipav" },
              { label: "CIPAV — La prévoyance", url: "https://www.lacipav.fr/prevoyance" },
              { label: "CIPAV — Racheter des trimestres", url: "https://www.lacipav.fr/racheter-trimestres" },
              { label: "CIPAV — Le cumul emploi-retraite", url: "https://www.lacipav.fr/cumul-emploi-retraite" },
              { label: "CIPAV — À quel âge prendre ma retraite ?", url: "https://www.lacipav.fr/quel-age-prendre-retraite" },
              { label: "CNAVPL — Les régimes de retraite des professions libérales", url: "https://www.cnavpl.fr/" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "cotisations-retraite-liberaux-regimes",
              "pension-moyenne-taux-remplacement-liberaux",
              "per-madelin-liberaux",
              "rachat-trimestres-points-liberaux",
              "comparatif-caisses-retraite-liberaux",
              "consultants-freelances-retraite-cipav",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension de retraite"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de professionnel libéral." />
    </>
  );
}
