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
        sub="Une seule caisse pour deux métiers aux revenus très différents. Ce que vous cotisez en 2026, ce que paie l'Assurance maladie si vous êtes conventionné, et ce que la vente du cabinet peut apporter."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Chirurgiens-dentistes et sages-femmes libéraux cotisent à la même caisse, la CARCDSF, qui comptait environ {nb(af.cdActifs)} dentistes et {nb(af.sfActives)} sages-femmes cotisants au {af.date}. La base et le complémentaire suivent le même barème pour tous. Les prestations complémentaires de vieillesse (PCV) et l'invalidité-décès, elles, sont propres à chaque métier. L'ensemble ne remplace pas à lui seul le revenu d'activité : il faut prévoir un complément.
          </EnBref>
          <Sommaire
            items={[
              ["fonctionnement", "Une caisse, deux métiers : les quatre régimes"],
              ["cotisations", "Les cotisations 2026, dentiste et sage-femme"],
              ["calcul", "Des points à la pension"],
              ["age", "Âge de départ, réversion et rachat"],
              ["cumul", "Le cumul emploi-retraite, avant et après 2027"],
              ["cabinet", "Peut-on compter sur la vente du cabinet ?"],
              ["epargne", "Comment compléter la CARCDSF ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="PCV">
  prestations complémentaires de vieillesse, une retraite en points qui s'ajoute à la base et au complémentaire. L'Assurance maladie en finance une partie pour les praticiens conventionnés. Elles sont gérées, comme les autres régimes, par la CARCDSF, la Caisse autonome de retraite des chirurgiens-dentistes et des sages-femmes, section professionnelle de la CNAVPL.
          </Definition>

          <h2 id="fonctionnement">Une caisse, deux métiers : les quatre régimes</h2>
          <Reponse>
            La CARCDSF gère quatre régimes obligatoires : une retraite de base et une retraite complémentaire, toutes deux en points, les PCV et l'invalidité-décès. Une sage-femme et un chirurgien-dentiste de même revenu paient autant pour les deux premiers. Pour les PCV et l'invalidité-décès, en revanche, chaque profession a son propre montant.
          </Reponse>
          <p>
            Les cotisations sont calculées sur le revenu d'activité non salarié. Les PCV ressemblent à l'ASV des <LienPL slug="medecins-retraite-carmf">médecins libéraux affiliés à la CARMF</LienPL>, elle aussi financée en partie par l'Assurance maladie. Pour voir ce que prévoient les autres professions, consultez le <LienPL slug="comparatif-caisses-retraite-liberaux">comparatif des caisses de retraite des libéraux</LienPL>.
          </p>

          <h2 id="cotisations">Les cotisations 2026, dentiste et sage-femme</h2>
          <Reponse>
            La base coûte {pc(b.tauxT1)} du revenu jusqu'à {euros(C.pass)}, puis {pc(b.tauxT2)} jusqu'à cinq fois ce plafond. Le complémentaire ajoute un forfait de {euros(rc.forfait)}, dû quel que soit le métier, et {pc(rc.taux)} d'une tranche des revenus 2025. Viennent ensuite les PCV et l'invalidité-décès, bien plus chères pour un dentiste.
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
            Sous un certain revenu, les PCV ne sont pas dues : {euros(pcv.dispenseCd)} pour un chirurgien-dentiste (revenus 2025), {euros(pcv.dispenseSf)} pour une sage-femme (revenus 2024). La première année d'activité, la cotisation de base est de {euros(debut.rblAn1)}, et le complémentaire se limite à son forfait pendant deux ans.
          </p>
          <p>
            L'écart se retrouve en cas d'arrêt de travail. À partir du 91e jour, la caisse verse en 2026 {euros(ij.cd)} par jour à un chirurgien-dentiste et {euros(ij.sf)} à une sage-femme. Dans les deux cas, les trois premiers mois ne sont pas couverts par la CARCDSF.
          </p>
          <p>
            Ces montants ont été relevés sur le site de la CARCDSF en décembre 2026. Certains de ses tableaux contiennent des coquilles ou ne concordent pas d'un document à l'autre : avant de faire un calcul, reprenez les chiffres de votre appel de cotisations.
          </p>
          <p>
            Vos cotisations obligatoires se déduisent du bénéfice imposable (article 154 bis du CGI). La <LienPL slug="deduction-fiscale-retraite-liberaux">déduction fiscale des versements retraite</LienPL> et les <LienPL slug="cotisations-retraite-liberaux-regimes">cotisations communes à toutes les caisses</LienPL> font l'objet de deux guides séparés.
          </p>

          <h2 id="calcul">Des points à la pension</h2>
          <Reponse>
            Chaque année, vos cotisations sont converties en points. Au départ, la caisse multiplie leur total par la valeur du point : en 2026, {String(b.valeurPoint).replace(".", ",")} euro pour la base et {String(rc.valeurPoint).replace(".", ",")} euros pour le complémentaire. Pour les PCV, la valeur change selon la date à laquelle les points ont été acquis.
          </Reponse>
          <p>
            Dans le complémentaire, travailler après {C.ageSurcoteRc} ans rapporte {C.surcoteRcParTrimestrePct} % de plus par trimestre, jusqu'à {C.surcoteRcMaxPct} %. Partir trop tôt coûte {pc(C.minorationRcParTrimestrePct)} par trimestre manquant. À partir de trois enfants, les points du complémentaire sont majorés de {C.majoration3EnfantsPct} %. Ceux des PCV aussi, mais seulement pour les chirurgiens-dentistes.
          </p>
          <p>
            Les valeurs des points PCV, différentes selon la profession et la date d'acquisition, se lisent dans les tableaux de la caisse. Nous n'avons pas trouvé sur son site de pension moyenne utilisable, ni le détail de la rente d'invalidité, du coût d'un rachat, de la retraite progressive ou des capitaux décès. Pour vous faire une idée de l'écart avec votre dernier revenu, lisez <LienPL slug="pension-moyenne-taux-remplacement-liberaux">pension et taux de remplacement d'un libéral</LienPL>.
          </p>

          <h2 id="age">Âge de départ, réversion et rachat</h2>
          <Reponse>
            Le complémentaire peut être demandé dès 60 ans, avec une minoration de 1,25 % par trimestre manquant. Pour la base, l'âge dépend de votre génération, et une carrière longue peut l'avancer. Si vous décédez, votre conjoint peut recevoir 54 % de la base et 60 % du complémentaire et des PCV.
          </Reponse>
          <p>
            La réversion de la base se demande dès {rev.baseAge} ans, sous conditions de ressources. Pour le complémentaire et les PCV, il faut attendre {rev.complementaireAge} ans, mais les ressources ne comptent pas. Le mariage doit avoir duré au moins deux ans, et le droit s'éteint en cas de remariage.
          </p>
          <p>
            Entre {C.rachatAgeMin} et {C.rachatAgeMax} ans, vous pouvez racheter jusqu'à {C.rachatMaxTrimestres} trimestres, et ce rachat est déductible. La caisse calcule son prix au cas par cas : demandez un devis, puis comparez avec les repères de notre guide sur le <LienPL slug="rachat-trimestres-points-liberaux">rachat de trimestres et de points</LienPL>. C'est aussi elle qui vous indiquera votre âge légal et celui de votre taux plein.
          </p>

          <h2 id="cumul">Le cumul emploi-retraite, avant et après 2027</h2>
          <Reponse>
            Pension prise avant le 1er janvier 2027 : cumul sans limite si toutes vos retraites sont liquidées et la base au taux plein, sinon {euros(cumul.plafondPartiel2026)} de revenus au plus en 2026. Pension prise ensuite : le cumul sans limite n'est ouvert qu'à {cumul.apres2027AgeIntegral} ans, avec un plafond avant cet âge.
          </Reponse>
          <p>
            Beaucoup de sages-femmes sont concernées : au {af.date}, la caisse comptait environ {nb(af.sfRetraitees)} retraitées, dont {nb(af.sfCumul)} exerçaient encore. Avec les nouvelles règles, avant {cumul.apres2027AgeIntegral} ans, le plafond tombe à {euros(cumul.apres2027Plafond)} et la pension est réduite de {cumul.apres2027Reduction} % du dépassement. Ces règles viennent de la page cumul de la CARCDSF (LFSS 2026). Faites-vous confirmer celles qui vous concernent avant de demander votre pension, car la date d'effet change tout. Pour le reste, voyez le <LienPL slug="cumul-emploi-retraite-liberal">cumul emploi-retraite d'un libéral</LienPL> et notre <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">guide du cumul emploi-retraite</Link>.
          </p>

          <h2 id="cabinet">Peut-on compter sur la vente du cabinet ?</h2>
          <Reponse>
            En partie seulement. Le prix dépend du cabinet, de la patientèle et du marché, et la plus-value est imposable sauf exonération. Tant que l'acte n'est pas signé, rien n'est acquis. Mieux vaut bâtir votre retraite sur la pension et l'épargne, et traiter la vente comme un supplément.
          </Reponse>
          <p>
            La date de la vente et celle du départ doivent être choisies ensemble, avec votre expert-comptable. Il vérifiera aussi si vous remplissez les conditions d'une exonération de plus-value, que nous ne chiffrons pas ici ; la CARCDSF ne traite pas ce sujet. Notre guide <LienPL slug="transmission-cabinet-patientele-retraite">céder son cabinet ou sa patientèle</LienPL> aborde le prix, la patientèle et la fiscalité.
          </p>

          <h2 id="epargne">Comment compléter la CARCDSF ?</h2>
          <Reponse>
            Pour un praticien fortement imposé, le plan d'épargne retraite est la première piste à étudier, à condition d'accepter un argent bloqué. Avec un revenu plus modeste ou irrégulier, l'assurance-vie laisse davantage de liberté. Un PEA, un compte-titres ou de l'immobilier locatif peuvent s'y ajouter, chacun avec ses risques.
          </Reponse>
          <Tableau
            legende="Ce que chaque placement apporte, et ce qu'il coûte"
            colonnes={["Placement", "Atout", "Contrepartie"]}
            lignes={[
              ["PER individuel", "Versements déductibles dans les limites de la déduction", "Capital bloqué jusqu'à la retraite sauf cas de déblocage ; fiscalité à la sortie"],
              ["Assurance-vie", "Disponibilité, fiscalité allégée après 8 ans, transmission", "Frais, risque de perte en capital sur les supports en unités de compte"],
              ["Compte-titres, PEA", "Souplesse, large choix de placements", "Risque de perte en capital, fiscalité des gains"],
              ["Immobilier locatif, SCPI", "Revenus complémentaires potentiels", "Illiquidité, vacance, frais, fiscalité des revenus fonciers"],
            ]}
          />
          <p>
            On ne peut plus souscrire de Madelin depuis le 1er octobre 2020, mais les contrats ouverts avant continuent. Si vous en avez un, notre guide <LienPL slug="per-madelin-liberaux">PER ou Madelin pour un libéral</LienPL> aide à décider s'il faut le garder.
          </p>

          <ARetenir
  titre="Avant de fixer votre date de départ"
  points={[
    "Demandez à la CARCDSF votre âge légal, votre âge de taux plein et votre relevé de points.",
    "Si vous comptez continuer à exercer, vérifiez si votre pension prendra effet avant ou après le 1er janvier 2027.",
    "Voyez votre expert-comptable avant de mettre le cabinet en vente.",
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
