import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  ARetenir,
  ArticleJsonLd,
  DatesPage,
  Definition,
  EnBref,
  FaqSection,
  LiensConnexes,
  PourQui,
  Reponse,
  Sommaire,
  Sources,
  Tableau,
} from "../components/Big5.jsx";
import { CONSEIL, FRAIS_TYPES, V6_BIG5, V6_FRAIS20, euros, pct } from "../components/hypotheses.js";
import { capitalConstitue, coutDesFrais, fmt, totalVerse, valeurApresSequence } from "../lib/big5-calculs.js";
import { pickSources } from "../lib/big5-sources.js";

const PATH = "/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite";
const TITRE = "Frais de gestion : leur effet sur 20 ans d'épargne retraite";
const DESCRIPTION =
  "Capital final selon les frais (0,3 à 2,5 %) et l'horizon (10, 20, 30 ans) à 300 €/mois : part absorbée, règle du point de frais, lecture d'un relevé.";

const V = V6_BIG5.versementMensuel;
const BRUT = V6_BIG5.rendementBrutIllustratif;
const N = V6_BIG5.dureeAnnees;
const FRAIS = V6_BIG5.fraisAnnuelsGrille;
const HOR = V6_BIG5.horizonsAnnees;
const HMAX = HOR[HOR.length - 1];
const maj = V6_BIG5.maj;

const cap = (frais, h, brut = BRUT) => capitalConstitue(V, brut - frais, h);
const sansFrais = (h, brut = BRUT) => capitalConstitue(V, brut, h);
const part = (frais, h, brut = BRUT) => (1 - cap(frais, h, brut) / sansFrais(h, brut)) * 100;
// Effet d'un point de frais supplémentaire (capital perdu en % du capital sans ce point)
const pointDeFrais = (h, brut = BRUT) => (1 - cap(1, h, brut) / sansFrais(h, brut)) * 100;

const retro = V6_FRAIS20.retrocessionConseilPct;
const coutConseil = coutDesFrais(V, BRUT, retro, N);
const baisse = V6_FRAIS20.baisseMarchePct;
const capVendu = V6_FRAIS20.capitalVendu;
const perteCristallisee = capVendu - valeurApresSequence(capVendu, [-baisse]);
const nbErreurs = coutConseil / perteCristallisee;
const mini = FRAIS[0];
const maxi = FRAIS[FRAIS.length - 1];

