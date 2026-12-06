import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S04 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideExpertsComptables.meta.js";

const fr = (n, d = 2) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const nb = (n) => n.toLocaleString("fr-FR");

export default function GuideExpertsComptables() {
  const classeA = C.classes[0];
  const classeC = C.classes[2];
  const classeD = C.classes[3];
  const classeI = C.classes[8];
  const pensionClasseD = classeD[4] * C.complementaire.valeurPoint;
  const pensionClasseC = classeC[4] * C.complementaire.valeurPoint;
  const coutPointClasseD = classeD[3] / classeD[4];
  const baseT1Max = (C.pass * C.base.tauxT1) / 100;
  const baseT2Max = ((C.base.plafondT2 - C.pass) * C.base.tauxT2) / 100;

  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="Un régime de base commun aux libéraux géré par la CAVEC, une complémentaire en points par classes de cotisation et une prévoyance : comment s'articulent ces étages et où l'épargne personnelle peut intervenir."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un expert-comptable ou un commissaire aux comptes cotise à la CAVEC : régime de base (8,73 % des revenus jusqu'à {euros(C.pass)} en {C.annee}), complémentaire en points à cotisation forfaitaire selon neuf classes (de {euros(classeA[3])} à {euros(classeI[3])} par an) et prévoyance. La valeur du point complémentaire est de {fr(C.complementaire.valeurPoint, 4)} € en {C.annee}, selon la CAVEC. Une épargne personnelle peut être étudiée en complément, avec ses contreparties.
          </EnBref>
          <Sommaire
            items={[
              ["caisse", "Quelle caisse gère la retraite d'un expert-comptable ?"],
              ["base", "Comment fonctionne le régime de base ?"],
              ["complementaire", "Comment fonctionne la retraite complémentaire ?"],
              ["cotisations", "Combien cotise un expert-comptable en 2026 ?"],
              ["depart", "À quel âge et dans quelles conditions partir ?"],
              ["prevoyance", "Que couvre la prévoyance invalidité-décès ?"],
              ["cumul", "Peut-on cumuler retraite et activité ?"],
              ["reversion", "Que devient la retraite en cas de décès ?"],
              ["societe", "Société d'expertise comptable : quel effet sur la retraite ?"],
              ["epargne", "Quelles pistes d'épargne étudier en complément ?"],
              ["cabinet", "Quel lien avec la cession du cabinet ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="CAVEC">
            Caisse d'assurance vieillesse des experts-comptables et des commissaires aux comptes, organisme de protection sociale de la profession : elle recouvre les cotisations et verse les pensions de retraite de base et complémentaire, ainsi que les prestations d'invalidité et de décès.
          </Definition>

          <h2 id="caisse">Quelle caisse gère la retraite d'un expert-comptable ?</h2>
          <Reponse>
            La retraite d'un expert-comptable ou d'un commissaire aux comptes est gérée par la CAVEC. Elle verse la retraite complémentaire propre à la profession, en points, et la prévoyance invalidité-décès. Pour le régime de base, qui relève de la CNAVPL commune aux libéraux, elle assure la gestion des affiliés de la profession.
          </Reponse>
          <p>
            L'architecture reste celle des professions libérales réglementées : un régime de base calculé selon des règles communes, puis un régime complémentaire propre à la caisse. La CAVEC compte environ 22 000 cotisants et plus de 11 000 retraités, selon les chiffres clés de son site (non datés : ordre de grandeur à vérifier auprès de la caisse). Aucune pension moyenne versée par la CAVEC n'a été retrouvée dans ses publications consultées. Pour situer la CAVEC parmi les autres caisses, voir le <LienPL slug="comparatif-caisses-retraite-liberaux" />.
          </p>

          <h2 id="base">Comment fonctionne le régime de base ?</h2>
          <Reponse>
            Le régime de base fonctionne en points : chaque année, la cotisation, proportionnelle au revenu dans la limite d'un plafond, donne des points. La pension annuelle est égale au total des points multiplié par la valeur du point, soit {fr(C.base.valeurPoint, 4)} € au 1er janvier {C.annee}, avec une éventuelle décote ou surcote.
          </Reponse>
          <p>
            Selon la CAVEC, un trimestre est validé par tranche de {euros(C.base.revenuTrimestre)} de revenu, dans la limite de quatre trimestres par an. La cotisation de base {C.annee} comporte deux tranches : {fr(C.base.tauxT1)} % du revenu jusqu'à {euros(C.pass)} (un plafond annuel de la sécurité sociale, PASS), puis {fr(C.base.tauxT2)} % jusqu'à {euros(C.base.plafondT2)} (cinq PASS). Elle ne peut être inférieure à {euros(C.base.cotisationMin)} ni supérieure à {euros(C.base.cotisationMax)}. À titre d'arithmétique, le maximum de la première tranche est {euros(Math.round(baseT1Max))} et celui de la seconde {euros(Math.round(baseT2Max))}. Le détail des étages de cotisation de l'ensemble des libéraux figure dans <LienPL slug="cotisations-retraite-liberaux-regimes" />.
          </p>

          <h2 id="complementaire">Comment fonctionne la retraite complémentaire ?</h2>
          <Reponse>
            La retraite complémentaire de la CAVEC fonctionne en points. L'expert-comptable choisit ou se voit attribuer l'une de neuf classes (A à I) selon son revenu : la cotisation est forfaitaire pour chaque classe et donne un nombre de points fixe. La pension annuelle est égale aux points multipliés par la valeur de service du point.
          </Reponse>
          <Definition terme="Valeur de service et prix d'achat du point">
            la valeur de service est le montant annuel versé par point acquis ; le prix d'achat est la somme nécessaire pour l'obtenir. Les deux sont fixés chaque année par la CAVEC.
          </Definition>
          <p>
            En {C.annee}, la valeur de service du point est de {fr(C.complementaire.valeurPoint, 4)} € (en hausse de 1 % sur 2025) et son prix d'achat de {fr(C.complementaire.prixPoint, 3)} € (+ 2 %), d'après l'actualité CAVEC du 12 janvier {C.annee}. La CAVEC affiche un rendement de {fr(C.complementaire.rendementPct)} %, avec une baisse programmée vers {fr(C.complementaire.rendementCiblePct)} % à 65 ans d'ici {C.complementaire.cibleAnnee}. Ce rendement est un indicateur de gestion du régime, pas un rendement garanti pour le cotisant, et il peut évoluer.
          </p>
          <p>
            <strong>Exemple illustratif (hypothèses : barème {C.annee}, pas un cas réel).</strong> Une année cotisée en classe D ({euros(classeD[3])}) donne {nb(classeD[4])} points, soit environ {euros(Math.round(pensionClasseD))} de pension annuelle brute à la valeur de point {C.annee}, soit un prix moyen d'environ {fr(coutPointClasseD, 2)} € par point. En classe C ({euros(classeC[3])}), {nb(classeC[4])} points correspondent à environ {euros(Math.round(pensionClasseC))}. Ces valeurs évoluent chaque année : ce calcul n'est ni une projection ni une garantie de pension future.
          </p>

          <h2 id="cotisations">Combien cotise un expert-comptable en 2026 ?</h2>
          <Reponse>
            En {C.annee}, un expert-comptable libéral cotise à la base (8,73 % du revenu jusqu'à un PASS, puis 1,87 % jusqu'à cinq PASS), à la complémentaire (cotisation forfaitaire de {euros(classeA[3])} à {euros(classeI[3])} selon la classe) et à la prévoyance (de {euros(C.prevoyance.classe1)} à {euros(C.prevoyance.classe4)} par an selon la classe).
          </Reponse>
          <Tableau
            legende={`Barème CAVEC ${C.annee} : classes de la retraite complémentaire, selon le revenu 2025 (source : CAVEC)`}
            colonnes={["Classe", "Revenu 2025", "Cotisation annuelle", "Points acquis"]}
            lignes={C.classes.map(([cl, min, max, cot, pts]) => [
              cl,
              max === null ? `Plus de ${euros(min - 1)}` : `${euros(min)} à ${euros(max)}`,
              euros(cot),
              nb(pts),
            ])}
          />
          <p>
            Selon la CAVEC, il est possible d'opter pour une classe supérieure à celle correspondant au revenu, et la cotisation complémentaire des experts-comptables salariés est fixe, en classe C ({euros(C.complementaire.salarieCotisation)}), quel que soit leur salaire. Les classes et leurs tranches ont été remaniées en {C.annee}, avec la création de la classe I, et l'assiette sociale des travailleurs non salariés a été réformée la même année : les tranches de revenu ne sont donc pas comparables à celles des années précédentes. Une cotisation de classe élevée acquiert plus de points mais coûte aussi plus cher : le choix dépend de la situation de chacun, et la part de cotisation déductible du revenu est examinée dans <LienPL slug="deduction-fiscale-retraite-liberaux" />.
          </p>

          <h2 id="depart">À quel âge et dans quelles conditions partir ?</h2>
          <Reponse>
            Pour le régime de base, l'âge légal progresse de 62 à {C.ageLegalNes1969} ans selon l'année de naissance ({C.ageLegalNes1969} ans à partir de la génération 1969, avec {C.trimestresNes1969} trimestres pour le taux plein). Le taux plein est automatique à {C.ageTauxPleinAuto} ans. La complémentaire est à taux plein à {C.complAgeTauxPlein} ans, avec une minoration en cas de départ plus tôt.
          </Reponse>
          <p>
            Pour la base, la décote est de {fr(C.decotePct)} % par trimestre manquant et la surcote de {fr(C.surcotePct)} % par trimestre supplémentaire. Pour la complémentaire, la CAVEC indique une minoration de {C.complMinoration.map(([age, m]) => `${m} % à ${age} ans`).join(", ")}, et une majoration de {fr(C.majorationComplPct)} % par trimestre après {C.complAgeTauxPlein} ans, plafonnée à 25 %. La retraite complémentaire n'est pas versée automatiquement : la demande est à faire plusieurs mois avant la date souhaitée. Le barème d'âge légal est repris ici de façon synthétique (62 à 64 ans) d'après une page de la CAVEC non datée : le tableau par génération se vérifie auprès de la caisse. Des départs anticipés existent (carrière longue, inaptitude, handicap), sous conditions propres à chaque régime. Pour les mécanismes généraux, voir notre guide sur <Link to="/guide/surcote-decote-retraite">la surcote et la décote</Link> et celui sur <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ et la durée d'assurance</Link>. Pour estimer le niveau de pension, voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.
          </p>

          <h2 id="prevoyance">Que couvre la prévoyance invalidité-décès ?</h2>
          <Reponse>
            La CAVEC propose une prévoyance en quatre classes, selon le revenu : en cas de décès, un capital (de {euros(C.prevoyance.capitalDeces1)} à {euros(C.prevoyance.capitalDeces4)} selon la classe) ; en cas d'invalidité, une rente et des indemnités journalières de {euros(C.prevoyance.ijJour)} par jour, du premier au {C.prevoyance.ijJoursMax}e jour d'arrêt.
          </Reponse>
          <p>
            La cotisation annuelle va de {euros(C.prevoyance.classe1)} à {euros(C.prevoyance.classe4)} selon la classe. Les indemnités sont limitées dans la durée, avec un relais par le régime de base au-delà, selon la CAVEC. La page de la CAVEC consultée affiche encore des montants 2025 pour certains éléments de la prévoyance, et indique des cotisations inchangées en 2026 : les montants de capitaux et d'indemnités cités ici proviennent de son actualité du 12 janvier 2026 et sont à confirmer auprès de la caisse. Ces garanties ne remplacent pas nécessairement une prévoyance individuelle ajustée au niveau de revenu et de charges, qui est un sujet distinct de la retraite.
          </p>

          <h2 id="cumul">Peut-on cumuler retraite et activité ?</h2>
          <Reponse>
            Oui, sous conditions. Selon la CAVEC, l'expert-comptable doit rester inscrit à l'Ordre. Si toutes ses retraites sont liquidées à taux plein, le cumul est sans plafond de revenus ; sinon, les revenus d'activité sont limités à un PASS ({euros(C.pass)} en {C.annee}). Les cotisations restent dues tant que l'inscription est maintenue.
          </Reponse>
          <p>
            Depuis le 1er juillet 2025, la CAVEC indique qu'un cumul peut ouvrir de nouveaux droits en complémentaire, dans la limite des points d'une classe D ({nb(classeD[4])} points) ; les droits supplémentaires en base sont également plafonnés. Après la seconde liquidation, plus aucun nouveau droit n'est acquis. Ce dispositif est en évolution : la réforme du cumul prévue par la loi de financement de la sécurité sociale pour 2026 (plafonds) peut modifier ces règles, et la CAVEC n'avait pas publié sa fiche mise à jour lors de la rédaction. À confirmer auprès de la CAVEC avant toute décision. Voir aussi <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">notre guide du cumul emploi-retraite</Link>.
          </p>

          <h2 id="reversion">Que devient la retraite en cas de décès ?</h2>
          <Reponse>
            Un conjoint marié peut, sous conditions, percevoir une pension de réversion : {C.reversion.complementairePct} % de la pension complémentaire pour les points acquis depuis 2009, et {C.reversion.basePct} % de la pension de base sous condition de ressources, selon la CAVEC. Un mariage d'au moins {C.reversion.mariageMinAns} ans est en principe exigé, et le remariage met fin au droit.
          </Reponse>
          <p>
            Le PACS et le concubinage n'ouvrent pas droit à la réversion. La CAVEC propose aussi une cotisation facultative du conjoint, qui permet une réversion à 100 % pour les années concernées. L'âge d'ouverture du droit à la réversion de base (les guides de la CAVEC consultés ne donnent pas la même indication) et le plafond de ressources ne sont pas indiqués ici : ils sont à vérifier dans le guide de la réversion de la CAVEC, selon la situation.
          </p>

          <h2 id="societe">Société d'expertise comptable : quel effet sur la retraite ?</h2>
          <Reponse>
            Exercer en société d'expertise comptable ne supprime pas l'affiliation à la CAVEC, mais peut changer l'assiette des cotisations et donc des droits. La répartition entre rémunération et dividendes, et le statut de l'associé, modifient la base de cotisation. Ce point est à examiner avec la caisse et son expert-comptable.
          </Reponse>
          <p>
            La CAVEC a indiqué qu'une nouvelle assiette s'applique en {C.annee} pour les associés gérants majoritaires, fondée sur la rémunération et complétée par les dividendes, selon son actualité du 6 mai {C.annee}. Cette assiette est présentée ici de façon générale : sa formulation exacte est à lire dans l'actualité de la CAVEC. Le détail dépend de la forme de la société et du statut social. La valorisation d'un droit de présentation à la cession et les spécificités des commissaires aux comptes ne sont pas détaillées, faute de source de la CAVEC. Les mécanismes généraux (SELARL, SASU, EURL) sont traités dans <LienPL slug="societe-exercice-selarl-sasu-retraite" />.
          </p>

          <h2 id="epargne">Quelles pistes d'épargne étudier en complément ?</h2>
          <Reponse>
            Selon la situation, un expert-comptable peut étudier le plan d'épargne retraite individuel, l'assurance-vie, l'immobilier ou l'épargne détenue dans sa société. Chaque support a ses contreparties : blocage pour le PER, fiscalité de sortie, frais, risque de perte en capital. Le Madelin n'est plus souscriptible depuis le 1er octobre 2020.
          </Reponse>
          <Tableau
            legende="Panorama général des pistes (informatif, hors recommandation)"
            colonnes={["Piste", "Ce qu'elle permet", "Contreparties à examiner"]}
            lignes={[
              ["PER individuel", "Versements en principe déductibles du revenu imposable dans des plafonds ; sortie en capital ou en rente", "Épargne bloquée jusqu'à la retraite sauf cas de déblocage prévus par la loi ; imposition à la sortie ; frais et risque de perte en capital sur les unités de compte"],
              ["Assurance-vie", "Enveloppe souple avec un cadre fiscal et successoral spécifique", "Pas de déduction à l'entrée ; frais ; capital non garanti sur les unités de compte ; fiscalité des gains au rachat"],
              ["Immobilier (SCPI, LMNP…)", "Diversification patrimoniale, revenus potentiels", "Illiquidité, vacance, frais, fiscalité, risque de perte en capital"],
              ["Épargne en société", "Selon la structure, loger une partie de l'épargne dans la société", "Fiscalité et traitement social spécifiques ; dépend du statut de l'associé"],
            ]}
          />
          <p>
            Les cotisations obligatoires à la CAVEC sont des charges professionnelles ; l'épargne volontaire est un sujet distinct, avec ses propres plafonds. Les règles du PER pour les indépendants sont présentées dans <LienPL slug="per-madelin-liberaux" />, et notre guide <Link to="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour un indépendant</Link> précise le sort d'un ancien contrat. Une simulation indicative est possible avec le <Link to="/simulateur-retraite">simulateur retraite</Link>.
          </p>

          <h2 id="cabinet">Quel lien avec la cession du cabinet ?</h2>
          <Reponse>
            Le produit d'une cession de cabinet peut compléter les revenus de retraite, mais il reste incertain : il dépend d'un repreneur, du mode de transmission, de la valorisation et de la fiscalité. Il est prudent de ne pas le compter comme acquis dans une estimation de pension et de l'examiner séparément.
          </Reponse>
          <p>
            La cession (de clientèle ou de titres), l'intégration d'un collaborateur ou un retrait progressif ont des effets sur l'imposition, la période de cumul éventuelle et la date de départ. Ces points relèvent de conseils juridiques et fiscaux spécialisés. Les principes généraux sont exposés dans <LienPL slug="transmission-cabinet-patientele-retraite" />.
          </p>

          <ARetenir
            points={[
              `Le régime de base (${fr(C.base.tauxT1)} % jusqu'à ${euros(C.pass)}, puis ${fr(C.base.tauxT2)} %) est complété par une retraite en points à cotisation forfaitaire par classe : le choix de classe pèse sur le coût et sur les droits.`,
              "Les valeurs du point et les classes sont fixées chaque année par la CAVEC : les exemples chiffrés sont arithmétiques, pas des projections.",
              "Le rendement affiché par la CAVEC est un indicateur de gestion, programmé à la baisse : il n'est pas garanti pour le cotisant.",
              "Toute épargne complémentaire a ses contreparties (blocage, fiscalité, frais, risque de perte en capital) et dépend de la situation de chacun.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "CAVEC — Vos cotisations retraite, prévoyance et options", url: "https://www.cavec.fr/vous-etes-liberal-tns/vos-cotisations/montant-de-vos-cotisations/vos-cotisations-retraite-prevoyance-et-options/" },
              { label: "CAVEC — Tout ce qui change pour vous en 2026 (12 janvier 2026)", url: "https://www.cavec.fr/2026/01/12/tout-ce-qui-change-pour-vous-en-2026/" },
              { label: "CAVEC — Le calcul de votre retraite", url: "https://www.cavec.fr/votre-retraite/votre-retraite/preparer-votre-retraite/le-calcul-de-votre-retraite/" },
              { label: "CAVEC — Quand partir : âge, trimestres et conditions de départ", url: "https://www.cavec.fr/votre-retraite/votre-retraite/preparer-votre-retraite/quand-partir-age-trimestres-et-conditions-de-depart/" },
              { label: "CAVEC — Le cumul emploi-retraite", url: "https://www.cavec.fr/votre-retraite/votre-retraite/le-cumul-emploi-retraite/" },
              { label: "CAVEC — La réversion", url: "https://www.cavec.fr/vous-etes-conjoint-ayant-droit/conjoint-ayant-droit/la-reversion/modalites-beneficiaires-et-montant-de-la-pension-de-reversion/" },
              { label: "CAVEC — Revenus et cotisations : ce que change la nouvelle assiette en 2026 (6 mai 2026)", url: "https://www.cavec.fr/2026/05/06/revenus-et-cotisations-ce-que-change-la-nouvelle-assiette-en-2026/" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "pension-moyenne-taux-remplacement-liberaux",
              "per-madelin-liberaux",
              "societe-exercice-selarl-sasu-retraite",
              "transmission-cabinet-patientele-retraite",
              "comparatif-caisses-retraite-liberaux",
              "deduction-fiscale-retraite-liberaux",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension de retraite"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite d'expert-comptable." />
    </>
  );
}
