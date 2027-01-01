import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { FISCALITE, PER_PLAFOND, euros, pct } from "../../components/hypotheses.js";
import { PL_S11 as PL } from "../../components/hypotheses-pl.js";
import { IND_S08 as C } from "../../components/hypotheses-ind.js";
import meta from "./GuidePerMadelinTns.meta.js";

export default function GuidePerMadelinTns() {
  const pfu = Math.round((FISCALITE.pfuIR + FISCALITE.prelevementsSociaux.per) * 10) / 10;
  return (
    <>
      <EnTeteInd
        h1={meta.h1 || meta.title}
        sub="Le Madelin est fermé aux nouvelles souscriptions. Voici comment un travailleur non salarié épargne aujourd'hui avec un PER, et que faire d'un contrat Madelin déjà ouvert."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Le contrat Madelin n'est plus proposé depuis le {PL.dateFermetureMadelin} : un indépendant (artisan, commerçant, gérant majoritaire,
            micro-entrepreneur) qui veut épargner pour sa retraite passe par le plan d'épargne retraite (PER). Si vous avez déjà un Madelin, gardez-le s'il est peu cher et bien garanti ; sinon, étudiez un transfert. Sources officielles consultées en{" "}
            {C.dateConsultation}.
          </EnBref>
          <Sommaire
            items={[
              ["madelin-encore", "Peut-on encore souscrire un Madelin ?"],
              ["differences", "Quelles différences entre PER et Madelin pour un TNS ?"],
              ["deduction", "Les versements sont-ils déductibles ?"],
              ["conserver-transferer", "Conserver ou transférer son Madelin ?"],
              ["sortie", "Capital ou rente : comment sort-on d'un PER ?"],
              ["frais-risques", "Frais, risques et blocage : que regarder ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="TNS (travailleur non salarié)">
            Indépendant affilié au régime de retraite des indépendants (artisan, commerçant, gérant majoritaire de SARL ou d'EURL, micro-entrepreneur),
            par opposition au dirigeant assimilé salarié, comme le président de SASU, qui relève du régime général.
          </Definition>
          <Definition terme="Contrat Madelin">
            Ancien contrat d'épargne retraite des travailleurs non salariés, dont les cotisations étaient déductibles du bénéfice professionnel, et qui
            n'est plus proposé à la souscription depuis le {PL.dateFermetureMadelin}.
          </Definition>

          <h2 id="madelin-encore">Peut-on encore souscrire un contrat Madelin ?</h2>
          <Reponse>
            Non. Selon la fiche officielle de service-public.gouv.fr sur le PER, le plan d'épargne retraite a succédé au PERP et au contrat Madelin,
            qui ne sont plus commercialisés depuis le {PL.dateFermetureMadelin}. Les contrats souscrits avant cette date existent toujours et suivent leurs propres conditions : vous pouvez les garder ou les transférer.
          </Reponse>
          <p>
            Si une page vous propose encore de souscrire un Madelin, elle est périmée. Pour une vue d'ensemble, professions libérales comprises, voir notre guide{" "}
            <Link to="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour les indépendants</Link>. Si vous exercez une profession libérale réglementée, avec sa propre caisse, lisez plutôt{" "}
            <Link to="/professions-liberales/per-madelin-liberaux">PER ou Madelin pour un libéral</Link>.
          </p>

          <h2 id="differences">Quelles différences entre un PER et un Madelin pour un TNS ?</h2>
          <Reponse>
            Le PER individuel est ouvert à tout indépendant, avec une sortie en capital, en rente ou les deux. Le Madelin n'est plus vendu, et ses règles de sortie, ses frais et ses garanties dépendent du contrat que vous avez signé. Dans les deux cas, l'épargne
            reste bloquée jusqu'à la retraite, hors cas légaux.
          </Reponse>
          <Tableau
            legende="Comparaison simplifiée : les conditions exactes figurent dans votre contrat"
            colonnes={["Critère", "PER individuel", "Contrat Madelin existant"]}
            lignes={[
              ["Souscription", "Possible", `Fermée depuis le ${PL.dateFermetureMadelin}`],
              ["Sortie à la retraite", "Capital, rente viagère ou mixte", "Selon le contrat ; conçu pour une restitution en rente"],
              ["Supports d'investissement", "Variables selon le contrat (fonds en euros, unités de compte, gestion pilotée)", "Selon l'assureur et l'époque de souscription"],
              ["Déduction des versements", "Par principe, option de non-déduction possible", "Contrats en cours : avantage fiscal maintenu sous conditions"],
              ["Déblocage avant la retraite", "Cas légaux listés (résidence principale, invalidité, liquidation judiciaire…)", "Selon le contrat ; rachat social seulement"],
              ["Transfert", "Entre PER, frais encadrés", `Vers un PER, frais jusqu'à ${PL.fraisTransfertMadelinMaxPct} % avant ${PL.anneesFraisTransfertMadelin} ans de détention`],
            ]}
          />
          <p>
            Un vieux Madelin aux frais faibles et à la rente bien garantie mérite souvent d'être gardé. Un contrat cher et rigide, beaucoup moins : c'est là que le transfert vers un PER devient intéressant.
          </p>

          <h2 id="deduction">Les versements d'un TNS sont-ils déductibles ?</h2>
          <Reponse>
            Les versements sur un PER sont déductibles par principe, dans la limite d'un plafond lié aux revenus d'activité de l'année précédente,
            sauf option de non-déduction exercée à chaque versement. Pour un indépendant, une part peut être déduite du bénéfice professionnel. Les
            versements ne sont plus déductibles à partir de {PL.ageFinDeduction} ans depuis le 1er janvier 2026.
          </Reponse>
          <p>
            Pour la règle générale des versements de 2026, la fiche de service-public.gouv.fr (vérifiée le 12 octobre 2026) cite un plafond égal à 10 % des
            revenus d'activité nets de l'année précédente, compris entre {euros(PL.plafondPerMinSalaries2026)} et {euros(PL.plafondPerMaxSalaries2026)}.
            Le calcul propre au TNS dépend du bénéfice, du plafond de la sécurité sociale ({euros(PER_PLAFOND.pass2025)} pour 2025) et des cotisations Madelin déjà déduites (BOFiP BOI-IR-BASE-20-50-20). Il ajoute une fraction de 15 % entre 1 et 8 PASS. Votre plafond exact figure sur votre avis d'impôt ; votre expert-comptable peut aussi le calculer. Les plafonds non utilisés sont reportables : {PER_PLAFOND.reportAnneesPlafondsJusqua2025} ans pour ceux de 2023 à 2025,{" "}
            {PER_PLAFOND.reportAnneesPlafondsDepuis2026} ans à partir de celui de 2026. Pour le calcul pas à pas, voir{" "}
            <LienInd slug="deduction-fiscale-retraite-independants" />.
          </p>
          <p>
            Pour un contrat Madelin en cours, impots.gouv.fr indique que l'avantage fiscal est maintenu, sous les conditions propres à ces
            contrats (versements réguliers, restitution en rente, pas de rachat avant la retraite hors rachat social). Demandez à votre assureur s'il faut être à jour de ses cotisations et si le plafond est commun avec celui du PER. Attention, la déduction porte sur l'impôt : pour les cotisations sociales, référez-vous aux notices de l'Urssaf. Et le PER s'ajoute à la retraite obligatoire, que nous présentons dans <LienInd slug="regime-ssi-base-complementaire-independants" />.
          </p>

          <h2 id="conserver-transferer">Faut-il conserver ou transférer son contrat Madelin ?</h2>
          <Reponse>
            Gardez-le s'il a des frais faibles et une rente bien garantie ; étudiez le transfert s'il est cher. Passer au PER élargit les choix de sortie et de placement, mais peut coûter jusqu'à {PL.fraisTransfertMadelinMaxPct} % de l'épargne si le contrat a moins de {PL.anneesFraisTransfertMadelin} ans, et vous faire perdre d'anciennes garanties.
          </Reponse>
          <p>
            Avant de décider, vérifiez : les frais de gestion et de versement du contrat actuel et du PER visé ; les frais de transfert (plafonnés à{" "}
            {PL.fraisTransfertMadelinMaxPct} % de l'épargne pour un produit détenu moins de {PL.anneesFraisTransfertMadelin} ans, selon la fiche officielle) ; les garanties de l'ancien contrat, à commencer par la rente ; l'effet du transfert sur la fiscalité et sur la sortie, à demander à l'assureur ; le délai de transfert, au maximum{" "}
            {PL.delaiTransfertMadelinMois} mois. Les étapes sont décrites dans{" "}
            <Link to="/guide/transferer-son-per-frais-demarche">transférer son PER : frais et démarche</Link>. Si vous avez plusieurs contrats, commencez par les passer tous en revue : voir <LienInd slug="offre-audit-contrats-independants" />.
          </p>

          <h2 id="sortie">Capital ou rente : comment sort-on d'un PER ?</h2>
          <Reponse>
            À la retraite, vous récupérez votre PER en capital, en une ou plusieurs fois, en rente viagère ou en combinant les deux. Pour des
            versements déduits, le capital est imposé au barème de l'impôt sur le revenu, sans abattement de 10 %, et les gains au prélèvement
            forfaitaire ; pour des versements non déduits, seuls les gains sont taxés.
          </Reponse>
          <Tableau
            legende="Fiscalité de sortie du PER individuel (source : service-public.gouv.fr, fiche F34982, vérifiée le 12 octobre 2026)"
            colonnes={["Mode de sortie", "Versements déduits", "Versements non déduits"]}
            lignes={[
              ["Capital", "Versements : barème de l'IR, sans abattement de 10 %. Gains : prélèvement forfaitaire", "Versements : ni impôt ni prélèvements sociaux. Gains : prélèvement forfaitaire"],
              ["Rente viagère", "Règles des pensions (abattement de 10 %, plafonné)", "Règles des rentes viagères à titre onéreux : seule une fraction est imposable"],
            ]}
          />
          <p>
            Le prélèvement forfaitaire sur les gains s'élève à {pfu} % depuis le 1er janvier 2026 ({pct(FISCALITE.pfuIR)} d'impôt et{" "}
            {pct(FISCALITE.prelevementsSociaux.per)} de prélèvements sociaux), selon la même fiche. Ces taux peuvent changer d'ici votre retraite. Des exemples chiffrés sont dans notre guide <Link to="/guide/fiscalite-sortie-per">fiscalité de la sortie d'un PER</Link>. Avant de transférer un Madelin, demandez à l'assureur comment vous pourrez en sortir ensuite. Pour comparer le PER aux autres placements, voir{" "}
            <LienInd slug="comparatif-per-assurance-vie-scpi-independants" />.
          </p>

          <h2 id="frais-risques">Frais, risques et blocage : ce qu'il faut regarder</h2>
          <Reponse>
            Un PER est bloqué jusqu'à la retraite, sauf cas légaux : résidence principale, invalidité, décès du conjoint, enfant gravement malade, surendettement, fin des droits au chômage ou cessation d'activité non salariée après liquidation judiciaire. Les supports en unités de
            compte peuvent perdre de la valeur, et les frais d'entrée, de gestion et d'arbitrage réduisent le résultat sur la durée.
          </Reponse>
          <p>
            La déduction reporte l'impôt : vous le paierez à la sortie, au taux de votre tranche d'alors. Vous êtes gagnant si cette tranche est plus basse qu'aujourd'hui. Quand vos revenus varient, versez donc surtout les bonnes années, celles où votre tranche est la plus haute. Aucun rendement n'est promis ; les performances passées ne préjugent pas des performances futures. Pour les coûts, voir{" "}
            <Link to="/guide/combien-coute-un-per">combien coûte un PER</Link>.
          </p>

          <h2 id="selon-statut">Selon votre statut</h2>
          <p>
            Pour savoir combien épargner, regardez d'abord ce que votre régime obligatoire vous versera : voir{" "}
            <LienInd slug="gerant-majoritaire-retraite-tns" /> pour un gérant de SARL ou d'EURL et <LienInd slug="artisans-retraite-ssi" /> pour un
            artisan. Pour situer votre taux de remplacement, utilisez notre <Link to="/simulateur-retraite">simulateur retraite</Link>.
          </p>

          <ARetenir
            points={[
              `Le Madelin n'est plus souscriptible depuis le ${PL.dateFermetureMadelin} : le PER est le produit proposé aujourd'hui aux indépendants.`,
              "Un vieux Madelin peu cher et bien garanti se garde ; un contrat cher se transfère, après comparaison des frais et des garanties.",
              "Le PER est bloqué jusqu'à la retraite sauf cas légaux, comporte des frais et, en unités de compte, un risque de perte en capital.",
              "La déduction est d'autant plus utile que votre tranche est haute l'année du versement. Votre plafond figure sur votre avis d'impôt.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "service-public.gouv.fr — Plan d'épargne retraite (PER), fiche F34982", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" },
              { label: "impots.gouv.fr — Je cotise à un contrat Madelin : quel est mon avantage fiscal ?", url: "https://www.impots.gouv.fr/particulier/questions/je-cotise-un-contrat-madelin-quel-est-mon-avantage-fiscal" },
              { label: "impots.gouv.fr — Épargne retraite", url: "https://www.impots.gouv.fr/particulier/epargne-retraite" },
              { label: "BOFiP-Impôts — BOI-IR-BASE-20-50-20, limites de déduction des cotisations d'épargne retraite", url: "https://bofip.impots.gouv.fr/bofip/1124-PGP.html/identifiant=BOI-IR-BASE-20-50-20-20260217" },
              { label: "BOFiP-Impôts — BOI-IR-BASE-20-50-10, déductibilité des versements", url: "https://bofip.impots.gouv.fr/bofip/1068-PGP.html/identifiant=BOI-IR-BASE-20-50-10-20260217" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={[
              "deduction-fiscale-retraite-independants",
              "comparatif-per-assurance-vie-scpi-independants",
              "regime-ssi-base-complementaire-independants",
              "offre-audit-contrats-independants",
              "gerant-majoritaire-retraite-tns",
              "artisans-retraite-ssi",
            ]}
            autres={[
              ["/independants", "Retraite des indépendants"],
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Faire un bilan retraite"],
              ["/guide/retraite-independants-per-ou-madelin", "PER ou Madelin pour les indépendants"],
              ["/professions-liberales/per-madelin-liberaux", "PER ou Madelin pour un libéral"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite d'indépendant." />
    </>
  );
}