export const FAQ = [
  {
    q: "Quel est l'effet des frais de gestion sur 20 ans ?",
    a: `À ${euros(V)} par mois et ${pct(BRUT)} brut, ${pct(mini)} de frais par an laissent ${euros(cap(mini, N))} après ${N} ans, contre ${euros(cap(maxi, N))} avec ${pct(maxi)} de frais. Les frais absorbent ${fmt(part(mini, N))} % et ${fmt(part(maxi, N))} % du capital théorique sans frais. Hypothèses d'école, pas une prévision.`,
  },
  {
    q: "Combien font perdre 1 % de frais de gestion en plus ?",
    a: `Dans nos hypothèses (${euros(V)} par mois, ${pct(BRUT)} brut), un point de frais supplémentaire retire environ ${fmt(pointDeFrais(HOR[0]))} % du capital au bout de ${HOR[0]} ans, ${fmt(pointDeFrais(N))} % à ${N} ans et ${fmt(pointDeFrais(HMAX))} % à ${HMAX} ans. L'effet croît avec la durée, parce que les frais s'appliquent chaque année à un capital qui grossit.`,
  },
  {
    q: "Pourquoi les frais pèsent-ils davantage avec le temps ?",
    a: `Les frais sont prélevés chaque année sur l'encours, pas sur les versements. Plus le capital grossit, plus le prélèvement annuel en euros augmente, et chaque euro prélevé ne produit plus d'intérêts ensuite. Ce double effet explique que la part absorbée passe de ${fmt(part(1, HOR[0]))} % à ${HOR[0]} ans à ${fmt(part(1, HMAX))} % à ${HMAX} ans pour un point de frais.`,
  },
  {
    q: "Quels frais faut-il regarder en priorité sur un relevé ?",
    a: `Additionnez trois lignes : les frais de gestion du contrat, les frais courants des supports (de ${pct(FRAIS_TYPES.etf.fraisCourants.min)} pour un ETF à ${pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.max)} pour un fonds actif, ordres de grandeur) et les frais d'arbitrage. Le total annuel est la seule base de comparaison fiable entre deux contrats.`,
  },
  {
    q: "Un conseil payant se justifie-t-il par rapport à des frais plus bas ?",
    a: `Cela dépend du service rendu et de votre autonomie. Un conseil facturé ${pct(retro)} par an coûte environ ${euros(coutConseil)} sur ${N} ans dans notre exemple, soit ${fmt(nbErreurs)} fois la perte cristallisée en vendant ${euros(capVendu)} après une baisse de ${baisse} %. Aucun rendement supérieur n'est garanti : le service, lui, doit être identifiable.`,
  },
  {
    q: "Les frais peuvent-ils annuler l'avantage fiscal d'un PER ?",
    a: `Ils peuvent l'éroder, sans que l'on puisse généraliser. L'avantage fiscal est ponctuel (déduction à l'entrée, sous plafond), les frais sont annuels et cumulatifs. Comparez, pour votre tranche marginale, l'économie d'impôt initiale à l'écart de frais sur la durée : c'est un calcul cas par cas, à faire avant de choisir le contrat.`,
  },
  {
    q: "Comment retrouver les frais de mon contrat ?",
    a: `Consultez le document d'informations clés, les conditions générales, la notice du contrat et le relevé annuel : il détaille le plus souvent les frais prélevés. Pour les supports, demandez la fiche ou le document d'information clé de chaque fonds. Si un poste manque, interrogez le gestionnaire par écrit et conservez la réponse.`,
  },
];

