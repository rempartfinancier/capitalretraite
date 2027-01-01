import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  ARetenir,
  ArticleJsonLd,
  DatesPage,
  EnBref,
  FaqSection,
  LiensConnexes,
  Reponse,
  Sommaire,
  Sources,
  Tableau,
} from "../components/Big5.jsx";
import { RAFP_2027, V6_COLLECTIF, euros } from "../components/hypotheses.js";
import { pickSources } from "../lib/big5-sources.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const R = RAFP_2027;
const PATH = "/guide/rafp-retraite-additionnelle-fonctionnaires-capital-ou-rente";
const TITRE = "RAFP : combien rapportent vos primes, et sous quelle forme ?";
const DESCRIPTION =
  "Valeur du point RAFP en 2027, plafond de 20 % sur les primes, seuil de 5 125 points entre capital et rente, effet de l'âge et impôt : calculs détaillés.";

const nb = (n, d = 2) => n.toLocaleString("fr-FR", { maximumFractionDigits: d });
const eur = (n) => euros(Math.round(n));
const tauxTotal = R.cotisationAgentPct + R.cotisationEmployeurPct;

const assietteDe = (traitement, primes) => Math.min(primes, (traitement * R.plafondAssiettePct) / 100);
// Points arrondis au point supérieur (règle de la fiche F12387)
const pointsDe = (cotisation, valeur = R.valeurAchat) => Math.ceil(cotisation / valeur);
const renteDe = (points, majoration) => points * R.valeurService * majoration;
const ligneAge = (age) => R.bareme.find(([a]) => a === age);

const [, majEx, convEx] = ligneAge(R.ageExemple);
const [agePremier, majPremier, convPremier] = R.bareme[0];
const [, maj67, conv67] = ligneAge(67);

// Exemple principal
const assiette = assietteDe(R.traitementExemple, R.primesExemple);
const horsAssiette = R.primesExemple - assiette;
const cotAgent = (assiette * R.cotisationAgentPct) / 100;
const cotTotale = (assiette * tauxTotal) / 100;
const pointsAn = pointsDe(cotTotale);
const pointsAn2026 = pointsDe(cotTotale, R.valeurAchat2026);
const renteUneAnnee = renteDe(pointsAn, majEx);
const pointsCarriere = pointsAn * R.anneesExemple;
const renteCarriere = renteDe(pointsCarriere, majEx);

// Seuil capital / rente
const pointsSousSeuil = R.seuilRente - 1;
const capitalSousSeuil = renteDe(pointsSousSeuil, majEx) * convEx;
const renteAuSeuil = renteDe(R.seuilRente, majEx);
const premierePart = (renteDe(R.seuilFractionnement, majEx) * R.premierePartMois) / 12;
const capitalFractionne = renteDe(R.seuilFractionnement, majEx) * convEx;
const anneesPourSeuil = R.seuilRente / pointsAn;

// Effet de l'âge, de 62 à 67 ans
const hausseRente = (maj67 / majPremier - 1) * 100;
const hausseCapital = ((maj67 * conv67) / (majPremier * convPremier) - 1) * 100;

// Impôt sur le capital
const capitalEx = renteDe(R.pointsCapitalExemple, majEx) * convEx;
const baseImposable = capitalEx * (1 - R.abattementCapitalPct / 100);
const prelevement = (baseImposable * R.prelevementCapitalPct) / 100;
const bareme = (tmi) => (baseImposable * tmi) / 100;

const baisseAchat = (1 - R.valeurAchat / R.valeurAchat2026) * 100;
const hausseService = (R.valeurService / R.valeurService2026 - 1) * 100;
const renteMoyenne = V6_COLLECTIF.rafp.renteMoyenneLiquidee2025;

