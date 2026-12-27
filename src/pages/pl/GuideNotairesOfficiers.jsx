import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S08 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideNotairesOfficiers.meta.js";

const fr = (n, d = 2) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

export default function GuideNotairesOfficiers() {
  const cotisationC = (C.exempleProduits * C.cprn.tauxSectionC) / 100;

  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="Le notaire cotise à la CPRN, en partie sur les produits de son office. Le commissaire de justice et le greffier relèvent de la CAVOM. Pour tous, le départ se prépare en même temps que la vente de l'office."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            la CPRN gère toute la retraite du notaire : base, complémentaire en deux sections, invalidité-décès. La CAVOM fait de même pour le commissaire de justice, le greffier de tribunal de commerce ou le commissaire-priseur, avec une complémentaire proportionnelle au revenu. La vente de l'office peut ajouter un capital, dont rien ne garantit le montant. Chiffres officiels {C.annee}.
          </EnBref>
          <Sommaire
            items={[
              ["caisse", "Quelle caisse pour un notaire, un huissier ou un greffier ?"],
              ["cprn", "Notaire : comment la CPRN calcule-t-elle vos droits ?"],
              ["cavom", "Commissaire de justice, greffier : que prélève la CAVOM ?"],
              ["depart", "À quel âge quitter son office ?"],
              ["prevoyance", "Que reçoit-on en cas d'invalidité ou de décès ?"],
              ["cession", "La vente de l'office finance-t-elle la retraite ?"],
              ["epargne", "Que mettre de côté avant la vente ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Officier ministériel">
            Professionnel libéral nommé par l'autorité publique à la tête d'un office : notaire, commissaire de justice, commissaire-priseur judiciaire, greffier de tribunal de commerce. Quand il part, il peut présenter un successeur à l'agrément de la Chancellerie.
          </Definition>

          <h2 id="caisse">Quelle caisse pour un notaire, un huissier ou un greffier ?</h2>
          <Reponse>
            Un notaire titulaire relève de la CPRN, la Caisse de prévoyance et de retraite des notaires. Les commissaires de justice, anciens huissiers, les commissaires-priseurs, les greffiers de tribunaux de commerce, les administrateurs et mandataires judiciaires relèvent de la CAVOM. Les clercs et employés de notaire, eux, sont salariés et dépendent de la CRPCEN.
          </Reponse>
          <p>
            Le notaire a donc un seul interlocuteur pour sa retraite et sa prévoyance. La CRPCEN, elle, ne concerne que les salariés des offices : si vous avez été clerc avant de vous installer, demandez-lui directement ce que ces années vous donnent, car nous ne détaillons pas ses règles. Pour situer la CPRN et la CAVOM parmi les autres caisses, voir le <LienPL slug="comparatif-caisses-retraite-liberaux">comparatif des caisses de retraite des libéraux</LienPL>.
          </p>
          <Tableau
            legende="Qui cotise où (sources : CPRN et CAVOM, 2026)"
            colonnes={["Profession", "Caisse", "Ce qu'elle gère"]}
            lignes={[
              ["Notaire titulaire", "CPRN", "Base, complémentaire (sections B et C), invalidité-décès"],
              ["Commissaire de justice, commissaire-priseur, greffier de tribunal de commerce, administrateur ou mandataire judiciaire", "CAVOM", "Recouvrement de la base (règles CNAVPL), complémentaire, invalidité-décès"],
              ["Clerc ou employé de notaire (salarié)", "CRPCEN", "Régime de salariés des études notariales"],
            ]}
          />

          <h2 id="cprn">Notaire : comment la CPRN calcule-t-elle vos droits ?</h2>
          <Reponse>
            La base dépend de votre revenu, la complémentaire de l'activité de l'office. Celle-ci comprend une section B, forfaitaire, en huit classes, et une section C, égale à {fr(C.cprn.tauxSectionC)} % de la moyenne des produits de base sur trois ans. Toutes ces cotisations sont converties en points, selon un barème fixé par la caisse.
          </Reponse>
          <ul>
            <li>
              <strong>Base :</strong> la cotisation est d'abord calculée sur les revenus de l'année N-2, puis régularisée. Elle ne dépasse pas {euros(C.cprn.baseMaxAnnuelle)} en 2026 et donne au plus {C.cprn.basePointsT1Max} points en tranche 1 et {C.cprn.basePointsT2Max} en tranche 2. Chaque point vaut {fr(C.cprn.baseValeurPoint, 4)} € de pension par an au 1er janvier {C.annee}.
            </li>
            <li>
              <strong>Complémentaire section B :</strong> {C.cprn.classesSectionB} classes selon les produits de l'office, de {C.cprn.pointsB.min} à {C.cprn.pointsB.max} points par an.
            </li>
            <li>
              <strong>Complémentaire section C :</strong> {fr(C.cprn.tauxSectionC)} % de la moyenne sur trois ans des produits de base ; pour un associé, au prorata de ses parts de bénéfices.
            </li>
          </ul>
          <p>
            Prenons un office dont les produits de base s'élèvent en moyenne à {euros(C.exempleProduits)}, chiffre choisi pour l'exemple. La cotisation de la section C serait de {euros(cotisationC)} par an. Comme elle suit une moyenne sur trois ans, une mauvaise année immobilière ne la fait baisser que progressivement.
          </p>
          <p>
            Pour en déduire une pension, il manque le prix d'achat du point, sa valeur de service et votre taux de liquidation. La CPRN publie les deux premiers chaque année dans ses documents tarifaires et sur l'espace affilié, avec les taux et plafonds de tranches de la base : ce sont ces documents qui font foi. Nous n'avons pas trouvé de donnée officielle sur la pension moyenne d'un notaire, et nous n'en avançons donc aucune.
          </p>

          <h2 id="cavom">Commissaire de justice, greffier : que prélève la CAVOM ?</h2>
          <Reponse>
            Surtout une complémentaire de {fr(C.cavom.complementaireLiberal, 1)} % du revenu, jusqu'à {C.cavom.complementairePlafondPass} PASS, convertie en points. La base suit les règles communes de la CNAVPL : {fr(C.cavom.baseT1)} % du revenu jusqu'à 1 PASS et {fr(C.cavom.baseT2)} % jusqu'à 5 PASS. Une cotisation d'invalidité-décès s'y ajoute.
          </Reponse>
          <Tableau
            legende="Cotisations CAVOM 2026 d'un professionnel libéral (source : CAVOM)"
            colonnes={["Régime", "Taux et assiette", "Précisions"]}
            lignes={[
              ["Base, tranche 1", `${fr(C.cavom.baseT1)} % de 0 à 1 PASS`, "Taux de 8,23 % avant le 2e appel de cotisations 2026"],
              ["Base, tranche 2", `${fr(C.cavom.baseT2)} % de 0 à 5 PASS`, `Au maximum ${C.cavom.plafondPointsT1} points en T1 et ${C.cavom.plafondPointsT2} points en T2`],
              ["Complémentaire", `${fr(C.cavom.complementaireLiberal, 1)} % du revenu, plafond ${C.cavom.complementairePlafondPass} PASS`, `Assiette minimale : ${C.cavom.assietteMinimalePassPct} % du PASS ; ${fr(C.cavom.complementaireSalarie, 1)} % pour la part salariée`],
              ["Valeur de service du point complémentaire", `${fr(C.cavom.valeurServicePoint, 4)} €`, "Au 1er janvier 2026, après revalorisation de 1,30 %"],
            ]}
          />
          <p>
            La complémentaire se calcule en multipliant vos points par leur valeur de service, puis par le taux de liquidation. Trois enfants ou plus donnent une majoration de 10 %. Nous avons relevé ces valeurs en décembre 2026 : 8,73 % pour la base depuis le deuxième appel de l'année, 3,3745 euros pour le point. Les tableaux récapitulatifs 2026 de la caisse permettent de les recouper. Le rôle de chaque cotisation est expliqué dans <LienPL slug="cotisations-retraite-liberaux-regimes" />.
          </p>

          <h2 id="depart">À quel âge quitter son office ?</h2>
          <Reponse>
            Pour la base, à 62 ans et 9 mois si vous êtes né en 1964, 63 ans pour 1965 (à partir d'avril), puis progressivement jusqu'à 64 ans à partir de 1969. C'est le calendrier issu de la loi de financement de la sécurité sociale pour 2026. Chaque caisse applique ensuite ses décotes à la complémentaire.
          </Reponse>
          <ul>
            <li>
              <strong>CPRN :</strong> partir en avance coûte {fr(C.cprn.decoteComplementairePct)} % de complémentaire par trimestre, dans la limite de {C.cprn.decoteComplementaireMaxPct} %. Rester rapporte {C.cprn.surcoteComplementairePct} % par trimestre d'exercice supplémentaire. La demande se fait après l'arrêt de l'activité libérale.
            </li>
            <li>
              <strong>CAVOM :</strong> la complémentaire est au taux plein à {C.cavom.ageTauxPleinComplementaire} ans. Chaque année manquante retire {C.cavom.decoteComplementairePctAn} %, définitivement, et travailler au-delà ne donne aucune surcote.
            </li>
            <li>
              <strong>Cumul emploi-retraite :</strong> à la CAVOM, même le cumul intégral ne crée aucun nouveau droit à la complémentaire. La loi de financement pour 2026 change aussi les règles pour les premières pensions de base à compter du 1er janvier 2027. Voir <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">le cumul emploi-retraite</Link>.
            </li>
          </ul>
          <p>
            On ne quitte pas un office comme on ferme un cabinet : il faut une démission, ou une cession suivie de la nomination du successeur. Le calendrier de la vente et celui de la retraite se préparent donc ensemble, avec la caisse et la Chancellerie. Certains offices ont en plus une limite d'âge d'exercice, à vérifier auprès de votre instance professionnelle ou du ministère de la Justice. Pour les notaires, nous avons repris le calendrier d'âges commun aux libéraux ; faites-le confirmer par la CPRN. Les niveaux de pension par profession sont dans <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.
          </p>
          <p>
            Si le notaire décède, la CPRN prévoit une réversion de {C.cprn.reversion.basePct} % des droits de base (dès {C.cprn.reversion.ageBase} ans), sous conditions de ressources et de durée de mariage, et de {C.cprn.reversion.complementairePct} % des droits complémentaires (dès {C.cprn.reversion.ageComplementaire} ans).
          </p>

          <h2 id="prevoyance">Que reçoit-on en cas d'invalidité ou de décès ?</h2>
          <Reponse>
            Pour {euros(C.cprn.invaliditeDeces.cotisation)} de cotisation en 2026, la CPRN verse {euros(C.cprn.invaliditeDeces.rente)} brut par an jusqu'à 62 ans en cas d'invalidité permanente et totale reconnue, et un capital-décès de {euros(C.cprn.invaliditeDeces.capitalDeces)}. À la CAVOM, le niveau de protection dépend de la classe choisie, de A à D.
          </Reponse>
          <p>
            Sans choix de votre part, la CAVOM applique la classe B. Capital décès, rentes de survie et d'orphelin et pension d'invalidité y sont exprimés en multiples de la valeur du point, et peuvent doubler, quadrupler ou sextupler d'une classe à l'autre. Vérifiez donc votre classe si vous avez un emprunt d'installation ou des enfants à charge. Les droits supposent aussi des cotisations payées régulièrement.
          </p>

          <h2 id="cession">La vente de l'office finance-t-elle la retraite ?</h2>
          <Reponse>
            En partie, et sans certitude. Le prix dépend de l'office, du marché et de l'agrément du successeur, et l'impôt sur la plus-value professionnelle en retire une part. Il reste ensuite à transformer ce capital en revenus, en le plaçant avec les risques que cela comporte. La pension, elle, est versée à vie.
          </Reponse>
          <p>
            L'argent arrive en une fois, souvent tout près du départ. Si les marchés baissent juste après, il vous reste peu de temps pour attendre : évitez de tout investir le même mois. Avant de compter sur une somme, faites chiffrer l'impôt sur la plus-value, le sort de votre compte courant d'associé et celui des murs, si vous en êtes propriétaire, ainsi que l'effet d'un remploi sur votre prévoyance.
          </p>
          <p>
            L'impôt dépend de la durée de détention, de la forme d'exercice et des exonérations éventuelles. Un expert-comptable ou un fiscaliste doit valider le calcul avant la signature. Nous expliquons les principales règles dans <LienPL slug="transmission-cabinet-patientele-retraite" />, et l'exercice en SCP, SELARL ou SELAS dans <LienPL slug="societe-exercice-selarl-sasu-retraite" />.
          </p>

          <h2 id="epargne">Que mettre de côté avant la vente ?</h2>
          <Reponse>
            De quoi vivre sans dépendre du prix de l'office. Le PER individuel réduit l'impôt dans la limite d'un plafond, mais bloque l'argent jusqu'à la retraite. L'assurance-vie reste accessible, sans déduction à l'entrée. L'immobilier peut donner des loyers. Le Madelin n'est plus souscriptible depuis le 1er octobre 2020.
          </Reponse>
          <Tableau
            legende="PER, assurance-vie et immobilier pour un titulaire d'office"
            colonnes={["Placement", "Avantage", "Contrepartie"]}
            lignes={[
              ["PER individuel", "Versements en principe déductibles du revenu, dans des plafonds ; sortie en capital ou en rente", "Argent bloqué jusqu'à la retraite, sauf cas prévus par la loi ; impôt à la sortie ; frais et risque de perte en capital sur les unités de compte"],
              ["Assurance-vie", "Argent disponible, régime fiscal et successoral propre", "Pas de déduction à l'entrée ; frais ; capital non garanti sur les unités de compte ; fiscalité des gains au rachat"],
              ["Immobilier (SCPI, LMNP…)", "Loyers possibles, sans lien avec l'activité de l'office", "Revente parfois lente, vacance, frais, impôt sur les revenus et les plus-values, risque de perte en capital"],
            ]}
          />
          <p>
            Si vos murs professionnels pèsent déjà lourd dans votre patrimoine, ajouter des SCPI ou une location meublée renforce votre dépendance à l'immobilier, le secteur qui fait aussi vivre beaucoup d'offices notariaux. Voir <LienPL slug="assurance-vie-scpi-lmnp-liberaux" /> et <LienPL slug="per-madelin-liberaux" />. Le <Link to="/simulateur-retraite">simulateur retraite</Link> donne un premier calcul sans tenir compte de la vente, et le <Link to="/bilan-retraite">bilan retraite</Link> reprend l'ensemble avec un conseiller.
          </p>

          <ARetenir
            titre="Avant de fixer une date de départ"
            points={[
              "Demandez à votre caisse, CPRN ou CAVOM, vos points et la décote qui s'appliquerait à cette date.",
              "Comptez le temps de trouver un successeur et de le faire agréer.",
              "Calculez votre budget de retraité sans le prix de l'office, puis avec une estimation basse, impôt déduit.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "CPRN — Mes cotisations", url: "https://cprn.fr/je-suis-affilie/je-suis-actif/mes-cotisations/" },
              { label: "CPRN — L'âge de départ à la retraite", url: "https://cprn.fr/je-suis-affilie/je-suis-actif/preparer-sa-retraite-en-toute-serenite/lage-de-depart-a-la-retraite/" },
              { label: "CPRN — Tout savoir sur ma prévoyance", url: "https://cprn.fr/ma-prevoyance/tout-savoir-sur-ma-prevoyance/" },
              { label: "CPRN — Tout savoir sur la réversion", url: "https://cprn.fr/je-suis-beneficiaire/tout-savoir-sur-la-reversion" },
              { label: "CAVOM — Quand devez-vous être affilié ?", url: "https://www.cavom.net/votre-affiliation/quand-devez-vous-etre-affilie-a-la-cavom/" },
              { label: "CAVOM — Vos cotisations (professionnel libéral)", url: "https://www.cavom.net/vos-cotisations/vous-etes-professionnel-liberal/" },
              { label: "CAVOM — Votre retraite", url: "https://www.cavom.net/vos-droits/votre-retraite/" },
              { label: "CAVOM — La prévoyance", url: "https://www.cavom.net/vos-droits/la-prevoyance/" },
              { label: "CAVOM — Le cumul emploi-retraite", url: "https://www.cavom.net/vos-droits/le-cumul-emploi-retraite/" },
              { label: "COR — Fiche CRPCEN", url: "https://cor-retraites.fr/sites/default/files/2024-07/Fiche_CRPCEN_vf.pdf" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "pension-moyenne-taux-remplacement-liberaux",
              "transmission-cabinet-patientele-retraite",
              "societe-exercice-selarl-sasu-retraite",
              "per-madelin-liberaux",
              "comparatif-caisses-retraite-liberaux",
              "assurance-vie-scpi-lmnp-liberaux",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension"],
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
