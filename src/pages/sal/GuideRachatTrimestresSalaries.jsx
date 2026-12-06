import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { PER_PLAFOND as PP, REGIME_GENERAL as RG, V4_RACHAT_TRIMESTRES as R, euros } from "../../components/hypotheses.js";
import { SAL_S12 as C } from "../../components/hypotheses-sal.js";
import meta from "./GuideRachatTrimestresSalaries.meta.js";

// Exemple illustratif (hypothèses affichées dans la page) : aucun tarif réel, aucun rendement.
const economieFiscale = (C.devisFictifExemple * (100 - PP.tauxAbattementFraisProfessionnels) * C.tmiExemple) / 10000;
// Décote du régime général par trimestre manquant : valeur retenue pour l'exemple (à reconfirmer sur Service-public, fiche F14043).
const DECOTE_TRIMESTRE_PCT = 0.625;
const gainMensuel = (C.pensionMensuelleExemple * DECOTE_TRIMESTRE_PCT * C.trimestresExemple) / 100;
const gainCumule = gainMensuel * 12 * C.dureePerceptionExempleAns;
const coutNet = C.devisFictifExemple - economieFiscale;

export default function GuideRachatTrimestresSalaries() {
  const r1 = `Un salarié peut racheter, auprès de l'Assurance retraite, ses années d'études supérieures diplômées et ses années où moins de quatre trimestres ont été validés. Le total est plafonné à ${RG.rachatTrimestresPlafond} trimestres, et à ${R.trimestresMaxParAnneeCivile} par année civile. La demande se fait entre ${R.ageMinEtudesEtIncompletes} et ${R.ageMaxRachat} ans, avant toute demande de pension.`;
  const r2 = `Le prix d'un trimestre n'est pas fixe. Il dépend de l'âge à la date de la demande, des revenus des dernières années et de l'option choisie, selon un barème fixé par arrêté. Il augmente en règle générale avec l'âge. Seul le simulateur de l'Assurance retraite donne un montant réel, sous forme de devis.`;
  const r3 = `L'option « taux seul » compte les trimestres rachetés pour déterminer le taux de la pension, ce qui peut réduire une décote. L'option « taux et durée d'assurance » les compte aussi dans la durée utilisée pour le prorata. La seconde coûte plus cher. Aucune des deux ne crée de points Agirc-Arrco.`;
  const r4 = `Pour un salarié, le versement se déduit de la rémunération brute de l'année du rachat, selon le BOFiP, puis, à défaut de revenu suffisant, d'autres revenus. L'économie dépend de la tranche marginale d'imposition. En contrepartie, la pension qui en résultera sera imposable comme toute pension de retraite.`;
  const r5 = `Le rachat peut avoir un intérêt quand il réduit une décote ou comble un manque de durée d'assurance avant un départ envisagé. Il en a peu quand le taux plein est déjà acquis. Ces trimestres ne comptent pas comme cotisés pour une carrière longue. Le calcul se fait sur devis, au cas par cas.`;
  const r6 = `Les deux répondent à des objectifs différents : le rachat agit sur la pension de base à vie, alors que le PER constitue un capital ou une rente, bloqué jusqu'à la retraite sauf cas de déblocage prévus par la loi. Les deux sont déductibles sous conditions. La comparaison chiffrée dépend de l'âge, de la décote et de la tranche d'imposition.`;

  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="Années d'études, années incomplètes : ce qui peut être racheté, comment le prix se détermine, ce que le rachat change à la pension et comment il se déduit."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            le rachat, officiellement « versement pour la retraite », permet à un salarié d'ajouter jusqu'à {RG.rachatTrimestresPlafond} trimestres au titre d'années d'études diplômées ou d'années incomplètes. Il s'adresse aux personnes de {R.ageMinEtudesEtIncompletes} à {R.ageMaxRachat} ans qui n'ont pas encore demandé leur pension. Son prix dépend de l'âge, des revenus et de l'option choisie ; il est déductible sous conditions, et son intérêt n'est pas systématique.
          </EnBref>
          <Sommaire
            items={[
              ["quoi", "Que peut-on racheter quand on est salarié ?"],
              ["prix", "Combien coûte un rachat et comment le prix est-il fixé ?"],
              ["options", "Taux seul ou taux et durée : que change l'option ?"],
              ["deduction", "Comment le versement est-il déduit des impôts ?"],
              ["interet", "Dans quelles situations le rachat a-t-il un intérêt ?"],
              ["per", "Rachat de trimestres ou PER : comment comparer ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Versement pour la retraite">
            dispositif officiel, souvent appelé « rachat de trimestres », qui permet de compléter la carrière d'un assuré du régime général en payant des trimestres au titre d'années d'études supérieures ou d'années incomplètes, dans la limite de {RG.rachatTrimestresPlafond} trimestres.
          </Definition>

          <h2 id="quoi">Que peut-on racheter quand on est salarié ?</h2>
          <Reponse>{r1}</Reponse>
          <ul>
            <li>
              <strong>Années d'études supérieures :</strong> celles qui ont donné lieu à un diplôme, au plus {R.trimestresMaxParAnneeCivile} trimestres par année. Les stages ouvrent une possibilité distincte de {R.plafondTrimestresStages} trimestres au plus, hors plafond de {RG.rachatTrimestresPlafond} (Service-public, F32743).
            </li>
            <li>
              <strong>Années incomplètes :</strong> années civiles où moins de quatre trimestres ont été validés, par exemple à cause d'un temps partiel court, de contrats brefs ou d'une interruption. Voir <LienSal slug="carriere-hachee-temps-partiel-retraite-salarie" /> pour les causes d'une carrière hachée.
            </li>
          </ul>
          <p>
            Le rachat s'applique à la retraite de base. Il ne crée pas de points de retraite complémentaire : le fonctionnement du régime général et de l'Agirc-Arrco est détaillé dans <LienSal slug="regime-general-agirc-arrco-salaries" />. Un relevé de carrière à jour permet d'abord de repérer les années concernées (<Link to="/guide/verifier-releve-de-carriere-retraite">comment le vérifier</Link>).
          </p>

          <h2 id="prix">Combien coûte un rachat et comment le prix est-il fixé ?</h2>
          <Reponse>{r2}</Reponse>
          <p>
            Le barème, publié par arrêté, distingue l'âge à la date de la demande et l'option choisie. Les montants varient aussi selon les revenus moyens des trois dernières années. Aucun barème par âge n'est reproduit ici : il se consulte sur lassuranceretraite.fr, et il n'existe pas de prix indicatif fiable : le détail du coût et des paramètres est traité dans <Link to="/guide/combien-coute-rachat-trimestres-retraite">le guide du coût du rachat de trimestres</Link>, et la démarche pas à pas dans <Link to="/guide/racheter-des-trimestres-demarche-option-deduction">le guide de la démarche</Link>.
          </p>
          <p>
            Le paiement peut être échelonné : {R.echelonnement2a8Trimestres.join(" ou ")} ans pour 2 à 8 trimestres, {R.echelonnement9aPlusTrimestres.join(", ")} ans pour 9 trimestres et plus, avec une majoration liée à l'évolution des prix. L'absence de réponse de la caisse sous {R.delaiReponseCaisseMois} mois vaut rejet (Service-public, F32743).
          </p>

          <h2 id="options">Taux seul ou taux et durée : que change l'option ?</h2>
          <Reponse>{r3}</Reponse>
          <Tableau
            colonnes={["Option", "Effet sur le taux", "Effet sur la durée d'assurance", "Coût relatif"]}
            lignes={[
              ["Taux seul", "Les trimestres comptent : décote réduite ou supprimée", "Non pris en compte pour le prorata", "Plus faible"],
              ["Taux et durée d'assurance", "Les trimestres comptent", "Pris en compte pour le prorata de la pension", "Plus élevé"],
            ]}
            legende="Synthèse pédagogique d'après la fiche F32743 de Service-public et la rubrique « Racheter des trimestres » de l'Assurance retraite (consultées en décembre 2026). Les trimestres rachetés ne sont pas retenus pour l'ouverture d'une retraite anticipée."
          />
          <p>
            L'effet exact de chaque option sur la décote et sur la surcote se reconfirme sur le simulateur de l'Assurance retraite, qui chiffre les deux options. Les règles de décote et de durée requise selon la génération sont présentées dans <LienSal slug="carriere-longue-age-depart-salaries" /> et dans <Link to="/guide/surcote-decote-retraite">le guide sur la surcote et la décote</Link>. Dans l'exemple ci-dessous, la décote retenue est de {DECOTE_TRIMESTRE_PCT.toLocaleString("fr-FR")} % par trimestre manquant, dans la limite de {RG.decotePlafondTrimestres} trimestres : c'est une hypothèse d'illustration, à reconfirmer sur Service-public (fiche F14043).
          </p>

          <h2 id="deduction">Comment le versement est-il déduit des impôts ?</h2>
          <Reponse>{r4}</Reponse>
          <p>
            Pour un salarié, la déduction s'opère avant l'abattement forfaitaire de {PP.tauxAbattementFraisProfessionnels} % pour frais professionnels (BOFiP BOI-IR-BASE-20-60-10, CGI art. 83, 1°). Elle ne consomme pas le plafond de déduction du PER, qui est distinct. L'adresse de la page BOFiP citée en source peut évoluer : se reporter à la référence BOI-IR-BASE-20-60-10 sur bofip.impots.gouv.fr. Les frais réels, le quotient familial et la situation du foyer modifient le résultat : la déduction se calcule sur la déclaration de revenus, au cas par cas.
          </p>

          <h2 id="interet">Dans quelles situations le rachat a-t-il un intérêt ?</h2>
          <Reponse>{r5}</Reponse>
          <p>
            Exemple illustratif, sans lien avec un cas réel. Hypothèses : {C.trimestresExemple} trimestres rachetés, devis fictif de {euros(C.devisFictifExemple)}, tranche marginale de {C.tmiExemple} %, pension mensuelle de {euros(C.pensionMensuelleExemple)} avec une décote de {DECOTE_TRIMESTRE_PCT.toLocaleString("fr-FR")} % par trimestre, perçue {C.dureePerceptionExempleAns} ans. Ces valeurs ne sont ni un tarif ni une projection.
          </p>
          <Tableau
            colonnes={["Élément de l'exemple", "Montant"]}
            lignes={[
              ["Devis fictif du rachat", euros(C.devisFictifExemple)],
              [`Économie d'impôt (déduction avant abattement de ${PP.tauxAbattementFraisProfessionnels} %)`, euros(economieFiscale)],
              ["Coût net après économie d'impôt", euros(coutNet)],
              ["Décote évitée par mois (si une décote s'appliquait)", euros(gainMensuel)],
              [`Décote évitée cumulée sur ${C.dureePerceptionExempleAns} ans, sans actualisation`, euros(gainCumule)],
            ]}
            legende={`Exemple pédagogique (${C.maj}) : il suppose qu'une décote s'applique réellement. Sans décote ni manque de durée, le gain serait nul. Le résultat ne tient compte ni de l'actualisation, ni de l'impôt sur la pension, ni de la durée réelle de perception.`}
          />
          <p>
            Quand le départ est proche, ce calcul s'articule avec les autres leviers étudiés dans <LienSal slug="carriere-longue-age-depart-salaries" />. Pour situer l'effet sur le niveau de pension, voir <LienSal slug="pension-moyenne-taux-remplacement-salaries" />.
          </p>

          <h2 id="per">Rachat de trimestres ou PER : comment comparer ?</h2>
          <Reponse>{r6}</Reponse>
          <p>
            Le rachat améliore un droit à pension de base, sans capital récupérable. Le <LienSal slug="per-individuel-salarie" /> constitue une épargne soumise aux frais, à la fiscalité de sortie et à un risque de perte en capital. Une comparaison plus large entre enveloppes se lit dans <LienSal slug="comparatif-per-assurance-vie-immobilier-salaries" />, et l'arbitrage détaillé dans <Link to="/guide/rachat-de-trimestres-ou-per-que-choisir">le guide rachat ou PER</Link>.
          </p>

          <ARetenir
            points={[
              `Le rachat est plafonné à ${RG.rachatTrimestresPlafond} trimestres, et ouvert entre ${R.ageMinEtudesEtIncompletes} et ${R.ageMaxRachat} ans avant toute demande de pension.`,
              "Le prix dépend de l'âge, des revenus et de l'option ; seul le devis officiel de l'Assurance retraite fait foi.",
              "Le versement est déductible pour un salarié, mais la pension qui en découle sera imposable.",
              "L'intérêt dépend de la décote évitée ; les trimestres rachetés ne comptent pas comme cotisés pour une carrière longue.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public.gouv.fr, fiche F32743 : versement pour la retraite (rachat de trimestres)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F32743" },
              { label: "Assurance retraite : racheter des trimestres", url: "https://www.lassuranceretraite.fr" },
              { label: "BOFiP BOI-IR-BASE-20-60-10 : déduction des rachats de trimestres", url: "https://bofip.impots.gouv.fr/bofip/2040-PGP.html/identifiant=BOI-IR-BASE-20-60-10-20120912" },
              { label: "info-retraite.fr : relevé de carrière", url: "https://www.info-retraite.fr" },
            ]}
            consultees="décembre 2026"
          />
          <LiensSal
            slugs={[
              "regime-general-agirc-arrco-salaries",
              "carriere-longue-age-depart-salaries",
              "carriere-hachee-temps-partiel-retraite-salarie",
              "per-individuel-salarie",
              "comparatif-per-assurance-vie-immobilier-salaries",
              "pension-moyenne-taux-remplacement-salaries",
            ]}
            autres={[
              ["/salaries", "Espace salariés"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/combien-coute-rachat-trimestres-retraite", "Combien coûte le rachat de trimestres"],
              ["/guide/rachat-de-trimestres-ou-per-que-choisir", "Rachat de trimestres ou PER"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de salarié." />
    </>
  );
}
