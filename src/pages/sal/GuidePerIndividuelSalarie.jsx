import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { FISCALITE, FRAIS_TYPES, PER_PLAFOND, PER_PLAFOND_EXEMPLES, V3_PER_TRANSFERT, euros } from "../../components/hypotheses.js";
import { SAL_S09 as C } from "../../components/hypotheses-sal.js";
import meta from "./GuidePerIndividuelSalarie.meta.js";

// Chiffres : plafonds lus dans PER_PLAFOND ; exemples dans SAL_S09 (illustratifs).
const plancher = Math.round((PER_PLAFOND.pass2025 * PER_PLAFOND.tauxPlancherPass) / 100);
const maximum = Math.round(
  (PER_PLAFOND.pass2025 * PER_PLAFOND.multiplePassMaximum * PER_PLAFOND.tauxRevenusActivite) / 100,
);
const salaireEx = PER_PLAFOND_EXEMPLES.profilB.salaireNetImposable2025;
const plafondEx = Math.round((salaireEx * PER_PLAFOND.tauxRevenusActivite) / 100);
const economieEx = Math.round((C.versementExemple * C.tmiExemple) / 100);
const fg = FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle;
const fgInternet = FRAIS_TYPES.contratInternet.gestionAnnuelle;
const coutAnnuel = (taux) => Math.round((C.encoursExemple * taux) / 100);

