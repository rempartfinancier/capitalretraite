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
        sub="Au-dessus d'un plafond de la sécurité sociale, chaque euro gagné cotise surtout à la complémentaire de la CIPAV. Ce que cela donne en points, puis en pension, avec deux exemples chiffrés."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            l'architecte libéral dépend de la CIPAV, pour la retraite de base comme pour la complémentaire. En {C.annee}, la cotisation complémentaire est de {C.complementaire.taux1} % du revenu jusqu'à 1 PASS (le plafond annuel de la sécurité sociale), puis de {C.complementaire.taux2} % jusqu'à {C.complementaire.multiplePassMax} PASS, selon la CIPAV. Dans nos deux exemples de carrière, calculés plus bas, la pension brute reste inférieure à la moitié du revenu d'activité.
          </EnBref>
          <Sommaire
            items={[
              ["affiliation", "Quels architectes sont affiliés à la CIPAV ?"],
              ["regimes", "Que finance-t-on avec la base et la complémentaire ?"],
              ["points", "Combien de points pour une année de cotisation ?"],
              ["pension", "Quelle pension ces points donnent-ils ?"],
              ["age", "À quel âge partir sans minoration ?"],
              ["rachat", "Peut-on racheter ses années d'études ou incomplètes ?"],
              ["micro", "Et en micro-entreprise ?"],
              ["cumul", "Peut-on garder des chantiers une fois retraité ?"],
              ["completer", "Comment compléter la pension de la CIPAV ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="CIPAV">
            Caisse interprofessionnelle de prévoyance et d'assurance vieillesse : section de la CNAVPL qui gère la retraite de base, la retraite complémentaire et la prévoyance invalidité-décès de plusieurs professions libérales, dont les architectes.
          </Definition>

          <h2 id="affiliation">Quels architectes sont affiliés à la CIPAV ?</h2>
          <Reponse>
            Tous ceux qui exercent en libéral, avec les architectes d'intérieur, les économistes de la construction et les géomètres-experts. L'affiliation est automatique : elle suit le code APE déclaré à la création de l'activité, 7111Z pour un architecte. L'architecte salarié d'une agence relève en principe du régime général, sauf situation particulière à vérifier.
          </Reponse>
          <p>
            Que vous exerciez en entreprise individuelle, en EURL, comme gérant majoritaire de SELARL ou en micro-entreprise, la caisse reste la même. Les cotisations et les droits, eux, changent : voir <LienPL slug="societe-exercice-selarl-sasu-retraite" />. La CIPAV réunit des métiers très différents, soumis aux mêmes règles. Le cas du consultant ou du freelance est traité dans <LienPL slug="consultants-freelances-retraite-cipav" />.
          </p>

          <h2 id="regimes">Que finance-t-on avec la base et la complémentaire ?</h2>
          <Reponse>
            Deux pensions, versées par la CIPAV après une seule demande : la retraite de base, commune à toutes les professions libérales, et la retraite complémentaire propre à la caisse. Toutes deux se comptent en points. Une troisième cotisation, obligatoire elle aussi, couvre l'invalidité et le décès.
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
            Au régime réel, la prévoyance coûte {fr(C.prevoyance.tauxRegimeReel, 1)} % du revenu. Selon la CIPAV, elle ouvre droit à une pension d'invalidité, une rente de conjoint, un capital décès et une rente enfant. Le régime de base valide aussi des trimestres : un pour {nb(C.base.revenuParTrimestre)} € de revenu net d'activité en {C.annee}, quatre au plus par an. Même une année creuse, entre deux chantiers, peut donc suffire à valider ses quatre trimestres. Le système commun à tous les libéraux est expliqué dans <LienPL slug="cotisations-retraite-liberaux-regimes" />.
          </p>

          <h2 id="points">Combien de points pour une année de cotisation ?</h2>
          <Reponse>
            Au complémentaire, on divise la cotisation par le prix du point ({fr(C.complementaire.valeurAchatPoint)} € en {C.annee}). À la base, c'est le revenu qui fixe le nombre de points, avec un maximum de {C.base.pointsMaxT1 + C.base.pointsMaxT2} par an. Les points inscrits sont provisoires ; ils deviennent définitifs une fois les cotisations régularisées sur le revenu réel.
          </Reponse>
          <p>
            La CIPAV prend l'exemple d'un revenu de 40 000 € : environ 450 points de base et 75,9 points complémentaires dans l'année. Nous avons refait le calcul pour ce revenu, puis pour le double. Les points de base progressent peu, car leur nombre plafonne. Les points complémentaires font plus que tripler, sous l'effet du taux de {C.complementaire.taux2} % appliqué au-delà d'un PASS.
          </p>
          <Tableau
            legende={`Points acquis en une année de cotisation, barème CIPAV ${C.annee} (calcul illustratif, revenu net d'activité supposé)`}
            colonnes={["Revenu annuel", "Points de base", "Cotisation complémentaire", "Points complémentaires"]}
            lignes={lignesExemples.map((l) => [
              euros(l.revenu),
              fr(l.p.pointsBase, 1),
              euros(l.p.cotCompl),
              fr(l.p.pointsCompl, 1),
            ])}
          />

          <h2 id="pension">Quelle pension ces points donnent-ils ?</h2>
          <Reponse>
            La pension annuelle brute s'obtient en multipliant les points par leur valeur de service au moment du départ, puis en appliquant le taux de liquidation : plein, minoré ou majoré. Le calcul se fait séparément pour la base et pour la complémentaire. Les deux valeurs de point sont révisées chaque année.
          </Reponse>
          <p>
            <strong>Nos hypothèses :</strong> un revenu net d'activité constant pendant {n} ans, le barème et les valeurs du point {C.annee} inchangés, une retraite à taux plein, une pension brute avant prélèvements sociaux et impôt.
          </p>
          <p>
            À {euros(exA.revenu)} de revenu, une année cotisée rapporte environ {euros(exA.p.pensionBase)} de pension de base et {euros(exA.p.pensionCompl)} de complémentaire. Sur {n} ans, cela fait environ {euros(exA.pensionCarriere)} par an, soit {euros(exA.mensuel)} par mois et environ {Math.round(exA.ratio)} % du revenu. À {euros(exB.revenu)}, on arrive à environ {euros(exB.pensionCarriere)} par an ({euros(exB.mensuel)} par mois, environ {Math.round(exB.ratio)} % du revenu). Peu d'architectes ont un revenu constant pendant {n} ans et la valeur du point bougera d'ici votre départ : ces montants illustrent le mécanisme, vos droits réels figurent sur votre relevé de carrière.
          </p>
          <p>
            Les documents de la CIPAV que nous avons consultés ne donnent aucune pension moyenne propre aux architectes. Le Conseil d'orientation des retraites (COR) note que les pensions des assurés de la CIPAV sont inférieures à celles de plusieurs autres caisses libérales ; la formulation exacte est à lire dans son rapport. Les comparaisons entre professions sont dans <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.
          </p>
          <p>
            Si vous n'avez été affilié que peu de temps, regardez votre total de points complémentaires. En dessous de {C.complementaire.seuilVfuPoints} points, la CIPAV ne verse pas de rente mais un versement forfaitaire unique, égal à {C.complementaire.vfuAnnees} fois le montant brut annuel.
          </p>

          <h2 id="age">À quel âge partir sans minoration ?</h2>
          <Reponse>
            Au plus tard à {C.liquidation.ageTauxPleinSansDuree} ans, âge auquel le taux plein est acquis sans condition de durée. Avant, il faut avoir atteint l'âge d'ouverture des droits de sa génération et réuni la durée d'assurance requise. Sinon, la pension de base perd {fr(C.liquidation.minorationParTrimestre)} % par trimestre manquant. L'activité doit avoir cessé, sauf cumul emploi-retraite.
          </Reponse>
          <p>
            Continuer après {C.liquidation.ageTauxPleinSansDuree} ans peut payer : pour les assurés qui comptent {C.liquidation.anneesAffiliationReport} années d'affiliation, la CIPAV majore la complémentaire de {C.liquidation.majorationReportComplPct} % par année pleine de report. Trois enfants élevés donnent une majoration de {C.liquidation.majorationEnfants3Pct} %, d'après la fiche CIPAV 2026, qui renvoie à la caisse pour les conditions exactes. Les âges et les durées par génération ont changé récemment ; ils sont dans notre guide <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">âge de départ et durée d'assurance</Link> et, à jour, sur le site de la CIPAV. Pour mesurer ce que coûte ou rapporte un décalage du départ, voir <Link to="/guide/surcote-decote-retraite">surcote et décote</Link>.
          </p>

          <h2 id="rachat">Peut-on racheter ses années d'études ou incomplètes ?</h2>
          <Reponse>
            Oui, sous conditions : selon la CIPAV, il faut avoir au moins {C.rachat.ageMin} ans et moins de {C.rachat.ageMaxExclu} ans, ne pas avoir liquidé sa pension de base et ne pas avoir déjà racheté {C.rachat.maxTrimestres} trimestres dans le régime de base des libéraux. Le coût suit un barème fixé par arrêté, selon l'âge et les revenus des trois dernières années.
          </Reponse>
          <p>
            Si vos études ont retardé vos premières cotisations, il vous manquera peut-être des trimestres. La CIPAV propose deux formules. Avec les trimestres seuls, vous réduisez ou annulez la minoration. Avec les trimestres et les points, vous augmentez aussi le montant de la pension, pour un prix plus élevé. Demandez le devis avant de décider : l'intérêt du rachat tient à son prix, à votre tranche d'imposition et aux années de retraite qui restent pour l'amortir. Le calcul est détaillé dans <LienPL slug="rachat-trimestres-points-liberaux" /> et dans <Link to="/guide/combien-coute-rachat-trimestres-retraite">combien coûte un rachat de trimestres</Link>.
          </p>

          <h2 id="micro">Et en micro-entreprise ?</h2>
          <Reponse>
            L'architecte en micro-entreprise verse à l'Urssaf un forfait social de {fr(C.microEntrepreneur.tauxForfaitSocial)} % de son chiffre d'affaires en {C.annee}, hors versement libératoire. Sur ce forfait, {fr(C.microEntrepreneur.repartitionBasePct, 1)} % vont à la retraite de base et {fr(C.microEntrepreneur.repartitionComplPct, 1)} % à la complémentaire. Les droits se calculent sur le chiffre d'affaires, et non sur le bénéfice.
          </Reponse>
          <p>
            En {C.annee}, il faut {nb(C.microEntrepreneur.caParTrimestre)} € de chiffre d'affaires pour valider un trimestre et {nb(C.microEntrepreneur.ca4Trimestres)} € pour en valider quatre. En dessous de {nb(C.microEntrepreneur.caParTrimestre)} €, aucun trimestre n'est validé. Le régime réel coûte plus ou moins cher selon vos charges, et n'ouvre pas les mêmes droits. Nous comparons les deux pour les métiers de conseil dans <LienPL slug="consultants-freelances-retraite-cipav" />.
          </p>

          <h2 id="cumul">Peut-on garder des chantiers une fois retraité ?</h2>
          <Reponse>
            Oui. Si vous avez liquidé toutes vos pensions à taux plein, par la durée ou à 67 ans, vous pouvez continuer sans plafond de revenus : c'est le cumul intégral. Sinon, le cumul est partiel et vos revenus sont plafonnés. La CIPAV annonce de nouvelles règles pour les départs à compter du 1er janvier 2027.
          </Reponse>
          <p>
            Nous ne donnons pas le montant du plafond : la page de la CIPAV renvoie encore à un chiffre exprimé en PASS 2025, et nous n'avons pas pu lire les règles de 2027. Demandez-le à la caisse avant de fixer votre date de départ, surtout si des missions de maîtrise d'œuvre courent encore sur plusieurs années.
          </p>
          <p>
            En cumul intégral, les cotisations versées peuvent ouvrir de nouveaux droits : une seconde retraite de base et une seconde complémentaire, à demander à la CIPAV. Pour lever le pied par étapes, voir le <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">cumul emploi-retraite</Link> et <Link to="/guide/retraite-progressive-ou-cumul-emploi-retraite">retraite progressive ou cumul</Link>.
          </p>

          <h2 id="completer">Comment compléter la pension de la CIPAV ?</h2>
          <Reponse>
            Avec un plan d'épargne retraite (PER), une assurance-vie, de l'immobilier locatif ou des SCPI, ou un rachat de trimestres. Le PER convient surtout si vous êtes assez imposé pour profiter de la déduction et si vous pouvez bloquer l'argent. Le Madelin n'est plus souscriptible depuis le {C.madelinFermeture}.
          </Reponse>
          <Tableau
            legende="Compléter la pension CIPAV : ce que chaque solution apporte et ce qu'elle coûte"
            colonnes={["Solution", "Ce qu'elle apporte", "Ce qu'elle coûte ou fait risquer"]}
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
            Quand les honoraires varient d'une année à l'autre, des versements libres sur un PER ou une assurance-vie sont plus faciles à tenir qu'une mensualité fixe. Le plafond de déduction du PER dépend de vos revenus : le calcul est dans <LienPL slug="per-madelin-liberaux" /> et dans notre guide <Link to="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour un indépendant</Link>. Si vous ne voulez pas bloquer votre épargne, lisez <Link to="/guide/completer-sa-retraite-sans-per">compléter sa retraite sans PER</Link>.
          </p>
          <p>
            Le <Link to="/simulateur-retraite">simulateur retraite</Link> estime la somme à épargner pour un revenu visé, et le <Link to="/bilan-retraite">bilan retraite</Link> permet d'en parler avec un conseiller. Pour voir comment la CIPAV se situe parmi les autres caisses : <LienPL slug="comparatif-caisses-retraite-liberaux" />.
          </p>

          <ARetenir
            titre="Trois chiffres à garder"
            points={[
              `En ${C.annee}, un point donne ${fr(C.base.valeurServicePoint, 4)} € de pension annuelle à la base et ${fr(C.complementaire.valeurServicePoint)} € à la complémentaire.`,
              `La complémentaire prélève ${C.complementaire.taux1} % du revenu jusqu'à 1 PASS, puis ${C.complementaire.taux2} % jusqu'à ${C.complementaire.multiplePassMax} PASS.`,
              `Le taux plein est automatique à ${C.liquidation.ageTauxPleinSansDuree} ans. La valeur du point, elle, n'est garantie pour aucune année future.`,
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
