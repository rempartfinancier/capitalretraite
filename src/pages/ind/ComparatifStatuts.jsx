import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { AGIRC_ARRCO as AA, PER_PLAFOND, euros } from "../../components/hypotheses.js";
import { PL_S11 } from "../../components/hypotheses-pl.js";
import {
  IND_S01 as S01,
  IND_S02 as S02,
  IND_S03 as S03,
  IND_S04 as S04,
  IND_S05 as S05,
  IND_S06 as S06,
  IND_S07 as S07,
  IND_S09 as S09,
  IND_S10 as S10,
  IND_S12 as S12,
  IND_S14 as S14,
  IND_S17 as S17,
  IND_S22 as C,
} from "../../components/hypotheses-ind.js";
import meta from "./ComparatifStatuts.meta.js";

const pc = (n) => `${String(n).replace(".", ",")} %`;
const dec = (n, d = 3) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const nb = (n) => n.toLocaleString("fr-FR");

export default function ComparatifStatuts() {
  const pass = PER_PLAFOND.pass2026;
  const rev = S02.exempleRevenu; // 30 000 €, exemple illustratif
  const ans = S02.exempleAnnees;
  // TNS (artisan, commerçant, gérant) : base 17,87 % jusqu'à 1 PASS, RCI tranche 1
  const ptsTns = Math.floor((rev * S01.tauxRci1) / 100 / S01.valeurAchatPointRci);
  const renteTns = Math.round(ptsTns * S01.valeurServicePointRci);
  // Micro-entrepreneur : prestations de services BIC, chiffre d'affaires = rev
  const forfaitMicro = (rev * S03.tauxServicesBic) / 100;
  const revCotiseMicro = (forfaitMicro * S03.repartitionBase) / S03.tauxCotisationRetraiteBase;
  const trimMicro = Math.min(S03.trimestresMaxAn, Math.floor(revCotiseMicro / S03.revenuTrimestre));
  const ptsMicro = Math.floor((forfaitMicro * S03.repartitionComplementaire) / S03.valeurAcquisitionPointRci);
  const renteMicro = Math.round(ptsMicro * S01.valeurServicePointRci);
  // Assimilé salarié : Agirc-Arrco tranche 1
  const ptsAssim = Math.floor(((rev * AA.tauxCalculPointsT1) / 100 / AA.valeurAchatPoint2026) * 10) / 10;
  const renteAssim = Math.round(ptsAssim * AA.valeurServicePoint);
  const trimTns = Math.min(4, Math.floor(rev / S01.revenuTrimestre));
  const trimAssim = Math.min(S05.maxTrimestresAn, Math.floor(rev / S05.revenuTrimestre));
  const baseTauxPlein = Math.round((Math.min(rev, pass) * S02.tauxPleinBase) / 100);
  const plancherPer = Math.round((PER_PLAFOND.pass2025 * PER_PLAFOND.tauxPlancherPass) / 100);

  return (
    <>
      <EnTeteInd
        h1={meta.h1 || meta.title}
        sub="Artisan, commerçant, micro-entrepreneur, gérant majoritaire, président de SASU : quel régime, quelle assiette, quels trimestres et quels points, comparés en tableaux avec les chiffres 2026. Aucun statut n'est présenté comme préférable."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un TNS (artisan, commerçant, micro-entrepreneur, gérant majoritaire) cotise au régime de base et au régime complémentaire des indépendants ; un président de SAS ou de SASU rémunéré, assimilé salarié, cotise au régime général et à l'Agirc-Arrco. Dans tous les cas, un trimestre se valide à {euros(S01.revenuTrimestre)} de revenu cotisé ou de rémunération en {S01.annee}, dans la limite de {S03.trimestresMaxAn} par an. Ce qui change : l'assiette et le coût des cotisations. Cette page compare des droits à la retraite ; elle ne recommande aucun statut.
          </EnBref>
          <Sommaire
            items={[
              ["regimes", "Quels régimes de retraite pour chaque statut ?"],
              ["assiette", "Sur quoi chaque statut cotise-t-il ?"],
              ["trimestres", "Comment valide-t-on ses trimestres selon le statut ?"],
              ["points", "Comment la retraite complémentaire se constitue-t-elle ?"],
              ["exemple", "Un même montant, des droits différents : exemple chiffré"],
              ["age", "L'âge de départ et le taux plein changent-ils selon le statut ?"],
              ["protection", "Quelle protection pour le conjoint et en cas d'aléa ?"],
              ["epargne", "Quelle épargne retraite selon le statut ?"],
              ["choix", "Peut-on dire quel statut est préférable ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="TNS">
            travailleur non salarié : chef d'entreprise ou professionnel affilié à la Sécurité sociale des indépendants (artisan, commerçant, micro-entrepreneur, gérant majoritaire de SARL ou d'EURL), par opposition au dirigeant assimilé salarié, rattaché au régime général.
          </Definition>

          <h2 id="regimes">Quels régimes de retraite pour chaque statut ?</h2>
          <Reponse>
            Les artisans, commerçants, micro-entrepreneurs et gérants majoritaires relèvent du régime de base des indépendants, intégré au régime général depuis {S07.anneeIntegrationRegimeGeneral}, et du régime complémentaire RCI créé en {S07.anneeCreationRci}. Le président rémunéré de SAS ou de SASU relève du régime général et de l'Agirc-Arrco, comme un salarié, sans assurance chômage de principe.
          </Reponse>
          <Tableau
            colonnes={["Statut", "Régime de base et complémentaire", "Guide détaillé"]}
            lignes={C.statuts.map((s) => [
              s.libelle,
              s.regime,
              <span key={s.id}>
                <LienInd slug={s.slug} />
                {s.slugBis && (
                  <>
                    {" ; "}
                    <LienInd slug={s.slugBis} />
                  </>
                )}
              </span>,
            ])}
            legende="Régimes d'affiliation par statut (Service-public, fiches F33841, F23369, F38152 et F2302 ; Assurance retraite ; Agirc-Arrco, consultés en décembre 2026)."
          />
          <p>
            Le fonctionnement du régime des indépendants est détaillé dans <LienInd slug="regime-ssi-base-complementaire-independants" />. Le statut de conjoint collaborateur, qui obéit à des règles propres, est traité dans <LienInd slug="conjoint-collaborateur-retraite" />.
          </p>

          <h2 id="assiette">Sur quoi chaque statut cotise-t-il ?</h2>
          <Reponse>
            L'assiette diffère : le TNS cotise sur son revenu professionnel, le micro-entrepreneur sur un pourcentage de son chiffre d'affaires, le gérant majoritaire sur sa rémunération et sur une fraction de ses dividendes, le président de SASU sur sa seule rémunération brute. Les droits suivent les cotisations versées, pas le revenu global.
          </Reponse>
          <Tableau
            colonnes={["Statut", "Assiette des cotisations retraite", "Taux de base 2026"]}
            lignes={[
              ["Artisan, commerçant", C.statuts[0].assiette, `${pc(S01.tauxBase)} jusqu'à 1 PASS (${euros(pass)}), puis ${pc(S01.tauxBaseAuDela)}`],
              ["Micro-entrepreneur", C.statuts[1].assiette, `Forfait de ${pc(S03.tauxVente)} (vente) à ${pc(S03.tauxBncNonReglemente)} (libéral non réglementé) du chiffre d'affaires, dont ${pc(S03.repartitionBase)} affectés à la base pour la vente et les services BIC`],
              ["Gérant majoritaire", C.statuts[2].assiette, `${pc(S04.tauxBase)} jusqu'à 1 PASS, puis ${pc(S04.tauxBaseAuDela)}`],
              ["Président de SAS ou SASU", C.statuts[3].assiette, `Part salariale de ${pc(S05.tauxVieillessePlafonneeSalarie)} jusqu'à 1 PASS et ${pc(S05.tauxVieillesseDeplafonneeSalarie)} sur la totalité du salaire, la part patronale s'y ajoutant`],
            ]}
            legende="Taux 2026 des cotisations de retraite de base (Service-public F33841, F23369, F38152, F2302). Les taux ne sont pas comparables à eux seuls : l'assiette et le coût global de chaque statut diffèrent."
          />
          <p>
            La cotisation minimale de retraite de base est de {euros(S01.cotisationMinimaleBase)} en {S01.annee} pour les indépendants (assiette minimale de {euros(S01.assietteMinimaleBase)}), et elle valide trois trimestres. Les dividendes d'un gérant majoritaire n'entrent dans l'assiette que pour la fraction dépassant {S04.seuilDividendesPct} % du capital social détenu ; ceux d'un président de SASU n'y entrent pas. Voir <LienInd slug="salaire-dividendes-retraite-dirigeant" />.
          </p>

          <h2 id="trimestres">Comment valide-t-on ses trimestres selon le statut ?</h2>
          <Reponse>
            Le seuil est commun : {nb(S01.heuresParTrimestre)} heures de Smic horaire, soit {euros(S01.revenuTrimestre)} de revenu cotisé ou de rémunération brute en {S01.annee}, pour un trimestre et quatre au maximum par an. L'assiette retenue varie : revenu pour un TNS, revenu reconstitué à partir du chiffre d'affaires pour un micro-entrepreneur, salaire brut pour un assimilé salarié.
          </Reponse>
          <Tableau
            colonnes={["Statut", "Revenu requis pour 1 trimestre", "Revenu requis pour 4 trimestres", "Particularité"]}
            lignes={[
              ["Artisan, commerçant, gérant", euros(S01.revenuTrimestre), euros(S01.revenuQuatreTrimestres), `Cotisation minimale de base (${euros(S01.cotisationMinimaleBase)}) : ${S04.trimestresCotisationMinimale} trimestres`],
              ["Micro-entrepreneur", euros(S03.revenuTrimestre), euros(S03.revenuTrimestre * S03.trimestresMaxAn), "Revenu cotisé reconstitué à partir du chiffre d'affaires ; aucune cotisation sans chiffre d'affaires"],
              ["Président de SAS ou SASU", euros(S05.revenuTrimestre), euros(S05.revenuTrimestre * S05.maxTrimestresAn), "Rémunération brute ; sans salaire, aucun trimestre"],
            ]}
            legende={`Seuils de validation ${S01.annee} : ${nb(S01.heuresParTrimestre)} heures de Smic horaire de ${dec(S01.smicHoraire2026, 2)} € (Service-public F23369 ; Info Retraite).`}
          />
          <p>
            Le détail pour un micro-entrepreneur figure dans <LienInd slug="micro-entrepreneurs-retraite" />, qui montre le chiffre d'affaires nécessaire selon la catégorie d'activité.
          </p>

          <h2 id="points">Comment la retraite complémentaire se constitue-t-elle ?</h2>
          <Reponse>
            Les TNS cotisent au RCI : {pc(S01.tauxRci1)} jusqu'à {euros(S01.plafondRci1)}, puis {pc(S01.tauxRci2)} jusqu'à {euros(S01.plafondRci2)}. Les assimilés salariés cotisent à l'Agirc-Arrco, avec un taux de calcul des points de {pc(AA.tauxCalculPointsT1)} en tranche 1. Dans les deux cas, la cotisation achète des points dont la valeur de service fixe la rente annuelle.
          </Reponse>
          <Tableau
            colonnes={["Critère", "RCI (TNS)", "Agirc-Arrco (assimilé salarié)"]}
            lignes={[
              ["Taux tranche 1", `${pc(S01.tauxRci1)} jusqu'à ${euros(S01.plafondRci1)}`, `${pc(AA.tauxCalculPointsT1)} (taux de calcul des points), ${pc(AA.tauxCotisationT1.global)} de cotisation globale avec le taux d'appel de ${AA.tauxAppel} %`],
              ["Taux tranche 2", `${pc(S01.tauxRci2)} jusqu'à 4 PASS (${euros(S01.plafondRci2)})`, `${pc(AA.tauxCalculPointsT2)} (taux de calcul des points) de 1 à ${AA.multiplePassTranche2} PASS`],
              ["Valeur d'achat du point", `${dec(S01.valeurAchatPointRci)} € (2026)`, `${dec(AA.valeurAchatPoint2026, 4)} € (2026)`],
              ["Valeur de service du point", `${dec(S01.valeurServicePointRci)} € (au 1er janvier 2026)`, `${dec(AA.valeurServicePoint, 4)} € (depuis le 1er novembre 2026)`],
            ]}
            legende="Retraite complémentaire 2026 (circulaire Cnav 2025-31 ; Agirc-Arrco, circulaire 2025-16-SG-DRJ et communiqué du 14 octobre 2026). Les valeurs ne sont pas comparables directement : dates de valeur et définitions du point différentes."
          />

          <h2 id="exemple">Un même montant, des droits différents : exemple chiffré</h2>
          <Reponse>
            Pour un même montant annuel de {euros(rev)}, supposé constant, les droits annuels diffèrent selon la nature du revenu : revenu pour un TNS, chiffre d'affaires pour un micro-entrepreneur, salaire brut pour un assimilé salarié. L'exemple ci-dessous est pédagogique : il compare des droits, pas des coûts, et ne constitue ni une projection ni un conseil.
          </Reponse>
          <Tableau
            colonnes={["Statut (hypothèse)", "Trimestres validés par an", "Points complémentaires par an", "Rente annuelle brute d'une année de points"]}
            lignes={[
              [`TNS, revenu de ${euros(rev)}`, String(trimTns), String(ptsTns), euros(renteTns)],
              [`Micro-entrepreneur, services BIC, chiffre d'affaires de ${euros(rev)}`, String(trimMicro), String(ptsMicro), euros(renteMicro)],
              [`Assimilé salarié, salaire brut de ${euros(rev)}`, String(trimAssim), `environ ${String(ptsAssim).replace(".", ",")}`, euros(renteAssim)],
            ]}
            legende={`Hypothèses : montant annuel de ${euros(rev)} constant, paramètres ${S01.annee}, valeur du point supposée constante ; micro-entrepreneur en prestations de services BIC (forfait de ${pc(S03.tauxServicesBic)}) ; assimilé salarié en tranche 1 Agirc-Arrco, hors CEG, CET et majorations. Les cotisations versées ne sont pas les mêmes dans les trois cas.`}
          />
          <p>
            À titre d'ordre de grandeur, avec une carrière complète au même niveau pendant {ans} ans, une pension de base à taux plein de {pc(S02.tauxPleinBase)} du revenu annuel moyen retenu représenterait {euros(baseTauxPlein)} par an pour un revenu cotisé moyen de {euros(rev)}, sous réserve de la durée d'assurance. Pour un micro-entrepreneur, le revenu cotisé est reconstitué à partir du chiffre d'affaires et reste inférieur à celui-ci. Le revenu annuel moyen retient les {S02.nbAnneesRam} meilleures années et il est plafonné au PASS. La pension complémentaire dépend ensuite de l'ensemble des points acquis. Aucun taux futur ni valeur de point future n'est garanti.
          </p>

          <h2 id="age">L'âge de départ et le taux plein changent-ils selon le statut ?</h2>
          <Reponse>
            Non. L'âge légal dépend de la génération ({S17.ageLegalNes1969} ans pour les nés à partir de 1969), la durée requise est de {S07.dureeRequise} trimestres pour les générations 1966 et suivantes, et le taux plein est automatique à {S07.ageTauxPleinAuto} ans. La décote est de {pc(S07.decotePctParTrimestre)} par trimestre manquant, {S07.decoteMaxTrimestres} au plus. L'Agirc-Arrco applique ses propres coefficients.
          </Reponse>
          <Tableau
            colonnes={["Génération", "Âge légal (retraites à effet à partir du 1er septembre 2026)", "Durée requise (trimestres)"]}
            lignes={S01.ages.map(([g, a, t]) => [g, a, String(t)])}
            legende="Âge légal et durée d'assurance pour le taux plein (Cnav, circulaire 2026-07, annexe 1 ; Service-public A18825)."
          />
          <p>
            La retraite complémentaire des assimilés salariés se calcule selon le barème Agirc-Arrco : un départ anticipé entraîne des coefficients de minoration (par exemple {AA.coefficientAnticipation62Ans} à 62 ans sans taux plein) qui diffèrent des règles du régime des indépendants. Le cumul emploi-retraite a aussi ses spécificités : à partir de 2027, le seuil de {euros(S12.seuil2027)} s'applique entre l'âge légal et {S12.age67} ans, avec une réduction de {S12.reductionPct} % du dépassement. Voir <LienInd slug="cumul-emploi-retraite-independant" /> et <LienInd slug="rachat-trimestres-independants" /> : le rachat dit « Madelin » porte sur les {S10.anneesRachetables} dernières années et concerne les travailleurs indépendants, pas les conjoints collaborateurs.
          </p>

          <h2 id="protection">Quelle protection pour le conjoint et en cas d'aléa ?</h2>
          <Reponse>
            Pour les indépendants, la pension de réversion est de {S14.tauxReversionBase} % de la retraite de base et {S14.tauxReversionComplementaire} % de la retraite complémentaire du défunt, sous condition d'âge ({S14.ageMinReversion} ans) et de ressources. Le capital décès d'un indépendant en activité représente {S14.capitalDecesActifPctPass} % du PASS. Les assimilés salariés relèvent des règles du régime général.
          </Reponse>
          <p>
            Ces règles dépendent du statut du défunt, de la situation du conjoint et de la date du décès. Le détail, avec les plafonds de ressources {S14.annee}, figure dans <LienInd slug="protection-conjoint-independant" />. Le conjoint qui participe à l'activité relève de statuts distincts, avec une durée maximale de {S06.dureeMaxStatutAns} ans pour le conjoint collaborateur (Code de commerce, art. L121-4) : voir <LienInd slug="conjoint-collaborateur-retraite" />. L'assurance chômage obéit à des règles distinctes selon les statuts : le président de SAS ou de SASU n'en bénéficie pas de principe (France Travail).
          </p>

          <h2 id="epargne">Quelle épargne retraite selon le statut ?</h2>
          <Reponse>
            Le PER est ouvert à tous les statuts. Pour les non-salariés, la déduction se calcule sur le bénéfice, avec un complément de {pc(S09.complementTnsPct)} sur la fraction comprise entre 1 et {PER_PLAFOND.multiplePassMaximum} PASS ; le plancher de déduction est de {euros(plancherPer)} pour les versements 2026. Le Madelin est fermé aux nouvelles souscriptions depuis le {PL_S11.dateFermetureMadelin}.
          </Reponse>
          <p>
            Les versements restent bloqués jusqu'à la retraite, hors cas de déblocage anticipé, et les supports en unités de compte exposent à un risque de perte en capital ; la fiscalité de sortie s'ajoute à l'avantage d'entrée. Les versements ne sont plus déductibles à partir de {PER_PLAFOND.ageFinDeduction} ans depuis le 1er janvier 2026. Plafonds, report et exemples chiffrés : <LienInd slug="per-madelin-tns-independants" /> et <LienInd slug="deduction-fiscale-retraite-independants" />. Pour un panorama des enveloppes, voir aussi <Link to="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour un indépendant</Link>.
          </p>

          <h2 id="choix">Peut-on dire quel statut est préférable pour la retraite ?</h2>
          <Reponse>
            Non. Le statut se choisit d'abord selon l'activité, les besoins de protection, la fiscalité, le coût des cotisations et le projet de l'entreprise. Pour la retraite, seules comptent les cotisations réellement versées et la carrière. Chaque statut génère des droits ; leur niveau se vérifie sur le relevé de carrière et se simule selon la situation.
          </Reponse>
          <p>
            Les écarts d'assiette signifient qu'une comparaison à rémunération égale ne dit rien du revenu net disponible. Une décision de statut se prend avec un expert-comptable ou un avocat. Pour situer sa trajectoire, voir <LienInd slug="pension-moyenne-taux-remplacement-independants" />, le <Link to="/simulateur-retraite">simulateur de retraite</Link> ou le <LienInd slug="offre-bilan-retraite-independants" />.
          </p>

          <ARetenir
            points={[
              `Même seuil de trimestre pour tous en ${S01.annee} : ${euros(S01.revenuTrimestre)} de revenu cotisé ou de rémunération pour 1 trimestre, ${S03.trimestresMaxAn} par an au maximum.`,
              "TNS : régime de base et RCI ; assimilé salarié : régime général et Agirc-Arrco. L'assiette et le coût des cotisations diffèrent.",
              "Sans rémunération, un président de SASU ne valide ni trimestre ni point ; les dividendes comptent selon le statut.",
              `Âge légal, durée requise et taux plein à ${S07.ageTauxPleinAuto} ans sont communs. Aucun statut n'est désigné comme préférable.`,
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public — retraite de l'entrepreneur individuel (F33841)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F33841" },
              { label: "Service-public — retraite du micro-entrepreneur (F23369)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F23369" },
              { label: "Service-public — protection sociale du dirigeant de société (F38152)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F38152" },
              { label: "Service-public — président de SAS ou de SASU (F2302)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F2302" },
              { label: "Assurance retraite — circulaires Cnav 2025-31 et 2026-07", url: "https://legislation.lassuranceretraite.fr" },
              { label: "Agirc-Arrco — le mandataire social", url: "https://www.agirc-arrco.fr" },
              { label: "Info Retraite — glossaire et seuil de validation", url: "https://www.info-retraite.fr" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={[
              "artisans-retraite-ssi",
              "commercants-retraite-ssi",
              "micro-entrepreneurs-retraite",
              "gerant-majoritaire-retraite-tns",
              "dirigeant-assimile-salarie-retraite",
              "regime-ssi-base-complementaire-independants",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/retraite-independants-per-ou-madelin", "Retraite des indépendants : PER ou Madelin"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite d'indépendant." />
    </>
  );
}
