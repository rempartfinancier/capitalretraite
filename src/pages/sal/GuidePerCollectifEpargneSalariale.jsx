import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { PER_PLAFOND, V3_PER_TRANSFERT, V4_EPARGNE_SALARIALE, euros } from "../../components/hypotheses.js";
import { SAL_S10 as C } from "../../components/hypotheses-sal.js";
import meta from "./GuidePerCollectifEpargneSalariale.meta.js";

// ---- Calculs lus dans les hypothèses (aucun chiffre en dur) ----
const E = V4_EPARGNE_SALARIALE;
const PASS = PER_PLAFOND.pass2026;
const plafondPee = (PASS * C.abondementPeePctPass) / 100;
const plafondPerCol = (PASS * C.abondementPerCollectifPctPass) / 100;
const plafondIndiv = (PASS * C.plafondIndividuelParticipationPctPass) / 100;
const versement = C.exemple.versementAnnuel;
const multiple = C.abondementMultipleMaxPct / 100;
const abondementExemple = Math.min((versement * C.exemple.abondementTauxPct) / 100, versement * multiple, plafondPee);

export default function GuidePerCollectifEpargneSalariale() {
  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="PEE, PER collectif, participation, intéressement, abondement : ce que chaque dispositif permet, ses plafonds officiels, et ce qu'il devient quand vous changez d'entreprise ou partez à la retraite."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            l'épargne salariale regroupe le plan d'épargne entreprise (PEE) et le PER collectif, alimentés par la participation, l'intéressement, vos versements volontaires et l'abondement de l'employeur. En 2026, l'abondement est limité à {C.abondementPeePctPass} % du PASS ({euros(plafondPee)}) sur un PEE et à {C.abondementPerCollectifPctPass} % du PASS ({euros(plafondPerCol)}) sur un PER collectif. Le PEE est disponible après {E.delaiBlocagePeeAnnees} ans, le PER collectif à la retraite, hors cas de déblocage anticipé.
          </EnBref>
          <Sommaire
            items={[
              ["difference", "PEE ou PER collectif : quelle différence ?"],
              ["alimentation", "Comment ces plans sont-ils alimentés ?"],
              ["abondement", "Quels sont les plafonds de l'abondement ?"],
              ["jours", "Peut-on y verser des jours de repos ?"],
              ["depart", "Que devient l'épargne en cas de départ ou de transfert ?"],
              ["retraite", "Comment sortir à la retraite ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources officielles"],
            ]}
          />

          <Definition terme="PER collectif">
            Le plan d'épargne retraite collectif (ex-PERCO) est un plan d'entreprise ouvert à tous les salariés, alimenté notamment par la participation, l'intéressement, l'abondement et des versements volontaires, dont les sommes sont bloquées jusqu'à la retraite, sauf cas de déblocage anticipé prévus par la loi.
          </Definition>
          <Definition terme="Abondement">
            L'abondement est la somme que l'employeur ajoute, selon l'accord ou le règlement du plan, aux versements du salarié sur le PEE ou le PER collectif ; il est facultatif et plafonné par la loi.
          </Definition>

          <h2 id="difference">PEE ou PER collectif : quelle différence ?</h2>
          <Reponse>
            Le PEE est un plan d'épargne à moyen terme : les sommes sont indisponibles {E.delaiBlocagePeeAnnees} ans à compter de chaque versement, sauf déblocage anticipé. Le PER collectif est un plan de retraite : sommes bloquées jusqu'à la retraite, hors cas de déblocage prévus, avec sortie en capital ou en rente selon le plan.
          </Reponse>
          <Tableau
            colonnes={["Critère", "PEE", "PER collectif"]}
            lignes={[
              ["Objectif", "Constituer une épargne à moyen terme", "Préparer la retraite"],
              ["Disponibilité", `${E.delaiBlocagePeeAnnees} ans, ou cas de déblocage anticipé`, "Retraite, ou cas de déblocage anticipé prévus par la loi"],
              ["Plafond d'abondement (2026)", `${C.abondementPeePctPass} % du PASS, soit ${euros(plafondPee)}`, `${C.abondementPerCollectifPctPass} % du PASS, soit ${euros(plafondPerCol)}`],
              ["Sortie", "Capital", "Capital, rente ou mixte selon le plan"],
            ]}
            legende="Comparaison PEE et PER collectif (code du travail ; economie.gouv.fr, consulté en décembre 2026)"
          />
          <p>
            Ces plans sont des dispositifs d'entreprise : l'employeur décide de les mettre en place, sauf obligation légale de participation selon l'effectif. Les caractéristiques exactes figurent dans l'accord ou le règlement du plan, à demander au service RH. Le PER collectif est l'une des trois formes de PER d'entreprise, à distinguer du PER individuel (<LienSal slug="per-individuel-salarie" />) et du PER obligatoire (<LienSal slug="article-83-per-obligatoire-salarie" />) ; voir aussi la <LienSal slug="comparatif-per-individuel-collectif-article-83" />.
          </p>

          <h2 id="alimentation">Comment ces plans sont-ils alimentés ?</h2>
          <Reponse>
            Quatre sources peuvent alimenter un PEE ou un PER collectif : la participation, l'intéressement, les versements volontaires du salarié et l'abondement de l'employeur. La participation et l'intéressement sont versés par l'entreprise selon un accord ; les sommes placées sur le plan bénéficient d'un régime fiscal favorable, hors prélèvements sociaux.
          </Reponse>
          <ul>
            <li><strong>Participation</strong> : redistribution d'une part des bénéfices, obligatoire à partir d'un seuil d'effectif (50 salariés, selon le code du travail ; à confirmer sur Service-public). Plafond individuel : {C.plafondIndividuelParticipationPctPass} % du PASS, soit {euros(plafondIndiv)} en 2026.</li>
            <li><strong>Intéressement</strong> : prime facultative liée aux résultats ou à la performance, instituée par accord. Plafond individuel : {C.plafondIndividuelInteressementPctPass} % du PASS ; enveloppe globale limitée à {C.plafondGlobalInteressementPctSalaires} % des salaires bruts.</li>
            <li><strong>Versements volontaires</strong> : vous choisissez le montant, dans la limite de {C.versementVolontairePctRemuneration} % de votre rémunération annuelle brute sur un PEE. Sur un PER collectif, ils peuvent être déductibles du revenu imposable dans le plafond d'épargne retraite.</li>
            <li><strong>Abondement</strong> : contribution facultative de l'employeur, détaillée ci-dessous.</li>
          </ul>
          <p>
            Participation et intéressement peuvent aussi être perçus immédiatement : ils sont alors imposables à l'impôt sur le revenu. Les placer sur un plan d'épargne salariale les exonère d'impôt sur le revenu dans la limite des plafonds, mais le gain reste soumis aux prélèvements sociaux, au taux de {E.psGainsPct} % en 2026 (taux de droit commun, consultable sur service-public.gouv.fr).
          </p>

          <h2 id="abondement">Quels sont les plafonds de l'abondement de l'employeur ?</h2>
          <Reponse>
            L'abondement est limité par deux plafonds cumulatifs : 300 % du versement du salarié, et un plafond annuel exprimé en pourcentage du PASS, soit {C.abondementPeePctPass} % pour un PEE et {C.abondementPerCollectifPctPass} % pour un PER collectif. En 2026, avec un PASS de {euros(PASS)}, cela représente {euros(plafondPee)} et {euros(plafondPerCol)} par salarié.
          </Reponse>
          <p>
            Exemple illustratif (hypothèses affichées, composite sans lien avec un cas réel) : un salarié verse {euros(versement)} sur son PEE dans l'année, et l'accord d'entreprise prévoit un abondement de {C.exemple.abondementTauxPct} % du versement. L'abondement s'élève à {euros(abondementExemple)} : il reste inférieur au plafond de {euros(plafondPee)} et à {C.abondementMultipleMaxPct} % du versement. Le taux et le plafond propres à votre entreprise figurent dans l'accord, qui peut être moins généreux que la limite légale.
          </p>
          <p>
            L'abondement n'est pas un rendement : c'est un complément de l'employeur, qui dépend de l'accord et de votre propre versement, mais il ne protège pas du risque de perte en capital sur les supports choisis. Il n'est pas garanti d'une année sur l'autre.
          </p>

          <h2 id="jours">Peut-on verser des jours de repos sur un PER collectif ?</h2>
          <Reponse>
            Oui, si l'accord d'entreprise le prévoit : les jours de repos non pris, par exemple dans un compte épargne-temps, peuvent être convertis en versement sur le PER collectif, dans les limites fixées par le code du travail. Le service RH confirme si le dispositif existe et quels plafonds s'appliquent ; aucun montant n'est cité ici.
          </Reponse>
          <p>
            Le PER collectif est l'un des rares plans pouvant recevoir ces droits. La conversion se fait selon la valeur du jour, selon l'accord. Cette possibilité vient s'ajouter aux autres sources d'alimentation et n'est pas ouverte dans tous les établissements.
          </p>

          <h2 id="depart">Que devient l'épargne en cas de départ ou de transfert ?</h2>
          <Reponse>
            En quittant l'entreprise, vous restez propriétaire des sommes. Vous pouvez les laisser sur le plan, souvent sans pouvoir l'alimenter à nouveau, ou les transférer vers un autre plan. Un transfert vers un PER individuel met fin à l'abondement de l'ancien employeur, et des frais peuvent s'appliquer avant {V3_PER_TRANSFERT.anneesFraisNuls} ans.
          </Reponse>
          <p>
            Trois points à contrôler avant de décider : la perte de l'abondement futur, les frais de transfert (plafonnés par la loi selon l'ancienneté du plan) et les frais de gestion du plan d'accueil. Les sommes issues d'un PER collectif transféré vers un PER individuel conservent leur logique de blocage jusqu'à la retraite ; le détail est dans <LienSal slug="per-individuel-salarie" />. À l'inverse, le transfert entrant d'un ancien PER (individuel, ou collectif d'un précédent employeur) vers le PER collectif de l'entreprise actuelle est possible si le règlement le permet. Certains plans sont plus avantageux pour leurs frais, d'autres pour leurs supports : aucune solution n'est préférable en soi.
          </p>

          <h2 id="retraite">Comment sortir de l'épargne salariale à la retraite ?</h2>
          <Reponse>
            Le PEE est disponible dès l'échéance de {E.delaiBlocagePeeAnnees} ans, ou à la rupture du contrat de travail, dont le départ à la retraite. Le PER collectif est disponible à la retraite, en capital, en rente viagère ou de façon fractionnée selon le plan. Les gains restent soumis aux prélèvements sociaux, à {E.psGainsPct} % en 2026.
          </Reponse>
          <p>
            Le détail pratique, chiffré, du déblocage figure dans le guide <Link to="/guide/debloquer-pee-perco-depart-retraite">débloquer son PEE ou PERCO au départ à la retraite</Link>. Pour préparer le départ (relevé de carrière, date de départ, indemnité, devenir du PEE et du PER), voir <LienSal slug="salarie-proche-retraite-que-faire" />. L'épargne salariale s'ajoute à la pension de base et à la complémentaire Agirc-Arrco, qu'elle ne remplace pas : voir <LienSal slug="non-cadres-retraite-salaries-prive" /> pour la répartition habituelle de la retraite d'un salarié du privé. Un audit de vos contrats d'entreprise et personnels est proposé dans <LienSal slug="offre-audit-contrats-salaries" />.
          </p>

          <ARetenir
            points={[
              `Abondement 2026 : au plus ${C.abondementMultipleMaxPct} % du versement, dans la limite de ${euros(plafondPee)} (PEE) ou ${euros(plafondPerCol)} (PER collectif).`,
              `Le PEE se débloque après ${E.delaiBlocagePeeAnnees} ans ; le PER collectif reste bloqué jusqu'à la retraite, hors cas de déblocage prévus.`,
              "Quitter l'entreprise ou transférer le plan met fin à l'abondement de l'ancien employeur : comparer frais et supports avant d'agir.",
              "Les supports de l'épargne salariale peuvent perdre de la valeur : l'abondement n'est ni un rendement ni une garantie.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Bercy infos — Salariés : tout ce que vous devez savoir sur l'épargne salariale", url: "https://www.economie.gouv.fr/particuliers/salaries-tout-ce-que-vous-devez-savoir-sur-lepargne-salariale" },
              { label: "Service-public.gouv.fr — Plan d'épargne entreprise (PEE), fiche F2885", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2885" },
              { label: "Service-public.gouv.fr — Déblocage anticipé de l'épargne salariale, fiche F31622", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31622" },
              { label: "Service-public.gouv.fr — Épargne salariale, participation et intéressement, fiche F36526", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F36526" },
              { label: "Légifrance — Code du travail, partie 3, titres 1 à 3 (épargne salariale)", url: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006072050/" },
              { label: "AMF — Épargne salariale : débloquer les fonds", url: "https://www.amf-france.org/fr/espace-epargnants" },
            ]}
            consultees="décembre 2026"
          />
          <LiensSal
            slugs={[
              "per-individuel-salarie",
              "article-83-per-obligatoire-salarie",
              "comparatif-per-individuel-collectif-article-83",
              "salarie-proche-retraite-que-faire",
              "non-cadres-retraite-salaries-prive",
              "offre-audit-contrats-salaries",
            ]}
            autres={[
              ["/guide/debloquer-pee-perco-depart-retraite", "Débloquer son PEE ou PERCO au départ à la retraite"],
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/faut-il-ouvrir-un-per", "Faut-il ouvrir un PER ?"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre épargne salariale dans votre retraite." />
    </>
  );
}
