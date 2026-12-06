import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  ARetenir,
  ConventionCalcul,
  Definition,
  EnBref,
  FaqSection,
  LiensConnexes,
  PourQui,
  Reponse,
  Sommaire,
  Sources,
  Tableau,
} from "../components/Contenu.jsx";
import {
  AV_RACHAT,
  FISCALITE,
  IMMO,
  PER_PLAFOND,
  PER_PLAFOND_EXEMPLES,
  RENTE_VIAGERE,
  SIMU_DEFAUTS,
  TRANSMISSION,
  V5_FIN_ANCIENS_PRODUITS,
  V5_MAJ,
  euros,
  pct,
} from "../components/hypotheses.js";
import { pickSources } from "../lib/capitalisation-sources.js";
import { FAQ } from "../lib/capitalisation-faq/fiscalite.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre légal en dur) ----
const PS = FISCALITE.prelevementsSociaux;
const pfu = FISCALITE.pfuIR;
const versement = 10000; // hypothèse de l'exemple : même versement brut dans chaque enveloppe
const gains = 4000; // hypothèse de calcul (non un rendement attendu)
const tmiEntree = SIMU_DEFAUTS.tmiActuelle;
const tmiSortie = SIMU_DEFAUTS.tmiRetraite;
const [tmiBas, , tmiMoyen, tmiHaut] = FISCALITE.tmiOptions;
const capitalFinal = versement + gains;
const arrondi = (n) => Math.round(n);

// PER : économie à l'entrée, impôt à la sortie en capital (part versements au barème, gains au PFU + PS).
const economieEntree = (versement * tmiEntree) / 100;
const efforts = versement - economieEntree;
const perImpotVersements = (versement * tmiSortie) / 100;
const perImpotGainsIR = (gains * pfu) / 100;
const perImpotGainsPS = (gains * PS.per) / 100;
const perSortieTotal = perImpotVersements + perImpotGainsIR + perImpotGainsPS;
const perNet = capitalFinal - perSortieTotal;

// Assurance-vie de plus de 8 ans : abattement sur les gains retirés, puis taux réduit ; PS sur la totalité des gains.
const avBaseIR = Math.max(0, gains - FISCALITE.avAbattementAnnuelSeul);
const avIR = (avBaseIR * FISCALITE.avTauxReduitApres8Ans) / 100;
const avPS = (gains * PS.assuranceVie) / 100;
const avNet = capitalFinal - avIR - avPS;
// Variante : gains de 12 000 € retirés dans l'année.
const gainsGros = 12000;
const avBaseIRGros = Math.max(0, gainsGros - FISCALITE.avAbattementAnnuelSeul);
const avIRGros = (avBaseIRGros * FISCALITE.avTauxReduitApres8Ans) / 100;
const avPSGros = (gainsGros * PS.assuranceVie) / 100;
// Assurance-vie de moins de 8 ans (taux forfaitaire de 12,8 % pour des primes postérieures au 27/09/2017).
const avCourtTotal = (gains * (pfu + PS.assuranceVie)) / 100;

// PEA de plus de 5 ans : exonération d'IR, prélèvements sociaux seuls.
const peaPS = (gains * PS.pea) / 100;
const peaNet = capitalFinal - peaPS;
// Compte-titres : PFU (IR + PS).
const ctoTotal = (gains * (pfu + PS.cto)) / 100;
const ctoNet = capitalFinal - ctoTotal;

// Piège de l'avantage à l'entrée : (TMI entrée − TMI sortie) × versement.
const scenariosTmi = [
  [tmiEntree, tmiSortie],
  [tmiHaut, tmiSortie],
  [tmiEntree, tmiEntree],
  [tmiSortie, tmiSortie],
].map(([e, s]) => ({ e, s, solde: (versement * (e - s)) / 100 }));

// Plafond PER : règle et deux profils composites.
const plancher = (PER_PLAFOND.pass2025 * PER_PLAFOND.tauxPlancherPass) / 100;
const plafondMax = (PER_PLAFOND.pass2025 * PER_PLAFOND.multiplePassMaximum * PER_PLAFOND.tauxRevenusActivite) / 100;
// Même méthode que le guide du plafond : le salaire net imposable est d'abord ramené au revenu net de frais (abattement de 10 %).
const netDeFrais = (salaire) => (salaire * (100 - PER_PLAFOND.tauxAbattementFraisProfessionnels)) / 100;
const plafondDe = (revenuNet) =>
  Math.min(plafondMax, Math.max(plancher, (Math.min(revenuNet, PER_PLAFOND.pass2025 * PER_PLAFOND.multiplePassMaximum) * PER_PLAFOND.tauxRevenusActivite) / 100));
