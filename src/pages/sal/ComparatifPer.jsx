import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { FISCALITE, PER_PLAFOND, V3_PER_TRANSFERT, euros, pct } from "../../components/hypotheses.js";
import { SAL_S10, SAL_S22 as C } from "../../components/hypotheses-sal.js";
import meta from "./ComparatifPer.meta.js";

export default function ComparatifPer() {
  const plancher = Math.round((PER_PLAFOND.pass2025 * PER_PLAFOND.tauxPlancherPass) / 100);
  const plafondMax = Math.round((PER_PLAFOND.pass2025 * PER_PLAFOND.multiplePassMaximum * PER_PLAFOND.tauxRevenusActivite) / 100);
  const abondementMax = Math.round((PER_PLAFOND.pass2026 * SAL_S10.abondementPerCollectifPctPass) / 100);
  const economie = Math.round((C.versementExemple * C.tmiExemplePct) / 100);
  const psPer = FISCALITE.prelevementsSociaux.per;
  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="Trois formes de PER pour un même salarié : qui l'ouvre, qui y verse, ce qui est déductible, comment on en sort. Les critères sont mis en regard, sans classement."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un salarié peut rencontrer trois formes de plan d'épargne retraite : le PER individuel, ouvert à titre personnel ; le PER collectif,
            proposé par l'entreprise et alimenté notamment par l'épargne salariale et l'abondement ; le PER obligatoire, successeur de
            l'article 83, financé par des cotisations imposées à une catégorie de salariés. Elles diffèrent par l'accès, les versements, la
            déduction et la sortie. Aucune n'est « la meilleure » : chacune répond à une situation. Sources consultées en {C.dateConsultation}.
          </EnBref>
          <Sommaire
            items={[
              ["formes", "Quelles sont les trois formes de PER d'un salarié ?"],
              ["acces", "Qui ouvre chaque PER et qui y verse ?"],
              ["deduction", "Que peut-on déduire, et que devient l'abondement ?"],
              ["sortie", "Comment sort-on de chaque PER ?"],
              ["deblocage", "Dans quels cas débloquer avant la retraite ?"],
              ["transfert", "Transfert, frais et limites : que comparer ?"],
              ["cumul", "Peut-on cumuler les trois PER ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="PER (plan d'épargne retraite)">
            Produit d'épargne retraite créé par la loi PACTE, dont les sommes sont en principe bloquées jusqu'à la retraite et réparties en trois
            compartiments selon leur origine : versements volontaires, épargne salariale, cotisations obligatoires.
          </Definition>
          <Definition terme="Compartiment">
            Subdivision d'un PER qui isole les sommes selon leur origine (versements volontaires, épargne salariale ou cotisations obligatoires).
            Chaque compartiment a ses propres règles de déblocage, de sortie et de fiscalité.
          </Definition>

          <h2 id="formes">Quelles sont les trois formes de PER d'un salarié ?</h2>
          <Reponse>
            Le PER individuel est souscrit à titre personnel, avec des versements volontaires. Le PER collectif est mis en place par l'entreprise
            et reçoit l'épargne salariale et l'abondement. Le PER obligatoire, issu de l'article 83, est financé par des cotisations
            imposées à une catégorie de salariés. Les trois suivent le même cadre légal, mais pas les mêmes règles de sortie.
          </Reponse>
          <p>
            Ces formes ne s'excluent pas : on peut cumuler plusieurs contrats (voir plus bas). Ce comparatif présente des règles générales en{" "}
            {C.dateConsultation}. Il ne tient compte ni de votre revenu, ni de votre tranche d'imposition, ni de l'offre de votre entreprise ; aucun rendement n'est
            promis, et les exemples chiffrés sont des illustrations. Pour le détail de chaque forme, voir <LienSal slug="per-individuel-salarie" />,{" "}
            <LienSal slug="per-collectif-epargne-salariale-retraite" /> et <LienSal slug="article-83-per-obligatoire-salarie" />.
          </p>

          <h2 id="acces">Qui ouvre chaque PER et qui y verse ?</h2>
          <Reponse>
            Vous ouvrez vous-même un PER individuel auprès d'un assureur, d'une banque ou d'une société de gestion. Le PER collectif existe si votre
            entreprise l'a mis en place : vous et l'employeur pouvez y verser. Le PER obligatoire s'impose à une catégorie de salariés, avec des
            cotisations de l'employeur et, selon l'acte, du salarié.
          </Reponse>
          <Tableau
            legende={`Accès et versements — règles générales, lues en ${C.dateConsultation} ; le détail dépend du contrat et de l'accord d'entreprise`}
            colonnes={["Critère", "PER individuel", "PER collectif", "PER obligatoire (article 83)"]}
            lignes={[
              ["Qui l'ouvre", "Le salarié, à titre personnel, quel que soit son employeur", "L'entreprise le met en place ; le salarié y adhère", "L'entreprise, par accord, référendum ou décision unilatérale ; affiliation de droit d'une catégorie"],
              ["Qui verse", "Le salarié (versements volontaires, libres dans leur montant et leur fréquence)", "Le salarié (volontaire), l'employeur (abondement), et les sommes de participation, d'intéressement et de jours de repos", "L'employeur et, selon l'acte, le salarié, par prélèvement sur le bulletin de paie"],
              ["Choix du salarié", "Large : montant, supports, moment des versements", "Partiel : supports proposés par l'entreprise, versements volontaires libres", "Faible : niveau de cotisation et contrat fixés par l'entreprise"],
              ["Si l'on quitte l'entreprise", "Le contrat reste ouvert et personnel", "Les sommes restent acquises ; versements et abondement futurs s'arrêtent, selon le plan", "Les droits acquis restent au salarié ; les cotisations s'arrêtent en sortant de la catégorie"],
            ]}
          />

          <h2 id="deduction">Que peut-on déduire, et que devient l'abondement ?</h2>
          <Reponse>
            Les versements volontaires, sur un PER individuel ou collectif, sont déductibles du revenu imposable dans la limite d'un plafond,
            sauf option de non-déduction. L'abondement n'est possible que sur le PER collectif, dans des plafonds légaux. Les cotisations
            obligatoires suivent un régime propre. La déduction est un report d'imposition, non un gain acquis.
          </Reponse>
          <Tableau
            legende={`Déduction et abondement — CGI art. 163 quatervicies ; code du travail ; consulté en ${C.dateConsultation}`}
            colonnes={["Critère", "PER individuel", "PER collectif", "PER obligatoire (article 83)"]}
            lignes={[
              ["Déduction à l'entrée", "Oui pour les versements volontaires, dans un plafond ; option de non-déduction", "Oui pour les versements volontaires, dans le même plafond ; pas pour participation et intéressement placés", "Régime propre aux cotisations obligatoires, à vérifier dans le contrat et sur le bulletin"],
              ["Abondement de l'employeur", "Non", `Oui, dans des plafonds : ${SAL_S10.abondementPerCollectifPctPass} % du PASS par an et ${SAL_S10.abondementMultipleMaxPct} % du versement du salarié au maximum`, "Non : la part patronale est une cotisation obligatoire, non un abondement"],
              ["Effet sur le plafond", "Utilise le plafond de déduction de l'année", "Les versements volontaires utilisent le plafond ; l'abondement et les cotisations de l'employeur peuvent le diminuer", "Les cotisations de l'employeur peuvent entrer dans le calcul du plafond disponible"],
              ["Fin de la déduction", `Plus de déduction à partir de ${PER_PLAFOND.ageFinDeduction} ans (règle en vigueur depuis le 1er janvier 2026)`, "Même règle pour les versements volontaires", "Sans objet pour une cotisation de l'entreprise"],
            ]}
          />
          <p>
            Le plafond de déduction des versements volontaires est de {PER_PLAFOND.tauxRevenusActivite} % des revenus d'activité de l'année précédente,
            retenus dans la limite de {PER_PLAFOND.multiplePassMaximum} fois le PASS, avec un plancher de {PER_PLAFOND.tauxPlancherPass} % du PASS. Pour les
            versements de 2026, il se situe entre {euros(plancher)} et {euros(plafondMax)} avant prise en compte des plafonds non utilisés des années
            antérieures. L'abondement du PER collectif est plafonné à {SAL_S10.abondementPerCollectifPctPass} % du PASS de l'année, soit{" "}
            {euros(abondementMax)} pour 2026.
          </p>
          <p>
            Le plafond disponible peut être réduit par l'abondement et par les cotisations obligatoires de l'employeur ; le calcul exact figure sur l'avis d'impôt et dans le BOFiP (BOI-IR-BASE-20-50-10). Le régime de déduction des cotisations obligatoires d'un article 83 dépend du contrat et se lit sur le bulletin de paie et la notice. Exemple illustratif, aux hypothèses affichées (composite sans lien avec un cas réel, aucun rendement supposé) : un versement volontaire déductible de{" "}
            {euros(C.versementExemple)}, pour un contribuable à la tranche marginale de {C.tmiExemplePct} %, réduit l'impôt de l'année de {euros(economie)}. Cette somme n'est pas
            définitivement gagnée : les sommes déduites sont imposées à la sortie. Le détail du calcul figure dans <LienSal slug="deduction-fiscale-retraite-salaries" />.
          </p>

          <h2 id="sortie">Comment sort-on de chaque PER ?</h2>
          <Reponse>
            À la retraite, les versements volontaires et l'épargne salariale peuvent sortir en capital, en rente viagère ou en combinant les deux, selon le contrat.
            Les cotisations obligatoires sortent en principe en rente viagère. La fiscalité de la sortie dépend de l'origine des sommes et du choix de
            déduction à l'entrée.
          </Reponse>
          <Tableau
            legende={`Sortie — règles générales ; le détail dépend du contrat (consulté en ${C.dateConsultation})`}
            colonnes={["Critère", "PER individuel", "PER collectif", "PER obligatoire (article 83)"]}
            lignes={[
              ["Forme de la sortie", "Capital, rente ou mélange, au choix du titulaire si le contrat l'ouvre", "Capital, rente ou mélange pour les versements volontaires et l'épargne salariale", "Rente viagère en principe ; capital limité à des cas particuliers"],
              ["Imposition (principe)", `Versements déduits : capital au barème de l'impôt sur le revenu, gains au prélèvement forfaitaire (${pct(FISCALITE.pfuIR)} d'impôt et ${pct(psPer)} de prélèvements sociaux) ; versements non déduits : seuls les gains sont taxés`, "Versements déduits : comme le PER individuel ; épargne salariale : capital hors impôt sur le revenu, gains soumis aux prélèvements sociaux", "Rente imposée selon les règles des rentes issues de cotisations obligatoires, avec prélèvements sociaux"],
              ["Réversion", "Possible en rente si le contrat la prévoit, avec rente initiale plus faible", "Idem pour la part sortie en rente", "Selon le contrat ; à vérifier dans la notice"],
            ]}
          />
          <p>
            Ces règles sont détaillées dans <Link to="/guide/fiscalite-sortie-per">fiscalité de sortie du PER</Link>. Le régime des sommes issues de la participation et de l'intéressement se vérifie sur la fiche Service-public F34982. Elles peuvent évoluer ; vérifiez-les à la date
            de votre opération.
          </p>

          <h2 id="deblocage">Dans quels cas débloquer avant la retraite ?</h2>
          <Reponse>
            Tous les PER prévoient des déblocages pour décès du conjoint, invalidité, surendettement ou fin des droits au chômage. L'achat de la résidence principale
            débloque seulement les versements volontaires et l'épargne salariale. Il ne débloque pas les cotisations obligatoires du PER d'entreprise
            obligatoire. Chaque demande suppose des pièces justificatives.
          </Reponse>
          <Tableau
            legende={`Déblocage anticipé — service-public.gouv.fr, fiche F34982 ; consulté en ${C.dateConsultation}`}
            colonnes={["Cas de déblocage", "Versements volontaires", "Épargne salariale", "Cotisations obligatoires"]}
            lignes={[
              ["Résidence principale (acquisition)", "Oui", "Oui", "Non"],
              ["Invalidité, décès du conjoint ou du partenaire de PACS", "Oui", "Oui", "Oui"],
              ["Surendettement, fin des droits au chômage", "Oui", "Oui", "Oui"],
              ["Cessation d'activité non salariée après liquidation judiciaire", "Oui", "Oui", "Oui"],
            ]}
          />

          <h2 id="transfert">Transfert, frais et limites : que comparer ?</h2>
          <Reponse>
            Comparez trois éléments : les frais (sur versement, de gestion, de transfert), les supports proposés avec leurs risques, et les conditions de
            transfert. Un transfert est encadré par la loi : frais plafonnés, délai maximal, mais l'abondement futur d'un PER collectif peut être perdu et
            des garanties d'un ancien contrat peuvent disparaître.
          </Reponse>
          <Tableau
            legende={`Transfert, frais et limites — CMF art. L. 224-6 ; consulté en ${C.dateConsultation}`}
            colonnes={["Critère", "PER individuel", "PER collectif", "PER obligatoire (article 83)"]}
            lignes={[
              ["Frais à comparer", "Frais sur versement, de gestion annuels, des supports, d'arbitrage", "Frais négociés par l'entreprise, souvent plus bas ; frais de tenue de compte parfois pris en charge par l'employeur", "Frais du contrat collectif ; à lire sur le relevé annuel"],
              ["Transfert", `Vers un autre PER ; frais plafonnés à ${V3_PER_TRANSFERT.fraisMaxPctAvantAnnees} % avant ${V3_PER_TRANSFERT.anneesFraisNuls} ans, nuls ensuite ; délai maximal de ${V3_PER_TRANSFERT.delaiLegalMois} mois`, "Possible, souvent après départ de l'entreprise ; l'abondement futur peut être perdu", "Selon le contrat et la situation du salarié, notamment après son départ de l'entreprise"],
              ["Limites principales", "Blocage, fiscalité de sortie, perte en capital possible sur les unités de compte", "Choix de supports limité, plafonds d'abondement, sommes bloquées", "Peu de souplesse, sortie en rente, déblocages anticipés restreints"],
              ["Risque", "Perte en capital sur les unités de compte ; garantie éventuelle du fonds en euros", "Idem selon les supports du plan", "Selon le contrat : garanties de rente à vérifier"],
            ]}
          />
          <p>
            Le transfert depuis le compartiment des cotisations obligatoires dépend de la loi (code monétaire et financier, art. L. 224-40 et suivants) et du contrat, notamment après le départ de l'entreprise : demandez les conditions à l'assureur. Le plafond d'abondement est calculé sur le PASS de l'année du versement. Les frais se comparent contrat par contrat et réduisent le résultat sur la durée. Pour étudier ceux d'un contrat détenu, voir{" "}
            <LienSal slug="offre-audit-contrats-salaries" />. Pour situer le PER face à l'assurance-vie ou à l'immobilier, voir{" "}
            <LienSal slug="comparatif-per-assurance-vie-immobilier-salaries" /> et le guide <Link to="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</Link>.
          </p>

          <h2 id="cumul">Peut-on cumuler les trois PER ?</h2>
          <Reponse>
            Oui, rien n'interdit de détenir un PER individuel, un PER collectif et d'être affilié à un PER obligatoire. Chaque contrat a ses frais et ses règles.
            Le plafond de déduction des versements volontaires est apprécié globalement, et le blocage de l'épargne jusqu'à la retraite s'additionne : il faut
            conserver une épargne disponible à côté.
          </Reponse>
          <p>
            Cumuler plusieurs PER multiplie les relevés, les frais et les règles de sortie à suivre. Un point d'ensemble, contrat par contrat, permet de savoir ce que l'on détient et dans quel compartiment.
            Le <Link to="/simulateur-retraite">simulateur retraite</Link> aide à situer l'ordre de grandeur de la pension avant d'arbitrer.
          </p>

          <ARetenir
            points={[
              "Le PER individuel est personnel, le PER collectif est proposé par l'entreprise, le PER obligatoire est imposé à une catégorie de salariés.",
              "Les versements volontaires sont déductibles dans un plafond ; seul le PER collectif reçoit l'abondement de l'employeur.",
              "La sortie en capital est possible pour les versements volontaires et l'épargne salariale, mais en principe pas pour les cotisations obligatoires, qui sortent en rente.",
              "L'achat de la résidence principale ne débloque pas les cotisations obligatoires ; comparez frais, supports, transfert et garanties contrat par contrat, sans promesse de rendement.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public.gouv.fr — Plan d'épargne retraite (PER), fiche F34982", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" },
              { label: "Service-public.gouv.fr — Plan d'épargne retraite d'entreprise, fiche F36526", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F36526" },
              { label: "Légifrance — Code monétaire et financier, art. L. 224-1 et suivants", url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072026/LEGISCTA000038823421/" },
              { label: "Légifrance — Code général des impôts, art. 163 quatervicies", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049150400" },
              { label: "Economie.gouv.fr — Épargne salariale : tout savoir", url: "https://www.economie.gouv.fr/particuliers/epargne-salariale" },
            ]}
            consultees="décembre 2026"
          />
          <LiensSal
            slugs={[
              "per-individuel-salarie",
              "per-collectif-epargne-salariale-retraite",
              "article-83-per-obligatoire-salarie",
              "deduction-fiscale-retraite-salaries",
              "offre-audit-contrats-salaries",
              "comparatif-per-assurance-vie-immobilier-salaries",
            ]}
            autres={[
              ["/guide/fiscalite-sortie-per", "Fiscalité de sortie du PER"],
              ["/guide/faut-il-ouvrir-un-per", "Faut-il ouvrir un PER ?"],
              ["/simulateur-retraite", "Simulateur retraite"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer vos contrats PER dans votre retraite." />
    </>
  );
}
