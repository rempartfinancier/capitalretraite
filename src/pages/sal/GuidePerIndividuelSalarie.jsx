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
        sub="Ce qu'un salarié doit savoir avant d'ouvrir un PER à titre personnel : versements, déduction, gestion, frais, cas de déblocage et sortie à la retraite."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un PER individuel est un plan d'épargne retraite que le salarié ouvre lui-même, hors entreprise. Les versements volontaires sont en principe déductibles du revenu imposable dans la limite d'un plafond personnel ({euros(plancher)} au minimum et {euros(maximum)} au maximum pour les versements de 2026). L'épargne reste bloquée jusqu'à la retraite, sauf cas de déblocage prévus par la loi, et la sortie se fait en capital, en rente ou les deux. Les frais et le risque de perte en capital dépendent des supports choisis.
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
              ["situer", "PER individuel, collectif ou article 83 : comment s'y retrouver ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="PER individuel">
            Le plan d'épargne retraite individuel est un produit d'épargne retraite ouvert à titre personnel auprès d'un assureur, d'une banque ou d'une société de gestion, dont les sommes sont bloquées jusqu'à la retraite sauf cas de déblocage anticipé prévus par la loi.
          </Definition>

          <h2 id="fonctionnement">Comment fonctionne un PER individuel pour un salarié ?</h2>
          <Reponse>
            Le salarié ouvre le plan à titre personnel, alimente le compte par des versements libres ou programmés, choisit un mode de gestion, puis récupère l'épargne à la retraite en capital, en rente ou en combinant les deux. Il peut coexister avec le plan de l'entreprise, mais il n'ouvre pas droit à l'abondement de l'employeur.
          </Reponse>
          <p>
            Le PER individuel existe sous deux formes : un contrat d'assurance de groupe ou individuel (PER assurantiel) et un compte-titres (PER bancaire). Le salarié peut aussi y verser des sommes issues de l'épargne salariale ou d'anciens produits (transferts). Il est distinct du PER d'entreprise collectif, traité dans la page <LienSal slug="per-collectif-epargne-salariale-retraite" />.
          </p>
          <p>
            Le plan est <strong>un compte unique à trois compartiments</strong> : versements volontaires, versements issus de l'épargne salariale (participation, intéressement, jours de repos) et versements obligatoires. Le traitement fiscal et la sortie dépendent du compartiment d'origine des sommes.
          </p>

          <h2 id="versements">Quels versements et quelle déduction fiscale ?</h2>
          <Reponse>
            Les versements volontaires sont libres, sans montant imposé par la loi. Ils sont déductibles du revenu imposable dans la limite de 10 % des revenus d'activité de l'année précédente, avec un plancher et un plafond liés au PASS. Le salarié peut aussi renoncer à la déduction à l'entrée, ce qui modifie la fiscalité de sortie.
          </Reponse>
          <p>
            Le détail du calcul figure dans la page <LienSal slug="deduction-fiscale-retraite-salaries" />. Pour mémoire, pour les versements de 2026 : plancher de {euros(plancher)} (10 % du PASS 2025, soit {euros(PER_PLAFOND.pass2025)}) et plafond maximal de {euros(maximum)} (10 % de 8 PASS). Les cotisations d'un contrat d'entreprise et l'abondement déjà versé par l'employeur peuvent réduire le plafond disponible ; les plafonds non utilisés des années précédentes sont reportables ({PER_PLAFOND.reportAnneesPlafondsJusqua2025} ans pour 2023 à 2025, {PER_PLAFOND.reportAnneesPlafondsDepuis2026} ans à partir de 2026).
          </p>
          <Tableau
            legende={`Exemple illustratif — ${PER_PLAFOND.maj} : hypothèses affichées, sans projection`}
            colonnes={["Hypothèse", "Valeur"]}
            lignes={[
              ["Salaire net imposable de l'année précédente", euros(salaireEx)],
              ["Plafond de déduction correspondant (10 %)", euros(plafondEx)],
              ["Versement volontaire de l'exemple", euros(C.versementExemple)],
              [`Économie d'impôt si TMI de ${C.tmiExemple} % et déduction à l'entrée`, euros(economieEx)],
            ]}
          />
          <p>
            Cette économie est un <strong>report d'impôt</strong>, non un gain : les sommes déduites à l'entrée sont imposées à la sortie, à un taux qui dépendra de la situation du retraité. Si le taux marginal à la retraite est comparable à celui de la période d'activité, l'avantage se réduit à l'effet de trésorerie et à la période de placement ; selon la situation, il peut aussi être nul ou négatif. Sur la déclaration, les versements déduits se reportent dans les cases prévues : voir <Link to="/guide/declarer-versements-per-impots-case-6ns">déclarer ses versements PER</Link>.
          </p>

          <h2 id="gestion">Gestion libre ou pilotée : que choisir ?</h2>
          <Reponse>
            En gestion libre, le titulaire choisit lui-même les supports et en suit l'allocation. En gestion pilotée, le gestionnaire répartit l'épargne selon un profil et réduit progressivement la part des supports risqués à l'approche de la retraite. Elle est le mode par défaut (Code monétaire et financier, art. L. 224-3 et suivants).
          </Reponse>
          <p>
            Aucun des deux modes ne garantit le capital sur les supports en unités de compte ou en fonds : la valeur peut baisser. La gestion pilotée délègue l'allocation, avec un coût de mandat en plus des frais des supports ; la gestion libre suppose du temps et une connaissance des supports. Le profil, l'horizon, la tolérance à la perte et la situation d'ensemble du foyer déterminent le choix, qui peut évoluer. Pour comparer des offres, voir <Link to="/guide/quel-est-le-meilleur-per">quel est le meilleur PER</Link>.
          </p>

          <h2 id="frais">Quels frais comparer dans un PER individuel ?</h2>
          <Reponse>
            Quatre postes comptent : les frais sur versement, les frais de gestion annuels du contrat, les frais propres aux supports ou aux fonds, et les frais d'arbitrage ou de mandat selon le mode de gestion. Ils sont décrits dans la notice et le document d'informations clés, et leur effet se cumule d'année en année.
          </Reponse>
          <Tableau
            legende="Ordres de grandeur des frais de gestion annuels du contrat, hors frais des supports (FRAIS_TYPES, hypothèses du site)"
            colonnes={["Type de contrat", "Frais de gestion annuels", `Coût annuel sur ${euros(C.encoursExemple)} d'encours`]}
            lignes={[
              ["Contrat bancaire traditionnel", `${fg.min} % à ${fg.max} %`, `${euros(coutAnnuel(fg.min))} à ${euros(coutAnnuel(fg.max))}`],
              ["Contrat en ligne", `${fgInternet.min} % à ${fgInternet.max} %`, `${euros(coutAnnuel(fgInternet.min))} à ${euros(coutAnnuel(fgInternet.max))}`],
            ]}
          />
          <p>
            Ces fourchettes sont des estimations (ordres de grandeur relevés sur des grilles publiques en 2026) : chaque contrat a ses conditions, et seules la notice et le document d'informations clés du contrat font foi. Le surcoût d'un mandat de gestion pilotée est de {FRAIS_TYPES.gestionPiloteeSurcout.min} % à {FRAIS_TYPES.gestionPiloteeSurcout.max} % par an dans les offres observées, auquel s'ajoutent les frais des fonds sous-jacents. Un écart annuel de quelques dixièmes de point, répété sur la durée de détention, peut peser sensiblement sur le capital final.
          </p>

          <h2 id="deblocage">Dans quels cas débloquer son PER avant la retraite ?</h2>
          <Reponse>
            Cinq situations ouvrent un déblocage : décès du conjoint ou du partenaire de Pacs, invalidité, surendettement, expiration des droits à l'assurance chômage et cessation d'activité non salariée après liquidation judiciaire. L'achat de la résidence principale permet aussi de sortir les droits issus de versements volontaires, sous conditions.
          </Reponse>
          <p>
            Le déblocage se fait en capital. Le traitement fiscal dépend de l'origine des sommes (versements déduits ou non, gains) : le rachat pour l'achat de la résidence principale suit des règles distinctes de celles des cinq autres cas. Un justificatif est demandé par le gestionnaire. Pour l'achat de la résidence principale, les conditions précises (nature des droits concernés, justificatifs) sont à vérifier dans la fiche Service-public F34982 avant toute demande. En dehors de ces cas, les sommes restent bloquées jusqu'à la retraite : c'est la contrepartie de l'avantage fiscal.
          </p>

          <h2 id="sortie">Sortie en capital ou en rente : que prévoit le PER ?</h2>
          <Reponse>
            À la retraite, les droits issus de versements volontaires peuvent être récupérés en capital, en une fois ou de façon fractionnée, en rente viagère ou en combinant les deux. Une partie des sommes issues de certains versements obligatoires d'entreprise doit en revanche sortir en rente. La fiscalité varie selon le choix et selon la déduction faite à l'entrée.
          </Reponse>
          <p>
            Le capital sur versements déduits est imposé au barème de l'impôt sur le revenu, et les gains au prélèvement forfaitaire ({FISCALITE.pfuIR.toLocaleString("fr-FR")} % d'impôt, auxquels s'ajoutent les prélèvements sociaux, de {FISCALITE.prelevementsSociaux.per.toLocaleString("fr-FR")} % selon la loi de financement de la sécurité sociale pour 2026, taux à reconfirmer sur service-public.gouv.fr) ; si les versements n'ont pas été déduits, seuls les gains sont imposés. La rente issue de versements déduits est en principe imposée comme une pension ; celle issue de versements non déduits suit le régime des rentes viagères à titre onéreux, avec une fraction imposable selon l'âge au premier versement (à confirmer sur la fiche officielle avant tout choix). Le détail est dans <Link to="/guide/fiscalite-sortie-per">fiscalité de sortie du PER</Link>. Pour situer cette épargne parmi les revenus de la retraite d'un cadre, voir <LienSal slug="cadres-retraite-agirc-arrco-epargne" />.
          </p>

          <p>
            En cas de décès du titulaire avant la sortie, le sort des sommes dépend de la forme du plan : un PER assurantiel transmet l'épargne aux bénéficiaires désignés dans la clause du contrat, avec un régime fiscal propre aux contrats d'assurance ; un PER en compte-titres entre dans la succession. Les règles applicables sont à lire dans la notice du contrat et sur service-public.gouv.fr.
          </p>

          <h2 id="transfert">Peut-on transférer son PER individuel ?</h2>
          <Reponse>
            Oui, vers un autre PER individuel ou un PER d'entreprise, sans perdre les avantages du plan. Les frais de transfert sont plafonnés à {V3_PER_TRANSFERT.fraisMaxPctAvantAnnees} % des droits avant {V3_PER_TRANSFERT.anneesFraisNuls} ans de détention, puis nuls. Le gestionnaire d'origine dispose d'un délai légal de {V3_PER_TRANSFERT.delaiLegalMois} mois pour effectuer le transfert.
          </Reponse>
          <p>
            Les frais de transfert et le délai indiqués sont les valeurs retenues par le site pour décembre 2026 (Code monétaire et financier, art. L. 224-6) ; la notice du contrat de départ précise les conditions applicables. Le salarié qui change d'employeur peut garder son plan individuel : il n'est pas lié au contrat de travail. Un transfert vers le plan d'entreprise peut en revanche changer les possibilités d'abondement ou de sortie : voir <LienSal slug="comparatif-per-individuel-collectif-article-83" />.
          </p>

          <h2 id="situer">PER individuel, collectif ou article 83 : comment s'y retrouver ?</h2>
          <Reponse>
            Le PER individuel est personnel et portable. Le PER collectif et le PER obligatoire (ancien article 83) sont mis en place par l'entreprise, avec abondement possible dans le collectif. Le choix dépend de la situation : tranche d'imposition, plafond disponible, offre de l'entreprise, durée avant la retraite et liquidité souhaitée.
          </Reponse>
          <p>
            Avant d'ouvrir un plan, comparer aussi les autres enveloppes de l'épargne retraite : <LienSal slug="comparatif-per-assurance-vie-immobilier-salaries" />. Pour apprécier l'opportunité d'ouvrir un PER, voir <Link to="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER</Link>. Un regard extérieur sur les contrats existants est proposé dans <LienSal slug="offre-audit-contrats-salaries" />.
          </p>

          <ARetenir
            points={[
              "Le PER individuel s'ouvre à titre personnel : portable, sans abondement de l'employeur, avec un plafond de déduction commun à tous les plans.",
              "La déduction à l'entrée est un report d'impôt : la fiscalité de sortie dépend de la tranche d'imposition à la retraite.",
              "Les sommes sont bloquées jusqu'à la retraite, hors cas de déblocage anticipé prévus par la loi.",
              "Les frais (versement, gestion, supports, mandat) pèsent sur le capital à long terme : à comparer avant d'ouvrir ou de transférer.",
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