const pA = PER_PLAFOND_EXEMPLES.profilA;
const pB = PER_PLAFOND_EXEMPLES.profilB;
const netA = netDeFrais(pA.salaireNetImposable2025);
const netB = netDeFrais(pB.salaireNetImposable2025);
const plafondA = plafondDe(netA);
const plafondB = plafondDe(netB);
const reportB = pB.nonUtilise2023 + pB.nonUtilise2024 + pB.nonUtilise2025;
const economieMille = (PER_PLAFOND_EXEMPLES.versementUnitaire * tmiEntree) / 100;

// Rente viagère à titre onéreux (assurance-vie) : fraction imposable à 65 ans.
const fraction65 = RENTE_VIAGERE.fractionImposableRvto.find(
  (f) => RENTE_VIAGERE.ageConversionIllustratif >= f.ageMin && RENTE_VIAGERE.ageConversionIllustratif <= f.ageMax
);
const renteAnnuelleExemple = 12000;
const renteImposable = (renteAnnuelleExemple * fraction65.partImposable) / 100;
const renteImpotIR = (renteImposable * RENTE_VIAGERE.tauxMarginalIllustratif) / 100;
const renteImpotPS = (renteImposable * RENTE_VIAGERE.prelevementsSociauxRvto) / 100;

const sources = pickSources(
  "spPerDeduction",
  "spPerCotisations",
  "spAvRachat",
  "spPea",
  "spPrelevementsSociaux",
  "impotsRevenusMobiliers",
  "bofip"
);

