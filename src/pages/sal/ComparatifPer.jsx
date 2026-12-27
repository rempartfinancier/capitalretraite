import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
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
        sub="Le vôtre, celui de l'entreprise, celui qu'elle vous impose : trois contrats qui portent le même nom et ne se vident pas de la même façon."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            le PER individuel s'ouvre à titre personnel. Le PER collectif est proposé par l'entreprise et reçoit l'épargne salariale et
            l'abondement. Le PER obligatoire, successeur de l'article 83, est financé par des cotisations imposées à une catégorie de salariés.
            Les deux premiers peuvent sortir en capital ; le troisième sort en principe en rente et ne se débloque pas pour acheter sa résidence
            principale. Sources consultées en {C.dateConsultation}.
          </EnBref>
          <Sommaire
            items={[
              ["formes", "Les trois PER d'un salarié"],
              ["acces", "Qui l'ouvre, qui verse"],
              ["deduction", "Déduction d'impôt et abondement"],
              ["sortie", "La sortie : capital ou rente"],
              ["deblocage", "Débloquer avant la retraite"],
              ["transfert", "Frais, supports et transfert"],
              ["cumul", "Peut-on cumuler les trois PER ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="PER (plan d'épargne retraite)">
            produit d'épargne retraite créé par la loi PACTE. L'argent y est en principe bloqué jusqu'à la retraite et réparti en trois
            compartiments selon son origine.
          </Definition>
          <Definition terme="Compartiment">
            partie d'un PER qui isole les sommes selon leur origine : versements volontaires, épargne salariale ou cotisations obligatoires.
            Chacun a ses règles de déblocage, de sortie et d'imposition.
          </Definition>

          <h2 id="formes">Les trois PER d'un salarié</h2>
          <Reponse>
            Le PER individuel est à vous : vous le souscrivez et vous l'alimentez. Le PER collectif est mis en place par l'entreprise pour
            recevoir l'épargne salariale et l'abondement. Le PER obligatoire, issu de l'article 83, vit de cotisations imposées à une catégorie de
            salariés. Le cadre légal est commun, les règles de sortie diffèrent.
          </Reponse>
          <p>
            Pour distinguer les vôtres, partez de l'origine de l'argent. Une cotisation de retraite supplémentaire sur le bulletin de paie signale un PER
            obligatoire ; une prime d'intéressement ou de participation placée, un PER collectif ; un virement depuis votre compte, le plus souvent
            un PER individuel. On peut avoir les trois à la fois. Les règles générales sont celles de{" "}
            {C.dateConsultation} ; ce tableau ne connaît ni votre revenu, ni votre tranche d'imposition, ni l'offre de votre entreprise. Chaque
            contrat a aussi son guide : <LienSal slug="per-individuel-salarie" />,{" "}
            <LienSal slug="per-collectif-epargne-salariale-retraite" /> et <LienSal slug="article-83-per-obligatoire-salarie" />.
          </p>

          <h2 id="acces">Qui ouvre chaque PER, et qui y verse</h2>
          <Reponse>
            Vous ouvrez vous-même un PER individuel auprès d'un assureur, d'une banque ou d'une société de gestion. Le PER collectif existe si votre
            entreprise l'a mis en place : vous et l'employeur pouvez y verser. Le PER obligatoire s'impose à une catégorie de salariés, avec des
            cotisations de l'employeur et, selon l'acte, du salarié.
          </Reponse>
          <Tableau
            legende={`Accès et versements : règles générales, lues en ${C.dateConsultation} ; le détail dépend du contrat et de l'accord d'entreprise`}
            colonnes={["Critère", "PER individuel", "PER collectif", "PER obligatoire (article 83)"]}
            lignes={[
              ["Qui l'ouvre", "Le salarié, à titre personnel, quel que soit son employeur", "L'entreprise le met en place ; le salarié y adhère", "L'entreprise, par accord, référendum ou décision unilatérale ; affiliation de droit d'une catégorie"],
              ["Qui verse", "Le salarié (versements volontaires, libres dans leur montant et leur fréquence)", "Le salarié (volontaire), l'employeur (abondement), et les sommes de participation, d'intéressement et de jours de repos", "L'employeur et, selon l'acte, le salarié, par prélèvement sur le bulletin de paie"],
              ["Choix du salarié", "Large : montant, supports, moment des versements", "Partiel : supports proposés par l'entreprise, versements volontaires libres", "Faible : niveau de cotisation et contrat fixés par l'entreprise"],
              ["Si l'on quitte l'entreprise", "Le contrat reste ouvert et personnel", "Les sommes restent acquises ; versements et abondement futurs s'arrêtent, selon le plan", "Les droits acquis restent au salarié ; les cotisations s'arrêtent en sortant de la catégorie"],
            ]}
          />

          <h2 id="deduction">Déduction d'impôt et abondement</h2>
          <Reponse>
            Ce que vous versez volontairement, sur un PER individuel ou collectif, se déduit du revenu imposable dans la limite d'un plafond, sauf si vous
            y renoncez. L'abondement de l'employeur n'existe que sur le PER collectif, sous plafonds légaux. Les cotisations obligatoires suivent
            leur propre régime. L'impôt déduit est reporté à la sortie.
          </Reponse>
          <Tableau
            legende={`Déduction et abondement : CGI art. 163 quatervicies ; code du travail ; consulté en ${C.dateConsultation}`}
            colonnes={["Critère", "PER individuel", "PER collectif", "PER obligatoire (article 83)"]}
            lignes={[
              ["Déduction à l'entrée", "Oui pour les versements volontaires, dans un plafond ; option de non-déduction", "Oui pour les versements volontaires, dans le même plafond ; pas pour participation et intéressement placés", "Régime propre aux cotisations obligatoires, à vérifier dans le contrat et sur le bulletin"],
              ["Abondement de l'employeur", "Non", `Oui, dans des plafonds : ${SAL_S10.abondementPerCollectifPctPass} % du PASS par an et ${SAL_S10.abondementMultipleMaxPct} % du versement du salarié au maximum`, "Non : la part patronale est une cotisation obligatoire"],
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
            Votre plafond réel peut être plus bas, car l'abondement et les cotisations obligatoires de l'employeur le réduisent. Le montant exact figure sur l'avis d'impôt et la méthode dans le BOFiP (BOI-IR-BASE-20-50-10). Pour un article 83, le traitement des cotisations dépend du contrat : lisez le bulletin de paie et la notice.
          </p>
          <p>
            Un exemple inventé, sans rendement supposé : {euros(C.versementExemple)} versés et déduits par un contribuable à la tranche marginale
            de {C.tmiExemplePct} % réduisent l'impôt de l'année de {euros(economie)}. Ces sommes déduites seront imposées à la sortie. Le calcul
            est détaillé dans <LienSal slug="deduction-fiscale-retraite-salaries" />.
          </p>

          <h2 id="sortie">La sortie : capital ou rente</h2>
          <Reponse>
            C'est là que les trois contrats s'écartent le plus. Versements volontaires et épargne salariale peuvent sortir en capital, en rente viagère ou
            en combinant les deux, selon le contrat. Les cotisations obligatoires sortent en principe en rente viagère. L'impôt dépend de l'origine
            des sommes et de la déduction choisie à l'entrée.
          </Reponse>
          <Tableau
            legende={`Sortie : règles générales ; le détail dépend du contrat (consulté en ${C.dateConsultation})`}
            colonnes={["Critère", "PER individuel", "PER collectif", "PER obligatoire (article 83)"]}
            lignes={[
              ["Forme de la sortie", "Capital, rente ou mélange, au choix du titulaire si le contrat l'ouvre", "Capital, rente ou mélange pour les versements volontaires et l'épargne salariale", "Rente viagère en principe ; capital limité à des cas particuliers"],
              ["Imposition (principe)", `Versements déduits : capital au barème de l'impôt sur le revenu, gains au prélèvement forfaitaire (${pct(FISCALITE.pfuIR)} d'impôt et ${pct(psPer)} de prélèvements sociaux) ; versements non déduits : seuls les gains sont taxés`, "Versements déduits : comme le PER individuel ; épargne salariale : capital hors impôt sur le revenu, gains soumis aux prélèvements sociaux", "Rente imposée selon les règles des rentes issues de cotisations obligatoires, avec prélèvements sociaux"],
              ["Réversion", "Possible en rente si le contrat la prévoit, avec rente initiale plus faible", "Idem pour la part sortie en rente", "Selon le contrat ; à vérifier dans la notice"],
            ]}
          />
          <p>
            Le guide <Link to="/guide/fiscalite-sortie-per">fiscalité de sortie du PER</Link> reprend chaque cas avec son calcul. Pour l'argent venu de la participation et de l'intéressement, reportez-vous à la fiche Service-public F34982, et relisez-la au moment de sortir : ces règles changent.
          </p>

          <h2 id="deblocage">Débloquer avant la retraite</h2>
          <Reponse>
            Vous comptez sur cet argent pour acheter votre résidence principale ? Les versements volontaires et l'épargne salariale le permettent, les
            cotisations obligatoires non. Décès du conjoint, invalidité, surendettement ou fin des droits au chômage ouvrent un déblocage sur les
            trois PER. Chaque demande s'accompagne de justificatifs.
          </Reponse>
          <Tableau
            legende={`Déblocage anticipé : service-public.gouv.fr, fiche F34982 ; consulté en ${C.dateConsultation}`}
            colonnes={["Cas de déblocage", "Versements volontaires", "Épargne salariale", "Cotisations obligatoires"]}
            lignes={[
              ["Résidence principale (acquisition)", "Oui", "Oui", "Non"],
              ["Invalidité, décès du conjoint ou du partenaire de PACS", "Oui", "Oui", "Oui"],
              ["Surendettement, fin des droits au chômage", "Oui", "Oui", "Oui"],
              ["Cessation d'activité non salariée après liquidation judiciaire", "Oui", "Oui", "Oui"],
            ]}
          />

          <h2 id="transfert">Frais, supports et transfert</h2>
          <Reponse>
            Avant de transférer, relevez les frais (sur versement, de gestion, de transfert), les supports proposés et leurs risques. La loi plafonne les
            frais de transfert et fixe un délai maximal. Elle ne protège pas du reste : l'abondement futur d'un PER collectif peut être perdu, comme
            les garanties d'un ancien contrat.
          </Reponse>
          <Tableau
            legende={`Transfert, frais et limites : CMF art. L. 224-6 ; consulté en ${C.dateConsultation}`}
            colonnes={["Critère", "PER individuel", "PER collectif", "PER obligatoire (article 83)"]}
            lignes={[
              ["Frais à comparer", "Frais sur versement, de gestion annuels, des supports, d'arbitrage", "Frais négociés par l'entreprise, souvent plus bas ; frais de tenue de compte parfois pris en charge par l'employeur", "Frais du contrat collectif ; à lire sur le relevé annuel"],
              ["Transfert", `Vers un autre PER ; frais plafonnés à ${V3_PER_TRANSFERT.fraisMaxPctAvantAnnees} % avant ${V3_PER_TRANSFERT.anneesFraisNuls} ans, nuls ensuite ; délai maximal de ${V3_PER_TRANSFERT.delaiLegalMois} mois`, "Possible, souvent après départ de l'entreprise ; l'abondement futur peut être perdu", "Selon le contrat et la situation du salarié, notamment après son départ de l'entreprise"],
              ["Limites principales", "Blocage, fiscalité de sortie, perte en capital possible sur les unités de compte", "Choix de supports limité, plafonds d'abondement, sommes bloquées", "Peu de souplesse, sortie en rente, déblocages anticipés restreints"],
              ["Risque", "Perte en capital sur les unités de compte ; garantie éventuelle du fonds en euros", "Idem selon les supports du plan", "Selon le contrat : garanties de rente à vérifier"],
            ]}
          />
          <p>
            Sortir de l'argent du compartiment des cotisations obligatoires dépend de la loi (code monétaire et financier, art. L. 224-40 et suivants) et du contrat, notamment après le départ de l'entreprise : demandez les conditions à l'assureur. Le plafond d'abondement est calculé sur le PASS de l'année du versement. Les frais, eux, se prélèvent chaque année et pèsent d'autant plus que la retraite est loin. Nous pouvons relire les vôtres :{" "}
            <LienSal slug="offre-audit-contrats-salaries" />. Pour situer le PER face à l'assurance-vie ou à l'immobilier, voir{" "}
            <LienSal slug="comparatif-per-assurance-vie-immobilier-salaries" /> et le guide <Link to="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</Link>.
          </p>

          <h2 id="cumul">Peut-on cumuler les trois PER ?</h2>
          <Reponse>
            Oui. Rien n'interdit de détenir un PER individuel et un PER collectif tout en étant affilié à un PER obligatoire. Le plafond de déduction
            des versements volontaires s'apprécie en revanche globalement. Et tout cet argent est bloqué jusqu'à la retraite : gardez à côté une épargne
            disponible.
          </Reponse>
          <p>
            Au fil des employeurs, les contrats s'accumulent, avec chacun son relevé, ses frais et ses règles de sortie. Dressez-en la liste, avec le
            compartiment où se trouve l'argent et le nom du gestionnaire. Le <Link to="/simulateur-retraite">simulateur retraite</Link> donne en
            parallèle une idée de la pension que cette épargne viendra compléter.
          </p>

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
