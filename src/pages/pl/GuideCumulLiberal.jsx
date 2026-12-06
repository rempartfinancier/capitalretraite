import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S15 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideCumulLiberal.meta.js";

export default function GuideCumulLiberal() {
  const secondePension = Math.round((C.pass2026 * C.tauxPassSecondePension) / 100);
  const exRevenus = 19000; // illustration issue de la fiche CNAVPL (2 500 € de pension mensuelle, 65 ans, revenus de 19 000 €)
  const exReduction = Math.round(((exRevenus - C.seuilCumul2027) * C.reductionAuDelaPct) / 100);

  return (
    <>
      <EnTetePL
        h1={meta.h1}
        sub="Conditions du cumul intégral et du cumul plafonné, droits nouveaux ou non selon la caisse, retraite progressive, remplacement et changements prévus pour les retraites prises à partir de 2027."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un professionnel libéral peut poursuivre son activité après avoir liquidé sa retraite. Le cumul est intégral (sans limite de revenus) si toutes les retraites sont liquidées à taux plein ; sinon il est plafonné à {euros(C.pass2026)} par an en 2026 pour les retraites prises avant 2027. Les droits nouveaux, limités à une seconde pension, dépendent du régime et de la caisse. Les règles changent pour les premières retraites prises à partir du 1er janvier 2027.
          </EnBref>
          <Sommaire
            items={[
              ["principe", "Comment fonctionne le cumul emploi-retraite d'un libéral ?"],
              ["integral-plafonne", "Cumul intégral ou plafonné : quelles conditions ?"],
              ["droits", "Le cumul crée-t-il de nouveaux droits à pension ?"],
              ["caisses", "Que prévoient la CIPAV, la CARMF et la CARPIMKO ?"],
              ["reforme-2027", "Qu'est-ce qui change pour les retraites prises à partir de 2027 ?"],
              ["progressive", "Retraite progressive ou cumul : quelle différence ?"],
              ["remplacement", "Peut-on remplacer ou continuer à exercer en retraite ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Cumul emploi-retraite">
            dispositif qui permet de percevoir sa pension de retraite tout en exerçant une activité professionnelle, avec ou sans limite de revenus et avec ou sans droits nouveaux selon la situation de l'assuré.
          </Definition>

          <h2 id="principe">Comment fonctionne le cumul emploi-retraite d'un libéral ?</h2>
          <Reponse>
            Un libéral qui a liquidé sa retraite peut continuer d'exercer et toucher sa pension en même temps. Les règles dépendent de la situation à la liquidation : cumul intégral si toutes les retraites ont été obtenues à taux plein, cumul plafonné sinon. La caisse doit être informée de la reprise ou de la poursuite d'activité dans le mois.
          </Reponse>
          <p>
            Le régime de base des libéraux est géré par la CNAVPL, à travers les dix sections professionnelles (CIPAV, CARMF, CARPIMKO, CAVP, CARCDSF, CAVEC, CARPV, CAVAMAC, CAVOM, CPRN). Les règles générales viennent de la loi ; chaque caisse décide ensuite de leur application à ses régimes complémentaires. Pour situer ces caisses, voir le <LienPL slug="comparatif-caisses-retraite-liberaux" />. Le dispositif général, commun à tous les régimes, est détaillé dans notre guide sur le <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">cumul emploi-retraite</Link>.
          </p>

          <h2 id="integral-plafonne">Cumul intégral ou plafonné : quelles conditions ?</h2>
          <Reponse>
            Le cumul est intégral si le libéral a liquidé toutes ses retraites personnelles, de base et complémentaires, françaises et étrangères, et qu'il bénéficie du taux plein : soit avec la durée d'assurance requise, soit à 67 ans. Dans les autres cas, le cumul est plafonné : les revenus d'activité sont limités à un plafond annuel de la Sécurité sociale.
          </Reponse>
          <Tableau
            colonnes={["Critère", "Cumul intégral", "Cumul plafonné"]}
            lignes={[
              ["Condition", "Toutes les retraites liquidées, à taux plein (durée requise ou 67 ans)", "Taux plein non obtenu, ou toutes les retraites non liquidées"],
              ["Revenus d'activité", "Sans limite", `Limités à ${euros(C.pass2026)} par an en 2026 (1 PASS ; revenus nets selon la CARMF)`],
              ["Au-delà du plafond", "Sans objet", "Pension de base réduite du montant du dépassement"],
              ["Droits nouveaux", "Possibles, une seule fois", "Aucun"],
            ]}
            legende="Retraites prises avant le 1er janvier 2027. Sources : CNAVPL, Cipav, CARMF (consultés en décembre 2026)."
          />
          <p>
            Selon la CIPAV, le cumul partiel se transforme automatiquement en cumul intégral à 67 ans. Certaines activités échappent au plafond : vacations de médecins ou infirmiers retraités en établissement (dans la limite de {C.vacationsHeures} heures ou {C.vacationsDemiJournees} demi-journées par an), activité en zone d'offre de soins insuffisante, permanence des soins, activités juridictionnelles, consultations occasionnelles ou activités accessoires artistiques, littéraires ou scientifiques (CNAVPL). La CARMF précise que certains retraités ne bénéficient pas du cumul intégral, par exemple en cas de retraite pour inaptitude.
          </p>

          <h2 id="droits">Le cumul crée-t-il de nouveaux droits à pension ?</h2>
          <Reponse>
            Oui, mais seulement en cumul intégral et une seule fois. Depuis la réforme de 2023, les cotisations versées pendant l'activité ouvrent droit à une seconde pension de base, demandée à l'arrêt de l'activité, à taux plein et sans majoration. En cumul plafonné, aucun droit nouveau n'est acquis.
          </Reponse>
          <p>
            Cette seconde pension est plafonnée à {C.tauxPassSecondePension} % du plafond annuel de la Sécurité sociale par régime, soit {euros(secondePension)} par an en 2026 ({euros(C.pass2026)} × {C.tauxPassSecondePension} %). Les caisses ne datent pas toutes cette réforme de la même façon (1er janvier 2023 pour la Cipav et la CARMF, 1er septembre 2023 pour la CNAVPL) : la date applicable à votre situation figure sur le site de votre caisse. Le plafond de 5 % du PASS est chiffré par la Cipav et la CARMF ; la fiche CNAVPL consultée ne le détaille pas. Elle n'est pas automatique : il faut la demander. Une fois obtenue, les cotisations suivantes n'ouvrent plus de droits. L'enjeu financier reste donc limité : il s'agit d'un complément, pas d'une seconde carrière de cotisation. Pour augmenter sa pension avant de partir, d'autres leviers existent, comme le <LienPL slug="rachat-trimestres-points-liberaux" />.
          </p>

          <h2 id="caisses">Que prévoient la CIPAV, la CARMF et la CARPIMKO ?</h2>
          <Reponse>
            Le régime de base suit les mêmes règles légales, mais les complémentaires varient selon la caisse. La Cipav a aligné ses règles : seconde pension de base et complémentaire possibles. La CARMF indique, dans son guide de juin 2026, que les cotisations complémentaires et ASV restent non attributives de droits. Pour les autres caisses, il faut interroger la caisse.
          </Reponse>
          <Tableau
            colonnes={["Caisse", "Régime de base en cumul intégral", "Régimes complémentaires"]}
            lignes={[
              ["CIPAV", "Seconde pension possible, plafonnée à 5 % du PASS", `Seconde pension complémentaire possible, plafonnée à 5 % du PASS (soit au maximum ${euros(2 * secondePension)} par an avec la base)`],
              ["CARMF", "Nouveaux droits possibles depuis 2023, plafonnés à 5 % du PASS", "Cotisations non attributives de droits (guide de juin 2026) ; le médecin en cumul ne cotise plus à l'invalidité-décès"],
              ["CARPIMKO", "Mêmes règles légales que le régime de base", "Non détaillé ici : les pages de la caisse consultées ne concordent pas, à confirmer directement auprès d'elle"],
            ]}
            legende="Situation décrite par les caisses en 2026. Sources : Cipav (fiche pratique cumul 2026), CARMF (guide du cumul, juin 2026), CNAVPL."
          />
          <p>
            Pour les infirmiers et kinés, le régime complémentaire et l'ASV de la CARPIMKO ont leurs propres règles, et se vérifient directement auprès de la caisse (carpimko.com, rubrique « continuer mon activité libérale à la retraite ») : voir notre page <LienPL slug="infirmiers-kines-retraite-carpimko" />. Pour les médecins : <LienPL slug="medecins-retraite-carmf" />. La CARMF mentionne sur son site des évolutions annoncées pour 2027 en matière de droits nouveaux au complémentaire ; elles ne sont pas détaillées ici, son guide de juin 2026 restant la référence que nous avons lue. Dans tous les cas, la décision de chaque caisse peut changer : les montants et les droits doivent être vérifiés auprès de la caisse avant de s'engager.
          </p>

          <h2 id="reforme-2027">Qu'est-ce qui change pour les retraites prises à partir de 2027 ?</h2>
          <Reponse>
            Selon la CNAVPL, pour une première retraite de base à compter du 1er janvier 2027, seul l'âge compte. Avant l'âge légal, la pension est réduite du montant des revenus ; de l'âge légal à 67 ans, de la moitié des revenus au-delà de 7 000 € par an ; à 67 ans, le cumul est libre.
          </Reponse>
          <p>
            Les assurés qui perçoivent déjà une retraite de base avant cette date restent soumis aux règles antérieures. La réduction porte sur l'ensemble des retraites, de base et complémentaires ; elle ne peut pas réduire le total des retraites de plus d'{C.limiteRetenueMensuelle} chaque mois, le solde étant retenu les mois suivants. Exemple tiré de la fiche de la CNAVPL : pour un retraité de 65 ans qui perçoit 2 500 € de pension par mois et {euros(exRevenus)} de revenus dans l'année, la réduction est de {euros(exReduction)} ({C.reductionAuDelaPct} % de {euros(exRevenus - C.seuilCumul2027)}), soit {euros(exReduction / 12)} par mois pendant 12 mois.
          </p>
          <p>
            Ces règles sont issues de la loi de financement de la Sécurité sociale pour 2026 ; les textes d'application ne sont pas tous confirmés à la date de cette page, et certaines caisses indiquent les attendre. Le seuil de {euros(C.seuilCumul2027)} est celui que la CNAVPL indique pour 2027 : il est revalorisé chaque année. Elles ne constituent pas un conseil : selon la date de départ envisagée et la situation, la comparaison entre partir tôt avec cumul et partir plus tard peut varier. Un ordre de grandeur de pension s'obtient avec notre <Link to="/simulateur-retraite">simulateur retraite</Link> ; pour situer la pension par rapport au revenu, voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.
          </p>

          <h2 id="progressive">Retraite progressive ou cumul : quelle différence ?</h2>
          <Reponse>
            La retraite progressive permet de percevoir une fraction de sa pension tout en réduisant son activité, avant la retraite définitive. Elle est ouverte dès 60 ans pour les pensions prenant effet depuis le 1er septembre 2025, avec 150 trimestres tous régimes de base confondus. Le cumul emploi-retraite suppose au contraire d'avoir liquidé sa retraite.
          </Reponse>
          <p>
            Pour un libéral affilié à la Cipav, le revenu en retraite progressive doit se situer entre 40 % et 80 % du revenu moyen des cinq dernières années, avec un revenu professionnel minimal de 40 % du Smic annuel brut ({euros(C.cipavRevenuMinProgressive)} en 2026). La fraction de pension versée correspond à la baisse de revenu : une baisse de 30 % donne 30 % de la pension de base ; la retraite est recalculée à l'arrêt total. Seules les règles de la Cipav sont décrites ici (page « Retraite progressive », sans date de mise à jour affichée) ; pour les autres caisses, les conditions se vérifient sur leur site. La demande se fait sur le compte Info Retraite, au plus tôt cinq mois avant la date souhaitée. Notre guide <Link to="/guide/retraite-progressive-ou-cumul-emploi-retraite">retraite progressive ou cumul emploi-retraite</Link> compare les deux dispositifs.
          </p>

          <h2 id="remplacement">Peut-on remplacer ou continuer à exercer en retraite ?</h2>
          <Reponse>
            Oui, dans le cadre du cumul. Un médecin retraité peut remplacer : selon la CARMF, il relève de l'affiliation de droit commun ou, si ses honoraires bruts annuels ne dépassent pas 19 000 €, de l'offre simplifiée gérée par l'Urssaf. Il doit informer le conseil départemental de l'Ordre et maintenir son assurance de responsabilité civile professionnelle.
          </Reponse>
          <p>
            Continuer à exercer a aussi un effet sur la cession du cabinet : la transmission de la patientèle et le calendrier de départ se préparent en amont, voir <LienPL slug="transmission-cabinet-patientele-retraite" />. Reste que le cumul est une option, pas une obligation : il dépend des revenus visés, de l'état de santé, de l'activité réelle et des règles de la caisse. Pour situer sa pension actuelle et mesurer l'écart avec son niveau de vie, un <Link to="/bilan-retraite">bilan retraite</Link> permet d'objectiver la situation.
          </p>

          <ARetenir
            points={[
              `Cumul intégral : toutes les retraites liquidées à taux plein, revenus sans limite ; cumul plafonné à ${euros(C.pass2026)} en 2026 sinon (retraites prises avant 2027).`,
              `Les droits nouveaux sont limités à une seconde pension, une seule fois, jusqu'à ${euros(secondePension)} par an et par régime en 2026 ; les régimes complémentaires dépendent de la caisse.`,
              `Pour une première retraite de base à compter du 1er janvier 2027 : réduction au-delà de ${euros(C.seuilCumul2027)} entre l'âge légal et 67 ans, cumul libre à 67 ans.`,
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "CNAVPL — Le cumul emploi-retraite", url: "https://www.cnavpl.fr/espace-documentaire/fiches-pratiques/situations-particulieres/" },
              { label: "Cipav — Le cumul emploi-retraite (fiche pratique 2026)", url: "https://www.lacipav.fr/cumul-emploi-retraite" },
              { label: "Cipav — Retraite progressive", url: "https://www.lacipav.fr/retraite-progressive" },
              { label: "CARMF — Guide du cumul retraite/activité libérale (juin 2026)", url: "https://www.carmf.fr/doc/documents/guides/guide-cumul.pdf" },
              { label: "Service-public.gouv.fr — Cumul emploi-retraite du salarié (F13243, vérifiée le 12 novembre 2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F13243" },
              { label: "CARPIMKO — Le cumul emploi-retraite", url: "https://www.carpimko.com/je-prepare-ma-retraite/continuer-mon-activite-liberale-a-la-retraite/le-cumul-emploi-retraite" },
              { label: "Assurance retraite — Retraite progressive", url: "https://www.lassuranceretraite.fr/portail-info/home/actif/je-souhaite-partir-plus-tot/retraite-progressive.html" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "pension-moyenne-taux-remplacement-liberaux",
              "transmission-cabinet-patientele-retraite",
              "comparatif-caisses-retraite-liberaux",
              "rachat-trimestres-points-liberaux",
              "medecins-retraite-carmf",
              "infirmiers-kines-retraite-carpimko",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Faire un bilan retraite"],
              ["/guide/cumul-emploi-retraite-comment-ca-marche", "Le cumul emploi-retraite : comment ça marche"],
              ["/guide/retraite-progressive-ou-cumul-emploi-retraite", "Retraite progressive ou cumul emploi-retraite"],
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
