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
        sub="Pour un professionnel libéral, la question n'est plus « PER ou Madelin ? » mais « que faire de mon contrat Madelin, et comment utiliser le PER ? »."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Le contrat Madelin n'est plus commercialisé depuis le {C.dateFermetureMadelin} : un libéral qui souhaite
            aujourd'hui épargner pour sa retraite passe par le plan d'épargne retraite (PER). Reste la situation des contrats
            Madelin déjà ouverts, à conserver ou à transférer selon leurs frais, leurs garanties et leur ancienneté. Sources officielles consultées
            en décembre 2026. Information générale, qui ne constitue pas un conseil personnalisé : voir notre{" "}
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
              ["frais-risques", "Frais, risques et blocage : ce qu'il faut regarder"],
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
            Madelin, qui ne sont plus proposés depuis le {C.dateFermetureMadelin}. Les contrats Madelin souscrits avant cette date existent
            toujours et suivent leurs propres conditions : c'est leur gestion, et non leur ouverture, qui reste d'actualité.
          </Reponse>
          <p>
            Beaucoup de pages anciennes présentent encore le Madelin comme une solution à souscrire : elles sont périmées. Pour la vue
            d'ensemble commune à tous les indépendants (artisans, commerçants, gérants), voir notre guide{" "}
            <Link to="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour les indépendants</Link> ; cette page se concentre sur
            la situation des professionnels libéraux, qui cotisent à une caisse propre à leur profession.
          </p>

          <h2 id="differences">Quelles différences entre un PER et un Madelin pour un libéral ?</h2>
          <Reponse>
            Le PER est un produit en vente aujourd'hui, qui autorise une sortie en capital, en rente ou mixte. Le Madelin est un
            contrat ancien et figé, dont les règles de sortie et de frais dépendent du contrat signé. Les deux restent des épargnes
            bloquées jusqu'à la retraite, hors cas de déblocage prévus par la loi.
          </Reponse>
          <Tableau
            legende="Comparaison simplifiée — les conditions exactes figurent dans votre contrat"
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
            Cette comparaison ne dit pas qu'un produit est « meilleur » : un Madelin ancien aux frais faibles et à l'antériorité fiscale
            appréciable peut être pertinent à conserver, tandis qu'un contrat coûteux et peu flexible pose une autre question. Tout dépend des
            clauses du contrat et de la situation du professionnel.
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
            diminué des cotisations Madelin déduites. Le détail chiffré figure dans la notice annuelle de la déclaration de revenus
            et dans le BOFiP (BOI-IR-BASE-20-50-20) ; il n'est pas reproduit ici afin d'éviter toute approximation. Le montant applicable à votre
            situation se lit sur votre avis d'impôt, ou se calcule avec un professionnel. Les plafonds inutilisés des années précédentes sont reportables (jusqu'à 3 ans pour 2024 et 2025,
            5 ans à partir de 2026 selon service-public.gouv.fr ; la page impots.gouv.fr consultée évoquait encore trois années, le texte
            à jour de l'article 163 quatervicies du CGI faisant foi). Le détail de la mécanique fiscale fait l'objet de notre page{" "}
            <LienPL slug="deduction-fiscale-retraite-liberaux" />.
          </p>
          <p>
            Dans la déclaration, un indépendant qui opte pour la déduction sur son revenu professionnel doit retirer les montants préremplis du
            revenu global et les reporter sur les cases correspondantes, selon la notice de l'administration fiscale. Un rappel utile : les
            cotisations retraite obligatoires de la caisse (base, complémentaire, ASV pour certaines professions) ne se substituent pas à cette
            épargne facultative ; elles sont présentées dans <LienPL slug="cotisations-retraite-liberaux-regimes" />.
          </p>

          <h2 id="conserver-transferer">Faut-il conserver ou transférer son contrat Madelin ?</h2>
          <Reponse>
            Il n'existe pas de réponse unique. Transférer un Madelin vers un PER peut élargir les options de sortie et d'investissement, mais
            peut entraîner des frais (la fiche officielle cite jusqu'à {C.fraisTransfertMadelinMaxPct} % de l'épargne pour un contrat de
            moins de {C.anneesFraisTransfertMadelin} ans) et faire perdre des garanties anciennes. Comparez frais, garanties et ancienneté.
          </Reponse>
          <p>
            Points à regarder avant de décider : frais de gestion annuels et frais sur versement du contrat actuel et du PER visé ; frais de
            transfert facturables (la fiche officielle consultée cite une limite de {C.fraisTransfertMadelinMaxPct} % de l'épargne accumulée pour un
            produit détenu moins de {C.anneesFraisTransfertMadelin} ans ; ce plafond légal a pu être abaissé depuis pour certains transferts :
            demandez à l'assureur le montant exact, par écrit, avant toute décision) ; garanties spécifiques de l'ancien contrat (taux garanti, rente, garanties
            complémentaires) ; options de sortie souhaitées ; délai de transfert, au maximum {C.delaiTransfertMadelinMois} mois. Pour la
            démarche en pratique, voir <Link to="/guide/transferer-son-per-frais-demarche">transférer son PER : frais et démarche</Link>.
          </p>
          <p>
            Si vous détenez un ou plusieurs contrats anciens, une revue d'ensemble de leurs clauses est la première étape :{" "}
            <LienPL slug="offre-audit-contrats-madelin-per-liberaux" /> en décrit la méthode.
          </p>

          <p>
            Pour un Madelin que vous conservez, la possibilité de poursuivre les versements dépend des conditions du contrat : renseignez-vous
            auprès de l'assureur. Les cotisations Madelin déduites réduisent d'autant la marge disponible pour un PER : l'arbitrage se lit sur
            le plafond global, non sur chaque contrat isolément.
          </p>

          <h2 id="sortie">Capital ou rente : comment sort-on d'un PER ?</h2>
          <Reponse>
            À la retraite, un PER peut se dénouer en capital, en une ou plusieurs fois, en rente viagère ou en combinant les deux. Pour des
            versements déduits, le capital est imposé au barème de l'impôt sur le revenu, sans abattement de 10 %, et les gains au prélèvement
            forfaitaire ; pour des versements non déduits, seuls les gains sont taxés.
          </Reponse>
          <Tableau
            legende="Fiscalité de sortie du PER individuel — source : service-public.gouv.fr, fiche F34982 (vérifiée le 12 octobre 2026)"
            colonnes={["Mode de sortie", "Versements déduits", "Versements non déduits"]}
            lignes={[
              ["Capital", "Versements : barème de l'IR, sans abattement de 10 % ni prélèvements sociaux. Gains : prélèvement forfaitaire", "Versements : ni impôt ni prélèvements sociaux. Gains : prélèvement forfaitaire"],
              ["Rente viagère", "Règles des pensions (abattement de 10 %) ; prélèvements sociaux sur une fraction selon l'âge au premier versement", "Règles des rentes viagères à titre onéreux, seule une fraction est imposable"],
            ]}
          />
          <p>
            Le prélèvement forfaitaire sur les gains s'élève à {pfu} % pour les intérêts perçus depuis le 1er janvier 2026 ({pct(FISCALITE.pfuIR)}{" "}
            d'impôt et {pct(FISCALITE.prelevementsSociaux.per)} de prélèvements sociaux), selon la même fiche. Fiscalité, taux et conditions
            pouvant évoluer, vérifiez-les à la date de votre sortie ; notre guide{" "}
            <Link to="/guide/fiscalite-sortie-per">fiscalité de la sortie d'un PER</Link> détaille ce point. Pour comparer le PER aux autres
            enveloppes, voir <LienPL slug="comparatif-per-assurance-vie-scpi-liberaux" />.
          </p>

          <h2 id="frais-risques">Frais, risques et blocage : ce qu'il faut regarder</h2>
          <Reponse>
            Un PER est une épargne bloquée jusqu'à la retraite, sauf cas légaux : résidence principale, invalidité, décès du conjoint,
            surendettement, fin des droits au chômage ou cessation d'activité non salariée après liquidation judiciaire. Les supports en
            unités de compte peuvent perdre de la valeur, et les frais (entrée, gestion, arbitrage) réduisent le résultat sur la durée.
          </Reponse>
          <p>
            La déduction fiscale est un report d'imposition plus qu'un gain assuré : elle dépend de la tranche marginale d'imposition au moment du
            versement puis de celle de la sortie, et elle se paie par la fiscalité du capital ou de la rente. Aucun rendement n'est promis ;
            les performances passées ne préjugent pas des performances futures. Pour les coûts, voir notre guide{" "}
            <Link to="/guide/combien-coute-un-per">combien coûte un PER</Link>.
          </p>

          <h2 id="selon-profession">Et selon sa profession ?</h2>
          <p>
            Le choix d'une épargne facultative se lit à la lumière de la retraite obligatoire de chaque caisse. Pour un médecin, les régimes
            et l'ASV sont présentés dans <LienPL slug="medecins-retraite-carmf" /> ; pour un consultant ou un freelance affilié à la
            CIPAV, voir <LienPL slug="consultants-freelances-retraite-cipav" />. Pour situer votre taux de remplacement,
            vous pouvez aussi utiliser notre <Link to="/simulateur-retraite">simulateur retraite</Link>.
          </p>

          <ARetenir
            points={[
              `Le Madelin n'est plus souscriptible depuis le ${C.dateFermetureMadelin} : le PER est le produit proposé aujourd'hui.`,
              "Un Madelin existant n'est ni à fermer ni à transférer automatiquement : la décision suit les frais, les garanties et l'ancienneté.",
              "Le PER est bloqué jusqu'à la retraite sauf cas légaux, comporte des frais et, en unités de compte, un risque de perte en capital.",
              "La déduction des versements dépend du plafond, de l'option choisie et de la fiscalité à la sortie : elle se calcule cas par cas.",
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