export const FAQ = [
  {
    q: "Peut-on choisir entre le capital et la rente du RAFP ?",
    a: `Non. Le nombre de points décide : un capital jusqu'à ${nb(pointsSousSeuil)} points, une rente mensuelle à partir de ${nb(R.seuilRente)} points.`,
  },
  {
    q: "Quelle est la valeur du point RAFP en 2027 ?",
    a: `Un point s'achète ${nb(R.valeurAchat, 4)} € et donne ${nb(R.valeurService, 5)} € de rente par an, avant la majoration liée à l'âge. Ces deux valeurs sont révisées chaque année.`,
  },
  {
    q: "Les points acquis avant 2027 perdent-ils de la valeur ?",
    a: "Non. La baisse de 2027 porte sur le prix d'achat des nouveaux points. Les points déjà inscrits sur votre compte restent acquis et seront convertis avec la valeur de service en vigueur à votre départ.",
  },
  {
    q: "Peut-on toucher le RAFP en partant avant l'âge légal ?",
    a: "Non. En cas de retraite anticipée (carrière longue, invalidité, handicap, parent d'un enfant handicapé), il faut attendre l'âge légal de départ pour demander la prestation du RAFP.",
  },
  {
    q: "Que devient le RAFP au décès du fonctionnaire ?",
    a: "Une prestation de réversion peut être versée, sous conditions, à l'époux survivant, séparé de corps ou divorcé, sauf s'il vit en couple, et aux enfants orphelins. La fiche officielle ne cite ni le partenaire de Pacs ni le concubin.",
  },
  {
    q: "Un agent contractuel cotise-t-il au RAFP ?",
    a: "Le régime est réservé aux fonctionnaires. Les contractuels relèvent d'une autre retraite complémentaire, l'Ircantec. Une carrière mixte peut donc laisser des droits dans les deux régimes.",
  },
];

const sommaire = [
  ["primes", "Quelle part de vos primes compte vraiment ?"],
  ["points", "Combien de points pour une année de primes ?"],
  ["nouveau-2027", "Qu'est-ce qui change en 2027 ?"],
  ["capital-rente", "Capital ou rente : qui décide ?"],
  ["age", "Faut-il partir plus tard pour toucher plus ?"],
  ["impot", "Quel impôt sur le capital ?"],
  ["verifier", "Que vérifier avant votre départ ?"],
  ["limites", "Que ne savons-nous pas ?"],
  ["faq", "Questions fréquentes"],
  ["synthese", "Notre analyse, en synthèse"],
];