export default function GuideFraisEffet20Ans() {
  return (
    <>
      <ArticleJsonLd path={PATH} titre={TITRE} description={DESCRIPTION} publie={V6_BIG5.publie} modifie={V6_BIG5.modifie} faq={FAQ} />
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide coûts · Frais et temps</span>
          <h1>{TITRE}</h1>
          <p className="sub">
            Une grille de capital final selon les frais annuels et l'horizon, la part du capital
            absorbée, la règle du point de frais et une méthode pour lire ses frais sur un
            relevé. Hypothèses affichées, aucune promesse de rendement.
          </p>
          <DatesPage publie={V6_BIG5.publie} modifie={V6_BIG5.modifie} />
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <EnBref>
            à {euros(V)} par mois et {pct(BRUT)} de rendement brut d'école, des frais annuels de{" "}
            {pct(mini)} laissent {euros(cap(mini, N))} après {N} ans, contre {euros(cap(maxi, N))}{" "}
            avec {pct(maxi)}. Un point de frais en plus retire environ {fmt(pointDeFrais(HMAX))} %
            du capital à {HMAX} ans. Ce sont des sensibilités d'hypothèses, jamais des prévisions.
          </EnBref>

          <p>
            « Un point de frais, ce n'est rien. » Cette phrase est vraie la première année et
            fausse la vingtième. Cas composite, sans lien avec une personne réelle : un salarié de
            50 ans épargne {euros(V)} par mois et compare deux contrats dont les frais annuels
            diffèrent de quelques dixièmes de point. Ce guide chiffre ce que ces dixièmes
            deviennent après {N} ans. Pour le coût global d'un plan, voir{" "}
            <a href="/guide/combien-coute-une-retraite-par-capitalisation">combien coûte une retraite par capitalisation</a>{" "}
            ; pour le cadre général, le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>{" "}
            et la page <a href="/retraite-par-capitalisation">retraite par capitalisation</a>.
          </p>

          <Sommaire
            items={[
              ["grille", "Quel capital final selon les frais et l'horizon ?"],
              ["part", "Quelle part du capital les frais absorbent-ils ?"],
              ["regle", "Que vaut la règle « 1 point de frais = X % du capital » ?"],
              ["rendement", "L'effet change-t-il selon le rendement brut ?"],
              ["conseil", "À partir de quand un conseil payant se justifie-t-il ?"],
              ["releve", "Comment lire ses frais sur un relevé ?"],
              ["pour-qui", "Quand s'en préoccuper, quand relativiser ?"],
              ["limites", "Que ne savons-nous pas ?"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Que retenir de notre analyse ?"],
            ]}
          />

          <h2 id="grille">Quel capital final selon les frais et l'horizon ?</h2>
          <Reponse>
            À {euros(V)} par mois et {pct(BRUT)} brut, le capital après {N} ans va de{" "}
            {euros(cap(mini, N))} avec {pct(mini)} de frais annuels à {euros(cap(maxi, N))} avec{" "}
            {pct(maxi)}, soit {euros(cap(mini, N) - cap(maxi, N))} d'écart pour {euros(totalVerse(V, N))}{" "}
            versés. L'écart s'agrandit avec la durée.
          </Reponse>
          <Definition terme="Frais annuels totaux">
            somme, exprimée en pourcentage de l'encours, des frais de gestion du contrat, des
            frais courants des supports et des frais d'arbitrage moyens. C'est le chiffre à
            comparer, pas chaque ligne isolée.
          </Definition>
          <p>
            Hypothèses : versement de {euros(V)} en fin de mois, rendement brut de {pct(BRUT)} par
            an (hypothèse d'école, sans lien avec une performance réelle), frais déduits du
            rendement (approximation additive), aucun frais d'entrée, aucune fiscalité.
          </p>
          <Tableau
            legende={`Capital final à ${euros(V)} par mois, rendement brut ${pct(BRUT)} (${maj})`}
            colonnes={["Frais annuels totaux", ...HOR.map((h) => `${h} ans`)]}
            lignes={[
              ["Aucun frais (repère théorique)", ...HOR.map((h) => euros(sansFrais(h)))],
              ...FRAIS.map((f) => [pct(f), ...HOR.map((h) => euros(cap(f, h)))]),
              ["Total versé", ...HOR.map((h) => euros(totalVerse(V, h)))],
            ]}
          />
          <p>
            Lecture : la colonne {HMAX} ans montre que, sur la durée d'une carrière de cadre, deux
            contrats qui semblent proches à l'ouverture finissent très éloignés. À {HOR[0]} ans,
            l'écart entre {pct(mini)} et {pct(maxi)} est de {euros(cap(mini, HOR[0]) - cap(maxi, HOR[0]))} ;
            à {HMAX} ans, il est de {euros(cap(mini, HMAX) - cap(maxi, HMAX))}.
          </p>

          <h2 id="part">Quelle part du capital les frais absorbent-ils ?</h2>
          <Reponse>
            Avec {pct(maxi)} de frais annuels, {fmt(part(maxi, N))} % du capital théorique sans
            frais disparaît en {N} ans, et {fmt(part(maxi, HMAX))} % en {HMAX} ans. Avec{" "}
            {pct(mini)}, la part reste à {fmt(part(mini, N))} % en {N} ans. La part absorbée
            croît plus vite que la durée.
          </Reponse>
          <Tableau
            legende="Part du capital théorique « sans frais » absorbée par les frais (mêmes hypothèses)"
            colonnes={["Frais annuels totaux", ...HOR.map((h) => `Après ${h} ans`)]}
            lignes={FRAIS.map((f) => [pct(f), ...HOR.map((h) => `${fmt(part(f, h))} %`)])}
          />
          <p>
            Ces pourcentages se rapportent à un capital théorique sans frais : ils ne signifient
            pas que le rendement net est négatif. Ils mesurent ce que les frais ôtent au résultat
            que l'on aurait obtenu à rendement brut identique, c'est-à-dire un manque à gagner.
          </p>
          <ARetenir
            points={[
              `Pour ${pct(maxi)} de frais annuels, ${fmt(part(maxi, HMAX))} % du capital théorique est absorbé en ${HMAX} ans.`,
              "L'effet est quasi proportionnel à l'écart de frais, mais accéléré par la durée.",
              "Les frais d'entrée, non inclus ici, s'ajoutent aux frais annuels sur chaque versement.",
            ]}
          />

          <h2 id="regle">Que vaut la règle « 1 point de frais = X % du capital à {HMAX} ans » ?</h2>
          <Reponse>
            Dans nos hypothèses, un point de frais annuel en plus retire environ{" "}
            {fmt(pointDeFrais(HMAX))} % du capital à {HMAX} ans, {fmt(pointDeFrais(N))} % à {N} ans
            et {fmt(pointDeFrais(HOR[0]))} % à {HOR[0]} ans. C'est un repère de lecture, pas une
            règle universelle : il dépend du rendement brut supposé.
          </Reponse>
          <Tableau
            legende="Effet d'un point de frais annuel supplémentaire, selon l'horizon (mêmes hypothèses)"
            colonnes={["Horizon", "Capital sans ce point", "Capital avec ce point", "Part retirée"]}
            lignes={HOR.map((h) => [`${h} ans`, euros(sansFrais(h)), euros(cap(1, h)), `${fmt(pointDeFrais(h))} %`])}
          />
          <p>
            Pourquoi cet effet grandit-il ? Parce que le prélèvement annuel suit l'encours. À
            {" "}{HOR[0]} ans le capital est modeste et le prélèvement aussi ; à {HMAX} ans le
            capital est plus de {Math.floor(sansFrais(HMAX) / sansFrais(HOR[0]))} fois plus grand, donc le
            prélèvement annuel aussi, et chaque euro prélevé ne rapporte plus rien ensuite. La
            règle est une aide à la mémorisation : refaites le calcul avec votre propre
            rendement avant de vous y fier.
          </p>

          <h2 id="rendement">L'effet change-t-il selon le rendement brut ?</h2>
          <Reponse>
            Oui. La part du capital retirée par un point de frais varie avec le rendement
            brut supposé, de même que l'écart en euros. Dans nos calculs, un point de frais retire {fmt(pointDeFrais(N, V6_BIG5.rendementsGrille[0]))} %
            à {pct(V6_BIG5.rendementsGrille[0])} brut et {fmt(pointDeFrais(N, V6_BIG5.rendementsGrille[2]))} % à{" "}
            {pct(V6_BIG5.rendementsGrille[2])} brut, sur {N} ans.
          </Reponse>
          <Tableau
            legende={`Capital après ${N} ans selon le rendement brut et les frais (${euros(V)} par mois, ${maj})`}
            colonnes={["Rendement brut", ...FRAIS.map((f) => `Frais ${pct(f)}`)]}
            lignes={V6_BIG5.rendementsGrille.map((r) => [pct(r), ...FRAIS.map((f) => euros(cap(f, N, r)))])}
          />
          <p>
            Cette grille est un test de sensibilité en trois scénarios : défavorable (
            {pct(V6_BIG5.rendementsGrille[0])}), médian ({pct(V6_BIG5.rendementsGrille[1])}) et favorable (
            {pct(V6_BIG5.rendementsGrille[2])}). Aucun n'est une prévision. Lecture honnête : dans le
            scénario défavorable, avec {pct(maxi)} de frais, le rendement net est de{" "}
            {pct(V6_BIG5.rendementsGrille[0] - maxi)} par an, c'est-à-dire que le capital stagne ou
            baisse en valeur nominale hors versements.
          </p>

          <h2 id="conseil">À partir de quand un conseil payant se justifie-t-il ?</h2>
          <Reponse>
            Un conseil facturé {pct(retro)} par an coûte environ {euros(coutConseil)} sur {N} ans
            dans notre exemple. Il se justifie si le service rendu, y compris le fait d'éviter des
            erreurs de comportement, vaut ce prix pour vous. Aucun rendement supérieur ne peut
            être promis : la justification est celle du service.
          </Reponse>
          <p>
            Un repère de lecture : un capital de {euros(capVendu)} vendu après une baisse de{" "}
            {baisse} % cristallise une perte de {euros(perteCristallisee)}. Le coût du conseil
            représente donc {fmt(nbErreurs)} fois cette perte. Cette comparaison est un ordre de grandeur, pas une
            preuve : le coût d'un conseil ne se justifie pas par la seule perte évitée, et rien
            n'assure qu'un conseil évite une vente de ce type. À l'inverse, si vous n'êtes pas tenté de vendre, si vous
            utilisez peu le service ou si les frais s'ajoutent à des supports déjà chers, le calcul
            peut s'inverser. Les conditions de rémunération sont détaillées dans{" "}
            <a href="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">combien coûte un conseiller en gestion de patrimoine</a>{" "}
            (rétrocessions de l'ordre de {pct(CONSEIL.retrocessionAnnuelleTypique.min)} à{" "}
            {pct(CONSEIL.retrocessionAnnuelleTypique.max)}).
          </p>
          <ol>
            <li>Listez ce que le conseil fait concrètement : bilan, allocation, rééquilibrage, suivi, transmission.</li>
            <li>Demandez son coût total annuel en euros, rétrocessions comprises.</li>
            <li>Estimez honnêtement votre propre comportement lors d'une baisse de marché.</li>
            <li>Comparez avec une solution plus économique, y compris la gestion pilotée (<a href="/guide/gestion-pilotee-ou-gestion-libre">gestion pilotée ou gestion libre</a>).</li>
            <li>Révisez la décision tous les trois à cinq ans.</li>
          </ol>
          <p>
            Transparence : ce site est édité par EXP Capital, cabinet de conseil en gestion de
            patrimoine (CIF) ; un accompagnement peut être rémunéré (honoraires et/ou commissions
            selon la mission, communiqués avant tout engagement). C'est un conflit d'intérêts
            potentiel que nous signalons.
          </p>

          <h2 id="releve">Comment lire ses frais sur un relevé ?</h2>
          <Reponse>
            Cherchez trois totaux : les frais du contrat (gestion), les frais des supports (frais
            courants de chaque fonds ou ETF) et les frais d'opérations (arbitrages, courtage).
            Additionnez-les en pourcentage de l'encours moyen, puis comparez à une alternative.
            Un poste introuvable doit être demandé par écrit.
          </Reponse>
          <h3>Check-list de lecture</h3>
          <ol>
            <li>Relever l'encours moyen de l'année (début et fin).</li>
            <li>Relever les frais de gestion du contrat prélevés et les convertir en pourcentage de l'encours.</li>
            <li>Pour chaque support, relever les frais courants du document d'information clé et pondérer par son poids.</li>
            <li>Relever les frais d'arbitrage et de transaction de l'année.</li>
            <li>Additionner : c'est votre taux de frais annuel réel (repère : de l'ordre de {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.min + FRAIS_TYPES.contratInternet.fraisSupports.min)} à {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max + FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.max)} dans nos hypothèses).</li>
            <li>Comparer au tableau de ce guide pour mesurer l'impact sur votre horizon.</li>
            <li>Vérifier si des frais d'entrée ont été prélevés sur chaque versement.</li>
          </ol>
          <p>
            Pour les spécificités du PER, lisez{" "}
            <a href="/guide/combien-coute-un-per">combien coûte un PER</a> et{" "}
            <a href="/guide/per-bancaire-frais-gestion-horizon">PER bancaire : frais, gestion et horizon</a> ; pour
            l'assurance-vie, <a href="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</a>{" "}
            et <a href="/guide/pourquoi-votre-assurance-vie-rapporte-peu">pourquoi votre assurance-vie rapporte peu</a> ;
            pour l'arbitrage entre supports, <a href="/guide/etf-ou-fonds-actifs">ETF ou fonds actifs</a>.
          </p>

          <h2 id="pour-qui">Quand s'en préoccuper, quand relativiser ?</h2>
          <PourQui
            titrePour="S'en préoccuper en priorité si"
            titrePasPour="Relativiser si"
            pour={[
              "l'horizon dépasse 15 ans : l'effet cumulé domine",
              "les frais des supports sont inconnus ou élevés",
              "vous versez régulièrement : chaque versement subit les frais d'entrée éventuels",
              "vous comparez deux contrats équivalents en risque",
            ]}
            pasPour={[
              "l'horizon est court (moins de cinq ans) et le montant faible",
              "les frais élevés rémunèrent un service dont vous avez réellement besoin",
              "la différence de frais cache une différence de risque ou de garantie",
              "vous êtes à la veille de la sortie : d'autres paramètres dominent (fiscalité, ordre de retrait)",
            ]}
          />

          <h2 id="limites">Que ne savons-nous pas ?</h2>
          <ul>
            <li>Le rendement brut futur : il peut être inférieur ou supérieur à l'hypothèse d'école.</li>
            <li>Si une gestion plus chère fera mieux ou moins bien qu'une gestion moins chère : cela varie selon les périodes.</li>
            <li>Les frais exacts de votre contrat, qui peuvent différer de nos ordres de grandeur.</li>
            <li>La fiscalité de vos retraits, qui s'ajoute et n'est pas dans cette grille.</li>
          </ul>
          <h3>Erreurs fréquentes</h3>
          <ul>
            <li>Comparer un taux de frais de contrat à un taux de frais de support comme s'ils étaient équivalents.</li>
            <li>Ignorer les frais d'entrée sur un plan de versements mensuels.</li>
            <li>Confondre rendement brut et rendement net de frais.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Que retenir de notre analyse ?</h2>
          <p>
            Les frais annuels agissent comme un impôt sur l'encours : discret chaque année,
            lourd sur {N} ou {HMAX} ans. Dans nos hypothèses, un point de frais retire de l'ordre
            de {fmt(pointDeFrais(HMAX))} % du capital à {HMAX} ans ; l'écart entre {pct(mini)} et {pct(maxi)} de frais
            représente {euros(cap(mini, N) - cap(maxi, N))} sur {N} ans. Il ne s'agit pas de viser les frais les plus bas à tout prix,
            mais de savoir ce que l'on paie et pourquoi. Pour une analyse de votre situation, un{" "}
            <a href="/bilan-retraite">bilan retraite</a> compare vos frais réels ; vous pouvez
            d'abord tester vos hypothèses dans le <a href="/simulateur-retraite">simulateur retraite</a>.
            Les frais se négocient et se comparent différemment selon le statut : voir les espaces{" "}
            <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/combien-coute-une-retraite-par-capitalisation", "Combien coûte une retraite par capitalisation"],
              ["/guide/combien-epargner-par-mois-pour-la-retraite-selon-age", "Combien épargner par mois selon l'âge"],
              ["/guide/sept-erreurs-plan-capitalisation-retraite", "Les 7 erreurs d'un plan de capitalisation"],
              ["/guide/capital-retraite-objectif-et-construction", "Capital retraite : objectif et construction"],
            ]}
          />

          <Sources sources={pickSources("amfEpargnants", "spPerCotisations", "spAvFonctionnement", "spPea", "impotsRevenusMobiliers", "orias", "inseeInflation")} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle se
              limite à une piste de réflexion à examiner cas par cas. Les chiffres sont des
              illustrations composites, sans lien avec un cas réel, calculées à partir
              d'hypothèses affichées ({maj}) ; aucun rendement n'est promis. Tout investissement
              comporte un risque de perte en capital ; les performances passées ne préjugent pas
              des performances futures. Les règles et taux peuvent évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Pour mesurer l'effet des frais sur votre propre plan, un bilan retraite chiffre vos hypothèses, sans engagement." />
    </>
  );
}
