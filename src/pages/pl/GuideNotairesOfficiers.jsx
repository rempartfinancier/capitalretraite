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
        sub="Deux caisses distinctes selon l'office : la CPRN pour les notaires, la CAVOM pour les commissaires de justice, greffiers et autres officiers ministériels. Ce qu'elles couvrent, et ce que la cession de l'office change."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un notaire cotise à la CPRN (base, complémentaire en deux sections, invalidité-décès) ; un commissaire de justice, un greffier de tribunal de commerce ou un commissaire-priseur cotise à la CAVOM (base aux règles de la CNAVPL, complémentaire en points, invalidité-décès). Dans les deux cas, le prix de cession de l'office est un capital éventuel et non une pension : il n'est ni garanti ni acquis. Chiffres officiels {C.annee}.
          </EnBref>
          <Sommaire
            items={[
              ["caisse", "Quelle caisse pour un notaire, un huissier ou un greffier ?"],
              ["cprn", "Comment fonctionne la retraite d'un notaire à la CPRN ?"],
              ["cavom", "Comment fonctionne la retraite d'un officier ministériel à la CAVOM ?"],
              ["depart", "À quel âge et dans quelles conditions partir ?"],
              ["prevoyance", "Que couvre l'invalidité-décès ?"],
              ["cession", "La vente de l'office finance-t-elle la retraite ?"],
              ["epargne", "Quelles pistes d'épargne étudier en complément ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Officier ministériel">
            Titulaire d'un office dont la charge est conférée par l'autorité publique (notaire, commissaire de justice, commissaire-priseur judiciaire, greffier de tribunal de commerce), qui exerce à titre libéral et peut présenter un successeur à l'agrément de la Chancellerie.
          </Definition>

          <h2 id="caisse">Quelle caisse pour un notaire, un huissier ou un greffier ?</h2>
          <Reponse>
            Un notaire titulaire relève de la CPRN, la Caisse de prévoyance et de retraite des notaires. Les commissaires de justice, anciens huissiers, les commissaires-priseurs, les greffiers de tribunaux de commerce, les administrateurs et mandataires judiciaires relèvent de la CAVOM. Les clercs et employés de notaire, eux, sont salariés et dépendent de la CRPCEN.
          </Reponse>
          <p>
            Contrairement à la plupart des libéraux, un notaire n'a pas à jongler entre plusieurs caisses : la CPRN gère les trois étages. Pour situer ces régimes parmi les autres caisses, voir le <LienPL slug="comparatif-caisses-retraite-liberaux" />. La CRPCEN est un régime de salariés (clercs et employés des offices) : elle ne concerne pas le titulaire de l'office, et ses règles, qui ne sont pas détaillées ici, se consultent auprès de la caisse elle-même.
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

          <h2 id="cprn">Comment fonctionne la retraite d'un notaire à la CPRN ?</h2>
          <Reponse>
            La CPRN calcule la retraite de base en points, avec deux tranches de revenus, et la complémentaire en deux sections. La section B est forfaitaire, en huit classes. La section C est proportionnelle : {fr(C.cprn.tauxSectionC)} % de la moyenne des produits de base de l'office sur trois ans, convertie en points selon un barème fixé par la caisse.
          </Reponse>
          <ul>
            <li>
              <strong>Base :</strong> cotisation provisionnelle calculée sur les revenus de l'année N-2, régularisée ensuite ; au maximum {C.cprn.basePointsT1Max} points en tranche 1 et {C.cprn.basePointsT2Max} points en tranche 2 ; point valorisé {fr(C.cprn.baseValeurPoint, 4)} € par an au 1er janvier {C.annee}. La cotisation maximale 2026 est de {euros(C.cprn.baseMaxAnnuelle)}.
            </li>
            <li>
              <strong>Complémentaire section B :</strong> {C.cprn.classesSectionB} classes selon les produits de l'office, de {C.cprn.pointsB.min} à {C.cprn.pointsB.max} points par an.
            </li>
            <li>
              <strong>Complémentaire section C :</strong> {fr(C.cprn.tauxSectionC)} % de la moyenne sur trois ans des produits de base ; pour un associé, au prorata de ses parts de bénéfices.
            </li>
          </ul>
          <p>
            Exemple purement illustratif, hypothèse affichée : pour des produits de base moyens de {euros(C.exempleProduits)}, la cotisation de la section C serait de {euros(cotisationC)} par an. Ce chiffre ne dit rien du montant de la pension, qui dépend du prix d'acquisition et de la valeur de service du point publiés chaque année par la CPRN, et du taux de liquidation. Les taux et plafonds de tranches de la base, comme les valeurs d'achat et de service des points des sections B et C, ne sont pas reproduits ici : ils se lisent dans les documents tarifaires annuels et sur l'espace affilié de la CPRN, qui font foi. Aucune pension moyenne de notaire n'est avancée ici, faute de donnée officielle consultée.
          </p>

          <h2 id="cavom">Comment fonctionne la retraite d'un officier ministériel à la CAVOM ?</h2>
          <Reponse>
            À la CAVOM, la retraite de base suit les règles de la CNAVPL : {fr(C.cavom.baseT1)} % du revenu jusqu'à 1 PASS et {fr(C.cavom.baseT2)} % jusqu'à 5 PASS. La complémentaire est proportionnelle : {fr(C.cavom.complementaireLiberal, 1)} % du revenu dans la limite de {C.cavom.complementairePlafondPass} PASS, transformés en points. La caisse gère aussi l'invalidité-décès.
          </Reponse>
          <Tableau
            legende="Cotisations CAVOM 2026 d'un professionnel libéral (source : CAVOM)"
            colonnes={["Régime", "Taux et assiette", "Précisions"]}
            lignes={[
              ["Base — tranche 1", `${fr(C.cavom.baseT1)} % de 0 à 1 PASS`, "Taux de 8,23 % avant le 2e appel de cotisations 2026"],
              ["Base — tranche 2", `${fr(C.cavom.baseT2)} % de 0 à 5 PASS`, `Au maximum ${C.cavom.plafondPointsT1} points en T1 et ${C.cavom.plafondPointsT2} points en T2`],
              ["Complémentaire", `${fr(C.cavom.complementaireLiberal, 1)} % du revenu, plafond ${C.cavom.complementairePlafondPass} PASS`, `Assiette minimale : ${C.cavom.assietteMinimalePassPct} % du PASS ; ${fr(C.cavom.complementaireSalarie, 1)} % pour la part salariée`],
              ["Valeur de service du point complémentaire", `${fr(C.cavom.valeurServicePoint, 4)} €`, "Au 1er janvier 2026, après revalorisation de 1,30 %"],
            ]}
          />
          <p>
            La pension complémentaire est égale au nombre de points multiplié par la valeur de service du point, puis par un taux de liquidation ; une majoration de 10 % s'applique à partir de trois enfants. Les valeurs de la CAVOM (taux de base de 8,73 % à compter du deuxième appel 2026, valeur de service de 3,3745 euros) sont celles relevées en décembre 2026 ; elles sont susceptibles d'être revalorisées et se confirment dans les tableaux récapitulatifs 2026 publiés par la caisse. Pour le panorama général des étages (base, complémentaire, prévoyance), voir <LienPL slug="cotisations-retraite-liberaux-regimes" />.
          </p>

          <h2 id="depart">À quel âge et dans quelles conditions partir ?</h2>
          <Reponse>
            L'âge d'ouverture des droits dépend de l'année de naissance. Selon le calendrier en vigueur après la loi de financement de la sécurité sociale pour 2026, il est de 62 ans et 9 mois pour la génération 1964, 63 ans pour 1965 (à partir d'avril), puis monte jusqu'à 64 ans à partir de 1969. Chaque caisse applique ensuite ses propres décotes.
          </Reponse>
          <ul>
            <li>
              <strong>CPRN :</strong> décote de {fr(C.cprn.decoteComplementairePct)} % par trimestre d'anticipation sur la complémentaire, plafonnée à {C.cprn.decoteComplementaireMaxPct} % ; surcote de {C.cprn.surcoteComplementairePct} % par trimestre d'exercice supplémentaire. La demande suit la cessation de l'activité libérale.
            </li>
            <li>
              <strong>CAVOM :</strong> complémentaire au taux plein à {C.cavom.ageTauxPleinComplementaire} ans, décote définitive de {C.cavom.decoteComplementairePctAn} % par année manquante, sans surcote.
            </li>
            <li>
              <strong>Cumul emploi-retraite :</strong> à la CAVOM, le cumul intégral ne crée aucun nouveau droit en complémentaire ; la loi de financement pour 2026 réforme le cumul pour les premières pensions de base à compter du 1er janvier 2027. Voir aussi <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">le cumul emploi-retraite</Link> et <LienPL slug="pension-moyenne-taux-remplacement-liberaux" /> pour les ordres de grandeur de pension.
            </li>
          </ul>
          <p>
            Pour la CPRN, les âges de la base reprennent le calendrier commun des régimes de libéraux et doivent être confirmés auprès de la caisse. La cessation d'un office suppose en pratique une démission ou une cession soumise à nomination du successeur : l'âge de départ à la retraite et la date de vente doivent donc être pensés ensemble, avec la caisse et la chancellerie. Des règles de limite d'âge d'exercice existent pour certains offices : leur âge et leurs modalités se vérifient auprès de l'instance professionnelle ou du ministère de la Justice, et non dans ce guide. En cas de décès du titulaire, la CPRN prévoit une réversion de {C.cprn.reversion.basePct} % des droits de base (dès {C.cprn.reversion.ageBase} ans) et de {C.cprn.reversion.complementairePct} % des droits complémentaires (dès {C.cprn.reversion.ageComplementaire} ans), sous conditions de ressources et de durée de mariage pour la base.
          </p>

          <h2 id="prevoyance">Que couvre l'invalidité-décès ?</h2>
          <Reponse>
            La CPRN prélève une cotisation forfaitaire d'invalidité-décès de {euros(C.cprn.invaliditeDeces.cotisation)} en 2026 : en cas d'invalidité permanente et totale reconnue, elle verse une rente de {euros(C.cprn.invaliditeDeces.rente)} brut par an jusqu'à 62 ans, et un capital-décès de {euros(C.cprn.invaliditeDeces.capitalDeces)}. La CAVOM propose quatre classes de garanties, de A à D.
          </Reponse>
          <p>
            À la CAVOM, les prestations (capital décès, rentes de survie et d'orphelin, pension d'invalidité) sont exprimées en multiples de la valeur de service du point et doublent, quadruplent ou sextuplent selon la classe choisie, la classe B étant appliquée d'office à défaut de choix. Les droits dépendent aussi de la régularité du paiement des cotisations.
          </p>

          <h2 id="cession">La vente de l'office finance-t-elle la retraite ?</h2>
          <Reponse>
            La cession de l'office peut procurer un capital au moment du départ, mais rien ne le garantit : son montant dépend de l'office, du marché, de l'agrément du successeur et de la fiscalité des plus-values professionnelles. Ce capital ne remplace pas une pension : il doit être placé, avec ses risques, et ses effets chiffrés relèvent d'un avis fiscal.
          </Reponse>
          <p>
            Le produit de cession arrive en une fois, souvent proche de la date de départ, ce qui concentre le risque de calendrier et de réinvestissement. Avant de compter dessus, il convient d'examiner l'impôt dû sur la plus-value, le sort du compte courant d'associé et des murs éventuels, et l'effet d'un remploi sur la prévoyance. La fiscalité de la plus-value de cession d'un office dépend du régime applicable (durée de détention, forme d'exercice, éventuelles exonérations) ; elle est volontairement décrite ici de façon générique et se valide avec un expert-comptable ou un fiscaliste avant toute décision. Le détail de la transmission est traité dans <LienPL slug="transmission-cabinet-patientele-retraite" />, et l'exercice en société (SCP, SELARL, SELAS) dans <LienPL slug="societe-exercice-selarl-sasu-retraite" />.
          </p>

          <h2 id="epargne">Quelles pistes d'épargne étudier en complément ?</h2>
          <Reponse>
            Selon la situation, un titulaire d'office peut étudier le PER individuel, déductible dans des plafonds mais bloqué jusqu'à la retraite, l'assurance-vie, plus souple mais sans déduction à l'entrée, ou une épargne immobilière. Chaque piste a ses frais, son risque de perte en capital et sa fiscalité de sortie. Le Madelin n'est plus souscriptible depuis le 1er octobre 2020.
          </Reponse>
          <Tableau
            legende="Panorama général des pistes (informatif, hors recommandation)"
            colonnes={["Piste", "Ce qu'elle permet", "Contreparties à examiner"]}
            lignes={[
              ["PER individuel", "Versements en principe déductibles du revenu imposable dans des plafonds ; sortie en capital ou en rente à la retraite", "Épargne bloquée jusqu'à la retraite sauf cas de déblocage prévus par la loi ; imposition à la sortie ; frais et risque de perte en capital sur les unités de compte"],
              ["Assurance-vie", "Enveloppe souple, disponible, avec un cadre fiscal et successoral spécifique", "Pas de déduction à l'entrée ; frais ; capital non garanti sur les unités de compte ; fiscalité des gains au rachat"],
              ["Immobilier (SCPI, LMNP…)", "Diversification patrimoniale, revenus potentiels", "Illiquidité, vacance, frais, fiscalité des revenus et plus-values, risque de perte en capital"],
            ]}
          />
          <p>
            Pour approfondir : <LienPL slug="per-madelin-liberaux" /> et <LienPL slug="assurance-vie-scpi-lmnp-liberaux" />. Une simulation indicative est possible avec le <Link to="/simulateur-retraite">simulateur retraite</Link>, et un <Link to="/bilan-retraite">bilan retraite</Link> permet de situer l'ensemble.
          </p>

          <ARetenir
            points={[
              "Notaire : CPRN (base, complémentaire B et C, invalidité-décès). Officier ministériel : CAVOM (base aux règles CNAVPL, complémentaire en points).",
              "Le prix de cession de l'office est un capital éventuel, non garanti et fiscalisé : il ne remplace pas une pension.",
              "Les barèmes changent chaque année : vérifier les montants et valeurs de point auprès de la caisse avant toute décision.",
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
