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
      <EnTeteSal h1={meta.h1} sub="À partir de votre salaire brut, le simulateur estime votre retraite de base et votre Agirc-Arrco, la baisse de revenu à prévoir et l'épargne mensuelle qui la compenserait." />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Cette simulation pédagogique est non contractuelle et ne constitue pas un conseil en investissement. Elle applique les formules du régime général et de l'Agirc-Arrco (paramètres {C.annee}), avec un salaire constant sur la carrière et un départ supposé au taux plein. Vous pouvez aussi saisir votre propre taux. Rien n'est une prévision, et tout placement comporte un risque de perte en capital.
          </EnBref>
          <Sommaire items={[["simulateur", "Le simulateur"], ["resultat", "Votre fourchette"], ["estimation", "Le calcul de vos deux pensions"], ["lecture", "Pourquoi deux chiffres et pas un seul"], ["limites", "Ce qui manque au calcul"], ["ecart", "Réduire l'écart"], ["hypotheses", "Hypothèses retenues"], ["faq", "Questions fréquentes"], ["sources", "Sources"]]} />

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
            <Champ label="Rendement annuel hypothétique (%)" suffixe="%" min={-5} max={15} step={0.5} value={f.rendement} onChange={maj("rendement")} aide="Hypothèse de votre choix. Comparez avec une valeur prudente." erreur={err("rendement")} />
            <Champ label="Inflation annuelle hypothétique (%)" suffixe="%" min={-2} max={15} step={0.5} value={f.inflation} onChange={maj("inflation")} aide="Les résultats sont exprimés en euros d'aujourd'hui." erreur={err("inflation")} />
            <Champ label="Niveau de revenu à maintenir (% du salaire brut)" suffixe="%" min={1} max={120} value={f.objectif} onChange={maj("objectif")} aide="La part de votre salaire que vous souhaitez garder." erreur={err("objectif")} />
            <Champ label="Durée de la retraite à financer (années)" suffixe="ans" min={5} max={45} value={f.duree} onChange={maj("duree")} aide="Entre 5 et 45 ans." erreur={err("duree")} />
          </form>

          <h2 id="resultat">Votre fourchette</h2>
          <div aria-live="polite" role="region" aria-label="Résultat de la simulation">
            {libreManquant && <p>Saisissez un taux de remplacement compris entre 0 et 100 % pour afficher le résultat. Tant que ce taux manque, aucun chiffre n'est avancé.</p>}
            {!r.ok && !libreManquant && <p>Certaines valeurs sont à corriger dans les champs signalés ci-dessus. Le calcul reprendra ensuite.</p>}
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
                  Le chiffre le plus bas suppose la pension la plus élevée et un rendement supérieur de {C.ecartRendementPts} point à votre hypothèse ; le plus haut, la pension la plus faible et un rendement inférieur de {C.ecartRendementPts} point. Tout est en euros d'aujourd'hui, avec une pension brute avant prélèvements sociaux et impôt, et une épargne avant fiscalité et frais. {r.source === "formule" && "L'estimation par formule suppose un salaire constant et une carrière à taux plein : elle peut s'écarter sensiblement d'une carrière réelle. "}<strong>Estimation pédagogique, non contractuelle : ce n'est ni une prévision ni une garantie.</strong>
                </p>
              </>
            )}
          </div>

          <h2 id="estimation">Le calcul de vos deux pensions</h2>
          <Reponse>
            Pour la retraite de base, {P.tauxPleinPct} % du salaire annuel moyen plafonné au PASS, au prorata des trimestres sur {P.dureeRequise}. Pour la complémentaire, les points Agirc-Arrco acquis chaque année. Les paramètres sont ceux de {C.annee}. Le taux de remplacement compare le total brut à votre salaire brut, sans décote ni surcote.</Reponse>
          <Definition terme="Taux de remplacement">Rapport entre la pension perçue à la retraite et le revenu d'activité d'avant, exprimé en pourcentage ; ici, pension brute estimée rapportée au salaire brut.</Definition>
          <p>
            Le détail des deux régimes est dans <LienSal slug="regime-general-agirc-arrco-salaries" />. Pour comparer votre résultat à des pensions réelles et aux cas types du COR, voyez <LienSal slug="pension-moyenne-taux-remplacement-salaries" />. La DREES chiffre par exemple à {euros(SAL_S18.pensionRegimeGeneral)} brut par mois la pension moyenne des retraités du régime général à titre principal, fin {SAL_S18.anneeDonnees}. C'est une moyenne : votre pension dépendra de vos salaires et de vos trimestres.
          </p>

          <h2 id="lecture">Pourquoi deux chiffres et pas un seul</h2>
          <Reponse>
            Votre pension future et le rendement de votre épargne sont incertains. Nous appliquons donc une marge de {C.margeTauxPts} points au taux de remplacement et de {C.ecartRendementPts} point au rendement, sans garantir que la réalité tombera entre les deux. L'effort d'épargne affiché n'est pas une recommandation, et tout placement comporte un risque de perte en capital.</Reponse>
          <p>
            Pour savoir où placer cette épargne, comparez les frais, l'impôt et la disponibilité de l'argent dans <LienSal slug="per-individuel-salarie" /> et <LienSal slug="comparatif-per-assurance-vie-immobilier-salaries" />.
          </p>

          <h2 id="limites">Ce qui manque au calcul</h2>
          <Reponse>
            Un salaire qui progresse, un temps partiel, du chômage, des trimestres dans un autre régime, des enfants, une décote ou une surcote, un rachat de trimestres : rien de cela n'est compté. Le coefficient de solidarité Agirc-Arrco, l'évolution du point et les autres revenus du foyer non plus. L'estimation d'Info-retraite reste la référence.</Reponse>
          <p>
            Les vérifications à faire avant le départ, âge par âge, sont dans <LienSal slug="calendrier-preparation-retraite-salarie" />.
          </p>

          <h2 id="ecart">Réduire l'écart</h2>
          <Reponse>
            Ouvrez d'abord votre relevé de carrière : une erreur corrigée ne coûte rien. Étudiez ensuite un rachat de trimestres, la déduction fiscale des versements ou une épargne complémentaire. Les frais, la fiscalité et la disponibilité varient d'une solution à l'autre, et chacune comporte des risques à comparer avant de choisir.</Reponse>
          <p>
            Le <LienSal slug="offre-bilan-retraite-salaries">bilan retraite pour salarié</LienSal> reprend ce calcul à partir de vos relevés. Pour un autre point de vue, essayez le <Link to="/simulateur-retraite">simulateur général du site</Link> ou lisez le guide <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">pour estimer sa pension</Link>.
          </p>

          <h2 id="hypotheses">Hypothèses retenues</h2>
          <ul>
            <li>Paramètres {C.annee} : taux plein de {P.tauxPleinPct} %, durée requise de {P.dureeRequise} trimestres, salaire annuel moyen calculé sur les {P.nombreMeilleuresAnnees} meilleures années et plafonné au PASS ({euros(A.pass2026)}), un trimestre validé par tranche de {euros(P.revenuTrimestre)} de salaire annuel ({P.heuresSmicParTrimestre} heures de Smic à {String(P.smicHoraire).replace(".", ",")} €), dans la limite de {P.trimestresMaxAn} par an.</li>
            <li>Agirc-Arrco : valeur d'achat du point de {String(A.valeurAchatPoint2026).replace(".", ",")} € ({C.annee}), valeur de service de {String(A.valeurServicePoint).replace(".", ",")} € (depuis le 1er novembre 2026), taux de calcul des points de {String(A.tauxCalculPointsT1).replace(".", ",")} % en tranche 1 et de {A.tauxCalculPointsT2} % en tranche 2.</li>
            <li>Âge de départ : c'est vous qui le choisissez, et il ne correspond pas forcément à l'âge légal de votre génération. Le calendrier de la réforme de 2023 a été suspendu par la loi de financement de la sécurité sociale pour 2026 : vérifiez l'âge applicable sur Service-public (fiche F14043). Le Smic horaire retenu est celui du 1er janvier 2026, à reconfirmer sur Service-public.</li>
            <li>Salaire constant, en euros d'aujourd'hui, pendant le nombre d'années indiqué. Départ supposé au taux plein, sans décote, surcote ni coefficient de solidarité.</li>
            <li>Taux de remplacement estimé ou saisi, avec une marge de ± {C.margeTauxPts} points. Rendement choisi par vous, à ± {C.ecartRendementPts} point, inflation déduite.</li>
            <li>Versements mensuels constants en euros d'aujourd'hui, jusqu'à l'âge de départ. Le capital est épuisé à la fin de la durée de retraite indiquée.</li>
            <li>Non pris en compte : frais, impôts et prélèvements sociaux, évolution de la valeur des points, trimestres manquants, majorations, réversion, autres revenus du foyer. Durée de carrière de référence : {SAL_S08.dureeCarriereAnnees} ans.</li>
          </ul>

          <ARetenir points={[
            "La retraite de base est plafonnée, l'Agirc-Arrco fonctionne par points : le simulateur additionne les deux.",
            "Vous avez déjà une estimation officielle ? Saisissez votre taux, le résultat sera plus proche de votre carrière.",
            "Pour votre pension, c'est l'estimation d'Info-retraite qui fait foi.",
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
      <CtaBanner title="Un écart à combler avant la retraite ? Parlons-en 15 minutes." />
    </>
  );
}
