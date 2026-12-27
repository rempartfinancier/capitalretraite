import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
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
        sub="À 40 ans, on relit son relevé de carrière. À 50, on tranche sur le rachat de trimestres et le PER. À 58, on compare des dates. Le programme, étape par étape, pour un salarié du privé."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            commencez par le relevé de carrière et les points, vers 40 ans. Décidez entre 45 et 50 ans d'un éventuel rachat de trimestres et du placement où épargner. Refaites l'estimation à 55 ans, comparez plusieurs dates de départ entre 58 et 60 ans, puis déposez la demande plusieurs mois avant de partir.
          </EnBref>
          <Sommaire
            items={[
              ["etapes", "Le calendrier en un tableau"],
              ["40", "Vers 40 ans : relire son relevé de carrière"],
              ["45-50", "De 45 à 50 ans : rachat et épargne"],
              ["55", "Vers 55 ans : fixer un âge de départ"],
              ["58-60", "De 58 à 60 ans : comparer les dates"],
              ["derniere", "La dernière année : la demande"],
              ["epargne", "Épargner à 40 ans ou à 60 ans : ce que cela change"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Relevé de carrière">
            la liste, régime par régime, de vos trimestres validés et de vos points de retraite complémentaire. Il se consulte en ligne sur le compte personnel d'Info-retraite.
          </Definition>
          <Definition terme="Estimation indicative globale">
            simulation de votre pension future, tous régimes de base et complémentaires confondus, établie par les caisses à partir de votre carrière. Elle ne les engage pas.
          </Definition>

          <h2 id="etapes">Le calendrier en un tableau</h2>
          <Reponse>
            Le relevé passe avant l'estimation, et l'estimation avant l'épargne : une pension calculée sur une carrière incomplète fausse tout le reste. Viennent ensuite les trimestres à combler, si besoin, puis la demande de retraite, plusieurs mois avant le départ. Ces âges sont des repères : si vous commencez plus tard, reprenez au début.
          </Reponse>
          <Tableau
            colonnes={["Âge repère", "Priorité", "Pour approfondir"]}
            lignes={[
              ["40 ans", "Relevé de carrière, première estimation, premier budget d'épargne", "Cette page, puis le guide préparer sa retraite à 40 ans"],
              ["45 à 50 ans", "Corriger les anomalies, décider d'un rachat, choisir où épargner", "Rachat de trimestres, PER individuel"],
              ["55 ans", "Estimation à jour, âge de départ visé, effort d'épargne à ajuster", "Pension moyenne et taux de remplacement"],
              ["58 à 60 ans", "Comparer des dates de départ, préparer l'épargne salariale", "Salarié proche de la retraite"],
              ["Dernière année", "Demande de retraite, pièces, revenus de transition", "Démarches de départ"],
            ]}
            legende="Repères indicatifs, à adapter à la situation de chacun (carrière, nombre d'employeurs, projets)."
          />

          <h2 id="40">Vers 40 ans : relire son relevé de carrière</h2>
          <Reponse>
            Connectez-vous à Info-retraite et cherchez les trous : un premier employeur oublié, une année de CDD ou d'intérim, des mois de chômage sans trimestre. Une fois le relevé propre, demandez une première estimation de pension. L'écart avec vos besoins vous donnera une idée du budget d'épargne à prévoir.
          </Reponse>
          <p>
            Une erreur se corrige bien mieux tant que l'on a encore les bulletins de paie, les contrats et les attestations France Travail. Pour savoir d'où viennent vos droits, lisez <LienSal slug="regime-general-agirc-arrco-salaries" />. Vous pouvez situer votre estimation par rapport aux chiffres de <LienSal slug="pension-moyenne-taux-remplacement-salaries" />, sachant qu'une moyenne ne dit rien de votre cas. Le guide <Link to="/guide/preparer-sa-retraite-a-40-ans">préparer sa retraite à 40 ans</Link> traite le sujet au-delà du seul salariat.
          </p>

          <h2 id="45-50">De 45 à 50 ans : rachat et épargne</h2>
          <Reponse>
            Deux décisions se prennent à cet âge. Faut-il racheter des années d'études ou des années incomplètes ? Et où placer son épargne, sachant quand on en aura besoin et ce que l'on paie d'impôt ? Un rachat se paie tout de suite, un PER est bloqué, une assurance-vie reste disponible : chaque choix a son prix.
          </Reponse>
          <p>
            Le rachat de trimestres est possible à partir de {R.ageMinEtudesEtIncompletes} ans, jusqu'à {R.trimestresMaxParAnneeCivile} trimestres par année civile et {RG.rachatTrimestresPlafond} au total (Service-public, fiche F32743). Son prix dépend notamment de votre âge au moment de la demande ; les options et la déduction fiscale sont dans <LienSal slug="rachat-trimestres-annees-etudes-salaries" />.
          </p>
          <p>
            Côté épargne, le PER individuel permet, sur option, de déduire les versements dans la limite de {PP.tauxRevenusActivite} % des revenus d'activité de l'année précédente (dans la limite de {PP.multiplePassMaximum} fois le PASS, avec un plancher) ; les sommes restent bloquées jusqu'à la retraite sauf cas prévus par la loi. Le détail est dans <LienSal slug="per-individuel-salarie" />, et le guide <Link to="/guide/preparer-sa-retraite-a-50-ans">préparer sa retraite à 50 ans</Link> prend la suite si vous partez de zéro à cet âge.
          </p>

          <h2 id="55">Vers 55 ans : fixer un âge de départ</h2>
          <Reponse>
            Refaites l'estimation, cette fois avec un âge de départ en tête, et mettez en face vos dépenses prévues à la retraite. Comptez aussi vos trimestres : s'il en manque par rapport à la durée requise, la pension subira une décote ; si vous cotisez au-delà de cette durée et de l'âge légal, une surcote.
          </Reponse>
          <p>
            L'âge légal dépend de la génération ; la montée en charge de la réforme de 2023 est suspendue temporairement : {LOI.agelegalGele}, selon l'article {LOI.lfss2026Article} de la loi de financement de la sécurité sociale pour 2026. La décote est de {String(RG.decoteParTrimestre).replace(".", ",")} % par trimestre manquant et disparaît à {RG.ageTauxPleinAutomatique} ans ; le guide <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">âge de départ, trimestres et durée d'assurance</Link> les explique. Il est encore temps d'ajuster l'épargne : essayez plusieurs montants dans le <Link to="/simulateur-retraite">simulateur retraite</Link>.
          </p>

          <h2 id="58-60">De 58 à 60 ans : comparer les dates</h2>
          <Reponse>
            Mettez deux ou trois dates côte à côte. Pour chacune, notez le taux de la pension de base, le coefficient de la complémentaire et le nombre d'années pendant lesquelles vous toucherez la pension. Faites aussi le compte de l'épargne salariale disponible et de ce qui paiera vos factures entre le dernier salaire et la première pension.
          </Reponse>
          <p>
            Selon le plan, l'épargne salariale peut se débloquer à la retraite : le guide <Link to="/guide/debloquer-pee-perco-depart-retraite">débloquer son PEE ou PERCO au départ en retraite</Link> explique comment. Partir d'un coup, lever le pied avec une retraite progressive ou reprendre un emploi après la liquidation : ce choix-là se prépare aussi maintenant, et nous le traitons dans <LienSal slug="salarie-proche-retraite-que-faire" />.
          </p>

          <h2 id="derniere">La dernière année : la demande</h2>
          <Reponse>
            La retraite n'est pas automatique, il faut la demander. Déposez le dossier en ligne plusieurs mois avant la date choisie, avec les pièces réclamées, après un dernier contrôle du relevé. Prévenez votre employeur en respectant le préavis. Et gardez de quoi tenir les premiers mois, le temps que les versements se mettent en place.
          </Reponse>
          <p>
            En principe, la demande déposée auprès de l'Assurance retraite vaut aussi demande de retraite complémentaire Agirc-Arrco pour un salarié du privé ; l'équivalence se confirme sur agirc-arrco.fr. Le délai de dépôt et les pièces exactes sont précisés sur lassuranceretraite.fr. Pour le préavis, regardez votre convention collective et votre contrat, ou demandez aux ressources humaines. Les caisses envoient d'elles-mêmes, à certains âges, un relevé de situation individuelle et une estimation indicative globale ; les échéances sont sur info-retraite.fr. Si vous préférez passer ces étapes en revue avec nous, voyez <LienSal slug="offre-bilan-retraite-salaries" />.
          </p>

          <h2 id="epargne">Épargner à 40 ans ou à 60 ans : ce que cela change</h2>
          <Reponse>
            Pour atteindre un même capital, celui qui commence tôt verse moins chaque mois. Celui qui commence tard doit épargner davantage ou viser moins haut. Le tableau ci-dessous le montre par simple addition, sans compter le moindre rendement, puisque personne ne connaît d'avance celui des vingt prochaines années.
          </Reponse>
          <p>
            L'exemple porte sur {eur(C.versementMensuelExemple)} € versés tous les mois jusqu'au départ.
          </p>
          <Tableau
            colonnes={["Années avant le départ", "Total versé (sans rendement)"]}
            lignes={C.horizonsAnnees.map((a) => [`${a} ans`, `${eur(C.versementMensuelExemple * 12 * a)} €`])}
            legende={`Cumul de versements mensuels de ${eur(C.versementMensuelExemple)} € sans intérêts, hypothèse d'illustration pédagogique (${C.maj}). Les supports investis peuvent perdre de la valeur ; aucun rendement n'est garanti.`}
          />
          <p>
            Reste à savoir où mettre cet argent. Le PER, l'assurance-vie et l'immobilier se départagent sur la date à laquelle vous en aurez besoin, sur votre impôt et sur les frais, et tous trois comportent des risques. Attention aussi à l'âge : le PER individuel ne permet plus la déduction des versements à partir de {PP.ageFinDeduction} ans (règle en vigueur depuis le 1er janvier 2026, selon Service-public).
          </p>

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
