import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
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
        sub="Président de SASU ou de SAS, vous avez la même retraite qu'un salarié, à condition de vous verser un salaire. Trimestres, points, dividendes, chômage et épargne."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Le président rémunéré d'une SASU ou d'une SAS dépend du régime général et de l'Agirc-Arrco, comme un salarié, mais sans assurance chômage en principe (Agirc-Arrco ; France Travail). Toute sa retraite vient de son salaire : en 2026, {euros(C.revenuTrimestre)} bruts valident un trimestre (Info Retraite). Une année payée uniquement en dividendes ne rapporte ni trimestre ni point.
          </EnBref>
          <Sommaire
            items={[
              ["statut", "Le statut d'assimilé salarié"],
              ["regimes", "Les cotisations retraite sur votre salaire"],
              ["trimestres", "Quel salaire pour valider l'année"],
              ["sans-salaire", "Sans salaire, ou payé en dividendes"],
              ["calcul", "Le calcul de la pension, avec un exemple"],
              ["age", "L'âge de départ"],
              ["chomage", "Le chômage, grand absent"],
              ["epargne", "Épargner à titre personnel ou par la société"],
              ["autres", "Vendre la société, protéger son conjoint"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Dirigeant assimilé salarié">
            dirigeant de société rattaché au régime général de la Sécurité sociale comme un salarié, sans avoir de contrat de travail. C'est le cas du président rémunéré d'une SAS ou d'une SASU, en application de l'article {C.articleAssimile}.
          </Definition>

          <h2 id="statut">Le statut d'assimilé salarié</h2>
          <Reponse>
            Vous dirigez votre société, mais la Sécurité sociale vous traite comme un salarié : bulletin de salaire, régime général et même protection sociale, chômage excepté. C'est l'article L. 311-3 du code de la sécurité sociale qui le prévoit pour le président rémunéré d'une SAS ou d'une SASU. Le régime des indépendants ne vous concerne donc pas.
          </Reponse>
          <p>
            Cette assimilation s'arrête à la protection sociale. Le droit du travail, licenciement compris, ne s'applique pas, sauf si vous cumulez votre mandat avec un contrat de travail réel (Agirc-Arrco, fiche « Le mandataire social » de janvier 2019, à recouper avec une source plus récente). Le gérant majoritaire de SARL ou d'EURL est dans la situation inverse et cotise comme indépendant : voir <LienInd slug="gerant-majoritaire-retraite-tns" />. Si vous n'avez pas encore choisi votre statut, le <LienInd slug="comparatif-statuts-retraite-independants">comparatif des statuts</LienInd> met les droits en regard ; la retraite n'est qu'un des critères.
          </p>

          <h2 id="regimes">Les cotisations retraite sur votre salaire</h2>
          <Reponse>
            Votre fiche de paie porte les cotisations de base du régime général et celles de l'Agirc-Arrco. Pour la base, la part salariale est en 2026 de 6,90 % du salaire jusqu'au plafond de la Sécurité sociale, plus 0,40 % sur la totalité (Service-public, fiche F2302). La société verse en plus une part patronale.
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
            Le tableau ne montre que votre part. Celle de la société pèse aussi sur le coût de votre rémunération ; faute de source officielle relue, nous n'en donnons pas le taux, qui se lit sur urssaf.fr. Les cotisations de complémentaire, elles, sont converties en points : le mécanisme est expliqué dans notre guide sur la <Link to="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">retraite complémentaire Agirc-Arrco</Link>.
          </p>

          <h2 id="trimestres">Quel salaire pour valider l'année</h2>
          <Reponse>
            Il faut 7 212 € de rémunération brute en 2026 pour valider quatre trimestres, soit 1 803 € par trimestre (Info Retraite). Être président ne suffit pas : seul le salaire soumis à cotisations compte, dans la limite de quatre trimestres par an. Le seuil est revalorisé chaque année.
          </Reponse>
          <p>
            Le calcul est simple : {euros(C.revenuTrimestre)}, soit 150 heures de Smic, multipliés par quatre donnent {euros(C.revenuTrimestre * C.maxTrimestresAn)}. Beaucoup de pages en ligne affichent un autre montant, souvent celui d'une année antérieure ; fiez-vous à la valeur de l'année en cours sur un site officiel. Les trimestres réellement inscrits à votre nom sont sur votre relevé de carrière, sur <a href="https://www.info-retraite.fr" rel="noopener noreferrer">info-retraite.fr</a>.
          </p>

          <h2 id="sans-salaire">Sans salaire, ou payé en dividendes</h2>
          <Reponse>
            L'année est perdue pour la retraite. Sans salaire, pas de cotisation, donc aucun trimestre au régime général et aucun point Agirc-Arrco. Les dividendes n'y changent rien : ce sont des revenus de capital, qui n'ouvrent pas de droits à pension. Le partage entre salaire et dividendes se calcule avec un expert-comptable.
          </Reponse>
          <p>
            Si vous vous payez peu ou pas pendant plusieurs années, ces années vides réapparaîtront au moment de demander la retraite. Avant d'y renoncer, comparez l'économie de cotisations avec les droits perdus : <LienInd slug="salaire-dividendes-retraite-dirigeant" /> détaille les effets fiscaux et sociaux. Un rachat peut parfois combler des années incomplètes ; voir <Link to="/guide/combien-coute-rachat-trimestres-retraite">combien coûte le rachat de trimestres</Link>.
          </p>

          <h2 id="calcul">Le calcul de la pension, avec un exemple</h2>
          <Reponse>
            Deux pensions s'additionnent. La base vaut 50 % du salaire annuel moyen des 25 meilleures années, plafonné au PASS, si vous avez le taux plein, au prorata des trimestres validés sur la durée requise. L'Agirc-Arrco convertit vos cotisations en points, que la valeur de service transforme en rente annuelle.
          </Reponse>
          <p>
            Prenons un salaire annuel moyen brut de {euros(salaire)} et une durée d'assurance complète. Au taux plein de {AA.tauxPleinRetraiteDeBase} %, la pension de base serait d'environ {euros(base)} par an, avant prélèvements sociaux. Côté Agirc-Arrco, ce salaire rapporte environ {nb(Math.round(pointsAn))} points par an (taux de calcul de {pct(AA.tauxCalculPointsT1)}, valeur d'achat de {AA.valeurAchatPoint2026.toLocaleString("fr-FR")} € en 2026). Sur {C.exempleAnnees} ans, à valeur de service constante de {AA.valeurServicePoint.toLocaleString("fr-FR")} €, cela ferait environ {euros(rentePointsAn)} par an.
            </p>
            <p>
              Ces montants illustrent le calcul et ne prédisent pas votre pension : la valeur du point change chaque année, et une décote ou une surcote de {pct(REGIME_GENERAL.decoteParTrimestre)} par trimestre peut s'appliquer à la base. Pour les situer, voir <LienInd slug="pension-moyenne-taux-remplacement-independants" />.
          </p>

          <h2 id="age">L'âge de départ</h2>
          <Reponse>
            C'est celui des salariés : 62 ans et 9 mois pour la génération 1964, puis une montée progressive jusqu'à 64 ans à partir de 1969. S'il vous manque des trimestres, une décote s'applique, sauf à partir de 67 ans, âge du taux plein automatique. L'Agirc-Arrco est elle aussi versée sans minoration à 67 ans.
          </Reponse>
          <Tableau
            colonnes={["Génération", "Âge légal de départ"]}
            lignes={RETRAITE_PROGRESSIVE_CUMUL.ageLegalParGeneration.map((g) => [g.generation, g.age])}
            legende="Source : Service-public, fiche F14043. Consultée en décembre 2026."
          />
          <p>
            La durée d'assurance et les cas particuliers sont dans <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">âge de départ, trimestres et durée d'assurance</Link>.
          </p>

          <h2 id="chomage">Le chômage, grand absent</h2>
          <Reponse>
            Un président associé unique ou majoritaire n'y a en principe pas droit : France Travail range ces présidents de SAS parmi les cas d'exclusion, sans nommer la SASU. Un vrai contrat de travail en plus du mandat (tâches techniques, salaire, subordination) peut ouvrir la couverture. Pour être fixé, demandez une étude de situation, ou rescrit.
          </Reponse>
          <p>
            Si la société s'arrête, vous risquez de vous retrouver sans revenu et sans cotisation de retraite. France Travail signale que des assurances privées existent pour les dirigeants non couverts. Avant d'en souscrire une, lisez de près ses conditions, son prix et ses exclusions.
          </p>

          <h2 id="epargne">Épargner à titre personnel ou par la société</h2>
          <Reponse>
            Sur un PER individuel, vous déduisez jusqu'à 10 % de vos revenus d'activité, ou un minimum de 10 % du PASS même avec un petit salaire. L'argent est bloqué jusqu'à la retraite sauf cas prévus et imposé à la sortie. L'assurance-vie reste disponible, l'immobilier l'est moins. En unités de compte, vous pouvez perdre du capital.
          </Reponse>
          <p>
            Les revenus retenus sont ceux de l'année précédente, nets de frais, dans la limite de {PER_PLAFOND.multiplePassMaximum} PASS. Le plancher de {pct(PER_PLAFOND.tauxPlancherPass)} du PASS représente {euros(plancherPer)} pour les versements de 2026 (PASS 2025 de {euros(PER_PLAFOND.pass2025)}). Les dividendes ne comptent pas : se payer en dividendes réduit donc aussi votre plafond. Le détail est dans notre guide du <Link to="/guide/plafond-per-versement-avant-31-decembre-2026">plafond PER</Link>.
            </p>
            <p>
              La société peut également verser sur un PER d'entreprise, avec d'autres règles fiscales et sociales que nous ne détaillons pas ici ; parlez-en à votre expert-comptable ou à un conseiller. Quant au Madelin, il était réservé aux non-salariés et n'est plus commercialisé depuis le 1er octobre 2020 : voir <LienInd slug="per-madelin-tns-independants" />.
          </p>

          <h2 id="autres">Vendre la société, protéger son conjoint</h2>
          <Reponse>
            Vendre vos titres peut vous apporter un capital, imposé selon ses propres règles, mais n'ajoute rien à votre pension. Pour votre conjoint, tout dépend de son propre statut et de ce que vous aurez prévu en cas de décès. Ces deux sujets se préparent plusieurs années avant le départ.
          </Reponse>
          <p>
            Pour la vente, voir <LienInd slug="cession-entreprise-fonds-de-commerce-retraite" />. Pour la réversion, la prévoyance et le décès, voir <LienInd slug="protection-conjoint-independant" />.
          </p>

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
