import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { FISCALITE, pct, euros } from "../../components/hypotheses.js";
import { PL_S11 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuidePerMadelinLiberaux.meta.js";

export default function GuidePerMadelinLiberaux() {
  const pfu = Math.round((FISCALITE.pfuIR + FISCALITE.prelevementsSociaux.per) * 10) / 10;
  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="Le Madelin ne se vend plus. Si vous en avez un, faut-il le garder ou le transférer ? Et si vous partez de zéro, comment utiliser le PER ?"
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Le contrat Madelin n'est plus commercialisé depuis le {C.dateFermetureMadelin} : un libéral qui souhaite
            aujourd'hui épargner pour sa retraite passe par le plan d'épargne retraite (PER). Si vous avez déjà un Madelin, gardez-le quand ses frais sont bas ou ses garanties intéressantes ; sinon, étudiez un transfert. Sources officielles consultées en décembre 2026. Information générale, qui ne constitue pas un conseil personnalisé : voir notre{" "}
            <Link to="/bilan-retraite">bilan retraite</Link> et l'ensemble de l'espace{" "}
            <Link to="/professions-liberales">professions libérales</Link>.
          </EnBref>
          <Sommaire
            items={[
              ["madelin-encore", "Peut-on encore ouvrir un Madelin ?"],
              ["differences", "Quelles différences entre PER et Madelin ?"],
              ["deduction", "Comment se déduisent les versements d'un libéral ?"],
              ["conserver-transferer", "Conserver ou transférer son Madelin ?"],
              ["sortie", "Capital ou rente : comment sort-on d'un PER ?"],
              ["frais-risques", "Quels sont les défauts du PER ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Contrat Madelin">
            Ancien contrat d'épargne retraite destiné aux travailleurs non salariés, dont les cotisations étaient déductibles du bénéfice
            professionnel et qui n'est plus proposé à la souscription depuis le {C.dateFermetureMadelin}.
          </Definition>
          <Definition terme="PER individuel">
            Plan d'épargne retraite ouvert à titre personnel, qui a succédé au PERP et au contrat Madelin et dont la sortie peut se faire en
            capital, en rente viagère ou en combinant les deux.
          </Definition>

          <h2 id="madelin-encore">Peut-on encore ouvrir un contrat Madelin ?</h2>
          <Reponse>
            Non. Selon la fiche officielle de service-public.gouv.fr sur le PER, le plan d'épargne retraite succède au PERP et au contrat
            Madelin, qui ne sont plus proposés depuis le {C.dateFermetureMadelin}. Les contrats Madelin souscrits avant cette date existent toujours et suivent leurs propres conditions.
          </Reponse>
          <p>
            Si vous lisez ailleurs que vous pouvez en ouvrir un, la page est périmée. Pour les règles communes à tous les indépendants (artisans, commerçants, gérants), voir notre guide{" "}
            <Link to="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour les indépendants</Link> ; cette page est écrite pour les professionnels libéraux, qui cotisent à une caisse propre à leur profession.
          </p>

          <h2 id="differences">Quelles différences entre un PER et un Madelin pour un libéral ?</h2>
          <Reponse>
            Le PER est un produit en vente aujourd'hui, qui autorise une sortie en capital, en rente ou mixte. Le Madelin est un
            contrat ancien et figé, dont les règles de sortie et de frais dépendent du contrat signé. Les deux restent des épargnes
            bloquées jusqu'à la retraite, hors cas de déblocage prévus par la loi.
          </Reponse>
          <Tableau
            legende="Comparaison simplifiée : les conditions exactes figurent dans votre contrat"
            colonnes={["Critère", "PER individuel", "Contrat Madelin existant"]}
            lignes={[
              ["Souscription", "Possible", `Fermée depuis le ${C.dateFermetureMadelin}`],
              ["Sortie à la retraite", "Capital, rente viagère ou mixte", "Selon le contrat ; conçu à l'origine pour une sortie en rente viagère (modalités exactes, dont toute option de capital, dans les conditions générales)"],
              ["Supports d'investissement", "Choix variable selon le contrat (fonds en euros, unités de compte, gestion pilotée…)", "Selon l'assureur et l'époque de souscription"],
              ["Déduction des versements", "Oui par principe, option de non-déduction possible", "Déductible du bénéfice professionnel dans les limites du plafond"],
              ["Déblocage avant la retraite", "Cas légaux listés (résidence principale, invalidité…)", "Selon le contrat"],
              ["Transfert", "Possible entre PER ; des frais sont limités par la loi après quelques années", "Vers un PER, avec frais éventuels"],
            ]}
          />
          <p>
            Un vieux Madelin aux frais faibles mérite d'être gardé. Un contrat cher, qui ne laisse que la rente à la sortie, mérite une vraie comparaison avec un PER. La réponse est dans vos conditions générales.
          </p>

          <h2 id="deduction">Comment se déduisent les versements d'un libéral ?</h2>
          <Reponse>
            Les versements sur un PER sont déductibles par principe, sauf option de non-déduction, dans la limite d'un plafond lié aux revenus
            d'activité de l'année précédente. Un indépendant peut opter pour une déduction sur son revenu professionnel plutôt que sur
            son revenu global ; son plafond est diminué des cotisations Madelin déduites. Après {C.ageFinDeduction} ans, plus de déduction.
          </Reponse>
          <p>
            Pour les versements de 2026, la fiche officielle de service-public.gouv.fr (vérifiée le 12 octobre 2026) indique, pour la règle
            générale, un plafond égal à 10 % des revenus d'activité nets de 2025, compris entre {euros(C.plafondPerMinSalaries2026)} et{" "}
            {euros(C.plafondPerMaxSalaries2026)}. Les travailleurs non salariés relèvent d'une règle propre : leur plafond se calcule sur le bénéfice professionnel, avec une
            composante supplémentaire sur la fraction du bénéfice comprise entre 1 et 8 fois le plafond de la sécurité sociale, et il est
            diminué des cotisations Madelin déduites. Le détail chiffré figure dans la notice annuelle de la déclaration de revenus et dans le BOFiP (BOI-IR-BASE-20-50-20). Le plus simple est de lire votre plafond sur votre avis d'impôt, ou de le faire calculer par votre comptable. Les plafonds inutilisés des années précédentes sont reportables (jusqu'à 3 ans pour 2024 et 2025,
            5 ans à partir de 2026 selon service-public.gouv.fr ; la page impots.gouv.fr consultée évoquait encore trois années, le texte
            à jour de l'article 163 quatervicies du CGI faisant foi). Pour aller plus loin, voir notre page{" "}
            <LienPL slug="deduction-fiscale-retraite-liberaux" />.
          </p>
          <p>
            Dans la déclaration, un indépendant qui opte pour la déduction sur son revenu professionnel doit retirer les montants préremplis du
            revenu global et les reporter sur les cases correspondantes, selon la notice de l'administration fiscale. Le PER vient en plus des cotisations obligatoires de votre caisse (base, complémentaire, ASV pour certaines professions), présentées dans <LienPL slug="cotisations-retraite-liberaux-regimes" />.
          </p>

          <h2 id="conserver-transferer">Faut-il conserver ou transférer son contrat Madelin ?</h2>
          <Reponse>
            Transférez si votre contrat est cher et que vous voulez pouvoir sortir en capital. Gardez-le s'il offre un taux garanti ou une rente avantageuse, que le transfert vous ferait perdre. Comptez aussi les frais : la fiche officielle cite jusqu'à {C.fraisTransfertMadelinMaxPct} % de l'épargne pour un contrat de moins de {C.anneesFraisTransfertMadelin} ans.
          </Reponse>
          <p>
            Avant de décider, comparez les frais de gestion annuels et les frais sur versement des deux contrats, puis les frais de transfert (la fiche officielle consultée cite une limite de {C.fraisTransfertMadelinMaxPct} % de l'épargne accumulée pour un
            produit détenu moins de {C.anneesFraisTransfertMadelin} ans ; ce plafond légal a pu être abaissé depuis pour certains transferts :
            demandez à l'assureur le montant exact, par écrit). Relevez aussi les garanties de l'ancien contrat (taux garanti, rente, garanties complémentaires) et demandez-vous comment vous voulez sortir. Le transfert prend au maximum {C.delaiTransfertMadelinMois} mois. Les étapes sont dans <Link to="/guide/transferer-son-per-frais-demarche">transférer son PER : frais et démarche</Link>.
          </p>
          <p>
            Si vous avez plusieurs contrats anciens, commencez par relire leurs clauses :{" "}
<LienPL slug="offre-audit-contrats-madelin-per-liberaux" /> explique comment nous procédons.
          </p>

          <p>
            Si vous gardez votre Madelin, demandez à l'assureur si vous pouvez continuer à y verser : cela dépend du contrat. Attention, les cotisations Madelin déduites réduisent d'autant ce que vous pouvez déduire sur un PER. Raisonnez sur le plafond global.
          </p>

          <h2 id="sortie">Capital ou rente : comment sort-on d'un PER ?</h2>
          <Reponse>
            À la retraite, un PER peut se dénouer en capital, en une ou plusieurs fois, en rente viagère ou en combinant les deux. Pour des
            versements déduits, le capital est imposé au barème de l'impôt sur le revenu, sans abattement de 10 %, et les gains au prélèvement
            forfaitaire ; pour des versements non déduits, seuls les gains sont taxés.
          </Reponse>
          <Tableau
            legende="Fiscalité de sortie du PER individuel (source : service-public.gouv.fr, fiche F34982, vérifiée le 12 octobre 2026)"
            colonnes={["Mode de sortie", "Versements déduits", "Versements non déduits"]}
            lignes={[
              ["Capital", "Versements : barème de l'IR, sans abattement de 10 % ni prélèvements sociaux. Gains : prélèvement forfaitaire", "Versements : ni impôt ni prélèvements sociaux. Gains : prélèvement forfaitaire"],
              ["Rente viagère", "Règles des pensions (abattement de 10 %, plafonné) ; prélèvements sociaux sur une fraction selon l'âge au premier versement", "Règles des rentes viagères à titre onéreux, seule une fraction est imposable"],
            ]}
          />
          <p>
            Le prélèvement forfaitaire sur les gains s'élève à {pfu} % pour les intérêts perçus depuis le 1er janvier 2026 ({pct(FISCALITE.pfuIR)}{" "}
            d'impôt et {pct(FISCALITE.prelevementsSociaux.per)} de prélèvements sociaux), selon la même fiche. Ces taux peuvent changer d'ici votre départ ; notre guide{" "}
            <Link to="/guide/fiscalite-sortie-per">fiscalité de la sortie d'un PER</Link> donne des exemples. Pour comparer le PER aux autres placements, voir <LienPL slug="comparatif-per-assurance-vie-scpi-liberaux" />.
          </p>

          <h2 id="frais-risques">Quels sont les défauts du PER ?</h2>
          <Reponse>
            Un PER est bloqué jusqu'à la retraite, sauf cas légaux : résidence principale, invalidité, décès du conjoint, enfant gravement malade, surendettement, fin des droits au chômage ou cessation d'activité non salariée après liquidation judiciaire. Les supports en
            unités de compte peuvent perdre de la valeur, et les frais (entrée, gestion, arbitrage) réduisent le résultat sur la durée.
          </Reponse>
          <p>
            Autre point souvent passé sous silence : l'impôt économisé à l'entrée se paie en partie à la sortie. Vous y gagnez si votre tranche marginale baisse entre les deux. Les performances passées ne préjugent pas des performances futures. Pour les coûts, voir notre guide{" "}
            <Link to="/guide/combien-coute-un-per">combien coûte un PER</Link>.
          </p>

          <h2 id="selon-profession">Et selon sa profession ?</h2>
          <p>
            Avant d'épargner, regardez ce que votre caisse vous versera : c'est ce qui dit combien il faut mettre de côté. Médecin, lisez <LienPL slug="medecins-retraite-carmf" /> ; consultant ou freelance affilié à la CIPAV, <LienPL slug="consultants-freelances-retraite-cipav" />. Pour un premier ordre de grandeur, utilisez notre <Link to="/simulateur-retraite">simulateur retraite</Link>.
          </p>

          <ARetenir
            points={[
              `Le Madelin n'est plus souscriptible depuis le ${C.dateFermetureMadelin} : le PER est le produit proposé aujourd'hui.`,
              "Ne transférez pas votre Madelin par réflexe : comparez d'abord les frais et les garanties.",
              "Le PER est bloqué jusqu'à la retraite sauf cas légaux, comporte des frais et, en unités de compte, un risque de perte en capital.",
              "L'économie d'impôt dépend de votre plafond, de l'option choisie et de votre tranche à la sortie : calculez-la avant de verser.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "service-public.gouv.fr — Plan d'épargne retraite (PER), fiche F34982", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" },
              { label: "impots.gouv.fr — Épargne retraite", url: "https://www.impots.gouv.fr/particulier/epargne-retraite" },
              { label: "BOFiP-Impôts — BOI-IR-BASE-20-50-20, limites de déduction des cotisations d'épargne retraite", url: "https://bofip.impots.gouv.fr/bofip/1124-PGP" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "deduction-fiscale-retraite-liberaux",
              "comparatif-per-assurance-vie-scpi-liberaux",
              "cotisations-retraite-liberaux-regimes",
              "offre-audit-contrats-madelin-per-liberaux",
              "medecins-retraite-carmf",
              "consultants-freelances-retraite-cipav",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Faire un bilan retraite"],
              ["/guide/retraite-independants-per-ou-madelin", "PER ou Madelin pour les indépendants"],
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

