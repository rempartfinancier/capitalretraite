import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import {
  PER_PLAFOND as PP,
  REGIME_GENERAL as RG,
  V4_RACHAT_TRIMESTRES as R,
  V5_LOI as LOI,
} from "../../components/hypotheses.js";
import { SAL_S16 as C } from "../../components/hypotheses-sal.js";
import meta from "./GuideCalendrierPreparation.meta.js";

const eur = (n) => Math.round(n).toLocaleString("fr-FR");

export default function GuideCalendrierPreparation() {
  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="Une feuille de route par tranche d'âge pour un salarié du privé : quoi vérifier, quand, et dans quel ordre. Ce guide apporte l'angle du salarié ; les repères généraux sont dans les guides existants du site."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            préparer sa retraite de salarié consiste à enchaîner quelques étapes dans un ordre utile : vérifier sa carrière et ses points, décider d'un éventuel rachat de trimestres, estimer l'écart entre la pension attendue et ses besoins, choisir les enveloppes d'épargne, puis organiser la démarche de départ. Aucun montant n'est garanti : la pension dépend de la carrière, des salaires et de l'âge de départ.
          </EnBref>
          <Sommaire
            items={[
              ["etapes", "Quelles sont les grandes étapes pour préparer sa retraite de salarié ?"],
              ["40", "Que faire vers 40 ans ?"],
              ["45-50", "Que faire entre 45 et 50 ans ?"],
              ["55", "Que faire vers 55 ans ?"],
              ["58-60", "Que faire entre 58 et 60 ans ?"],
              ["derniere", "Que faire pendant la dernière année avant le départ ?"],
              ["epargne", "Pourquoi commencer l'épargne tôt change-t-il l'effort demandé ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Relevé de carrière">
            document récapitulant, régime par régime, les trimestres validés et les points de retraite complémentaire acquis ; il se consulte en ligne sur le compte personnel d'Info-retraite.
          </Definition>
          <Definition terme="Estimation indicative globale">
            simulation de la pension future, tous régimes de base et complémentaires confondus, établie par les caisses à partir des données de carrière ; elle donne un ordre de grandeur et n'engage pas les caisses.
          </Definition>

          <h2 id="etapes">Quelles sont les grandes étapes pour préparer sa retraite de salarié ?</h2>
          <Reponse>
            Cinq étapes s'enchaînent : contrôler son relevé de carrière et ses points, estimer sa pension, combler si besoin les trimestres manquants, compléter par une épargne adaptée à son horizon, puis demander sa retraite plusieurs mois avant le départ. Le rythme dépend de l'âge, de la carrière et du capital déjà constitué.
          </Reponse>
          <Tableau
            colonnes={["Âge repère", "Priorité", "Pour approfondir"]}
            lignes={[
              ["40 ans", "Relevé de carrière, première estimation, premier budget d'épargne", "Cette page, puis le guide préparer sa retraite à 40 ans"],
              ["45 à 50 ans", "Corriger les anomalies, décider d'un rachat, choisir les enveloppes", "Rachat de trimestres, PER individuel"],
              ["55 ans", "Estimation à jour, âge de départ cible, arbitrage épargne", "Pension moyenne et taux de remplacement"],
              ["58 à 60 ans", "Comparer des dates de départ, préparer l'épargne salariale", "Salarié proche de la retraite"],
              ["Dernière année", "Demande de retraite, pièces, revenus de transition", "Démarches de départ"],
            ]}
            legende="Repères indicatifs, à adapter à la situation de chacun (carrière, nombre d'employeurs, projets)."
          />

          <h2 id="40">Que faire vers 40 ans ?</h2>
          <Reponse>
            Vers 40 ans, la priorité est de consulter son relevé de carrière sur Info-retraite et de repérer les périodes manquantes ou incomplètes : employeurs oubliés, années de CDD ou d'intérim, trimestres de chômage. Une première estimation de pension permet ensuite de mesurer l'écart avec ses besoins et de décider d'un budget d'épargne.
          </Reponse>
          <p>
            Les corrections sont plus faciles à obtenir avec des justificatifs récents (bulletins de paie, contrats, attestations France Travail). Pour comprendre comment se constituent les droits, voir <LienSal slug="regime-general-agirc-arrco-salaries" />. L'ordre de grandeur de la pension se compare ensuite aux repères de <LienSal slug="pension-moyenne-taux-remplacement-salaries" />, en gardant à l'esprit que les moyennes ne valent pas pour un cas individuel. Pour la démarche générale, voir le guide <Link to="/guide/preparer-sa-retraite-a-40-ans">préparer sa retraite à 40 ans</Link> ; l'angle de ce guide est celui du salarié du privé.
          </p>

          <h2 id="45-50">Que faire entre 45 et 50 ans ?</h2>
          <Reponse>
            Entre 45 et 50 ans, on corrige les anomalies du relevé de carrière, on décide d'un éventuel rachat d'années d'études ou d'années incomplètes, et on choisit les enveloppes d'épargne selon l'horizon et la fiscalité. Chaque option a un coût, une liquidité et un risque propres, à comparer avant de s'engager.
          </Reponse>
          <p>
            Le rachat de trimestres est possible à partir de {R.ageMinEtudesEtIncompletes} ans, jusqu'à {R.trimestresMaxParAnneeCivile} trimestres par année civile et {RG.rachatTrimestresPlafond} au total (Service-public, fiche F32743). Son prix dépend notamment de l'âge au moment de la demande : voir <LienSal slug="rachat-trimestres-annees-etudes-salaries" /> pour les options et la déduction fiscale. Côté épargne, le PER individuel permet, sur option, de déduire les versements dans la limite de {PP.tauxRevenusActivite} % des revenus d'activité de l'année précédente (dans la limite de {PP.multiplePassMaximum} fois le PASS, avec un plancher) ; les sommes restent bloquées jusqu'à la retraite sauf cas prévus par la loi. Voir <LienSal slug="per-individuel-salarie" />. À 50 ans, le guide <Link to="/guide/preparer-sa-retraite-a-50-ans">préparer sa retraite à 50 ans</Link> complète cette étape.
          </p>

          <h2 id="55">Que faire vers 55 ans ?</h2>
          <Reponse>
            Vers 55 ans, on actualise l'estimation de pension, on précise l'âge de départ visé et on mesure l'écart entre le revenu attendu et les besoins. C'est aussi le moment de vérifier le nombre de trimestres au regard de la durée requise, car une décote ou une surcote dépend de cette comparaison.
          </Reponse>
          <p>
            L'âge légal dépend de la génération ; la montée en charge de la réforme de 2023 est suspendue temporairement : {LOI.agelegalGele}, selon l'article {LOI.lfss2026Article} de la loi de financement de la sécurité sociale pour 2026. La décote est de {String(RG.decoteParTrimestre).replace(".", ",")} % par trimestre manquant et disparaît à {RG.ageTauxPleinAutomatique} ans ; ces règles sont détaillées dans le guide <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">âge de départ, trimestres et durée d'assurance</Link>. Pour tester des hypothèses d'épargne, le <Link to="/simulateur-retraite">simulateur retraite</Link> du site peut aider, sans valeur d'engagement.
          </p>

          <h2 id="58-60">Que faire entre 58 et 60 ans ?</h2>
          <Reponse>
            Entre 58 et 60 ans, on compare plusieurs dates de départ (taux de la pension de base, coefficient de la retraite complémentaire, durée de perception), on fait le point sur l'épargne salariale disponible et on anticipe les revenus de la période de transition. Aucune date n'est optimale pour tous : tout dépend de la situation.
          </Reponse>
          <p>
            Selon le dispositif, le plan d'épargne salariale peut se débloquer à la retraite : voir le guide <Link to="/guide/debloquer-pee-perco-depart-retraite">débloquer son PEE ou PERCO au départ en retraite</Link>. Le guide <LienSal slug="salarie-proche-retraite-que-faire" /> détaille les décisions de cette période, y compris le choix entre départ complet, retraite progressive et cumul emploi-retraite.
          </p>

          <h2 id="derniere">Que faire pendant la dernière année avant le départ ?</h2>
          <Reponse>
            La dernière année sert à déposer la demande de retraite en ligne plusieurs mois avant la date choisie, à rassembler les pièces demandées, à vérifier une dernière fois le relevé et à prévoir les premiers mois de revenu. L'employeur doit aussi être prévenu selon les règles de préavis applicables.
          </Reponse>
          <p>
            En principe, la demande déposée auprès de l'Assurance retraite vaut aussi demande de retraite complémentaire Agirc-Arrco pour un salarié du privé ; l'équivalence se confirme sur agirc-arrco.fr. Le délai de dépôt et les pièces exactes sont précisés sur lassuranceretraite.fr. Le préavis de départ à la retraite dépend de la convention collective et du contrat : renseignez-vous auprès de l'employeur. Les documents officiels (relevé de situation individuelle, estimation indicative globale) sont envoyés à certains âges : leur périodicité se lit sur info-retraite.fr. Pour un échange sur la situation, voir <LienSal slug="offre-bilan-retraite-salaries" />.
          </p>

          <h2 id="epargne">Pourquoi commencer l'épargne tôt change-t-il l'effort demandé ?</h2>
          <Reponse>
            Pour un capital visé donné, plus l'horizon est long, plus l'effort mensuel nécessaire est étalé. Un horizon court impose d'épargner davantage ou d'accepter un capital plus faible. L'effet des rendements est incertain et ne doit pas être présumé : l'exemple chiffré ci-dessous ne repose sur aucun rendement.
          </Reponse>
          <p>
            Exemple purement illustratif, sans lien avec un cas réel et sans rendement supposé : un versement de {eur(C.versementMensuelExemple)} € par mois, additionné simplement sur la durée.
          </p>
          <Tableau
            colonnes={["Années avant le départ", "Total versé (sans rendement)"]}
            lignes={C.horizonsAnnees.map((a) => [`${a} ans`, `${eur(C.versementMensuelExemple * 12 * a)} €`])}
            legende={`Cumul de versements mensuels de ${eur(C.versementMensuelExemple)} € sans intérêts, hypothèse d'illustration pédagogique (${C.maj}). Les supports investis peuvent perdre de la valeur ; aucun rendement n'est garanti.`}
          />
          <p>
            Le choix des enveloppes (PER, assurance-vie, immobilier) se fait selon l'horizon, la liquidité souhaitée et la fiscalité ; chacune comporte des risques et des frais. Le PER individuel ne permet plus la déduction des versements à partir de {PP.ageFinDeduction} ans (règle en vigueur depuis le 1er janvier 2026, selon Service-public).
          </p>

          <ARetenir
            points={[
              "Vérifier le relevé de carrière et les points tôt, avec justificatifs, évite des corrections tardives.",
              "Rachat de trimestres, PER et autres enveloppes ont chacun un coût, des risques et une liquidité propres : les comparer avant de décider.",
              "Aucun montant de pension n'est garanti : le calendrier est un repère, à adapter à sa carrière et à ses besoins.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Info-retraite — compte personnel, relevé de carrière et estimation", url: "https://www.info-retraite.fr" },
              { label: "Assurance retraite — lassuranceretraite.fr", url: "https://www.lassuranceretraite.fr" },
              { label: "Service-public.gouv.fr — rachat de trimestres (F32743)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F32743" },
              { label: "Service-public.gouv.fr — plafond de déduction du PER (F34982)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" },
              { label: "Service-public.gouv.fr — âge légal de départ (F14043)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14043" },
              { label: "Agirc-Arrco — agirc-arrco.fr", url: "https://www.agirc-arrco.fr" },
              { label: "Légifrance — loi n° 2025-1403 du 30 décembre 2025, article 105", url: "https://www.legifrance.gouv.fr" },
            ]}
            consultees="décembre 2026"
          />
          <LiensSal
            slugs={[
              "regime-general-agirc-arrco-salaries",
              "pension-moyenne-taux-remplacement-salaries",
              "rachat-trimestres-annees-etudes-salaries",
              "per-individuel-salarie",
              "salarie-proche-retraite-que-faire",
              "offre-bilan-retraite-salaries",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/preparer-sa-retraite-a-40-ans", "Préparer sa retraite à 40 ans"],
              ["/guide/preparer-sa-retraite-a-50-ans", "Préparer sa retraite à 50 ans"],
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
