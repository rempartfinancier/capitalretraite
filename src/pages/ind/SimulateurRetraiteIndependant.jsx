import { useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { AGIRC_ARRCO, euros } from "../../components/hypotheses.js";
import { PL_S30 } from "../../components/hypotheses-pl.js";
import { IND_S18, IND_S24 as C } from "../../components/hypotheses-ind.js";
import { simulerInd } from "../../lib/ind-simulateur.js";
import meta from "./SimulateurRetraiteIndependant.meta.js";

const STATUTS = [
  ["artisan", "Artisan (TNS)"],
  ["commercant", "Commerçant (TNS)"],
  ["micro", "Micro-entrepreneur"],
  ["gerant", "Gérant majoritaire de SARL ou d'EURL (TNS)"],
  ["assimile", "Dirigeant assimilé salarié (président de SAS ou SASU)"],
];
// Paramètres du moteur : blocs sourcés + Agirc-Arrco (hypotheses.js), rien de recopié.
const PARAMS = {
  ...C.parametres,
  agirc: {
    pass: AGIRC_ARRCO.pass2026,
    multiplePassTranche2: AGIRC_ARRCO.multiplePassTranche2,
    tauxCalculPointsT1: AGIRC_ARRCO.tauxCalculPointsT1,
    tauxCalculPointsT2: AGIRC_ARRCO.tauxCalculPointsT2,
    valeurAchatPoint: AGIRC_ARRCO.valeurAchatPoint2026,
    valeurServicePoint: AGIRC_ARRCO.valeurServicePoint,
  },
};
const D = { ...PL_S30.defauts, ...C.defauts };

const pc = (n) => `${String(Math.round(n * 10) / 10).replace(".", ",")} %`;
const fourchette = (f) => (Math.round(f.bas) === Math.round(f.haut) ? `environ ${euros(f.bas)}` : `entre ${euros(f.bas)} et ${euros(f.haut)}`);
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

export default function SimulateurRetraiteIndependant() {
  const idStatut = useId();
  const idActivite = useId();
  const idMode = useId();
  const [statut, setStatut] = useState("artisan");
  const [activite, setActivite] = useState("services");
  const [mode, setMode] = useState("estime");
  const [f, setF] = useState({
    revenu: String(D.revenuAnnuel), annees: String(D.annees), tauxLibre: "",
    age: String(D.age), ageDepart: String(D.ageDepart), epargne: String(D.epargneExistante),
    rendement: String(D.rendementPct), inflation: String(D.inflationPct), objectif: String(D.objectifPct), duree: String(D.dureeRetraiteAns),
  });
  const maj = (k) => (v) => setF((x) => ({ ...x, [k]: v }));

  const r = useMemo(
    () =>
      simulerInd(
        { statut, activite, mode, revenuAnnuel: num(f.revenu), annees: num(f.annees), tauxLibrePct: num(f.tauxLibre),
          age: num(f.age), ageDepart: num(f.ageDepart), epargneExistante: num(f.epargne), rendementPct: num(f.rendement),
          inflationPct: num(f.inflation), objectifPct: num(f.objectif), dureeRetraiteAns: num(f.duree) },
        PARAMS,
        { margeTauxPts: PL_S30.margeTauxLibrePts, ecartRendementPts: PL_S30.ecartRendementPts }
      ),
    [statut, activite, mode, f]
  );
  const err = (k) => !r.ok && r.problemes.includes(k);
  const libreManquant = mode === "libre" && !r.ok && r.problemes.includes("tauxRemplacement");
  const labelRevenu = statut === "micro" ? "Chiffre d'affaires annuel (€)" : statut === "assimile" ? "Rémunération brute annuelle (€)" : "Revenu annuel retenu pour les cotisations (€)";
  const aideRevenu = statut === "micro" ? "Chiffre d'affaires annuel déclaré, avant abattement." : statut === "assimile" ? "Salaire brut annuel du président (les dividendes ne créent pas de droit)." : "Revenu professionnel annuel, base de calcul des cotisations de retraite.";

  return (
    <>
      <EnTeteInd h1={meta.h1} sub="Artisan, commerçant, micro-entrepreneur, gérant ou président de SASU : choisissez votre statut, entrez votre revenu, et voyez quelle pension en attendre et combien épargner pour garder votre niveau de vie." />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Cette simulation pédagogique est non contractuelle et ne constitue pas un conseil en investissement. Il n'existe pas de taux de remplacement officiel pour les indépendants non libéraux. La pension est donc calculée avec les formules des régimes (paramètres 2026, revenu constant sur la carrière), ou avec le taux que vous saisissez. Rien n'est une prévision, et tout placement comporte un risque de perte en capital.
          </EnBref>
          <Sommaire items={[["simulateur", "Le simulateur"], ["resultat", "Votre fourchette"], ["estimation", "D'où vient la pension affichée"], ["statuts", "Ce que le statut change au calcul"], ["lecture", "Que vaut la fourchette ?"], ["limites", "Ce que le simulateur ne sait pas de vous"], ["ecart", "Vous constatez un écart : que faire ?"], ["hypotheses", "Hypothèses retenues"], ["faq", "Questions fréquentes"], ["sources", "Sources"]]} />

          <h2 id="simulateur">Le simulateur</h2>
          <form className="sim-form" onSubmit={(e) => e.preventDefault()} aria-label="Simulateur de retraite pour indépendant">
            <div className="sim-champ">
              <label htmlFor={idStatut} className="sim-label">Votre statut</label>
              <span className="sim-input-wrap">
                <select id={idStatut} value={statut} onChange={(e) => setStatut(e.target.value)}>
                  {STATUTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </span>
              <small>Il détermine votre régime de retraite et la formule appliquée.</small>
            </div>
            {statut === "micro" && (
              <div className="sim-champ">
                <label htmlFor={idActivite} className="sim-label">Nature de l'activité</label>
                <span className="sim-input-wrap">
                  <select id={idActivite} value={activite} onChange={(e) => setActivite(e.target.value)}>
                    <option value="services">Prestations de services BIC (artisanales ou commerciales)</option>
                    <option value="vente">Vente de marchandises</option>
                  </select>
                </span>
                <small>Les professions libérales relevant d'autres caisses ne sont pas couvertes ici.</small>
              </div>
            )}
            <div className="sim-champ">
              <label htmlFor={idMode} className="sim-label">Origine du taux de remplacement</label>
              <span className="sim-input-wrap">
                <select id={idMode} value={mode} onChange={(e) => setMode(e.target.value)}>
                  <option value="estime">Estimé d'après les formules des régimes</option>
                  <option value="libre">Saisi par moi (estimation officielle de mon régime)</option>
                </select>
              </span>
              <small>Dans les deux cas, une marge de ± {PL_S30.margeTauxLibrePts} points est appliquée au taux retenu.</small>
            </div>
            <Champ label={labelRevenu} suffixe="€" min={0} step={1000} value={f.revenu} onChange={maj("revenu")} aide={aideRevenu} erreur={err("revenu")} />
            <Champ label="Années de carrière à ce niveau de revenu" suffixe="ans" min={1} max={50} value={f.annees} onChange={maj("annees")} aide="Entre 1 et 50 ans. Revenu supposé constant, en euros d'aujourd'hui." erreur={err("revenu")} />
            {mode === "libre" && (
              <Champ label="Taux de remplacement estimé (%)" suffixe="%" min={0} max={100} step={0.5} value={f.tauxLibre} onChange={maj("tauxLibre")}
                aide="Pension brute estimée rapportée à votre revenu de référence, d'après le relevé ou l'estimation de votre régime (Info-retraite)." erreur={libreManquant && f.tauxLibre !== ""} />
            )}
            <Champ label="Votre âge" suffixe="ans" min={18} max={80} value={f.age} onChange={maj("age")} aide="Entre 18 et 80 ans." erreur={err("age")} />
            <Champ label="Âge de départ envisagé" suffixe="ans" min={50} max={80} value={f.ageDepart} onChange={maj("ageDepart")} aide="Au moins égal à votre âge actuel." erreur={err("ageDepart")} />
            <Champ label="Épargne existante dédiée à la retraite (€)" suffixe="€" min={0} step={1000} value={f.epargne} onChange={maj("epargne")} aide="Indiquez 0 si vous n'en avez pas." erreur={err("epargne")} />
            <Champ label="Rendement annuel hypothétique (%)" suffixe="%" min={-5} max={15} step={0.5} value={f.rendement} onChange={maj("rendement")} aide="Une hypothèse à faire varier. Essayez aussi une valeur prudente." erreur={err("rendement")} />
            <Champ label="Inflation annuelle hypothétique (%)" suffixe="%" min={-2} max={15} step={0.5} value={f.inflation} onChange={maj("inflation")} aide="Les résultats sont exprimés en euros d'aujourd'hui." erreur={err("inflation")} />
            <Champ label="Niveau de revenu à maintenir (% du revenu de référence)" suffixe="%" min={1} max={120} value={f.objectif} onChange={maj("objectif")} aide="La part de votre revenu actuel que vous voulez conserver." erreur={err("objectif")} />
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
                      Pension brute estimée à taux plein, hypothèse centrale : {euros(r.estimation.pension)} par mois, dont {euros(r.estimation.base)} de retraite de base et {euros(r.estimation.compl)} de retraite complémentaire, soit {pc(r.estimation.tauxPct)} du revenu de référence.
                    </li>
                  )}
                  {statut === "micro" && <li>Revenu retenu pour le calcul des droits (et revenu de référence) : environ {euros(r.estimation.revenuRef)} par an.</li>}
                  <li>Pension brute retenue : {fourchette(r.pension)} par mois, soit {pc(r.tr.bas)} à {pc(r.tr.haut)} de votre revenu de référence ({euros(r.estimation.revenuMensuel)} par mois).</li>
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
                  La borne basse suppose la pension la plus élevée et un rendement supérieur de {PL_S30.ecartRendementPts} point à votre hypothèse ; la borne haute, la pension la plus faible et un rendement inférieur de {PL_S30.ecartRendementPts} point. Les montants sont en euros d'aujourd'hui. La pension est brute, avant prélèvements sociaux et impôt, et l'épargne est comptée avant fiscalité et frais. {r.source === "formule" && "L'estimation par formule suppose un revenu constant et une carrière à taux plein : elle peut s'écarter sensiblement d'une carrière réelle. "}<strong>Estimation pédagogique, non contractuelle : ce n'est ni une prévision ni une garantie.</strong>
                </p>
              </>
            )}
          </div>

          <h2 id="estimation">D'où vient la pension affichée</h2>
          <Reponse>
            La retraite de base vaut {PARAMS.tauxPleinPct} % du revenu annuel moyen plafonné, au prorata des trimestres sur {PARAMS.dureeRequise}. S'y ajoutent les points de retraite complémentaire acquis chaque année. Les paramètres sont ceux de 2026. Le taux de remplacement divise cette pension brute par votre revenu, sans décote ni surcote.</Reponse>
          <Definition terme="Taux de remplacement">Rapport entre la pension perçue à la retraite et le revenu d'activité d'avant, exprimé en pourcentage ; ici, pension brute estimée sur revenu professionnel de référence.</Definition>
          <p>
            Le COR ne publie pas de cas type pour les artisans, les commerçants et les micro-entrepreneurs, et il n'existe donc aucun taux de remplacement officiel pour eux (des repères de pension moyenne figurent dans <LienInd slug="pension-moyenne-taux-remplacement-independants" />). L'exemple prérempli prend un revenu annuel de {euros(IND_S18.exempleRevenuAnnuel)} maintenu {C.defauts.annees} ans : ce n'est pas un cas moyen. Le taux obtenu peut être plus élevé que les pensions observées, car une carrière réelle compte des années de revenu faible, des interruptions et des trimestres manquants. Lisez-le comme une estimation haute et comparez-le à votre relevé de carrière. Le fonctionnement des deux étages de retraite est détaillé dans <LienInd slug="regime-ssi-base-complementaire-independants" />.
          </p>

          <h2 id="statuts">Ce que le statut change au calcul</h2>
          <Reponse>
            Artisans, commerçants et gérants majoritaires partagent la même formule, base et complémentaire des indépendants, sur le revenu cotisé. Pour un micro-entrepreneur, on part du chiffre d'affaires et de la part du forfait qui va à la retraite. Un dirigeant assimilé salarié dépend du régime général et de l'Agirc-Arrco, sur sa seule rémunération.</Reponse>
          <p>
            N'en concluez pas qu'un statut est meilleur qu'un autre. À droits égaux, les cotisations ne coûtent pas la même chose, et l'outil ne le mesure pas. La comparaison complète se trouve dans <LienInd slug="comparatif-statuts-retraite-independants" />.
          </p>

          <h2 id="lecture">Que vaut la fourchette ?</h2>
          <Reponse>
            Elle applique une marge de {PL_S30.margeTauxLibrePts} points au taux de remplacement et de {PL_S30.ecartRendementPts} point au rendement. Votre résultat réel peut en sortir, dans un sens comme dans l'autre. L'effort d'épargne affiché n'est pas une recommandation : il suppose un rendement non garanti et un risque de perte en capital.</Reponse>
          <p>
            Un PER, une assurance-vie et des SCPI n'ont ni les mêmes frais, ni la même fiscalité, ni la même disponibilité : voyez <LienInd slug="per-madelin-tns-independants" /> et <LienInd slug="comparatif-per-assurance-vie-scpi-independants" />.
          </p>

          <h2 id="limites">Ce que le simulateur ne sait pas de vous</h2>
          <Reponse>
            Il ne connaît pas votre relevé de carrière : revenus en dents de scie, trimestres d'autres régimes, majorations pour enfants, décote ou surcote, rachat de trimestres. Il ignore aussi la réversion, l'évolution de la valeur du point et les autres revenus du foyer. L'estimation de votre régime, sur Info-retraite, reste la référence.</Reponse>

          <h2 id="ecart">Vous constatez un écart : que faire ?</h2>
          <Reponse>
            Commencez par vérifier vos droits sur votre relevé. Selon ce que vous y trouvez, regardez ensuite un rachat de trimestres, la déduction fiscale des versements ou une épargne complémentaire. Chaque solution a ses frais, sa fiscalité, ses risques et ses délais pour récupérer l'argent : comparez-les avant de vous engager.</Reponse>
          <p>
            Un <LienInd slug="offre-bilan-retraite-independants">bilan retraite pour indépendant</LienInd> refait ce calcul avec votre vrai parcours ; la page <Link to="/bilan-retraite">bilan retraite</Link> explique comment prendre rendez-vous. Vous pouvez aussi continuer seul, avec l'espace <Link to="/independants">retraite des indépendants</Link>, le <Link to="/simulateur-retraite">simulateur général du site</Link> et le guide <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">pour estimer sa pension</Link>. La marge de ± {PL_S30.margeTauxLibrePts} points et l'écart de {PL_S30.ecartRendementPts} point de rendement sont des choix de notre part, aucun organisme officiel ne les publie.
          </p>

          <h2 id="hypotheses">Hypothèses retenues</h2>
          <ul>
            <li>Paramètres {C.annee} : taux plein de {PARAMS.tauxPleinPct} %, durée requise de {PARAMS.dureeRequise} trimestres, revenu annuel moyen plafonné à {euros(PARAMS.plafondRam)} (PASS), valeur de service du point RCI de {String(PARAMS.valeurServicePointRci).replace(".", ",")} € ; Agirc-Arrco : valeur de service du point de {String(AGIRC_ARRCO.valeurServicePoint).replace(".", ",")} €.</li>
            <li>Le revenu est constant, en euros d'aujourd'hui, pendant le nombre d'années indiqué. Un trimestre est validé par tranche de {euros(PARAMS.revenuTrimestre)} de revenu annuel, dans la limite de {PARAMS.trimestresMaxAn} par an, et le départ est supposé au taux plein. Les valeurs 2026 du point de retraite complémentaire sont à actualiser à chaque revalorisation.</li>
            <li>Taux de remplacement estimé ou saisi, avec une marge de ± {PL_S30.margeTauxLibrePts} points. Rendement choisi par vous, à ± {PL_S30.ecartRendementPts} point, inflation déduite.</li>
            <li>Versements mensuels constants en euros d'aujourd'hui, en fin de mois, jusqu'à l'âge de départ. Le capital est épuisé à la fin de la durée de retraite indiquée.</li>
            <li>Non pris en compte : frais, impôts et prélèvements sociaux, évolution de la valeur des points, trimestres manquants, majorations, réversion, autres revenus du foyer.</li>
          </ul>

          <ARetenir points={[
            "Vérifiez d'abord le revenu à saisir : chiffre d'affaires pour un micro-entrepreneur, salaire brut pour un président de SASU, revenu cotisé pour les autres.",
            "Avec un revenu constant sur toute la carrière, le résultat est plutôt optimiste.",
            "Pour votre pension, c'est l'estimation officielle d'Info-retraite qui fait foi.",
          ]} />
          <EncadreConformiteInd>
            Simulation pédagogique, non contractuelle, qui ne constitue pas un conseil en investissement ni une recommandation personnalisée. Les résultats dépendent d'hypothèses que vous choisissez et ne sont ni des prévisions ni des garanties. Tout placement comporte un risque de perte partielle ou totale du capital, et les performances passées ne préjugent pas des performances futures. Pour votre pension, l'estimation de votre régime fait foi.
          </EncadreConformiteInd>
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public, retraite de l'artisan, du commerçant et de l'industriel (fiche F33841)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F33841" },
              { label: "Service-public, retraite du micro-entrepreneur (fiche F23369)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F23369" },
              { label: "Agirc-Arrco, valeur du point et paramètres de la retraite complémentaire", url: "https://www.agirc-arrco.fr" },
              { label: "COR, rapport annuel de juin 2026 (taux de remplacement des cas types)", url: "https://www.cor-retraites.fr" },
              { label: "Info-retraite : estimation officielle de votre pension", url: "https://www.info-retraite.fr" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={["comparatif-statuts-retraite-independants", "per-madelin-tns-independants", "pension-moyenne-taux-remplacement-independants", "regime-ssi-base-complementaire-independants", "comparatif-per-assurance-vie-scpi-independants", "offre-bilan-retraite-independants"]}
            autres={[["/simulateur-retraite", "Simulateur retraite"], ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension"]]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Votre parcours est plus compliqué qu'un revenu constant ? Parlons-en 15 minutes." />
    </>
  );
}
