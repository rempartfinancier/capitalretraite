import { useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { AGIRC_ARRCO, euros } from "../../components/hypotheses.js";
import { SAL_S08, SAL_S18, SAL_S24 as C } from "../../components/hypotheses-sal.js";
import { fourchetteTauxLibre, simuler } from "../../lib/pl-simulateur.js";
import meta from "./SimulateurRetraiteSalarie.meta.js";

const P = C.parametres;
const A = AGIRC_ARRCO;
const D = C.defauts;

const pc = (n) => `${String(Math.round(n * 10) / 10).replace(".", ",")} %`;
const fourchette = (f) => (Math.round(f.bas) === Math.round(f.haut) ? `environ ${euros(f.bas)}` : `entre ${euros(f.bas)} et ${euros(f.haut)}`);
const num = (v) => (String(v).trim() === "" ? NaN : Number(String(v).replace(",", ".")));
const fini = (n) => typeof n === "number" && Number.isFinite(n);

// Estimation de la pension brute mensuelle d'un salarié du privé : salaire constant en euros de 2026,
// liquidation supposée au taux plein (aucune décote ni surcote). Aucun taux de remplacement n'est inventé.
function estimerPension(salaire, annees) {
  if (!fini(salaire) || salaire <= 0 || !fini(annees) || annees < 1 || annees > 50) return null;
  const trAn = Math.min(P.trimestresMaxAn, Math.max(0, Math.floor(salaire / P.revenuTrimestre)));
  const trimestres = Math.min(P.dureeRequise, trAn * annees);
  const base = (Math.min(salaire, A.pass2026) * (P.tauxPleinPct / 100) * Math.min(1, trimestres / P.dureeRequise)) / 12;
  const t1 = Math.min(salaire, A.pass2026);
  const t2 = Math.max(0, Math.min(salaire, A.pass2026 * A.multiplePassTranche2) - A.pass2026);
  const pointsAn = (t1 * (A.tauxCalculPointsT1 / 100) + t2 * (A.tauxCalculPointsT2 / 100)) / A.valeurAchatPoint2026;
  const compl = (pointsAn * annees * A.valeurServicePoint) / 12;
  const salaireMensuel = salaire / 12;
  return { base, compl, pension: base + compl, trimestres, salaireMensuel, tauxPct: ((base + compl) / salaireMensuel) * 100 };
}

function simulerSal(e) {
  const est = estimerPension(e.salaire, e.annees);
  if (!est) return { ok: false, problemes: ["salaire"] };
  const taux = e.mode === "libre" ? e.tauxLibrePct : est.tauxPct;
  const tr = fourchetteTauxLibre(taux, C.margeTauxPts);
  if (!tr) return { ok: false, problemes: ["tauxRemplacement"] };
  const r = simuler(
    { revenuNetMensuel: est.salaireMensuel, age: e.age, ageDepart: e.ageDepart, epargneExistante: e.epargne, rendementPct: e.rendementPct,
      inflationPct: e.inflationPct, objectifPct: e.objectifPct, dureeRetraiteAns: e.dureeRetraiteAns, trBasPct: tr.bas, trHautPct: tr.haut },
    { ecartRendementPts: C.ecartRendementPts }
  );
  return r.ok ? { ...r, estimation: est, tr, source: e.mode === "libre" ? "saisie" : "formule" } : r;
}

function Champ({ label, aide, value, onChange, suffixe, min, max, step = 1, erreur }) {
  const id = useId();
  return (
    <div className="sim-champ">
      <label htmlFor={id} className="sim-label">{label}</label>
      <span className="sim-input-wrap">
        <input id={id} type="number" inputMode="decimal" value={value} min={min} max={max} step={step}
          aria-invalid={erreur ? "true" : undefined} aria-describedby={`${id}-aide`}
          onChange={(e) => onChange(e.target.value)} />
        {suffixe && <span className="sim-suffixe" aria-hidden="true">{suffixe}</span>}
      </span>
      <small id={`${id}-aide`} className={erreur ? "erreur" : undefined}>{erreur ? `Valeur à corriger. ${aide}` : aide}</small>
    </div>
  );
}

export default function SimulateurRetraiteSalarie() {
  const idMode = useId();
  const [mode, setMode] = useState("estime");
  const [f, setF] = useState({
    salaire: String(D.salaireAnnuel), annees: String(D.annees), tauxLibre: "",
    age: String(D.age), ageDepart: String(D.ageDepart), epargne: String(D.epargneExistante),
    rendement: String(D.rendementPct), inflation: String(D.inflationPct), objectif: String(D.objectifPct), duree: String(D.dureeRetraiteAns),
  });
  const maj = (k) => (v) => setF((x) => ({ ...x, [k]: v }));

  const r = useMemo(
    () =>
      simulerSal({ mode, salaire: num(f.salaire), annees: num(f.annees), tauxLibrePct: num(f.tauxLibre), age: num(f.age), ageDepart: num(f.ageDepart),
        epargne: num(f.epargne), rendementPct: num(f.rendement), inflationPct: num(f.inflation), objectifPct: num(f.objectif), dureeRetraiteAns: num(f.duree) }),
    [mode, f]
  );
  const err = (k) => !r.ok && r.problemes.includes(k);
  const libreManquant = mode === "libre" && !r.ok && r.problemes.includes("tauxRemplacement");

  return (
    <>
      <EnTeteSal h1={meta.h1} sub="Un outil pédagogique pour situer, en fourchette, l'écart entre votre salaire actuel et votre retraite estimée (régime général et Agirc-Arrco), puis l'effort d'épargne mensuel qui pourrait le combler, selon vos propres hypothèses." />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Cette simulation pédagogique est non contractuelle et ne constitue pas un conseil en investissement. La pension est estimée par les formules du régime général et de l'Agirc-Arrco (paramètres {C.annee}, salaire constant sur la carrière, départ supposé au taux plein), ou à partir du taux que vous saisissez. Rien n'est une prévision, et tout placement comporte un risque de perte en capital.
          </EnBref>
          <Sommaire items={[["simulateur", "Le simulateur"], ["resultat", "Votre fourchette"], ["estimation", "Comment la pension est-elle estimée ?"], ["lecture", "Comment lire la fourchette obtenue ?"], ["limites", "Que ne prend pas en compte ce simulateur ?"], ["ecart", "Que faire d'un écart constaté ?"], ["hypotheses", "Hypothèses retenues"], ["faq", "Questions fréquentes"], ["sources", "Sources"]]} />

          <h2 id="simulateur">Le simulateur</h2>
          <form className="sim-form" onSubmit={(e) => e.preventDefault()} aria-label="Simulateur de retraite pour salarié">
            <div className="sim-champ">
              <label htmlFor={idMode} className="sim-label">Origine du taux de remplacement</label>
              <span className="sim-input-wrap">
                <select id={idMode} value={mode} onChange={(e) => setMode(e.target.value)}>
                  <option value="estime">Estimé d'après les formules des régimes</option>
                  <option value="libre">Saisi par moi (estimation officielle d'Info-retraite)</option>
                </select>
              </span>
              <small>Dans les deux cas, une marge de ± {C.margeTauxPts} points est appliquée au taux retenu.</small>
            </div>
            <Champ label="Salaire brut annuel (€)" suffixe="€" min={0} step={1000} value={f.salaire} onChange={maj("salaire")} aide="Salaire brut annuel constant, en euros d'aujourd'hui, primes comprises." erreur={err("salaire")} />
            <Champ label="Années de carrière à ce niveau de salaire" suffixe="ans" min={1} max={50} value={f.annees} onChange={maj("annees")} aide="Entre 1 et 50 ans. Salaire supposé constant, en euros d'aujourd'hui." erreur={err("salaire")} />
            {mode === "libre" && (
              <Champ label="Taux de remplacement estimé (%)" suffixe="%" min={0} max={100} step={0.5} value={f.tauxLibre} onChange={maj("tauxLibre")}
                aide="Pension brute estimée rapportée à votre salaire brut, d'après votre estimation officielle (Info-retraite)." erreur={libreManquant && f.tauxLibre !== ""} />
            )}
            <Champ label="Votre âge" suffixe="ans" min={18} max={80} value={f.age} onChange={maj("age")} aide="Entre 18 et 80 ans." erreur={err("age")} />
            <Champ label="Âge de départ envisagé" suffixe="ans" min={50} max={80} value={f.ageDepart} onChange={maj("ageDepart")} aide="Au moins égal à votre âge actuel. Hypothèse de calcul modifiable." erreur={err("ageDepart")} />
            <Champ label="Épargne existante dédiée à la retraite (€)" suffixe="€" min={0} step={1000} value={f.epargne} onChange={maj("epargne")} aide="Indiquez 0 si vous n'en avez pas." erreur={err("epargne")} />
            <Champ label="Rendement annuel hypothétique (%)" suffixe="%" min={-5} max={15} step={0.5} value={f.rendement} onChange={maj("rendement")} aide="Hypothèse de calcul que vous choisissez, jamais une prévision. Testez aussi une valeur prudente." erreur={err("rendement")} />
            <Champ label="Inflation annuelle hypothétique (%)" suffixe="%" min={-2} max={15} step={0.5} value={f.inflation} onChange={maj("inflation")} aide="Les résultats sont exprimés en euros d'aujourd'hui." erreur={err("inflation")} />
            <Champ label="Niveau de revenu à maintenir (% du salaire brut)" suffixe="%" min={1} max={120} value={f.objectif} onChange={maj("objectif")} aide="Objectif personnel, pas une norme." erreur={err("objectif")} />
            <Champ label="Durée de la retraite à financer (années)" suffixe="ans" min={5} max={45} value={f.duree} onChange={maj("duree")} aide="Entre 5 et 45 ans." erreur={err("duree")} />
          </form>

          <h2 id="resultat">Votre fourchette</h2>
          <div aria-live="polite" role="region" aria-label="Résultat de la simulation">
            {libreManquant && <p>Saisissez un taux de remplacement compris entre 0 et 100 % pour afficher le résultat. Tant que ce taux manque, aucun chiffre n'est avancé.</p>}
            {!r.ok && !libreManquant && <p>Certaines valeurs saisies sont à corriger (champs signalés ci-dessus) : le calcul est suspendu.</p>}
            {r.ok && (
              <>
                <ul>
                  {r.source === "formule" && (
                    <li>
                      Pension brute estimée à taux plein, hypothèse centrale : {euros(r.estimation.pension)} par mois, dont {euros(r.estimation.base)} de retraite de base et {euros(r.estimation.compl)} d'Agirc-Arrco, soit {pc(r.estimation.tauxPct)} du salaire brut.
                    </li>
                  )}
                  <li>Pension brute retenue : {fourchette(r.pension)} par mois, soit {pc(r.tr.bas)} à {pc(r.tr.haut)} de votre salaire brut ({euros(r.estimation.salaireMensuel)} par mois).</li>
                  <li>Revenu visé à la retraite : environ {euros(r.cible)} par mois.</li>
                  <li>Écart mensuel à combler : {r.ecart.haut === 0 ? "aucun dans ces hypothèses" : fourchette(r.ecart)}.</li>
                  {r.ecart.haut > 0 && (
                    <>
                      <li>Capital correspondant au départ, pour {f.duree} ans de retraite : {fourchette(r.capitalNecessaire)}.</li>
                      <li>Effort d'épargne mensuel, sur {r.annees} an{r.annees > 1 ? "s" : ""} : {r.versementMensuel.haut === 0 ? "nul dans ces hypothèses (votre épargne existante suffit)" : fourchette(r.versementMensuel)}.</li>
                    </>
                  )}
                </ul>
                <p>
                  La borne basse combine la pension la plus élevée et un rendement supérieur de {C.ecartRendementPts} point à votre hypothèse ; la borne haute, la pension la plus faible et un rendement inférieur de {C.ecartRendementPts} point. Résultat en euros d'aujourd'hui, pension brute avant prélèvements sociaux et impôt, avant fiscalité et frais de l'épargne. {r.source === "formule" && "L'estimation par formule suppose un salaire constant et une carrière à taux plein : elle peut s'écarter sensiblement d'une carrière réelle. "}<strong>Estimation pédagogique, non contractuelle : ce n'est ni une prévision ni une garantie.</strong>
                </p>
              </>
            )}
          </div>

          <h2 id="estimation">Comment la pension est-elle estimée ?</h2>
          <Reponse>
            Le simulateur applique les formules aux paramètres {C.annee} : retraite de base égale à {P.tauxPleinPct} % du salaire annuel moyen plafonné au PASS, proratisée sur {P.dureeRequise} trimestres, plus les points Agirc-Arrco acquis chaque année. Le taux de remplacement est le rapport entre cette pension brute et le salaire brut, sans décote ni surcote.</Reponse>
          <Definition terme="Taux de remplacement">Rapport entre la pension perçue à la retraite et le revenu d'activité d'avant, exprimé en pourcentage ; ici, pension brute estimée rapportée au salaire brut.</Definition>
          <p>
            Le fonctionnement des deux étages est détaillé dans <LienSal slug="regime-general-agirc-arrco-salaries" />. Les repères de pension réelle et les taux de remplacement des cas types du COR figurent dans <LienSal slug="pension-moyenne-taux-remplacement-salaries" /> : la DREES chiffre par exemple à {euros(SAL_S18.pensionRegimeGeneral)} brut par mois la pension moyenne des retraités du régime général à titre principal, fin {SAL_S18.anneeDonnees}. Ce sont des moyennes, pas un objectif ni un résultat pour une situation donnée.
          </p>

          <h2 id="lecture">Comment lire la fourchette obtenue ?</h2>
          <Reponse>
            La fourchette traduit l'incertitude sur la pension et sur les rendements : une marge de {C.margeTauxPts} points sur le taux de remplacement, {C.ecartRendementPts} point sur le rendement. Ses bornes ne sont pas des scénarios garantis. Un effort d'épargne affiché n'est pas une recommandation : il suppose un rendement non garanti et un risque de perte en capital.</Reponse>
          <p>
            Selon l'enveloppe, les frais, la fiscalité et la disponibilité des fonds diffèrent : voir <LienSal slug="per-individuel-salarie" /> et <LienSal slug="comparatif-per-assurance-vie-immobilier-salaries" />.
          </p>

          <h2 id="limites">Que ne prend pas en compte ce simulateur ?</h2>
          <Reponse>
            Le simulateur ignore votre relevé de carrière réel : variations de salaire, temps partiel, chômage, trimestres d'autres régimes, majorations pour enfants, décote ou surcote, rachat de trimestres, coefficient de solidarité Agirc-Arrco, évolution de la valeur du point et autres revenus du foyer. L'estimation d'Info-retraite reste la référence pour votre pension.</Reponse>
          <p>
            Pour situer les étapes à anticiper avant le départ, voir <LienSal slug="calendrier-preparation-retraite-salarie" />.
          </p>

          <h2 id="ecart">Que faire d'un écart constaté ?</h2>
          <Reponse>
            Un écart ne dicte aucune décision. Selon la situation, il peut conduire à vérifier son relevé de carrière, à examiner un rachat de trimestres, la déduction fiscale des versements ou des enveloppes d'épargne dont les frais, la fiscalité et la disponibilité diffèrent. Chacune comporte des risques et des contreparties à comparer.</Reponse>
          <p>
            Pour confronter ces ordres de grandeur à votre dossier, un <LienSal slug="offre-bilan-retraite-salaries">bilan retraite pour salarié</LienSal> permet d'examiner votre situation. Le <Link to="/simulateur-retraite">simulateur général du site</Link> et le guide <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">pour estimer sa pension</Link> proposent d'autres angles.
          </p>

          <h2 id="hypotheses">Hypothèses retenues</h2>
          <ul>
            <li>Paramètres {C.annee} : taux plein de {P.tauxPleinPct} %, durée requise de {P.dureeRequise} trimestres, salaire annuel moyen calculé sur les {P.nombreMeilleuresAnnees} meilleures années et plafonné au PASS ({euros(A.pass2026)}), un trimestre validé par tranche de {euros(P.revenuTrimestre)} de salaire annuel ({P.heuresSmicParTrimestre} heures de Smic à {String(P.smicHoraire).replace(".", ",")} €), dans la limite de {P.trimestresMaxAn} par an.</li>
            <li>Agirc-Arrco : valeur d'achat du point de {String(A.valeurAchatPoint2026).replace(".", ",")} € ({C.annee}), valeur de service de {String(A.valeurServicePoint).replace(".", ",")} € (depuis le 1er novembre 2026), taux de calcul des points de {String(A.tauxCalculPointsT1).replace(".", ",")} % en tranche 1 et de {A.tauxCalculPointsT2} % en tranche 2.</li>
            <li>Âge de départ : valeur de saisie modifiable, qui n'est pas présentée comme l'âge légal de votre génération ; le calendrier de la réforme de 2023 ayant été suspendu par la loi de financement de la sécurité sociale pour 2026, l'âge applicable se vérifie sur Service-public (fiche F14043). Le Smic horaire retenu est celui du 1er janvier 2026, à reconfirmer sur Service-public.</li>
            <li>Salaire constant, en euros d'aujourd'hui, pendant le nombre d'années indiqué ; liquidation supposée au taux plein, sans décote, surcote ni coefficient de solidarité.</li>
            <li>Taux de remplacement : estimé ou saisi, avec une marge de ± {C.margeTauxPts} points ; rendement choisi par vous, variation de ± {C.ecartRendementPts} point, rendement réel déduit de l'inflation saisie.</li>
            <li>Versements mensuels constants en euros d'aujourd'hui, jusqu'à l'âge de départ ; capital épuisé à la fin de la durée de retraite indiquée.</li>
            <li>Non pris en compte : frais, impôts et prélèvements sociaux, évolution de la valeur des points, trimestres manquants, majorations, réversion, autres revenus du foyer. Durée de carrière de référence : {SAL_S08.dureeCarriereAnnees} ans.</li>
          </ul>

          <ARetenir points={[
            "La pension est estimée par les formules du régime général et de l'Agirc-Arrco, ou à partir du taux que vous saisissez.",
            "Le résultat est une fourchette pédagogique, en euros d'aujourd'hui, jamais une prévision ni une garantie.",
            "L'estimation officielle d'Info-retraite fait foi pour votre pension ; tout placement comporte un risque de perte en capital.",
          ]} />
          <EncadreConformiteSal>
            Simulation pédagogique, non contractuelle, qui ne constitue pas un conseil en investissement ni une recommandation personnalisée. Les résultats dépendent d'hypothèses que vous choisissez et ne sont ni des prévisions ni des garanties. Tout placement comporte un risque de perte partielle ou totale du capital, et les performances passées ne préjugent pas des performances futures. Pour votre pension, l'estimation d'Info-retraite fait foi.
          </EncadreConformiteSal>
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public, calcul de la retraite de base du salarié (fiche F21552)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F21552" },
              { label: "Service-public, retraite complémentaire Agirc-Arrco du salarié (fiche F15396)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F15396" },
              { label: "Agirc-Arrco, valeur du point et paramètres de la retraite complémentaire", url: "https://www.agirc-arrco.fr" },
              { label: "Assurance retraite, estimer sa retraite", url: "https://www.lassuranceretraite.fr" },
              { label: "Info-retraite : estimation officielle de votre pension", url: "https://www.info-retraite.fr" },
            ]}
            consultees="décembre 2026"
          />
          <LiensSal
            slugs={["regime-general-agirc-arrco-salaries", "pension-moyenne-taux-remplacement-salaries", "per-individuel-salarie", "comparatif-per-assurance-vie-immobilier-salaries", "calendrier-preparation-retraite-salarie", "offre-bilan-retraite-salaries"]}
            autres={[["/salaries", "Espace salariés"], ["/bilan-retraite", "Bilan retraite"], ["/simulateur-retraite", "Simulateur retraite"], ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension"]]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de salarié." />
    </>
  );
}