export default function GuidePerIndividuelSalarie() {
  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="Ce qu'il faut regarder avant d'ouvrir un PER à votre nom : ce que vous pouvez déduire, ce que cela coûte, quand vous pourrez récupérer l'argent."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un PER individuel est un plan d'épargne retraite que le salarié ouvre lui-même, hors entreprise. Les versements volontaires sont en principe déductibles du revenu imposable dans la limite d'un plafond personnel ({euros(plancher)} au minimum et {euros(maximum)} au maximum pour les versements de 2026). L'épargne reste bloquée jusqu'à la retraite, sauf cas de déblocage prévus par la loi, et la sortie se fait en capital, en rente ou les deux. Si votre entreprise abonde un PER collectif, profitez-en d'abord. Selon les supports choisis, vous pouvez perdre une partie du capital.
          </EnBref>
          <Sommaire
            items={[
              ["fonctionnement", "Comment fonctionne un PER individuel pour un salarié ?"],
              ["versements", "Quels versements et quelle déduction fiscale ?"],
              ["gestion", "Gestion libre ou pilotée : que choisir ?"],
              ["frais", "Quels frais comparer ?"],
              ["deblocage", "Dans quels cas débloquer avant la retraite ?"],
              ["sortie", "Sortie en capital ou en rente ?"],
              ["transfert", "Peut-on transférer son PER ?"],
              ["situer", "PER individuel, collectif ou article 83 : lequel choisir ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="PER individuel">
            Plan d'épargne retraite ouvert à titre personnel auprès d'un assureur, d'une banque ou d'une société de gestion, dont les sommes sont bloquées jusqu'à la retraite sauf cas de déblocage anticipé prévus par la loi.
          </Definition>

          <h2 id="fonctionnement">Comment fonctionne un PER individuel pour un salarié ?</h2>
          <Reponse>
            Vous ouvrez le plan à votre nom, vous versez quand vous voulez ou chaque mois, vous choisissez un mode de gestion, puis vous récupérez l'épargne à la retraite en capital, en rente ou les deux. Vous pouvez l'avoir en plus du plan de votre entreprise, mais votre employeur n'y verse pas d'abondement.
          </Reponse>
          <p>
            Le PER individuel existe sous deux formes : un contrat d'assurance de groupe ou individuel (PER assurantiel) et un compte-titres (PER bancaire). Vous pouvez aussi y transférer votre épargne salariale ou d'anciens produits. Pour le PER collectif de l'entreprise, voir <LienSal slug="per-collectif-epargne-salariale-retraite" />.
          </p>
          <p>
            Le plan est <strong>un compte unique à trois compartiments</strong> : versements volontaires, versements issus de l'épargne salariale (participation, intéressement, jours de repos) et versements obligatoires. Le traitement fiscal et la sortie dépendent du compartiment d'origine des sommes.
          </p>

          <h2 id="versements">Quels versements et quelle déduction fiscale ?</h2>
          <Reponse>
            Les versements volontaires sont libres, sans montant imposé par la loi. Ils sont déductibles du revenu imposable dans la limite de 10 % des revenus d'activité de l'année précédente, avec un plancher et un plafond liés au PASS. Vous pouvez aussi renoncer à la déduction, ce qui allège l'impôt à la sortie.
          </Reponse>
          <p>
            Le calcul complet est dans <LienSal slug="deduction-fiscale-retraite-salaries" />. Pour les versements de 2026, retenez un plancher de {euros(plancher)} (10 % du PASS 2025, soit {euros(PER_PLAFOND.pass2025)}) et un maximum de {euros(maximum)} (10 % de 8 PASS). Les cotisations d'un contrat d'entreprise et l'abondement déjà versé par l'employeur peuvent réduire le plafond disponible ; les plafonds non utilisés des années précédentes sont reportables ({PER_PLAFOND.reportAnneesPlafondsJusqua2025} ans pour 2023 à 2025, {PER_PLAFOND.reportAnneesPlafondsDepuis2026} ans à partir de 2026).
          </p>
          <Tableau
            legende={`Exemple fictif, ${PER_PLAFOND.maj}`}
            colonnes={["Hypothèse", "Valeur"]}
            lignes={[
              ["Salaire net imposable de l'année précédente", euros(salaireEx)],
              ["Plafond de déduction correspondant (10 %)", euros(plafondEx)],
              ["Versement volontaire de l'exemple", euros(C.versementExemple)],
              [`Économie d'impôt si TMI de ${C.tmiExemple} % et déduction à l'entrée`, euros(economieEx)],
            ]}
          />
          <p>
            Cette économie est un <strong>report d'impôt</strong> : les sommes déduites seront imposées à la sortie. Vous y gagnez vraiment si votre tranche baisse à la retraite, par exemple de {C.tmiExemple} % à une tranche inférieure. Si elle reste la même, l'avantage se limite à faire travailler l'argent de l'impôt entre-temps ; si elle monte, vous êtes perdant. Pour remplir votre déclaration, voir <Link to="/guide/declarer-versements-per-impots-case-6ns">déclarer ses versements PER</Link>.
          </p>

          <h2 id="gestion">Gestion libre ou pilotée : que choisir ?</h2>
          <Reponse>
            La gestion pilotée convient à la plupart des épargnants qui ne veulent pas suivre les marchés : le gestionnaire réduit peu à peu la part des supports risqués à l'approche de la retraite. C'est le mode par défaut. La gestion libre s'adresse à ceux qui savent choisir et suivre leurs supports (Code monétaire et financier, art. L. 224-3 et suivants).
          </Reponse>
          <p>
            Aucun des deux modes ne garantit le capital sur les supports en unités de compte ou en fonds : la valeur peut baisser. La gestion pilotée ajoute souvent un coût de mandat aux frais des supports. Vous pouvez passer d'un mode à l'autre en cours de route. Pour comparer des offres, voir <Link to="/guide/quel-est-le-meilleur-per">quel est le meilleur PER</Link>.
          </p>

          <h2 id="frais">Quels frais comparer dans un PER individuel ?</h2>
          <Reponse>
            Quatre postes comptent : les frais sur versement, les frais de gestion annuels du contrat, les frais propres aux supports ou aux fonds, et les frais d'arbitrage ou de mandat selon le mode de gestion. Vous les trouverez dans la notice et le document d'informations clés. Regardez surtout les frais annuels : ils se cumulent d'année en année.
          </Reponse>
          <Tableau
            legende="Frais de gestion annuels du contrat, hors frais des supports (fourchettes relevées par nos soins)"
            colonnes={["Type de contrat", "Frais de gestion annuels", `Coût annuel sur ${euros(C.encoursExemple)} d'encours`]}
            lignes={[
              ["Contrat bancaire traditionnel", `${fg.min} % à ${fg.max} %`, `${euros(coutAnnuel(fg.min))} à ${euros(coutAnnuel(fg.max))}`],
              ["Contrat en ligne", `${fgInternet.min} % à ${fgInternet.max} %`, `${euros(coutAnnuel(fgInternet.min))} à ${euros(coutAnnuel(fgInternet.max))}`],
            ]}
          />
          <p>
            Ces fourchettes viennent de grilles publiques relevées en 2026 : vérifiez celles du contrat qu'on vous propose. Le surcoût d'un mandat de gestion pilotée est de {FRAIS_TYPES.gestionPiloteeSurcout.min} % à {FRAIS_TYPES.gestionPiloteeSurcout.max} % par an dans les offres observées, auquel s'ajoutent les frais des fonds sous-jacents. Quelques dixièmes de point par an paraissent peu, mais sur vingt ans la différence se voit. À supports comparables, prenez le contrat le moins cher.
          </p>

          <h2 id="deblocage">Dans quels cas débloquer son PER avant la retraite ?</h2>
          <Reponse>
            Six situations ouvrent un déblocage : décès du conjoint ou du partenaire de Pacs, invalidité, maladie ou accident grave d'un enfant à charge, surendettement, expiration des droits à l'assurance chômage et cessation d'activité non salariée après liquidation judiciaire. L'achat de la résidence principale permet aussi de sortir les droits issus de versements volontaires, sous conditions.
          </Reponse>
          <p>
            Le déblocage se fait en capital. Le gestionnaire vous demandera un justificatif. L'impôt dépend de l'origine des sommes (versements déduits ou non, gains), et il n'est pas le même pour l'achat de la résidence principale que pour les six autres cas : lisez la fiche Service-public F34982 avant de demander. Sinon, l'argent reste bloqué jusqu'à la retraite. N'y mettez que ce dont vous pouvez vous passer jusque-là.
          </p>

          <h2 id="sortie">Sortie en capital ou en rente ?</h2>
          <Reponse>
            À la retraite, les droits issus de versements volontaires peuvent être récupérés en capital, en une fois ou de façon fractionnée, en rente viagère ou en combinant les deux. Une partie des sommes issues de certains versements obligatoires d'entreprise doit en revanche sortir en rente. La fiscalité varie selon le choix et selon la déduction faite à l'entrée.
          </Reponse>
          <p>
            Le capital sur versements déduits est imposé au barème de l'impôt sur le revenu, et les gains au prélèvement forfaitaire ({FISCALITE.pfuIR.toLocaleString("fr-FR")} % d'impôt, auxquels s'ajoutent les prélèvements sociaux, de {FISCALITE.prelevementsSociaux.per.toLocaleString("fr-FR")} % selon la loi de financement de la sécurité sociale pour 2026, taux à vérifier sur service-public.gouv.fr) ; si les versements n'ont pas été déduits, seuls les gains sont imposés. La rente issue de versements déduits est en principe imposée comme une pension ; celle issue de versements non déduits suit le régime des rentes viagères à titre onéreux, avec une fraction imposable selon l'âge au premier versement. Des exemples sont dans <Link to="/guide/fiscalite-sortie-per">fiscalité de sortie du PER</Link>. Si vous êtes cadre, voyez aussi ce que vous toucherez à côté : <LienSal slug="cadres-retraite-agirc-arrco-epargne" />.
          </p>

          <p>
            En cas de décès du titulaire avant la sortie, le sort des sommes dépend de la forme du plan : un PER assurantiel transmet l'épargne aux bénéficiaires désignés dans la clause du contrat, avec un régime fiscal propre aux contrats d'assurance ; un PER en compte-titres entre dans la succession. Pensez donc à relire votre clause bénéficiaire.
          </p>

          <h2 id="transfert">Peut-on transférer son PER individuel ?</h2>
          <Reponse>
            Oui, vers un autre PER individuel ou un PER d'entreprise, sans perdre l'avantage fiscal. Les frais de transfert sont plafonnés à {V3_PER_TRANSFERT.fraisMaxPctAvantAnnees} % des droits avant {V3_PER_TRANSFERT.anneesFraisNuls} ans de détention, puis nuls. Le gestionnaire d'origine dispose d'un délai légal de {V3_PER_TRANSFERT.delaiLegalMois} mois pour effectuer le transfert.
          </Reponse>
          <p>
            Ces règles viennent du Code monétaire et financier (art. L. 224-6, décembre 2026). Si votre PER est cher, un transfert se rentabilise vite. Si vous changez d'employeur, vous gardez votre plan individuel : il n'est pas lié au contrat de travail. Avant de le transférer vers un plan d'entreprise, comparez les règles d'abondement et de sortie : voir <LienSal slug="comparatif-per-individuel-collectif-article-83" />.
          </p>

          <h2 id="situer">PER individuel, collectif ou article 83 : lequel choisir ?</h2>
          <Reponse>
            Le PER individuel est personnel et portable. Le PER collectif et le PER obligatoire (ancien article 83) sont mis en place par l'entreprise, avec abondement possible dans le collectif. Si votre employeur abonde, versez d'abord sur le PER collectif jusqu'à l'abondement maximal, puis comparez les frais pour la suite.
          </Reponse>
          <p>
            Le PER n'est pas le seul choix : voir <LienSal slug="comparatif-per-assurance-vie-immobilier-salaries" /> et <Link to="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER</Link>. Si vous avez déjà plusieurs contrats, faites-les relire : <LienSal slug="offre-audit-contrats-salaries" />.
          </p>

          <ARetenir
            points={[
              "Le PER individuel s'ouvre à titre personnel : portable, sans abondement de l'employeur, avec un plafond de déduction commun à tous les plans.",
              "La déduction à l'entrée est un report d'impôt : vous y gagnez si votre tranche d'imposition baisse à la retraite.",
              "Les sommes sont bloquées jusqu'à la retraite, hors cas de déblocage anticipé prévus par la loi.",
              "Comparez les frais (versement, gestion, supports, mandat) avant d'ouvrir : à supports comparables, prenez le moins cher.",
              "Le capital n'est pas garanti sur les supports en unités de compte ou en fonds.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public — Plan d'épargne retraite (PER), fiche F34982", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" },
              { label: "Service-public — Déduction des versements sur un PER, fiche F14709", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14709" },
              { label: "Légifrance — Code général des impôts, art. 163 quatervicies", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000041468452" },
              { label: "Légifrance — Code monétaire et financier, art. L. 224-1 et suivants", url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072026/LEGISCTA000038601646/" },
              { label: "Légifrance — arrêté fixant le plafond de la sécurité sociale 2026 (à rechercher par intitulé)", url: "https://www.legifrance.gouv.fr/" },
            ]}
            consultees="décembre 2026"
          />
          <LiensSal
            slugs={[
              "deduction-fiscale-retraite-salaries",
              "per-collectif-epargne-salariale-retraite",
              "comparatif-per-individuel-collectif-article-83",
              "comparatif-per-assurance-vie-immobilier-salaries",
              "offre-audit-contrats-salaries",
              "cadres-retraite-agirc-arrco-epargne",
            ]}
            autres={[
              ["/salaries", "Espace salariés"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/faut-il-ouvrir-un-per", "Faut-il ouvrir un PER ?"],
              ["/guide/quel-est-le-meilleur-per", "Quel est le meilleur PER ?"],
              ["/guide/fiscalite-sortie-per", "Fiscalité de sortie du PER"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre PER dans votre retraite de salarié." />
    </>
  );
}
