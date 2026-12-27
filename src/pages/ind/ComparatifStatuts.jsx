import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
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
        sub="Artisan, commerçant, micro-entrepreneur, gérant majoritaire, président de SASU : ce que chacun cotise et ce que cela lui rapporte, en tableaux, avec les chiffres 2026."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Tous les statuts valident un trimestre au même prix : {euros(S01.revenuTrimestre)} de revenu cotisé ou de salaire en {S01.annee}, {S03.trimestresMaxAn} par an au maximum. Ce qui les sépare, c'est la somme sur laquelle on cotise, et la caisse complémentaire : le RCI pour les artisans, commerçants, micro-entrepreneurs et gérants majoritaires, l'Agirc-Arrco pour les présidents de SAS ou de SASU rémunérés. Nous comparons ici des droits à la retraite, sans recommander de statut.
          </EnBref>
          <Sommaire
            items={[
              ["regimes", "Le régime de chaque statut"],
              ["assiette", "Sur quel revenu on cotise"],
              ["trimestres", "Le revenu requis pour valider ses trimestres"],
              ["points", "RCI ou Agirc-Arrco : les points comparés"],
              ["exemple", "Un même montant sous trois statuts : exemple chiffré"],
              ["age", "Âge de départ et taux plein : mêmes règles pour tous"],
              ["protection", "Conjoint, décès, chômage"],
              ["epargne", "Le PER selon le statut"],
              ["choix", "Faut-il choisir son statut pour la retraite ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="TNS">
            travailleur non salarié : chef d'entreprise ou professionnel affilié à la Sécurité sociale des indépendants (artisan, commerçant, micro-entrepreneur, gérant majoritaire de SARL ou d'EURL). Le dirigeant assimilé salarié, lui, est rattaché au régime général.
          </Definition>

          <h2 id="regimes">Le régime de chaque statut</h2>
          <Reponse>
            Il y a deux familles. Les artisans, commerçants, micro-entrepreneurs et gérants majoritaires ont le régime de base des indépendants, intégré au régime général depuis {S07.anneeIntegrationRegimeGeneral}, et le RCI, créé en {S07.anneeCreationRci}. Les présidents de SAS ou de SASU rémunérés ont la retraite des salariés : régime général et Agirc-Arrco, sans assurance chômage de principe.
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
            Le premier groupe est expliqué dans <LienInd slug="regime-ssi-base-complementaire-independants" />. Si votre conjoint travaille avec vous sans être salarié ni associé, il a son propre statut : voir <LienInd slug="conjoint-collaborateur-retraite" />.
          </p>

          <h2 id="assiette">Sur quel revenu on cotise</h2>
          <Reponse>
            Un artisan ou un commerçant cotise sur son revenu professionnel, un micro-entrepreneur sur un pourcentage de son chiffre d'affaires. Un gérant majoritaire cotise sur sa rémunération et sur une fraction de ses dividendes ; un président de SASU, uniquement sur son salaire brut. Ce sont ces cotisations qui créent les droits, quel que soit le revenu total.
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
            Un indépendant dont le revenu est très bas paie quand même une cotisation minimale de base, {euros(S01.cotisationMinimaleBase)} en {S01.annee} (assiette minimale de {euros(S01.assietteMinimaleBase)}), qui lui valide trois trimestres. Les dividendes d'un gérant majoritaire comptent pour la part qui dépasse {S04.seuilDividendesPct} % du capital social détenu ; ceux d'un président de SASU ne comptent jamais. Voir <LienInd slug="salaire-dividendes-retraite-dirigeant" />.
          </p>

          <h2 id="trimestres">Le revenu requis pour valider ses trimestres</h2>
          <Reponse>
            {nb(S01.heuresParTrimestre)} heures de Smic, soit {euros(S01.revenuTrimestre)} en {S01.annee}, pour un trimestre, et quatre au maximum par an : la règle vaut pour tous. Ce qui est comparé à ce seuil change : le revenu d'un TNS, le revenu reconstitué d'un micro-entrepreneur à partir de son chiffre d'affaires, le salaire brut d'un assimilé salarié.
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
            En micro-entreprise, le chiffre d'affaires nécessaire varie selon la catégorie d'activité ; il est calculé dans <LienInd slug="micro-entrepreneurs-retraite" />.
          </p>

          <h2 id="points">RCI ou Agirc-Arrco : les points comparés</h2>
          <Reponse>
            Dans les deux régimes, les cotisations achètent des points, et la valeur de service du point donne la rente annuelle. Au RCI, un TNS cotise {pc(S01.tauxRci1)} jusqu'à {euros(S01.plafondRci1)}, puis {pc(S01.tauxRci2)} jusqu'à {euros(S01.plafondRci2)}. À l'Agirc-Arrco, les points se calculent au taux de {pc(AA.tauxCalculPointsT1)} en tranche 1.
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

          <h2 id="exemple">Un même montant sous trois statuts : exemple chiffré</h2>
          <Reponse>
            Nous appliquons {euros(rev)} par an à trois situations : un revenu pour le TNS, un chiffre d'affaires pour le micro-entrepreneur, un salaire brut pour l'assimilé salarié. Le tableau montre les droits acquis en une année. Il ne dit rien du coût des cotisations, qui n'est pas le même dans les trois cas.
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
            Côté base, une carrière complète de {ans} ans à ce niveau, au taux plein de {pc(S02.tauxPleinBase)}, donnerait {euros(baseTauxPlein)} par an pour un revenu cotisé moyen de {euros(rev)}. Ce revenu moyen porte sur les {S02.nbAnneesRam} meilleures années et il est plafonné au PASS. Celui d'un micro-entrepreneur est reconstitué, donc inférieur à son chiffre d'affaires. La complémentaire s'ajoute, selon l'ensemble des points acquis. Ni les taux ni les valeurs de point futurs ne sont connus.
          </p>

          <h2 id="age">Âge de départ et taux plein : mêmes règles pour tous</h2>
          <Reponse>
            L'âge légal dépend de l'année de naissance ({S17.ageLegalNes1969} ans à partir de la génération 1969) et le statut n'y change rien. Le taux plein demande {S07.dureeRequise} trimestres à partir de la génération 1966, ou d'attendre {S07.ageTauxPleinAuto} ans. Sinon, la décote est de {pc(S07.decotePctParTrimestre)} par trimestre manquant, {S07.decoteMaxTrimestres} au plus.
          </Reponse>
          <Tableau
            colonnes={["Génération", "Âge légal (retraites à effet à partir du 1er septembre 2026)", "Durée requise (trimestres)"]}
            lignes={S01.ages.map(([g, a, t]) => [g, a, String(t)])}
            legende="Âge légal et durée d'assurance pour le taux plein (Cnav, circulaire 2026-07, annexe 1 ; Service-public A18825)."
          />
          <p>
            La différence se voit sur la complémentaire. L'Agirc-Arrco a ses propres coefficients de minoration en cas de départ anticipé, par exemple {AA.coefficientAnticipation62Ans} à 62 ans sans taux plein.
            </p>
            <p>
              Le cumul avec une activité change en 2027 : entre l'âge légal et {S12.age67} ans, la pension sera réduite de {S12.reductionPct} % des revenus au-delà de {euros(S12.seuil2027)}. Voir <LienInd slug="cumul-emploi-retraite-independant" />. Quant au rachat dit « Madelin », il porte sur les {S10.anneesRachetables} dernières années et s'adresse aux travailleurs indépendants, sans leurs conjoints collaborateurs : voir <LienInd slug="rachat-trimestres-independants" />.
          </p>

          <h2 id="protection">Conjoint, décès, chômage</h2>
          <Reponse>
            Au décès d'un indépendant, son conjoint peut toucher {S14.tauxReversionBase} % de la retraite de base et {S14.tauxReversionComplementaire} % de la complémentaire, sous condition d'âge ({S14.ageMinReversion} ans) et de ressources. Si l'indépendant était en activité, le capital décès représente {S14.capitalDecesActifPctPass} % du PASS. Les assimilés salariés suivent les règles du régime général.
          </Reponse>
          <p>
            Les plafonds de ressources {S14.annee} et les autres conditions sont dans <LienInd slug="protection-conjoint-independant" />. Le conjoint qui travaille dans l'entreprise peut être conjoint collaborateur, pendant {S06.dureeMaxStatutAns} ans au maximum (Code de commerce, art. L121-4) : voir <LienInd slug="conjoint-collaborateur-retraite" />. Le président de SAS ou de SASU, bien qu'assimilé salarié, n'a pas droit au chômage de principe (France Travail).
          </p>

          <h2 id="epargne">Le PER selon le statut</h2>
          <Reponse>
            Tout le monde peut ouvrir un PER, mais les non-salariés déduisent davantage : leur plafond se calcule sur le bénéfice, avec {pc(S09.complementTnsPct)} de plus sur la part comprise entre 1 et {PER_PLAFOND.multiplePassMaximum} PASS. Le plancher est de {euros(plancherPer)} pour les versements 2026. Le Madelin n'accepte plus de nouveaux souscripteurs depuis le {PL_S11.dateFermetureMadelin}.
          </Reponse>
          <p>
            L'argent est bloqué jusqu'à la retraite, hors cas de déblocage anticipé, la sortie est imposée et les unités de compte peuvent faire perdre du capital. Depuis le 1er janvier 2026, les versements ne sont plus déductibles à partir de {PER_PLAFOND.ageFinDeduction} ans. Les plafonds, le report et des exemples chiffrés sont dans <LienInd slug="per-madelin-tns-independants" /> et <LienInd slug="deduction-fiscale-retraite-independants" />. Voir aussi <Link to="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour un indépendant</Link>.
          </p>

          <h2 id="choix">Faut-il choisir son statut pour la retraite ?</h2>
          <Reponse>
            Non, ce serait prendre le problème à l'envers. L'activité, le besoin de protection, la fiscalité, le coût des cotisations et le projet de l'entreprise passent d'abord. Pour la retraite, ce sont les cotisations versées et la durée de carrière qui comptent, et tous les statuts permettent d'acquérir des droits.
          </Reponse>
          <p>
            À rémunération égale, le revenu net disponible n'est pas le même d'un statut à l'autre, et cette page ne le mesure pas. La décision se prend avec un expert-comptable ou un avocat. Pour savoir où vous en êtes, partez de votre relevé de carrière, puis voyez <LienInd slug="pension-moyenne-taux-remplacement-independants" />, le <Link to="/simulateur-retraite">simulateur de retraite</Link> ou le <LienInd slug="offre-bilan-retraite-independants">bilan retraite des indépendants</LienInd>.
          </p>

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