export default function GuideFiscaliteCapitalisation() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide · Fiscalité des enveloppes de retraite</span>
          <h1>Fiscalité de la retraite par capitalisation : PER, assurance-vie, PEA</h1>
          <p className="sub">
            Publié le {V5_MAJ} · mis à jour le {V5_MAJ}. Ce que chaque enveloppe vous fait payer à
            l'entrée, pendant la détention et à la sortie, avec des exemples calculés.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            la fiscalité d'une enveloppe de retraite par capitalisation se lit en trois temps :
            l'entrée (seul le PER ouvre une déduction du revenu imposable), la détention (les gains
            restent en général dans l'enveloppe, sans impôt immédiat) et la sortie (barème, taux
            forfaitaire de {pct(pfu)} ou prélèvements sociaux seuls). Selon les barèmes de décembre
            2026, les prélèvements sociaux sont de {pct(PS.per)} sur le PER, le PEA et le
            compte-titres, mais de {pct(PS.assuranceVie)} sur les rachats d'assurance-vie. Pour un
            versement de {euros(versement)} et {euros(gains)} de gains, le net en poche varie de{" "}
            {euros(ctoNet)} (compte-titres) à {euros(avNet)} (assurance-vie de plus de{" "}
            {AV_RACHAT.dureeTauxReduitAnnees} ans) hors PER ; le PER laisse {euros(perNet)} dans
            notre exemple, pour un effort net de {euros(efforts)} grâce à {euros(economieEntree)}{" "}
            d'économie à l'entrée. La fourchette complète, PER compris, va donc de {euros(perNet)} à{" "}
            {euros(avNet)}, mais les efforts consentis ne sont pas les mêmes.
          </EnBref>

          <p>
            Deux épargnants mettent chacun {euros(versement)} de côté pour la retraite, l'un sur un
            PER, l'autre sur une assurance-vie. Vingt ans plus tard, ils retirent la même somme.
            Pourtant, ils ne gardent pas le même montant : l'un a économisé de l'impôt au départ
            et en paie à l'arrivée, l'autre l'inverse. Ce guide met ces écarts en chiffres, avec des
            hypothèses affichées, pour que la fiscalité éclaire le choix d'une enveloppe sans le
            dicter. Il complète notre{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">
              guide complet de la retraite par capitalisation
            </a>
            , qui présente le cadre général, et la page{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a>. Les règles
            propres à chaque statut sont reprises dans les espaces{" "}
            <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>

          <Sommaire
            items={[
              ["trois-temps", "Pourquoi lire la fiscalité en trois temps ?"],
              ["comparatif", "Que paie-t-on sur chaque enveloppe ?"],
              ["exemple", "Que reste-t-il en poche pour 10 000 € versés ?"],
              ["ps", "18,6 % ou 17,2 % : quel taux de prélèvements sociaux ?"],
              ["piege-per", "Le PER est-il vraiment défiscalisant ?"],
              ["plafond", "Combien peut-on déduire, et que devient le plafond non utilisé ?"],
              ["rente-capital", "Rente ou capital : quelle différence d'impôt ?"],
              ["transmission", "Et la transmission ?"],
              ["erreurs", "Quelles erreurs fiscales reviennent le plus ?"],
              ["incertitudes", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
            ]}
          />

          <h2 id="trois-temps">Pourquoi lire la fiscalité en trois temps ?</h2>
          <Reponse>
            Parce qu'une même enveloppe peut être avantageuse à un moment et coûteuse à un autre.
            Le PER allège l'impôt à l'entrée et le prélève à la sortie ; l'assurance-vie et le PEA
            ne donnent rien à l'entrée mais ménagent la sortie. Comparer un seul moment fausse le
            choix : il faut additionner les trois.
          </Reponse>
          <Definition terme="Fiscalité en trois temps">
            méthode de lecture qui sépare l'impôt dû lors du versement (entrée), celui qui frappe
            les gains tant que l'argent reste placé (détention) et celui qui s'applique lors du
            retrait ou de la rente (sortie).
          </Definition>
          <ol>
            <li>
              <strong>Entrée.</strong> Le versement est-il déductible du revenu imposable ? Seuls
              les versements volontaires sur un PER peuvent l'être, dans la limite d'un plafond
              (ainsi que ceux des anciens contrats PERP ou Madelin encore alimentés, fermés aux
              nouvelles souscriptions depuis le {V5_FIN_ANCIENS_PRODUITS.date}).
            </li>
            <li>
              <strong>Détention.</strong> Les gains sont-ils imposés chaque année ? Dans le PER, l'assurance-vie
              ou le PEA, il n'y a en général pas d'impôt sur le revenu tant que vous ne retirez
              rien (les fonds en euros d'assurance-vie supportent toutefois des prélèvements
              sociaux prélevés chaque année).
              Sur un compte-titres ordinaire, les dividendes et intérêts sont imposés l'année où ils
              sont perçus.
            </li>
            <li>
              <strong>Sortie.</strong> À quel taux le retrait est-il imposé, selon son ancienneté,
              son montant, sa forme (capital ou rente) et la part de gains qu'il contient ?
            </li>
          </ol>
          <p>
            Cette lecture reprend l'esprit de notre guide sur la{" "}
            <a href="/guide/fiscalite-sortie-per">fiscalité de sortie du PER</a>, étendu aux autres
            enveloppes. Pour la place de chaque enveloppe dans le système français, voir le guide{" "}
            <a href="/guide/retraite-par-capitalisation-en-france-quelles-enveloppes">
              retraite par capitalisation en France : quelles enveloppes ?
            </a>
          </p>

          <h2 id="comparatif">Que paie-t-on sur chaque enveloppe ?</h2>
          <Reponse>
            Chaque enveloppe a son propre régime : déduction possible à l'entrée pour le PER ;
            abattement et taux réduit après {AV_RACHAT.dureeTauxReduitAnnees} ans pour
            l'assurance-vie ; exonération d'impôt sur le revenu après {FISCALITE.peaExonerationIRApres}{" "}
            ans pour le PEA ; taux forfaitaire de {pct(pfu)} plus prélèvements sociaux pour le
            compte-titres. L'immobilier locatif relève d'un régime distinct.
          </Reponse>
          <Tableau
            legende={`Fiscalité comparée des enveloppes de retraite, barèmes de ${V5_MAJ.replace("1er ", "")}`}
            colonnes={["Enveloppe", "À l'entrée", "Pendant la détention", "À la sortie"]}
            lignes={[
              [
                "PER",
                "Versements volontaires déductibles du revenu imposable, dans le plafond (option de ne pas déduire)",
                "Pas d'impôt sur les gains tant qu'ils restent dans le plan",
                `Capital : versements déduits au barème, gains au taux forfaitaire de ${pct(pfu)} plus ${pct(PS.per)} de prélèvements sociaux ; versements non déduits : exonérés d'impôt sur le revenu (gains imposés). Rente : régime des pensions si les versements ont été déduits, régime des rentes viagères à titre onéreux (fraction imposable selon l'âge) s'ils ne l'ont pas été`,
              ],
              [
                "Assurance-vie",
                "Aucune déduction",
                "Pas d'impôt sur le revenu tant que rien n'est retiré ; prélèvements sociaux annuels sur les fonds en euros",
                `Avant ${AV_RACHAT.dureeTauxReduitAnnees} ans : ${pct(pfu)} plus ${pct(PS.assuranceVie)}. Après : abattement annuel puis ${pct(FISCALITE.avTauxReduitApres8Ans)} tant que le total des primes nettes (tous contrats, par assuré) ne dépasse pas ${euros(AV_RACHAT.seuilPrimesTauxReduit)} (au-delà, ${pct(pfu)} sur la fraction correspondante), plus ${pct(PS.assuranceVie)}`,
              ],
              [
                "PEA",
                "Aucune déduction",
                "Pas d'impôt sur les gains tant qu'ils restent dans le plan",
                `Après ${FISCALITE.peaExonerationIRApres} ans : exonération d'impôt sur le revenu, prélèvements sociaux de ${pct(PS.pea)}. Avant : tout retrait entraîne en principe la clôture du plan, sauf cas prévus par la loi (licenciement, invalidité, mise à la retraite anticipée, création ou reprise d'entreprise), et les gains sont imposés`,
              ],
              [
                "Compte-titres ordinaire",
                "Aucune déduction",
                "Dividendes et intérêts imposés chaque année",
                `Taux forfaitaire de ${pct(pfu)} plus ${pct(PS.cto)} sur les plus-values`,
              ],
              [
                "Immobilier locatif",
                `L'achat n'est pas déductible ; en location nue au régime réel, un déficit foncier (hors intérêts d'emprunt) peut s'imputer sur le revenu global dans la limite de ${euros(IMMO.scpiFiscalite.deficitFoncierPlafondRevenuGlobal)} par an`,
                `Revenus fonciers au barème plus ${pct(PS.immobilier)} de prélèvements sociaux ; location meublée (LMNP, bénéfices industriels et commerciaux) : prélèvements sociaux de ${pct(IMMO.lmnp.psMeuble)} depuis 2026, l'exclusion visant seulement les revenus fonciers et les plus-values immobilières`,
                "Régime des plus-values immobilières, variable selon la durée de détention",
              ],
            ]}
          />
          <p>
            Ce tableau est volontairement synthétique : chaque case a ses exceptions (primes
            versées avant le 27 septembre 2017, ancien PEA, PER non déduit, régime d'imposition des
            revenus fonciers ou de la location meublée…). Le détail figure dans les guides spécialisés cités plus bas. Pour
            comparer les enveloppes sur d'autres critères que l'impôt (frais, liquidité, risques),
            voir{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie pour la retraite</a>{" "}
            et <a href="/guide/pea-ou-per-pour-la-retraite">PEA ou PER pour la retraite</a>.
          </p>

          <h2 id="exemple">Que reste-t-il en poche pour 10 000 € versés ?</h2>
          <Reponse>
            Dans l'exemple ci-dessous, pour {euros(versement)} versés et {euros(gains)} de gains
            supposés, le net après impôt et prélèvements sociaux va, hors PER, de {euros(ctoNet)}{" "}
            sur un compte-titres à {euros(avNet)} sur une assurance-vie de plus de{" "}
            {AV_RACHAT.dureeTauxReduitAnnees} ans. Le PER laisse {euros(perNet)} pour un effort net
            de {euros(efforts)}, grâce à {euros(economieEntree)} d'économie à l'entrée à{" "}
            {pct(tmiEntree)} de tranche marginale d'imposition (TMI).
          </Reponse>
          <p>
            <strong>Hypothèses de l'exemple (illustratif, sans lien avec un cas réel).</strong>{" "}
            Versement unique de {euros(versement)} ; gains de {euros(gains)} à la sortie (hypothèse
            de calcul, non un rendement attendu) ; retrait total en une fois ; tranche marginale
            d'imposition de {pct(tmiEntree)} à l'entrée et de {pct(tmiSortie)} à la sortie du PER ;
            personne seule ; contrat et plan ouverts depuis plus de {AV_RACHAT.dureeTauxReduitAnnees}{" "}
            ans (assurance-vie) et plus de {FISCALITE.peaExonerationIRApres} ans (PEA) ; primes
            d'assurance-vie sous le seuil de {euros(AV_RACHAT.seuilPrimesTauxReduit)} de primes nettes (tous contrats) ; impôt du versement du
            PER calculé à la TMI (approximation : un retrait important peut changer de tranche).
          </p>
          <ConventionCalcul />
          <Tableau
            legende={`Même versement de ${euros(versement)} et ${euros(gains)} de gains, selon l'enveloppe`}
            colonnes={["Enveloppe", "Impôt sur le revenu", "Prélèvements sociaux", "Net en poche", "À noter"]}
            lignes={[
              [
                "PER (capital, versements déduits)",
                `${euros(perImpotVersements)} sur les versements + ${euros(perImpotGainsIR)} sur les gains`,
                euros(perImpotGainsPS),
                euros(perNet),
                `Économie à l'entrée : ${euros(economieEntree)} ; effort réel ${euros(efforts)}. Argent bloqué jusqu'à la retraite (sauf cas de déblocage)`,
              ],
              [
                `Assurance-vie de plus de ${AV_RACHAT.dureeTauxReduitAnnees} ans`,
                `${euros(avIR)} (gains sous l'abattement de ${euros(FISCALITE.avAbattementAnnuelSeul)})`,
                euros(avPS),
                euros(avNet),
                `Disponible à tout moment ; l'abattement est annuel ; en trésorerie, l'assureur prélève en principe ${pct(FISCALITE.avTauxReduitApres8Ans)} à la source, restitués à la déclaration s'ils excèdent l'impôt dû`,
              ],
              [
                `PEA de plus de ${FISCALITE.peaExonerationIRApres} ans`,
                euros(0),
                euros(peaPS),
                euros(peaNet),
                `Plafond de versements ; retrait avant ${FISCALITE.peaExonerationIRApres} ans : clôture du plan en principe`,
              ],
              [
                `Assurance-vie de moins de ${AV_RACHAT.dureeTauxReduitAnnees} ans`,
                euros((gains * pfu) / 100),
                euros(avPS),
                euros(capitalFinal - avCourtTotal),
                `Taux forfaitaire de ${pct(pfu)} pour des primes postérieures au ${AV_RACHAT.datePivotPrimes}`,
              ],
              [
                "Compte-titres ordinaire",
                euros((gains * pfu) / 100),
                euros((gains * PS.cto) / 100),
                euros(ctoNet),
                "Pas de plafond ; pas d'avantage fiscal propre à la retraite",
              ],
            ]}
          />
          <p>
            <strong>Comment lire ce tableau.</strong> Dans cet exemple, avec une TMI qui passe de{" "}
            {pct(tmiEntree)} à {pct(tmiSortie)}, le PER laisse {euros(perNet)} pour un effort net de{" "}
            {euros(efforts)} : l'effet de la déduction y dépasse l'écart entre les enveloppes sur
            les gains. Ce résultat repose sur une hypothèse forte, une TMI qui baisse à la retraite
            (voir plus bas) ; avec une TMI identique à l'entrée et à la sortie, cet avantage
            disparaît, et l'argent reste indisponible. L'assurance-vie de plus de{" "}
            {AV_RACHAT.dureeTauxReduitAnnees} ans et le PEA laissent respectivement {euros(avNet)}{" "}
            et {euros(peaNet)} pour un effort de {euros(versement)}, sans blocage.
          </p>
          <p>
            <strong>Variante pour l'assurance-vie.</strong> Avec {euros(gainsGros)} de gains
            retirés dans l'année au lieu de {euros(gains)}, l'abattement de{" "}
            {euros(FISCALITE.avAbattementAnnuelSeul)} laisse {euros(avBaseIRGros)} soumis à{" "}
            {pct(FISCALITE.avTauxReduitApres8Ans)}, soit {euros(avIRGros)} d'impôt, auxquels
            s'ajoutent {euros(avPSGros)} de prélèvements sociaux. L'abattement joue donc surtout
            pour des retraits étalés. Le détail des rachats partiels est dans notre guide sur le{" "}
            <a href="/guide/rachat-partiel-assurance-vie-imposition">
              rachat partiel d'assurance-vie et son imposition
            </a>
            , et celui des contrats anciens dans{" "}
            <a href="/guide/assurance-vie-apres-8-ans-fiscalite-et-rente">
              assurance-vie après 8 ans : fiscalité et rente
            </a>
            .
          </p>
          <div className="note">
            <p>
              Ces montants sont des illustrations pédagogiques ({V5_MAJ}) : aucune enveloppe ne
              garantit {euros(gains)} de gains, et les supports en unités de compte présentent un
              risque de perte en capital. Les calculs ignorent les frais, l'inflation, les autres
              revenus du foyer et la contribution éventuelle sur les hauts revenus, et supposent
              que les prélèvements sociaux n'ont pas déjà été prélevés chaque année.
            </p>
          </div>

          <h2 id="ps">18,6 % ou 17,2 % : quel taux de prélèvements sociaux ?</h2>
          <Reponse>
            Selon les barèmes en vigueur en décembre 2026, les prélèvements sociaux sont de{" "}
            {pct(PS.per)} sur le PER, le PEA et le compte-titres, et de {pct(PS.assuranceVie)} sur
            les rachats d'assurance-vie, les revenus fonciers et les plus-values immobilières. L'écart vient de la loi de
            financement de la sécurité sociale pour 2026, qui a relevé le taux sans viser
            l'assurance-vie.
          </Reponse>
          <p>
            Les prélèvements sociaux (CSG, CRDS et contributions annexes) s'appliquent aux gains,
            quel que soit votre niveau de revenu. Jusqu'en 2025, ils étaient de {pct(PS.assuranceVie)}{" "}
            presque partout. Depuis le 1er janvier 2026, le taux a été porté à {pct(PS.per)} pour
            les revenus du capital de droit commun, mais le texte exclut l'assurance-vie, les revenus
            fonciers et les plus-values immobilières, qui restent à {pct(PS.assuranceVie)}. La
            location meublée (LMNP) n'est pas exclue et passe à {pct(IMMO.lmnp.psMeuble)}. Concrètement, sur {euros(gains)}{" "}
            de gains, la différence est de{" "}
            {euros(((PS.per - PS.assuranceVie) * gains) / 100)}. Des taux historiques peuvent subsister
            pour certains gains anciens (par exemple sur des fonds en euros) : le taux exact se
            vérifie sur la fiche{" "}
            <a
              href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2329"
              target="_blank"
              rel="noopener noreferrer"
            >
              F2329 de service-public.gouv.fr
            </a>{" "}
            (pour le PER, la fiche{" "}
            <a
              href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982"
              target="_blank"
              rel="noopener noreferrer"
            >
              F34982
            </a>{" "}
            donne le même taux sur les gains). C'est un point qui a déjà changé, et qui peut encore changer.
          </p>

          <h2 id="piege-per">Le PER est-il vraiment défiscalisant ?</h2>
          <Reponse>
            Pas toujours : le PER reporte l'impôt, il ne le supprime pas. Ce que vous déduisez
            aujourd'hui, vous l'ajouterez à votre revenu imposable à la sortie. Le gain tient à
            l'écart entre la tranche marginale d'aujourd'hui et celle de la retraite, plus le
            différé. Si l'écart est faible, l'avantage fond.
          </Reponse>
          <p>
            Le raisonnement est mécanique : sur un versement de {euros(versement)}, l'économie à
            l'entrée vaut {euros(versement)} × TMI d'entrée, l'impôt à la sortie vaut{" "}
            {euros(versement)} × TMI de sortie. Le solde sur la part « versements » est donc{" "}
            {euros(versement)} × (TMI d'entrée − TMI de sortie).
          </p>
          <Tableau
            legende={`Solde de la part « versements » d'un PER pour ${euros(versement)} versés (hors gains, hors frais)`}
            colonnes={["TMI à l'entrée", "TMI à la sortie", "Économie à l'entrée moins impôt à la sortie", "Lecture"]}
            lignes={scenariosTmi.map(({ e, s, solde }) => [
              pct(e),
              pct(s),
              euros(solde),
              solde > 0
                ? "Avantage réel, sous réserve que la TMI baisse effectivement"
                : "Neutre sur les versements ; reste le traitement des gains et le différé",
            ])}
          />
          <p>
            Trois conséquences pratiques. Si vous n'êtes pas imposable ou dans la première tranche,
            la déduction a peu ou pas de valeur. Si vous attendez une retraite confortable
            (revenus locatifs, autres pensions), votre TMI pourrait ne pas baisser. Enfin, un
            retrait en capital unique remonte parfois d'une tranche : étaler la sortie ou choisir
            la rente peut changer le résultat. Pour une lecture par âge et tranche, voir{" "}
            <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">
              PER ou assurance-vie selon l'âge et la TMI
            </a>
            . Le PER a aussi d'autres coûts : frais de gestion (
            <a href="/guide/combien-coute-un-per">combien coûte un PER</a>) et blocage jusqu'à la
            retraite sauf cas de déblocage anticipé.
          </p>
          <PourQui
            pour={[
              "Contribuables dans une tranche d'imposition élevée aujourd'hui, avec une baisse attendue à la retraite",
              "Épargnants qui acceptent un blocage jusqu'à la retraite",
              "Foyers qui peuvent utiliser pleinement leur plafond de déduction",
            ]}
            pasPour={[
              "Foyers non imposables ou dans la première tranche",
              "Épargnants qui pourraient avoir besoin de l'argent avant la retraite",
              "Retraites futures avec des revenus élevés qui maintiendraient la TMI",
            ]}
          />

          <h2 id="plafond">Combien peut-on déduire, et que devient le plafond non utilisé ?</h2>
          <Reponse>
            Le plafond de déduction d'un salarié est de {PER_PLAFOND.tauxRevenusActivite} % des
            revenus d'activité nets de frais de l'année précédente, dans la limite de{" "}
            {PER_PLAFOND.multiplePassMaximum} fois le plafond de la sécurité sociale, avec un
            plancher de {PER_PLAFOND.tauxPlancherPass} % de ce plafond. La part non utilisée est
            reportable sur plusieurs années.
          </Reponse>
          <p>
            Sur la base du plafond annuel de la sécurité sociale de 2025 ({euros(PER_PLAFOND.pass2025)}),
            le plancher est de {euros(plancher)} et le plafond maximal de {euros(plafondMax)} pour
            des versements en 2026. Le salaire net imposable est d'abord ramené au revenu net de
            frais par l'abattement de {pct(PER_PLAFOND.tauxAbattementFraisProfessionnels)}. Deux
            profils composites, sans lien avec un cas réel :
          </p>
          <ul>
            <li>
              Salaire net imposable de {euros(pA.salaireNetImposable2025)}, soit {euros(netA)} après
              l'abattement de {pct(PER_PLAFOND.tauxAbattementFraisProfessionnels)} : {PER_PLAFOND.tauxRevenusActivite} %
              donnent {euros((netA * PER_PLAFOND.tauxRevenusActivite) / 100)}, inférieur au
              plancher : le plafond retenu est de {euros(plafondA)}.
            </li>
            <li>
              Salaire net imposable de {euros(pB.salaireNetImposable2025)}, soit {euros(netB)} après
              abattement : plafond de {euros(plafondB)}, auquel
              s'ajoutent {euros(reportB)} de plafonds non utilisés de 2023 à 2025, soit {euros(plafondB + reportB)}{" "}
              déductibles au maximum sur l'année.
            </li>
          </ul>
          <p>
            Les plafonds non utilisés de 2023, 2024 et 2025 sont reportables pendant{" "}
            {PER_PLAFOND.reportAnneesPlafondsJusqua2025} ans ; à partir de celui de 2026, la durée
            de report est de {PER_PLAFOND.reportAnneesPlafondsDepuis2026} ans. À {pct(tmiEntree)} de
            TMI, {euros(PER_PLAFOND_EXEMPLES.versementUnitaire)} versés économisent{" "}
            {euros(economieMille)} d'impôt, dans la limite du plafond disponible, que diminuent les
            cotisations de retraite obligatoires et l'abondement de l'employeur sur l'épargne
            salariale. Les règles
            (conjoint, épargne salariale, indépendants) sont détaillées dans{" "}
            <a href="/guide/plafond-per-versement-avant-31-decembre-2026">
              plafond du PER et versement avant le 31 décembre 2026
            </a>
            .
          </p>
          <ARetenir
            points={[
              `Le PER est le seul de ces produits à ouvrir une déduction à l'entrée, plafonnée à ${PER_PLAFOND.tauxRevenusActivite} % des revenus d'activité (plancher et plafond selon le PASS).`,
              "Cette déduction est un report d'impôt : elle vaut surtout si la TMI baisse à la retraite.",
              `L'assurance-vie après ${AV_RACHAT.dureeTauxReduitAnnees} ans et le PEA après ${FISCALITE.peaExonerationIRApres} ans ménagent la sortie, sans blocage.`,
              `Les prélèvements sociaux sont de ${pct(PS.per)} (PER, PEA, compte-titres) ou de ${pct(PS.assuranceVie)} (assurance-vie) selon les barèmes de décembre 2026.`,
            ]}
          />

          <h2 id="rente-capital">Rente ou capital : quelle différence d'impôt ?</h2>
          <Reponse>
            Un capital est imposé l'année du retrait, avec le risque de passer dans une tranche
            supérieure ; une rente viagère l'est chaque année, en s'étalant. La rente d'un PER issue de
            versements déduits suit le régime des pensions ; celle issue de versements non déduits,
            comme celle d'une assurance-vie à titre onéreux, n'est imposée que sur une fraction,
            fixée selon l'âge au premier versement.
          </Reponse>
          <p>
            Pour une assurance-vie transformée en rente viagère à titre onéreux, la fraction
            imposable dépend de l'âge du bénéficiaire à l'entrée en jouissance :
          </p>
          <Tableau
            legende="Fraction imposable de la rente viagère à titre onéreux (assurance-vie) selon l'âge au premier versement"
            colonnes={["Âge au premier versement", "Fraction imposable à l'impôt sur le revenu"]}
            lignes={RENTE_VIAGERE.fractionImposableRvto.map((f) => [f.libelle, pct(f.partImposable)])}
          />
          <p>
            Exemple composite : une rente de {euros(renteAnnuelleExemple)} par an entrée à{" "}
            {RENTE_VIAGERE.ageConversionIllustratif} ans est imposable sur {pct(fraction65.partImposable)},
            soit {euros(renteImposable)}. À {pct(RENTE_VIAGERE.tauxMarginalIllustratif)} de TMI,
            l'impôt sur le revenu annuel est de {euros(renteImpotIR)}. Les prélèvements sociaux
            ({pct(RENTE_VIAGERE.prelevementsSociauxRvto)} selon les barèmes de décembre 2026)
            s'appliquent à la même fraction, soit {euros(renteImpotPS)} dans l'exemple. La
            fraction est fixée une fois pour toutes. Pour la rente d'un PER, tout dépend de la
            nature des versements : déduits, ils suivent le régime des pensions (avec son abattement
            et ses prélèvements sociaux spécifiques) ; non déduits, ils suivent le régime des
            rentes viagères à titre onéreux. La fiscalité exacte est présentée dans
            notre guide sur la{" "}
            <a href="/guide/fiscalite-rente-viagere-titre-onereux">
              fiscalité de la rente viagère à titre onéreux
            </a>{" "}
            et celui sur la{" "}
            <a href="/guide/fiscalite-sortie-per">fiscalité de sortie du PER</a>.
          </p>
          <p>
            Le choix ne se fait pas qu'à l'impôt : la rente protège contre le risque de longévité
            mais l'argent n'est plus disponible ; le capital laisse la main (et permet de
            transmettre), mais expose au risque de marché. Voir{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">rente viagère ou retraits programmés</a>.
          </p>

          <h2 id="transmission">Et la transmission ?</h2>
          <Reponse>
            La fiscalité à la transmission diffère aussi selon l'enveloppe. L'assurance-vie bénéficie
            d'un cadre spécifique : {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par
            bénéficiaire pour les primes versées avant 70 ans. PEA et compte-titres entrent dans la
            succession ; le PER suit des règles propres selon sa nature et l'âge au décès.
          </Reponse>
          <p>
            Pour les primes versées après 70 ans, l'abattement de{" "}
            {euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)} est collectif, tous
            bénéficiaires confondus. Ces repères ne remplacent pas l'étude de la clause
            bénéficiaire et de la situation familiale : voir{" "}
            <a href="/guide/donation-ou-assurance-vie-transmission">
              donation ou assurance-vie pour transmettre
            </a>{" "}
            et{" "}
            <a href="/guide/epargne-retraite-en-couple-et-transmission">
              épargne retraite en couple et transmission
            </a>
            .
          </p>

          <h2 id="erreurs">Quelles erreurs fiscales reviennent le plus ?</h2>
          <Reponse>
            Les plus fréquentes : croire que le PER « fait économiser » l'impôt sans tenir compte de
            la sortie, retirer sur une assurance-vie avant l'échéance des huit ans, oublier les
            prélèvements sociaux, ou raisonner sur les barèmes d'une année sans penser qu'ils
            changent. Elles sont toutes évitables.
          </Reponse>
          <ol>
            <li>
              <strong>Verser sur un PER sans estimer sa TMI de retraite.</strong> Une déduction à{" "}
              {pct(tmiMoyen)} suivie d'une sortie à {pct(tmiMoyen)} est neutre sur les versements.
            </li>
            <li>
              <strong>Oublier le plafond disponible.</strong> Le versement au-delà du plafond n'est
              pas déductible ; il peut être utile de consulter son avis d'imposition.
            </li>
            <li>
              <strong>Retirer sur un contrat trop jeune.</strong> Avant {AV_RACHAT.dureeTauxReduitAnnees}{" "}
              ans, pas d'abattement ni de taux réduit ; la fiscalité est celle du taux forfaitaire.
            </li>
            <li>
              <strong>Confondre les deux taux de prélèvements sociaux.</strong> {pct(PS.per)} ou{" "}
              {pct(PS.assuranceVie)} selon l'enveloppe, jamais le même chiffre partout.
            </li>
            <li>
              <strong>Tout sortir en une fois d'un PER.</strong> Un retrait unique concentre
              l'imposition sur une année ; étaler ou panacher peut limiter la montée de tranche.
            </li>
            <li>
              <strong>Choisir une enveloppe pour sa seule fiscalité.</strong> Les frais, la
              liquidité et les supports comptent autant : un avantage fiscal ne compense pas des
              frais élevés ou une allocation inadaptée.
            </li>
          </ol>

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <Reponse>
            Nous ne savons pas quels seront les barèmes, plafonds et taux de prélèvements sociaux
            dans vingt ans, ni quelle sera votre tranche à la retraite. Les chiffres de ce guide
            sont ceux de décembre 2026 ; ils servent à comprendre un mécanisme, pas à prévoir un
            résultat.
          </Reponse>
          <p>
            Le taux de prélèvements sociaux a changé en 2026, les plafonds du PER sont révisés
            chaque année et l'âge limite de déduction a été modifié récemment. Le régime fiscal de
            chaque enveloppe a connu plusieurs réformes depuis vingt ans ; rien n'indique qu'il
            soit définitivement stabilisé. Nous ne chiffrons pas les cas particuliers (contrats
            anciens, primes antérieures à 2017, non-résidents, hauts revenus) : ils méritent une
            analyse individuelle.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            La fiscalité n'est pas le seul critère d'une enveloppe de retraite, mais elle peut
            peser plusieurs milliers d'euros sur le capital final. Le PER est utile quand la TMI
            baisse à la retraite et que le blocage est acceptable ; l'assurance-vie et le PEA
            offrent une sortie plus douce et une disponibilité que le PER n'a pas ; le
            compte-titres sert de complément sans plafond. Beaucoup de foyers combinent ces
            enveloppes, selon leur tranche, leur horizon et leur besoin de liquidité. Le bon
            arbitrage dépend de chiffres propres à chacun : revenus actuels et futurs, plafond
            disponible, ancienneté des contrats, projet de transmission. Pour les calculer sur votre
            situation, le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> donne un premier ordre de
            grandeur, et un <a href="/bilan-retraite">bilan retraite</a> permet d'en discuter.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/fiscalite-sortie-per", "Fiscalité de sortie du PER : capital, rente, versements déduits ou non"],
              ["/guide/rachat-partiel-assurance-vie-imposition", "Rachat partiel d'assurance-vie : comment il est imposé"],
              ["/guide/plafond-per-versement-avant-31-decembre-2026", "Plafond du PER : versement avant le 31 décembre 2026"],
              ["/guide/per-ou-assurance-vie-selon-age-et-tmi", "PER ou assurance-vie selon l'âge et la TMI"],
              ["/guide/fiscalite-rente-viagere-titre-onereux", "Fiscalité de la rente viagère à titre onéreux"],
              ["/guide/risques-retraite-par-capitalisation-inflation-krach-longevite", "Les risques de la retraite par capitalisation"],
            ]}
          />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient
              pas compte de votre situation, de vos objectifs ni de votre tolérance au risque. Les
              exemples chiffrés sont des illustrations pédagogiques sur hypothèses affichées. Tout
              placement comporte un risque de perte en capital, et les règles fiscales citées sont
              celles de décembre 2026, susceptibles d'évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Votre fiscalité de retraite se calcule avec vos chiffres, pas avec des moyennes." />
    </>
  );
}
