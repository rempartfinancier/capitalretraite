import { useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { EnBref, FaqSection, Reponse, Sommaire, Sources } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S23, PL_S30 as C } from "../../components/hypotheses-pl.js";
import { fourchetteTauxLibre, simuler } from "../../lib/pl-simulateur.js";
import meta from "./SimulateurRetraiteLiberal.meta.js";

const pc = (n) => `${String(Math.round(n * 10) / 10).replace(".", ",")} %`;
const fourchette = (f, fmt = euros) => (Math.round(f.bas) === Math.round(f.haut) ? `environ ${fmt(f.bas)}` : `entre ${fmt(f.bas)} et ${fmt(f.haut)}`);
const num = (v) => (String(v).trim() === "" ? NaN : Number(String(v).replace(",", ".")));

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

export default function SimulateurRetraiteLiberal() {
  const d = C.defauts;
  const idCaisse = useId();
  const [caisse, setCaisse] = useState("");
  const [trLibre, setTrLibre] = useState("");
  const [f, setF] = useState({
    revenu: String(d.revenuNetMensuel), age: String(d.age), ageDepart: String(d.ageDepart),
    epargne: String(d.epargneExistante), rendement: String(d.rendementPct), inflation: String(d.inflationPct),
    objectif: String(d.objectifPct), duree: String(d.dureeRetraiteAns),
  });
  const maj = (k) => (v) => setF((x) => ({ ...x, [k]: v }));
  const repere = C.tauxParCaisse[caisse];
  const caisseInfo = PL_S23.caisses.find((c) => c.sigle === caisse);

  const tr = repere ? { bas: repere.basPct, haut: repere.hautPct } : fourchetteTauxLibre(num(trLibre), C.margeTauxLibrePts);
  const r = useMemo(() => {
    if (!tr) return null;
    return simuler(
      { revenuNetMensuel: num(f.revenu), age: num(f.age), ageDepart: num(f.ageDepart), epargneExistante: num(f.epargne),
        rendementPct: num(f.rendement), inflationPct: num(f.inflation), objectifPct: num(f.objectif), dureeRetraiteAns: num(f.duree),
        trBasPct: tr.bas, trHautPct: tr.haut },
      { ecartRendementPts: C.ecartRendementPts }
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [f, caisse, trLibre]);
  const err = (k) => Boolean(r && !r.ok && r.problemes.includes(k));

  return (
    <>
      <EnTetePL h1={meta.h1} sub="Un outil pédagogique pour situer, en fourchette, l'écart entre votre revenu actuel et votre retraite estimée, puis l'effort d'épargne mensuel qui pourrait le combler, selon vos propres hypothèses." />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Cette simulation pédagogique est non contractuelle et ne constitue pas un conseil en investissement. Elle donne des ordres de grandeur sous des hypothèses que vous choisissez : ni le taux de remplacement ni le rendement saisis ne sont des prévisions, et tout placement comporte un risque de perte en capital.
          </EnBref>
          <Sommaire items={[["simulateur", "Le simulateur"], ["resultat", "Votre fourchette"], ["fonctionnement", "Comment fonctionne ce simulateur ?"], ["lecture", "Comment lire la fourchette obtenue ?"], ["hypotheses", "Hypothèses retenues"], ["faq", "Questions fréquentes"], ["sources", "Sources"]]} />

          <h2 id="simulateur">Le simulateur</h2>
          <form className="sim-form" onSubmit={(e) => e.preventDefault()} aria-label="Simulateur de retraite pour professionnel libéral">
            <div className="sim-champ">
              <label htmlFor={idCaisse} className="sim-label">Profession / caisse de retraite</label>
              <span className="sim-input-wrap">
                <select id={idCaisse} value={caisse} onChange={(e) => setCaisse(e.target.value)}>
                  <option value="">Choisir (ou saisir un taux ci-dessous)</option>
                  {PL_S23.caisses.map((c) => (
                    <option key={c.sigle} value={c.sigle}>{c.sigle} — {c.professions}</option>
                  ))}
                </select>
              </span>
              <small>Seul un repère sourcé existe pour la CARMF (cas type du COR). Pour les autres caisses, saisissez le taux de votre estimation officielle.</small>
            </div>
            {repere ? (
              <p className="note" role="status">
                Repère retenu pour la CARMF : taux de remplacement net de {pc(repere.basPct)} à {pc(repere.hautPct)} ({repere.source}). Il s'agit d'un cas type, pas de votre situation.
              </p>
            ) : (
              <Champ label="Taux de remplacement estimé (%)" suffixe="%" min={0} max={100} step={0.5} value={trLibre} onChange={setTrLibre}
                aide={`Pension nette estimée rapportée à votre revenu net, par exemple d'après le relevé de votre caisse. Une marge de ± ${C.margeTauxLibrePts} points est appliquée.`} erreur={trLibre !== "" && !tr} />
            )}
            <Champ label="Revenu net mensuel actuel (€)" suffixe="€" min={0} step={100} value={f.revenu} onChange={maj("revenu")} aide="Revenu net d'activité avant impôt sur le revenu." erreur={err("revenu")} />
            <Champ label="Votre âge" suffixe="ans" min={18} max={80} value={f.age} onChange={maj("age")} aide="Entre 18 et 80 ans." erreur={err("age")} />
            <Champ label="Âge de départ envisagé" suffixe="ans" min={50} max={80} value={f.ageDepart} onChange={maj("ageDepart")} aide="Au moins égal à votre âge actuel." erreur={err("ageDepart")} />
            <Champ label="Épargne existante dédiée à la retraite (€)" suffixe="€" min={0} step={1000} value={f.epargne} onChange={maj("epargne")} aide="Indiquez 0 si vous n'en avez pas." erreur={err("epargne")} />
            <Champ label="Rendement annuel hypothétique (%)" suffixe="%" min={-5} max={15} step={0.5} value={f.rendement} onChange={maj("rendement")} aide="Hypothèse de calcul que vous choisissez, jamais une prévision. Testez aussi une valeur prudente." erreur={err("rendement")} />
            <Champ label="Inflation annuelle hypothétique (%)" suffixe="%" min={-2} max={15} step={0.5} value={f.inflation} onChange={maj("inflation")} aide="Les résultats sont exprimés en euros d'aujourd'hui." erreur={err("inflation")} />
            <Champ label="Niveau de revenu à maintenir (% du revenu net)" suffixe="%" min={1} max={120} value={f.objectif} onChange={maj("objectif")} aide="Objectif personnel, pas une norme." erreur={err("objectif")} />
            <Champ label="Durée de la retraite à financer (années)" suffixe="ans" min={5} max={45} value={f.duree} onChange={maj("duree")} aide="Entre 5 et 45 ans." erreur={err("duree")} />
          </form>

          <h2 id="resultat">Votre fourchette</h2>
          <div aria-live="polite" role="region" aria-label="Résultat de la simulation">
            {!tr && <p>Choisissez la CARMF ou saisissez un taux de remplacement estimé pour afficher le résultat. Tant que ce taux manque, aucun chiffre n'est avancé.</p>}
            {tr && r && !r.ok && <p>Certaines valeurs saisies sont à corriger (champs signalés ci-dessus) : le calcul est suspendu.</p>}
            {tr && r?.ok && (
              <>
                <ul>
                  <li>Pension nette estimée : {fourchette(r.pension)} par mois, soit {pc(tr.bas)} à {pc(tr.haut)} de votre revenu.</li>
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
                  La borne basse combine la pension la plus élevée et un rendement supérieur de {C.ecartRendementPts} point à votre hypothèse ; la borne haute, la pension la plus faible et un rendement inférieur de {C.ecartRendementPts} point. Résultat en euros d'aujourd'hui, avant impôts et prélèvements sociaux sur l'épargne, hors frais. <strong>Estimation pédagogique, non contractuelle : ce n'est ni une prévision ni une garantie.</strong>
                </p>
              </>
            )}
          </div>

          <h2 id="fonctionnement">Comment fonctionne ce simulateur ?</h2>
          <Reponse>
            Le simulateur applique un taux de remplacement à votre revenu pour estimer la pension, la compare au revenu que vous souhaitez conserver, puis calcule le capital qui financerait cet écart et le versement mensuel pour le constituer. Chaque résultat est une fourchette, calculée en euros constants avec vos hypothèses de rendement et d'inflation.</Reponse>
          <p>
            Pour comprendre le taux de remplacement, voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />. Pour les règles de chaque régime, voir <LienPL slug="cotisations-retraite-liberaux-regimes" /> et <LienPL slug="comparatif-caisses-retraite-liberaux" />. Pour un tour d'horizon général de la capitalisation, le <Link to="/simulateur-retraite">simulateur général du site</Link> propose une autre approche. Les autres outils et guides de l'espace sont réunis dans le <Link to="/professions-liberales">hub des professions libérales</Link>, et le <Link to="/bilan-retraite">bilan retraite</Link> permet de confronter ces ordres de grandeur à vos relevés.
          </p>

          <h2 id="lecture">Comment lire la fourchette obtenue ?</h2>
          <Reponse>
            La fourchette traduit l'incertitude sur la pension et sur les rendements : ses bornes ne sont pas des scénarios « pessimiste » et « optimiste » garantis, et la réalité peut en sortir. Un effort d'épargne affiché n'est pas une recommandation : il suppose des versements réguliers, un rendement non garanti et un risque de perte en capital.</Reponse>
          <p>
            Selon l'enveloppe choisie, les frais, la fiscalité et la disponibilité des fonds diffèrent : voir <LienPL slug="per-madelin-liberaux" /> et <LienPL slug="comparatif-per-assurance-vie-scpi-liberaux" />. Pour confronter ces ordres de grandeur à votre situation, un <LienPL slug="offre-bilan-retraite-professions-liberales">bilan retraite pour professionnel libéral</LienPL> permet d'examiner votre dossier.
          </p>

          <h2 id="hypotheses">Hypothèses retenues</h2>
          <ul>
            <li>Taux de remplacement : cas type de médecin du COR pour la CARMF ; pour toute autre caisse, valeur saisie par vos soins, avec une marge de ± {C.margeTauxLibrePts} points.</li>
            <li>Rendement : choisi par vous, variation de ± {C.ecartRendementPts} point pour la fourchette ; le rendement réel est déduit de l'inflation saisie.</li>
            <li>Versements mensuels constants en euros d'aujourd'hui, effectués en fin de mois, jusqu'à l'âge de départ ; capital épuisé à la fin de la durée de retraite indiquée.</li>
            <li>Valeurs préremplies (revenu de {euros(d.revenuNetMensuel)} net par mois, {d.age} ans, départ à {d.ageDepart} ans, rendement de {d.rendementPct} %, inflation de {d.inflationPct} %, objectif de {d.objectifPct} % du revenu, {d.dureeRetraiteAns} ans de retraite) : simples exemples pédagogiques à remplacer par les vôtres. Elles ne sont ni des prévisions ni des recommandations, et le rendement prérempli en particulier ne doit jamais être lu comme un rendement attendu.</li>
            <li>Calcul : modèle simplifié, où les intérêts de l'épargne existante sont composés une fois par an et où les versements mensuels sont supposés réalisés en fin de mois.</li>
            <li>Repère CARMF : il reprend un cas type du COR (génération 1960, médecin) ; il décrit ce cas type et non la situation de chaque médecin, dont la pension dépend de sa carrière et de ses revenus.</li>
            <li>Ne sont pas pris en compte : frais, impôts et prélèvements sociaux, évolution de la valeur des points, trimestres manquants, majorations, réversion, autres revenus du foyer.</li>
          </ul>

          <EncadreConformitePL>
            Simulation pédagogique, non contractuelle, qui ne constitue pas un conseil en investissement ni une recommandation personnalisée. Les résultats dépendent d'hypothèses que vous choisissez et ne sont ni des prévisions ni des garanties. Tout placement comporte un risque de perte partielle ou totale du capital, et les performances passées ne préjugent pas des performances futures. Pour votre pension, l'estimation de votre caisse fait foi.
          </EncadreConformitePL>
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "COR, rapport annuel de juin 2026 (partie 3, chapitre 3, taux de remplacement des cas types)", url: "https://www.cor-retraites.fr/sites/default/files/2026-06/RA_Part3_Chap3.pdf" },
              { label: "Info-retraite (page d'accueil) : relevé de carrière et estimation officielle de votre pension", url: "https://www.info-retraite.fr" },
            ]}
          />
          <LiensPL slugs={["comparatif-caisses-retraite-liberaux", "per-madelin-liberaux", "pension-moyenne-taux-remplacement-liberaux", "cotisations-retraite-liberaux-regimes", "comparatif-per-assurance-vie-scpi-liberaux", "offre-bilan-retraite-professions-liberales"]} />
          {caisseInfo && (
            <p>
              Caisse sélectionnée : <LienPL slug={caisseInfo.slug}>guide {caisseInfo.sigle}</LienPL> (site officiel : <a href={caisseInfo.site} rel="noopener noreferrer">{caisseInfo.siteLabel}</a>).
            </p>
          )}
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de professionnel libéral." />
    </>
  );
}
