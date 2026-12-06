import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S10 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideDentistesSagesFemmes.meta.js";

const pc = (n) => `${String(n).replace(".", ",")} %`;
const nb = (n) => n.toLocaleString("fr-FR");

export default function GuideDentistesSagesFemmes() {
  const { base: b, complementaire: rc, pcv, invaliditeDeces: id, indemnitesJournalieres: ij, affilies: af, reversion: rev, cumul, debut } = C;

  return (
    <>
      <EnTetePL
        h1={meta.h1}
        sub="Régime de base, complémentaire et prestations complémentaires de vieillesse : comment la CARCDSF construit votre retraite, ce qu'elle coûte en 2026 et ce qu'il reste à organiser autour."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            La retraite d'un chirurgien-dentiste ou d'une sage-femme libérale repose sur la CARCDSF : un régime de base en points, un régime complémentaire en points, des prestations complémentaires de vieillesse (PCV) en partie financées par l'Assurance maladie pour les conventionnés, et un régime invalidité-décès. Au {af.date}, la caisse comptait environ {nb(af.cdActifs)} chirurgiens-dentistes et {nb(af.sfActives)} sages-femmes cotisants. Le niveau de pension dépend de la carrière ; il ne remplace pas à lui seul le revenu d'activité.
          </EnBref>
          <Sommaire
            items={[
              ["fonctionnement", "Comment fonctionne la retraite d'un chirurgien-dentiste ou d'une sage-femme ?"],
              ["cotisations", "Combien cotise-t-on à la CARCDSF en 2026 ?"],
              ["calcul", "Comment la CARCDSF calcule-t-elle la pension ?"],
              ["age", "À quel âge partir et avec quelle réversion ?"],
              ["cumul", "Peut-on cumuler retraite et activité ?"],
              ["cabinet", "La cession du cabinet peut-elle financer la retraite ?"],
              ["epargne", "Quelles pistes d'épargne pour compléter la CARCDSF ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="CARCDSF">
            Caisse autonome de retraite des chirurgiens-dentistes et des sages-femmes, section professionnelle de la CNAVPL qui gère la retraite de base, la retraite complémentaire, les prestations complémentaires de vieillesse et l'invalidité-décès de ces deux professions libérales.
          </Definition>

          <h2 id="fonctionnement">Comment fonctionne la retraite d'un chirurgien-dentiste ou d'une sage-femme ?</h2>
          <Reponse>
            Les chirurgiens-dentistes et les sages-femmes libéraux cotisent obligatoirement à la CARCDSF, qui gère quatre étages : un régime de base en points, un régime complémentaire en points, des prestations complémentaires de vieillesse (PCV) et un régime invalidité-décès. Pour les praticiens conventionnés, l'Assurance maladie finance une partie des PCV.
          </Reponse>
          <p>
            Les deux professions partagent les mêmes barèmes de base et de complémentaire, mais pas ceux des PCV ni de l'invalidité-décès. Ces régimes sont alimentés par les cotisations assises sur le revenu d'activité non salarié. Pour situer cette caisse parmi les autres, voir <LienPL slug="comparatif-caisses-retraite-liberaux" />, et pour une profession voisine du secteur santé, <LienPL slug="medecins-retraite-carmf" />.
          </p>

          <h2 id="cotisations">Combien cotise-t-on à la CARCDSF en 2026 ?</h2>
          <Reponse>
            En 2026, le régime de base appelle {pc(b.tauxT1)} du revenu jusqu'à {euros(C.pass)}, puis {pc(b.tauxT2)} jusqu'à cinq fois ce plafond. Le complémentaire comprend un forfait de {euros(rc.forfait)} et {pc(rc.taux)} des revenus 2025 sur une tranche définie. Les PCV et l'invalidité-décès varient selon la profession.
          </Reponse>
          <Tableau
            legende="Cotisations CARCDSF 2026 (source : CARCDSF)"
            colonnes={["Régime", "Chirurgien-dentiste", "Sage-femme"]}
            lignes={[
              ["Retraite de base", `${pc(b.tauxT1)} jusqu'à ${euros(C.pass)}, puis ${pc(b.tauxT2)} jusqu'à ${b.plafondT2Pass} plafonds (minimum ${euros(b.cotisationMin)})`, "Idem"],
              ["Retraite complémentaire", `Forfait ${euros(rc.forfait)} + ${pc(rc.taux)} des revenus 2025 entre 0,65 et 5 plafonds`, "Idem"],
              ["PCV, part du praticien", `Forfait ${euros(pcv.forfaitCdCharge)} + ${pc(pcv.tauxCd)} des revenus 2025 ; Assurance maladie : ${euros(pcv.forfaitCdAssMaladie)} de forfait et une part équivalente proportionnelle`, `${euros(pcv.sfCharge)} (sur ${euros(pcv.sfTotal)}, dont ${euros(pcv.sfAssMaladie)} pris en charge par l'Assurance maladie)`],
              ["Invalidité-décès", `${euros(id.cd)} (dont ${euros(id.cdInvalidite)} invalidité-décès et ${euros(id.cdIj)} indemnités journalières)`, euros(id.sf)],
            ]}
          />
          <p>
            Les montants de cette page sont ceux relevés sur le site de la CARCDSF en décembre 2026 ; certains tableaux de la caisse contiennent des coquilles ou des valeurs différentes d'un document à l'autre, et les montants critiques se recoupent avec l'appel de cotisations officiel avant tout calcul. Les PCV ne sont pas dues en dessous d'un revenu de {euros(pcv.dispenseCd)} (revenus 2025) pour les chirurgiens-dentistes et de {euros(pcv.dispenseSf)} (revenus 2024) pour les sages-femmes. En début d'activité, la cotisation de base de la première année est de {euros(debut.rblAn1)}, et le forfait complémentaire s'applique pendant deux ans. Les indemnités journalières d'invalidité temporaire, versées à partir du 91e jour d'arrêt, sont de {euros(ij.cd)} par jour pour les chirurgiens-dentistes et de {euros(ij.sf)} pour les sages-femmes en 2026.
          </p>
          <p>
            Les cotisations obligatoires sont déductibles du bénéfice imposable (article 154 bis du CGI) : voir <LienPL slug="deduction-fiscale-retraite-liberaux" /> et <LienPL slug="cotisations-retraite-liberaux-regimes" /> pour la logique commune aux caisses.
          </p>

          <h2 id="calcul">Comment la CARCDSF calcule-t-elle la pension ?</h2>
          <Reponse>
            Chaque régime fonctionne en points : la cotisation de l'année convertie en points est cumulée, puis multipliée à la liquidation par la valeur du point. En 2026, le point de base vaut {String(b.valeurPoint).replace(".", ",")} euro et celui du complémentaire {String(rc.valeurPoint).replace(".", ",")} euros. Les PCV ont des valeurs de point variables selon la date d'acquisition.
          </Reponse>
          <p>
            Au-delà du taux plein, la CARCDSF applique une surcote de {C.surcoteRcParTrimestrePct} % par trimestre après {C.ageSurcoteRc} ans pour le complémentaire (limitée à {C.surcoteRcMaxPct} %), et une minoration de {pc(C.minorationRcParTrimestrePct)} par trimestre manquant en cas de départ anticipé. Les points du complémentaire et des PCV sont majorés de {C.majoration3EnfantsPct} % à partir de trois enfants ; pour les PCV, la caisse limite cette majoration aux chirurgiens-dentistes. Les valeurs de point des PCV, qui varient selon la date d'acquisition et la profession, ne sont pas reprises ici : elles se lisent dans les tableaux de la caisse. La CARCDSF ne publie pas, dans les pages consultées, de pension moyenne exploitable ici ; ni le détail de la rente d'invalidité, du coût d'un rachat, de la retraite progressive ou des capitaux décès. Pour situer la pension par rapport au dernier revenu, voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.
          </p>

          <h2 id="age">À quel âge partir et avec quelle réversion ?</h2>
          <Reponse>
            L'âge d'ouverture des droits dépend de la génération : un départ anticipé est possible dès 60 ans pour le complémentaire, avec une minoration de 1,25 % par trimestre manquant, et une carrière longue peut avancer le départ dans la base. Au décès, le conjoint peut recevoir 54 % de la base et 60 % du complémentaire et des PCV.
          </Reponse>
          <p>
            La réversion de la base se demande dès {rev.baseAge} ans sous conditions de ressources ; celle du complémentaire et des PCV, à partir de {rev.complementaireAge} ans, sans condition de ressources. L'âge légal exact et l'âge du taux plein général dépendent de la génération et ne sont pas détaillés ici : la caisse les indique à chaque affilié. Une durée de mariage minimale de deux ans est exigée, et le remariage met fin au droit. Il est aussi possible de racheter jusqu'à {C.rachatMaxTrimestres} trimestres entre {C.rachatAgeMin} et {C.rachatAgeMax} ans ; ce rachat est déductible. La caisse fixe le coût au cas par cas : voir <LienPL slug="rachat-trimestres-points-liberaux" /> pour les principes généraux.
          </p>

          <h2 id="cumul">Peut-on cumuler retraite et activité ?</h2>
          <Reponse>
            Oui. Pour une pension liquidée avant le 1er janvier 2027, le cumul est intégral si toutes les retraites sont liquidées et la base au taux plein, sinon plafonné à {euros(cumul.plafondPartiel2026)} de revenus en 2026. Pour les pensions prenant effet ensuite, le cumul intégral n'est ouvert qu'à partir de {cumul.apres2027AgeIntegral} ans, avec un plafond avant.
          </Reponse>
          <p>
            Selon la CARCDSF, pour les pensions prenant effet à compter du 1er janvier 2027, le plafond avant {cumul.apres2027AgeIntegral} ans est de {euros(cumul.apres2027Plafond)}, avec une réduction de {cumul.apres2027Reduction} % du dépassement. Au {af.date}, la caisse recensait {nb(af.sfCumul)} sages-femmes retraitées en cumul emploi-retraite sur {nb(af.sfRetraitees)}. Ces règles 2027, issues de la page cumul de la caisse (LFSS 2026), sont à confirmer auprès d'elle avant de liquider : voir <LienPL slug="cumul-emploi-retraite-liberal" /> et notre <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">guide du cumul emploi-retraite</Link>.
          </p>

          <h2 id="cabinet">La cession du cabinet peut-elle financer la retraite ?</h2>
          <Reponse>
            Elle peut en constituer une part, mais rien ne l'assure : le prix dépend du cabinet, de la patientèle et du marché, et la plus-value est imposable sauf exonération. Le produit s'ajoute à la pension sans la remplacer ; le calendrier de cession et de départ compte, et il se prépare avec l'expert-comptable.
          </Reponse>
          <p>
            La CARCDSF ne traite pas la cession de cabinet et ne chiffre pas ses conséquences sur les droits ; aucune exonération de plus-value n'est donc chiffrée ici, et l'expert-comptable est l'interlocuteur pour la vérifier ; les conditions d'exonération de plus-value se vérifient auprès du conseil habituel avant toute décision. Pour les enjeux de prix, de patientèle et de fiscalité, voir <LienPL slug="transmission-cabinet-patientele-retraite" />.
          </p>

          <h2 id="epargne">Quelles pistes d'épargne pour compléter la CARCDSF ?</h2>
          <Reponse>
            Selon la situation, un praticien peut compléter la CARCDSF par un plan d'épargne retraite, une assurance-vie, un compte-titres ou de l'immobilier locatif. Chaque solution a ses contreparties : blocage ou fiscalité de sortie, frais, risque de perte en capital. Le choix dépend de l'horizon, de la tranche d'imposition et du patrimoine existant.
          </Reponse>
          <Tableau
            legende="Pistes d'épargne complémentaire (présentation générale, non personnalisée)"
            colonnes={["Piste", "Atout", "Contrepartie"]}
            lignes={[
              ["PER individuel", "Versements déductibles dans les limites de la déduction", "Capital bloqué jusqu'à la retraite sauf cas de déblocage ; fiscalité à la sortie"],
              ["Assurance-vie", "Disponibilité, fiscalité allégée après 8 ans, transmission", "Frais, risque de perte en capital sur les supports en unités de compte"],
              ["Compte-titres, PEA", "Souplesse, univers d'investissement large", "Risque de perte en capital, fiscalité des gains"],
              ["Immobilier locatif, SCPI", "Revenus complémentaires potentiels", "Illiquidité, vacance, frais, fiscalité des revenus fonciers"],
            ]}
          />
          <p>
            Le Madelin n'est plus souscriptible depuis le 1er octobre 2020 ; les contrats existants se poursuivent. Pour choisir entre enveloppes, voir <LienPL slug="per-madelin-liberaux" />. Les performances passées ne préjugent pas des performances futures.
          </p>

          <ARetenir
            points={[
              "La CARCDSF combine un régime de base et un complémentaire en points, des PCV partiellement financées par l'Assurance maladie, et l'invalidité-décès.",
              "Les cotisations de base et de complémentaire sont communes aux deux professions ; les PCV et l'invalidité-décès diffèrent.",
              "Le cumul emploi-retraite change pour les pensions prenant effet à compter de 2027 : à vérifier auprès de la caisse avant de liquider.",
              "Cession du cabinet et épargne complémentaire se préparent ensemble, avec l'expert-comptable.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "CARCDSF — Montant des cotisations", url: "https://www.carcdsf.fr/cotisations-du-praticien/montant-des-cotisations" },
              { label: "CARCDSF — Quels régimes composent ma retraite ?", url: "https://www.carcdsf.fr/retraite/quels-regimes-composent-ma-retraite" },
              { label: "CARCDSF — Cumul emploi-retraite", url: "https://www.carcdsf.fr/retraite/cumul-emploi-retraite" },
              { label: "CARCDSF — Rachats", url: "https://www.carcdsf.fr/cotisations-du-praticien/rachats" },
              { label: "CARCDSF — Réversion", url: "https://www.carcdsf.fr/table/reversion/" },
              { label: "CARCDSF — Indemnités journalières", url: "https://www.carcdsf.fr/prevoyance/indemnites-journalieres" },
              { label: "CARCDSF — Chiffres clés", url: "https://www.carcdsf.fr/qui-sommes-nous-/chiffres-cles" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "pension-moyenne-taux-remplacement-liberaux",
              "per-madelin-liberaux",
              "transmission-cabinet-patientele-retraite",
              "cumul-emploi-retraite-liberal",
              "comparatif-caisses-retraite-liberaux",
              "medecins-retraite-carmf",
              "deduction-fiscale-retraite-liberaux",
              "cotisations-retraite-liberaux-regimes",
              "rachat-trimestres-points-liberaux",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/cumul-emploi-retraite-comment-ca-marche", "Le cumul emploi-retraite"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de chirurgien-dentiste ou de sage-femme." />
    </>
  );
}
