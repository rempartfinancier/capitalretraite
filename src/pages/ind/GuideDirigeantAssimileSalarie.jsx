import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { AGIRC_ARRCO as AA, PER_PLAFOND, REGIME_GENERAL, RETRAITE_PROGRESSIVE_CUMUL, euros, pct } from "../../components/hypotheses.js";
import { IND_S05 as C } from "../../components/hypotheses-ind.js";
import meta from "./GuideDirigeantAssimileSalarie.meta.js";

const nb = (n) => n.toLocaleString("fr-FR");

export default function GuideDirigeantAssimileSalarie() {
  const pass = PER_PLAFOND.pass2026;
  const salaire = C.exempleSalaireBrutAnnuel;
  const base = Math.round((Math.min(salaire, pass) * AA.tauxPleinRetraiteDeBase) / 100);
  const pointsAn = (salaire * AA.tauxCalculPointsT1) / 100 / AA.valeurAchatPoint2026;
  const rentePointsAn = Math.round(pointsAn * C.exempleAnnees * AA.valeurServicePoint);
  const plancherPer = Math.round((PER_PLAFOND.pass2025 * PER_PLAFOND.tauxPlancherPass) / 100);

  return (
    <>
      <EnTeteInd
        h1={meta.h1}
        sub="Régime général, Agirc-Arrco, trimestres selon la rémunération, chômage et épargne : ce que le statut d'assimilé salarié change pour la retraite d'un président de SASU ou de SAS."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un président de SASU ou de SAS rémunéré est assimilé salarié : il relève du régime général et de l'Agirc-Arrco, comme un salarié, mais sans assurance chômage de principe (Agirc-Arrco ; France Travail). Ses droits dépendent entièrement de sa rémunération : en 2026, {euros(C.revenuTrimestre)} de rémunération brute valident un trimestre (Info Retraite). Sans salaire, il n'y a ni trimestre ni point. Ce guide décrit le cadre, il ne conseille pas de statut.
          </EnBref>
          <Sommaire
            items={[
              ["statut", "Un président de SASU est-il indépendant ou salarié ?"],
              ["regimes", "À quels régimes de retraite cotise-t-il ?"],
              ["trimestres", "Comment valide-t-il ses trimestres ?"],
              ["sans-salaire", "Que se passe-t-il sans salaire ou avec des dividendes ?"],
              ["calcul", "Comment la pension est-elle calculée ?"],
              ["age", "À quel âge peut-il partir ?"],
              ["chomage", "A-t-il droit au chômage ?"],
              ["epargne", "Quelle épargne pour compléter sa retraite ?"],
              ["autres", "Cession, conjoint, comparaison des statuts"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Dirigeant assimilé salarié">
            dirigeant de société qui, sans avoir de contrat de travail, est rattaché au régime général de la Sécurité sociale comme un salarié : c'est le cas du président rémunéré d'une SAS ou d'une SASU, en application de l'article {C.articleAssimile}.
          </Definition>

          <h2 id="statut">Un président de SASU est-il indépendant ou salarié ?</h2>
          <Reponse>
            Un président rémunéré de SAS ou de SASU est assimilé salarié : il relève du régime général en application de l'article L. 311-3 du code de la sécurité sociale, reçoit un bulletin de salaire et bénéficie de la même protection sociale que les salariés, hors assurance chômage. Il n'est pas un travailleur indépendant au sens du régime SSI.
          </Reponse>
          <p>
            Il ne bénéficie pas pour autant du droit du travail (licenciement notamment), sauf s'il cumule son mandat avec un véritable contrat de travail (Agirc-Arrco, fiche « Le mandataire social », datée de janvier 2019 : à recouper avec une source plus récente). Le gérant majoritaire de SARL ou d'EURL relève en revanche du régime des indépendants : voir <LienInd slug="gerant-majoritaire-retraite-tns" /> et le <LienInd slug="comparatif-statuts-retraite-independants" />. Cette page décrit les droits attachés au statut ; elle ne recommande pas de statut, qui dépend de l'ensemble de la situation.
          </p>

          <h2 id="regimes">À quels régimes de retraite cotise-t-il ?</h2>
          <Reponse>
            Un président rémunéré cotise à la retraite de base du régime général et à la retraite complémentaire Agirc-Arrco, comme un salarié. La cotisation salariale de base est de 6,90 % du salaire jusqu'au plafond de la Sécurité sociale et de 0,40 % sur la totalité du salaire en 2026 (Service-public, fiche F2302). La part patronale s'ajoute.
          </Reponse>
          <Tableau
            colonnes={["Cotisation salariale (2026)", "Taux", "Assiette"]}
            lignes={[
              ["Vieillesse plafonnée (base)", pct(C.tauxVieillessePlafonneeSalarie), `Salaire jusqu'à 1 PASS (${euros(pass)} par an)`],
              ["Vieillesse déplafonnée (base)", pct(C.tauxVieillesseDeplafonneeSalarie), "Totalité du salaire"],
              ["Agirc-Arrco, tranche 1 (part salariale)", pct(AA.tauxCotisationT1.salariale), `Salaire jusqu'à ${euros(pass)}`],
              ["Agirc-Arrco, tranche 2 (part salariale)", pct(AA.tauxCotisationT2.salariale), `De ${euros(pass)} à 8 PASS`],
            ]}
            legende="Source : Service-public, fiche F2302 (vérifiée le 1er janvier 2026) ; Agirc-Arrco (paramètres 2026). Part salariale seule, hors contributions d'équilibre. Consultées en décembre 2026."
          />
          <p>
            Le taux de la part patronale n'est pas repris ici faute de source officielle relue ; il se lit sur urssaf.fr. La part patronale est supportée par la société : elle pèse sur le coût de la rémunération, mais elle ne figure pas dans ce tableau. Les cotisations de la retraite complémentaire convertissent la rémunération en points, détaillés dans notre guide sur la <Link to="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">retraite complémentaire Agirc-Arrco</Link>.
          </p>

          <h2 id="trimestres">Comment un président de SASU valide-t-il ses trimestres ?</h2>
          <Reponse>
            Les trimestres se valident sur la rémunération soumise à cotisations, pas sur le statut. Selon Info Retraite, il faut avoir perçu au moins 1 803 € en 2026 pour valider un trimestre, dans la limite de quatre par an, soit 7 212 € pour une année complète. Ce seuil est revalorisé chaque année.
          </Reponse>
          <p>
            Le seuil de {euros(C.revenuTrimestre)} est celui de 2026 ; quatre trimestres représentent {euros(C.revenuTrimestre * C.maxTrimestresAn)} (calcul à partir du seuil publié). Ce seuil correspond à 150 heures de Smic ; la règle de calcul détaillée se confirme auprès de l'Assurance retraite. D'autres pages du web avancent des montants différents, souvent d'années antérieures : seule la valeur de l'année en cours sur un site officiel fait foi. Le relevé de carrière sur <a href="https://www.info-retraite.fr" rel="noopener noreferrer">info-retraite.fr</a> montre les trimestres réellement validés.
          </p>

          <h2 id="sans-salaire">Que se passe-t-il sans salaire ou avec des dividendes ?</h2>
          <Reponse>
            Sans rémunération, un président ne verse aucune cotisation de retraite : il ne valide ni trimestre au régime général ni point Agirc-Arrco pour l'année concernée. Les dividendes sont des revenus de capital, pas des salaires : ils n'ouvrent pas de droits à pension. L'arbitrage entre salaire et dividendes se prépare avec un expert-comptable.
          </Reponse>
          <p>
            Un président qui se verse peu ou pas de salaire peut donc constater, à la liquidation, des années sans droits. Le sujet est traité en détail, avec ses effets fiscaux et sociaux, dans <LienInd slug="salaire-dividendes-retraite-dirigeant" />. Un rachat de trimestres peut dans certains cas combler des années incomplètes ; voir le guide <Link to="/guide/combien-coute-rachat-trimestres-retraite">combien coûte le rachat de trimestres</Link>.
          </p>

          <h2 id="calcul">Comment la pension est-elle calculée ?</h2>
          <Reponse>
            Comme pour un salarié : la pension de base vaut le salaire annuel moyen des 25 meilleures années, plafonné au PASS, multiplié par 50 % au taux plein et par le rapport entre trimestres validés et durée requise. La complémentaire Agirc-Arrco fonctionne par points, convertis en rente selon la valeur de service du point.
          </Reponse>
          <p>
            Exemple illustratif, hypothèses affichées : un salaire annuel moyen brut de {euros(salaire)} et une durée d'assurance complète donnent, au taux plein de {AA.tauxPleinRetraiteDeBase} %, une pension de base d'environ {euros(base)} par an avant prélèvements sociaux. Sur la complémentaire, un salaire de {euros(salaire)} génère environ {nb(Math.round(pointsAn))} points par an (taux de calcul de {pct(AA.tauxCalculPointsT1)}, valeur d'achat de {AA.valeurAchatPoint2026.toLocaleString("fr-FR")} € en 2026) ; sur {C.exempleAnnees} ans et avec une valeur de service supposée constante de {AA.valeurServicePoint.toLocaleString("fr-FR")} €, cela ouvrirait environ {euros(rentePointsAn)} par an. La valeur du point évolue chaque année : ces ordres de grandeur ne sont ni une projection ni un cas réel. Une décote ou une surcote de {pct(REGIME_GENERAL.decoteParTrimestre)} par trimestre peut s'appliquer à la base. Pour situer ces montants, voir <LienInd slug="pension-moyenne-taux-remplacement-independants" />.
          </p>

          <h2 id="age">À quel âge peut-il partir à la retraite ?</h2>
          <Reponse>
            Les règles du régime général s'appliquent : l'âge légal va de 62 ans et 9 mois pour la génération 1964 à 64 ans à partir de 1969. Le taux plein exige aussi la durée d'assurance requise, sinon une décote joue ; il est automatique à 67 ans. L'Agirc-Arrco est versée sans minoration à 67 ans.
          </Reponse>
          <Tableau
            colonnes={["Génération", "Âge légal de départ"]}
            lignes={RETRAITE_PROGRESSIVE_CUMUL.ageLegalParGeneration.map((g) => [g.generation, g.age])}
            legende="Source : Service-public, fiche F14043. Consultée en décembre 2026."
          />
          <p>
            Détail de la durée d'assurance et des cas particuliers : <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">âge de départ, trimestres et durée d'assurance</Link>.
          </p>

          <h2 id="chomage">Un président de SASU a-t-il droit au chômage ?</h2>
          <Reponse>
            En principe non pour un président associé unique ou majoritaire : France Travail cite les présidents associés uniques ou majoritaires d'une SAS parmi les cas d'exclusion, sans nommer la SASU. Un dirigeant peut être couvert avec un contrat de travail réel (tâches techniques, salaire, subordination). Une étude de situation (rescrit) est possible.
          </Reponse>
          <p>
            Cette absence de couverture n'est pas une question de retraite, mais elle pèse sur la protection globale : en cas de perte d'activité, il n'y a pas d'allocation de principe, donc potentiellement pas de revenu ni de cotisation de retraite. Si la participation à l'assurance chômage n'est pas reconnue, France Travail indique que d'autres systèmes d'assurance privée existent ; leurs conditions, leur coût et leurs exclusions sont à examiner avec soin.
          </p>

          <h2 id="epargne">Quelle épargne pour compléter sa retraite ?</h2>
          <Reponse>
            Un président peut utiliser un plan d'épargne retraite, l'assurance-vie ou l'immobilier. Les versements sur un PER individuel sont déductibles dans la limite de 10 % des revenus d'activité, ou d'un plancher de 10 % du PASS. Contreparties : blocage jusqu'à la retraite sauf cas prévus, imposition à la sortie, risque de perte en capital en unités de compte.
          </Reponse>
          <p>
            Le plafond de déduction se calcule sur les revenus d'activité nets de l'année précédente, retenus dans la limite de {PER_PLAFOND.multiplePassMaximum} PASS, avec un plancher de {pct(PER_PLAFOND.tauxPlancherPass)} du PASS (soit {euros(plancherPer)} pour les versements de 2026, sur la base du PASS 2025 de {euros(PER_PLAFOND.pass2025)}) ; le détail figure dans notre guide du <Link to="/guide/plafond-per-versement-avant-31-decembre-2026">plafond PER</Link>. Seule une rémunération salariale compte comme revenu d'activité : des dividendes n'augmentent pas ce plafond. Des versements effectués par la société sur un PER d'entreprise relèvent d'autres règles (fiscales et sociales) qui ne sont pas détaillées ici : un expert-comptable ou un conseiller peut les examiner. Le Madelin, réservé aux non-salariés, n'est plus commercialisé depuis le 1er octobre 2020 : voir <LienInd slug="per-madelin-tns-independants" /> pour le cadre des travailleurs non salariés. Les valeurs des placements fluctuent et les performances passées ne préjugent pas des performances futures ; l'adaptation à chaque situation suppose un examen personnalisé.
          </p>

          <h2 id="autres">Cession, conjoint, comparaison des statuts</h2>
          <Reponse>
            La cession des titres de la société peut procurer un capital, mais ne crée aucun droit à pension et se fiscalise selon des règles propres. Le conjoint du président dépend de son propre statut, et la protection en cas de décès se prépare séparément. Les droits retraite comparés des statuts sont détaillés dans une page dédiée.
          </Reponse>
          <p>
            Voir <LienInd slug="cession-entreprise-fonds-de-commerce-retraite" /> pour la préparation d'une cession, <LienInd slug="protection-conjoint-independant" /> pour la réversion, la prévoyance et le décès, et <LienInd slug="comparatif-statuts-retraite-independants" /> pour comparer TNS, assimilé salarié et micro-entrepreneur du point de vue des droits.
          </p>

          <ARetenir
            points={[
              "Le président rémunéré de SAS ou de SASU est assimilé salarié : régime général et Agirc-Arrco, hors assurance chômage de principe.",
              "Les droits dépendent de la rémunération : 1 803 € valident un trimestre en 2026 ; sans salaire, ni trimestre ni point, et les dividendes n'ouvrent pas de droits.",
              "La pension se calcule comme celle d'un salarié ; un complément individuel (PER, assurance-vie) a ses propres risques et contreparties.",
              "Cette page décrit un cadre : le choix d'un statut ou d'une rémunération se décide avec un expert-comptable et un conseil adapté.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public — fiche F2302, cotisations salariales du salarié du secteur privé", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F2302" },
              { label: "Service-public — fiche F14043, âge légal de départ à la retraite", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14043" },
              { label: "Agirc-Arrco — fiche « Le mandataire social » (janvier 2019)", url: "https://www.agirc-arrco.fr/storage/2024/06/FAQ_AA_Mandataire_social.pdf" },
              { label: "France Travail — assurance chômage des dirigeants, mandataires et associés", url: "https://www.francetravail.fr/employeur/vos-declarations-et-cotisations/dirigeants-mandataires-associes/entreprises-verifiez-les-droits.html" },
              { label: "Info Retraite — validation des trimestres en 2026", url: "https://www.info-retraite.fr/portail-info/fiches/age-de-depart" },
              { label: "Code de la sécurité sociale, article L. 311-3 (Légifrance)", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006742889" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={[
              "salaire-dividendes-retraite-dirigeant",
              "pension-moyenne-taux-remplacement-independants",
              "per-madelin-tns-independants",
              "comparatif-statuts-retraite-independants",
              "cession-entreprise-fonds-de-commerce-retraite",
              "protection-conjoint-independant",
            ]}
            autres={[
              ["/independants", "Retraite des indépendants"],
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/retraite-complementaire-agirc-arrco-cadres-calcul", "Retraite complémentaire Agirc-Arrco"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de dirigeant." />
    </>
  );
}
