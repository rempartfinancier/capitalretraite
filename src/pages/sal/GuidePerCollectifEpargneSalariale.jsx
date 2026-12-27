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
        sub="PEE, PER collectif, participation, intéressement, abondement : comment profiter de ce que votre employeur ajoute, dans quelles limites, et ce que devient l'argent quand vous changez d'entreprise ou partez à la retraite."
      />
      <section className="section">
        <div className="container prose">
          <EnBref> L'épargne salariale regroupe le plan d'épargne entreprise (PEE) et le PER collectif, alimentés par la participation, l'intéressement, vos versements volontaires et l'abondement de l'employeur. En 2026, l'abondement est limité à {C.abondementPeePctPass} % du PASS ({euros(plafondPee)}) sur un PEE et à {C.abondementPerCollectifPctPass} % du PASS ({euros(plafondPerCol)}) sur un PER collectif. Le PEE est disponible après {E.delaiBlocagePeeAnnees} ans, le PER collectif à la retraite, hors cas de déblocage anticipé.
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
            Plan d'épargne retraite collectif (ex-PERCO) : plan d'entreprise ouvert à tous les salariés, alimenté notamment par la participation, l'intéressement, l'abondement et des versements volontaires, dont les sommes sont bloquées jusqu'à la retraite, sauf cas de déblocage anticipé prévus par la loi.
          </Definition>
          <Definition terme="Abondement">
            Somme que l'employeur ajoute, selon l'accord ou le règlement du plan, aux versements du salarié sur le PEE ou le PER collectif ; elle est facultative et plafonnée par la loi.
          </Definition>

          <h2 id="difference">PEE ou PER collectif : quelle différence ?</h2>
          <Reponse>
            La durée de blocage. Sur un PEE, chaque versement est bloqué {E.delaiBlocagePeeAnnees} ans, sauf déblocage anticipé. Sur un PER collectif, l'argent est bloqué jusqu'à la retraite, hors cas de déblocage prévus, avec une sortie en capital ou en rente selon le plan. Le PEE convient donc mieux à un projet avant la retraite.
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
            C'est l'employeur qui décide de mettre en place ces plans, sauf obligation légale de participation selon l'effectif. Demandez l'accord ou le règlement du plan au service RH : tout y est. Ne confondez pas le PER collectif avec le PER individuel (<LienSal slug="per-individuel-salarie" />), ni avec le PER obligatoire (<LienSal slug="article-83-per-obligatoire-salarie" />) ; pour choisir, voir le <LienSal slug="comparatif-per-individuel-collectif-article-83">comparatif des trois PER</LienSal>.
          </p>

          <h2 id="alimentation">Comment ces plans sont-ils alimentés ?</h2>
          <Reponse>
            De quatre façons : la participation, l'intéressement, les versements volontaires du salarié et l'abondement de l'employeur. L'entreprise verse la participation et l'intéressement selon un accord. Si vous les placez sur le plan, vous ne payez pas d'impôt sur le revenu dessus, dans la limite des plafonds ; les prélèvements sociaux restent dus.
          </Reponse>
          <ul>
            <li><strong>Participation</strong> : redistribution d'une part des bénéfices, obligatoire à partir d'un seuil d'effectif (50 salariés, selon le code du travail ; à confirmer sur Service-public). Plafond individuel : {C.plafondIndividuelParticipationPctPass} % du PASS, soit {euros(plafondIndiv)} en 2026.</li>
            <li><strong>Intéressement</strong> : prime facultative liée aux résultats ou à la performance, instituée par accord. Plafond individuel : {C.plafondIndividuelInteressementPctPass} % du PASS ; total limité à {C.plafondGlobalInteressementPctSalaires} % des salaires bruts.</li>
            <li><strong>Versements volontaires</strong> : le montant est libre, dans la limite de {C.versementVolontairePctRemuneration} % de votre rémunération annuelle brute sur un PEE. Sur un PER collectif, ils peuvent être déductibles du revenu imposable dans le plafond d'épargne retraite.</li>
            <li><strong>Abondement</strong> : contribution facultative de l'employeur, détaillée ci-dessous.</li>
          </ul>
          <p>
            Vous pouvez aussi toucher la participation et l'intéressement tout de suite, mais ils sont alors soumis à l'impôt sur le revenu. Sauf besoin immédiat, mieux vaut donc les placer. Le gain, lui, reste soumis aux prélèvements sociaux, au taux de {E.psGainsPct} % en 2026 (taux de droit commun, consultable sur service-public.gouv.fr).
          </p>

          <h2 id="abondement">Quels sont les plafonds de l'abondement de l'employeur ?</h2>
          <Reponse>
            Deux limites s'appliquent en même temps : 300 % du versement du salarié, et un plafond annuel exprimé en pourcentage du PASS, soit {C.abondementPeePctPass} % pour un PEE et {C.abondementPerCollectifPctPass} % pour un PER collectif. En 2026, avec un PASS de {euros(PASS)}, cela représente {euros(plafondPee)} et {euros(plafondPerCol)} par salarié.
          </Reponse>
          <p>
            Exemple fictif : un salarié verse {euros(versement)} sur son PEE dans l'année, et l'accord d'entreprise prévoit un abondement de {C.exemple.abondementTauxPct} % du versement. L'abondement s'élève à {euros(abondementExemple)} : il reste inférieur au plafond de {euros(plafondPee)} et à {C.abondementMultipleMaxPct} % du versement. Votre entreprise peut être moins généreuse que la limite légale : le taux et le plafond sont dans l'accord.
          </p>
          <p>
            Versez en priorité de quoi obtenir l'abondement maximal : c'est de l'argent que votre employeur ajoute au vôtre. Gardez deux choses en tête : les supports choisis peuvent perdre de la valeur, et l'abondement n'est pas garanti d'une année sur l'autre.
          </p>

          <h2 id="jours">Peut-on verser des jours de repos sur un PER collectif ?</h2>
          <Reponse>
            Oui, si l'accord d'entreprise le prévoit : les jours de repos non pris, par exemple dans un compte épargne-temps, peuvent être convertis en versement sur le PER collectif, dans les limites fixées par le code du travail. Demandez au service RH si c'est possible chez vous et combien de jours vous pouvez placer.
          </Reponse>
          <p>
            Chaque jour est converti à sa valeur, selon les règles de l'accord. C'est une bonne façon d'épargner sans toucher à son salaire, si vous avez des jours que vous ne prendrez pas.
          </p>

          <h2 id="depart">Que devient l'épargne en cas de départ ou de transfert ?</h2>
          <Reponse>
            L'argent reste à vous. Vous pouvez les laisser sur le plan, souvent sans pouvoir l'alimenter à nouveau, ou les transférer vers un autre plan. Un transfert vers un PER individuel met fin à l'abondement de l'ancien employeur, et des frais peuvent s'appliquer avant {V3_PER_TRANSFERT.anneesFraisNuls} ans.
          </Reponse>
          <p>
            Avant de transférer, comparez les frais de gestion des deux plans et regardez les frais de transfert, plafonnés par la loi selon l'ancienneté. L'argent transféré vers un PER individuel reste bloqué jusqu'à la retraite ; voir <LienSal slug="per-individuel-salarie" />. Vous pouvez aussi faire l'inverse et regrouper un ancien PER, individuel ou collectif, sur le PER collectif de votre entreprise actuelle, si le règlement le permet. C'est intéressant quand ses frais sont plus bas.
          </p>

          <h2 id="retraite">Comment sortir de l'épargne salariale à la retraite ?</h2>
          <Reponse>
            Le PEE est disponible dès l'échéance de {E.delaiBlocagePeeAnnees} ans, ou à la rupture du contrat de travail, dont le départ à la retraite. Le PER collectif est disponible à la retraite, en capital, en rente viagère ou de façon fractionnée selon le plan. Les gains restent soumis aux prélèvements sociaux, à {E.psGainsPct} % en 2026.
          </Reponse>
          <p>
            Pour le déblocage, avec des exemples chiffrés, voir <Link to="/guide/debloquer-pee-perco-depart-retraite">débloquer son PEE ou PERCO au départ à la retraite</Link>. Si votre départ approche, lisez <LienSal slug="salarie-proche-retraite-que-faire" />. L'épargne salariale s'ajoute à la pension de base et à l'Agirc-Arrco, présentées dans <LienSal slug="non-cadres-retraite-salaries-prive" />. Pour faire relire vos contrats d'entreprise et personnels, voir <LienSal slug="offre-audit-contrats-salaries" />.
          </p>

          <ARetenir
            points={[
              `Abondement 2026 : au plus ${C.abondementMultipleMaxPct} % du versement, dans la limite de ${euros(plafondPee)} (PEE) ou ${euros(plafondPerCol)} (PER collectif).`,
              `Le PEE se débloque après ${E.delaiBlocagePeeAnnees} ans ; le PER collectif reste bloqué jusqu'à la retraite, hors cas de déblocage prévus.`,
              "Si vous quittez l'entreprise, l'argent reste à vous, mais l'abondement s'arrête : comparez les frais avant de transférer.",
              "Versez d'abord de quoi obtenir tout l'abondement, sans oublier que les supports peuvent perdre de la valeur.",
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