export default function GuideRafp() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Profils spécifiques · Fonctionnaires</span>
          <h1>{TITRE}</h1>
          <p className="sub">
            La retraite additionnelle de la fonction publique, calculée pas à pas avec les
            paramètres de {R.annee} : plafond, points, seuil, âge et impôt.
          </p>
          <DatesPage publie={R.publie} modifie={R.publie} />
        </div>
      </section>
      <ArticleJsonLd
        path={PATH}
        titre={TITRE}
        description={DESCRIPTION}
        publie={R.publie}
        modifie={R.publie}
        faq={FAQ}
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            le RAFP transforme une partie de vos primes en points de retraite. Seules les primes
            comprises dans {R.plafondAssiettePct} % de votre traitement indiciaire comptent. À{" "}
            {R.ageExemple} ans, une année cotisée au plafond sur un traitement de{" "}
            {euros(R.traitementExemple)} ajoute environ {eur(renteUneAnnee)} de rente par an. En
            dessous de {nb(R.seuilRente)} points, vous recevez un capital ; à partir de ce seuil, une rente. Ce
            n'est pas vous qui choisissez.
          </EnBref>

          <p>
            Sur votre bulletin de paie, une ligne « RAFP » retire une petite somme chaque mois.
            Que donnera-t-elle à la retraite ? La question compte, car vos primes n'entrent en
            principe pas dans la pension principale : celle-ci se calcule sur le traitement
            indiciaire, comme l'explique notre guide sur{" "}
            <a href="/guide/retraite-fonctionnaires-completer">la retraite des fonctionnaires</a>.
          </p>
          <p>
            Cette cotisation a un vrai mérite : votre employeur verse autant que vous. Mais
            l'effort porte sur une base étroite, et le résultat reste modeste. Selon le rapport
            annuel de l'ERAFP, l'établissement qui gère le régime, la rente moyenne attribuée en
            2025 était de {euros(renteMoyenne)} par an. Le régime date de {R.creation} : aucun
            agent n'y a encore cotisé pendant une carrière entière.
          </p>

          <Sommaire items={sommaire} />

          <h2 id="primes">Quelle part de vos primes compte vraiment ?</h2>
          <Reponse>
            Primes, indemnité de résidence, supplément familial et avantages en nature comptent,
            mais seulement dans la limite de {R.plafondAssiettePct} % de votre traitement
            indiciaire brut annuel. Au-delà, vos primes ne créent aucun droit au RAFP.
          </Reponse>
          <p>
            Sur la part retenue, vous cotisez à {R.cotisationAgentPct} % et votre administration à{" "}
            {R.cotisationEmployeurPct} %. Prenons une agente fictive, avec un traitement
            indiciaire brut de {euros(R.traitementExemple)} et {euros(R.primesExemple)} de primes
            par an.
          </p>
          <ol>
            <li>
              Plafond : {R.plafondAssiettePct} % × {euros(R.traitementExemple)} ={" "}
              <strong>{euros(assiette)}</strong> de primes retenues.
            </li>
            <li>
              Primes sans droit à retraite : {euros(R.primesExemple)} − {euros(assiette)} ={" "}
              <strong>{euros(horsAssiette)}</strong>.
            </li>
            <li>
              Cotisation : {eur(cotAgent)} pour elle, autant pour son employeur, soit{" "}
              <strong>{eur(cotTotale)}</strong> par an.
            </li>
          </ol>
          <p>
            Passé ce plafond, plus la part de primes est forte, plus la fraction sans effet sur la
            retraite augmente. Les cadres aux primes élevées sont les premiers concernés. Notre{" "}
            <a href="/guide/retraite-cadre-ou-fonctionnaire-comparaison">
              comparaison entre cadre du privé et fonctionnaire
            </a>{" "}
            mesure l'effet sur la pension principale.
          </p>

          <h2 id="points">Combien de points pour une année de primes ?</h2>
          <Reponse>
            On divise le total des cotisations, les vôtres et celles de l'employeur, par la valeur
            d'achat du point : {nb(R.valeurAchat, 4)} € en {R.annee}. Le résultat est arrondi au
            point supérieur.
          </Reponse>
          <Tableau
            legende={`Une année de cotisation aux paramètres ${R.annee}. Rente annuelle brute pour un départ à ${R.ageExemple} ans. Exemples fictifs.`}
            colonnes={["Traitement / primes", "Primes retenues", "Cotisation de l'agent", "Points acquis", "Rente ajoutée par an"]}
            lignes={R.grilleAgents.map(([t, p]) => {
              const a = assietteDe(t, p);
              const pts = pointsDe((a * tauxTotal) / 100);
              return [
                `${euros(t)} / ${euros(p)}`,
                euros(a),
                eur((a * R.cotisationAgentPct) / 100),
                nb(pts),
                `${nb(renteDe(pts, majEx), 0)} €`,
              ];
            })}
          />
          <p>
            Pour l'agente de notre exemple, {R.anneesExemple} années identiques donneraient{" "}
            {nb(pointsCarriere)} points et environ {eur(renteCarriere)} de rente brute par an, soit{" "}
            {eur(renteCarriere / 12)} par mois. Ce calcul fige les paramètres de {R.annee}. Dans la
            réalité, ils changent chaque année et votre traitement aussi.
          </p>

          <h2 id="nouveau-2027">Qu'est-ce qui change en 2027 ?</h2>
          <Reponse>
            Le point s'achète moins cher et rapporte un peu plus. Sa valeur d'achat passe de{" "}
            {nb(R.valeurAchat2026, 4)} € à {nb(R.valeurAchat, 4)} €, soit une baisse d'environ{" "}
            {nb(baisseAchat, 1)} %. Sa valeur de service augmente d'environ {nb(hausseService, 1)} %,
            à {nb(R.valeurService, 5)} €.
          </Reponse>
          <p>
            Une baisse qui profite au cotisant : avec {eur(cotTotale)} de cotisations, notre agente
            obtenait {nb(pointsAn2026)} points en 2026 ; elle en obtient {nb(pointsAn)} en{" "}
            {R.annee}. Ses points plus anciens ne sont pas recalculés, mais ils suivent la hausse de
            la valeur de service.
          </p>
          <p>
            Faut-il y voir une tendance ? Nous ne le pensons pas. Le conseil d'administration du
            régime fixe ces valeurs chaque année, et rien ne garantit les suivantes.
          </p>

          <h2 id="capital-rente">Capital ou rente : qui décide ?</h2>
          <Reponse>
            Votre nombre de points, et lui seul. Jusqu'à {nb(R.seuilFractionnement - 1)} points, le
            capital est versé en une fois. De {nb(R.seuilFractionnement)} à {nb(pointsSousSeuil)}{" "}
            points, il est versé en deux fois. À partir de {nb(R.seuilRente)} points, vous recevez
            une rente mensuelle.
          </Reponse>
          <Tableau
            legende={`Départ à ${R.ageExemple} ans en ${R.annee}, montants bruts.`}
            colonnes={["Points", "Forme", "Ce que vous recevez"]}
            lignes={[
              [nb(R.pointsCapitalExemple), "Capital en une fois", `environ ${eur(capitalEx)}`],
              [
                nb(R.seuilFractionnement),
                "Capital en deux fois",
                `environ ${eur(capitalFractionne)}, dont ${eur(premierePart)} au départ et le solde au plus tard le ${R.soldeMoisMax}e mois`,
              ],
              [nb(pointsSousSeuil), "Capital en deux fois", `environ ${eur(capitalSousSeuil)}`],
              [nb(R.seuilRente), "Rente à vie", `environ ${eur(renteAuSeuil)} par an, soit ${eur(renteAuSeuil / 12)} par mois`],
              [
                nb(R.pointsRenteExemple),
                "Rente à vie",
                `environ ${eur(renteDe(R.pointsRenteExemple, majEx))} par an, soit ${eur(renteDe(R.pointsRenteExemple, majEx) / 12)} par mois`,
              ],
            ]}
          />
          <p>
            Un seul point sépare donc {eur(capitalSousSeuil)} tout de suite et{" "}
            {eur(renteAuSeuil / 12)} par mois à vie. À {R.ageExemple} ans, le capital équivaut à{" "}
            {nb(convEx)} années de rente, avant impôt et sans compter les revalorisations. L'écart
            de forme est net, mais aucune des deux n'est meilleure pour tout le monde : la rente
            protège celui qui vit longtemps, le capital donne une somme disponible.
          </p>
          <p>
            Avec {nb(pointsAn)} points par an, il faudrait environ {nb(anneesPourSeuil, 0)} ans pour
            atteindre le seuil. Mieux vaut savoir de quel côté vous tomberez avant de bâtir un
            projet sur ce versement.
          </p>

          <h2 id="age">Faut-il partir plus tard pour toucher plus ?</h2>
          <Reponse>
            Pour une rente, l'âge compte beaucoup : de {agePremier} à 67 ans, elle augmente de{" "}
            {nb(hausseRente, 0)} % à nombre de points égal. Pour un capital, presque pas : environ{" "}
            {nb(hausseCapital, 0)} % sur la même période.
          </Reponse>
          <p>
            La raison tient à deux coefficients. Le premier majore la prestation quand vous partez
            plus tard. Le second convertit la rente en capital, et il baisse avec l'âge, car la
            rente serait versée moins longtemps. Sur un capital, les deux effets se compensent en
            grande partie.
          </p>
          <Tableau
            legende={`Montants bruts aux barèmes ${R.annee}, à nombre de points constant. Entre deux anniversaires, le coefficient tient compte des mois.`}
            colonnes={[
              "Âge de départ",
              "Majoration",
              "Conversion",
              `Capital pour ${nb(R.pointsCapitalExemple)} points`,
              `Rente annuelle pour ${nb(R.pointsRenteExemple)} points`,
            ]}
            lignes={R.bareme.map(([age, m, c]) => [
              age === 75 ? "75 ans ou plus" : `${age} ans`,
              nb(m),
              nb(c),
              eur(renteDe(R.pointsCapitalExemple, m) * c),
              eur(renteDe(R.pointsRenteExemple, m)),
            ])}
          />
          <p>
            Le barème commence à {agePremier} ans, mais votre âge légal dépend de votre année de
            naissance : voir{" "}
            <a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">
              l'âge de départ et la durée d'assurance
            </a>
            . Et le RAFP seul ne justifie pas de retarder un départ. La pension principale pèse bien
            plus lourd, avec sa propre{" "}
            <a href="/guide/surcote-decote-retraite">surcote et sa propre décote</a>.
          </p>

          <h2 id="impot">Quel impôt sur le capital ?</h2>
          <Reponse>
            Le capital est imposable. Vous pouvez demander le système du quotient, qui atténue la
            progressivité de l'impôt, ou, sous conditions, un prélèvement de{" "}
            {nb(R.prelevementCapitalPct)} % calculé après un abattement de {R.abattementCapitalPct} %.
          </Reponse>
          <p>
            Ce prélèvement suppose un versement en une seule fois et des cotisations qui étaient
            déductibles de votre revenu imposable. Voici l'ordre de grandeur pour un capital de{" "}
            {eur(capitalEx)}, soit {nb(R.pointsCapitalExemple)} points à {R.ageExemple} ans.
          </p>
          <Tableau
            legende={`Impôt sur le revenu seul, hors prélèvements sociaux et hors quotient. Calcul simplifié : l'abattement de ${R.abattementCapitalPct} % est supposé entier et le capital reste dans une seule tranche.`}
            colonnes={["Mode d'imposition", "Impôt approximatif"]}
            lignes={[
              [`Prélèvement de ${nb(R.prelevementCapitalPct)} %`, eur(prelevement)],
              ["Barème, foyer non imposable", eur(bareme(0))],
              ["Barème, tranche à 11 %", eur(bareme(11))],
              ["Barème, tranche à 30 %", eur(bareme(30))],
            ]}
          />
          <p>
            Le prélèvement n'est donc pas un réflexe à avoir dans tous les cas : un foyer non
            imposable y perdrait. Pour un foyer imposé, la comparaison mérite d'être faite au moment
            de la déclaration. Si votre capital est versé en deux fois, demandez à l'administration
            fiscale quelles options restent ouvertes.
          </p>
          <p>
            La rente, elle, se déclare comme une pension. Dans les deux cas, des prélèvements
            sociaux peuvent s'ajouter, à un taux qui dépend de vos revenus : voir{" "}
            <a href="/guide/csg-retraite-taux-selon-revenu-fiscal">la CSG sur les retraites</a>.
          </p>

          <h2 id="verifier">Que vérifier avant votre départ ?</h2>
          <ol>
            <li>
              <strong>Votre total de points.</strong> Il figure dans votre compte sur{" "}
              <a href="https://www.info-retraite.fr/" target="_blank" rel="noopener noreferrer">
                info-retraite.fr
              </a>
              . Contrôlez les années où vous avez changé d'employeur ou de corps.
            </li>
            <li>
              <strong>Votre position par rapport au seuil.</strong> Ajoutez les points des années qui
              restent. Vous saurez s'il faut attendre un capital ou une rente.
            </li>
            <li>
              <strong>La part de primes sans droit.</strong> Comparez vos primes à{" "}
              {R.plafondAssiettePct} % de votre traitement. C'est elle qui creuse l'écart entre votre
              dernier revenu et votre retraite.
            </li>
            <li>
              <strong>La date de versement.</strong> La demande se fait en même temps que celle de la
              pension de base. En cas de départ anticipé, le RAFP n'arrive qu'à l'âge légal.
            </li>
            <li>
              <strong>La protection de votre conjoint.</strong> Mariage, Pacs et concubinage ne
              donnent pas les mêmes droits : voir{" "}
              <a href="/guide/pension-de-reversion-conditions-demarche">la pension de réversion</a>.
            </li>
          </ol>
          <p>
            Reste l'écart que le RAFP ne couvre pas. Une épargne personnelle peut le réduire, avec
            ses propres risques. Le PER peut aider à protéger un proche et reporte l'impôt plutôt
            qu'il ne l'efface, mais il bloque l'argent : notre guide{" "}
            <a href="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</a> donne aussi les cas où
            la réponse est non. D'autres pistes existent pour{" "}
            <a href="/guide/completer-sa-retraite-sans-per">compléter sa retraite sans PER</a>.
          </p>

          <h2 id="limites">Que ne savons-nous pas ?</h2>
          <p>
            Nous ne connaissons ni vos points ni l'évolution future des valeurs. Les règles et les
            barèmes de {R.annee} viennent des fiches de service-public.gouv.fr, lues le 1er janvier{" "}
            {R.annee}. Les valeurs de 2026, qui servent seulement à la comparaison, proviennent de la
            délibération du régime, dont nous n'avons pu lire qu'un extrait. Pour votre
            dossier, le simulateur du RAFP et votre service des ressources humaines font référence.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <ARetenir
            points={[
              `Le RAFP est utile, car l'employeur verse autant que vous. Il ne compense pas l'absence des primes dans la pension principale.`,
              `Les primes au-delà de ${R.plafondAssiettePct} % du traitement ne créent aucun droit : ${euros(horsAssiette)} par an dans notre exemple.`,
              `Le seuil de ${nb(R.seuilRente)} points décide seul entre capital et rente.`,
              `Partir plus tard augmente nettement la rente, très peu le capital.`,
              `L'option à ${nb(R.prelevementCapitalPct)} % se compare au barème avant d'être demandée.`,
            ]}
          />
          <p>
            Le bon usage de ce régime est simple : connaître son montant à l'avance, pour ne pas
            compter dessus plus qu'il ne faut. Le <a href="/bilan-retraite">bilan retraite</a> permet
            de le replacer à côté de votre pension et de votre épargne.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-fonctionnaires-completer", "Retraite des fonctionnaires : comment la compléter"],
              ["/guide/retraite-cadre-ou-fonctionnaire-comparaison", "Retraite de cadre ou de fonctionnaire : le calcul comparé"],
              ["/guide/capitalisation-retraite-fonctionnaires-independants-cadres", "Capitaliser sa retraite selon son statut"],
            ]}
          />

          <Sources
            consultees="janvier 2027 (le rapport de l'ERAFP en décembre 2026)"
            sources={pickSources("spRafp", "spPensionsImposables", "rafp2025")}
          />

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner
        title="Fonctionnaire : où en est votre retraite, primes comprises ?"
        button="Bilan retraite gratuit (15 min)"
        to="/bilan-retraite"
      />
    </>
  );
}
