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
    a: `À ${euros(V)} par mois et ${pct(BRUT)} brut, ${pct(mini)} de frais par an laissent ${euros(cap(mini, N))} après ${N} ans, contre ${euros(cap(maxi, N))} avec ${pct(maxi)} de frais. Les frais absorbent donc ${fmt(part(mini, N))} % du capital théorique sans frais dans le premier cas et ${fmt(part(maxi, N))} % dans le second. Le rendement est une hypothèse de calcul.`,
  },
  {
    q: "Combien font perdre 1 % de frais de gestion en plus ?",
    a: `Dans nos hypothèses (${euros(V)} par mois, ${pct(BRUT)} brut), un point de frais supplémentaire retire environ ${fmt(pointDeFrais(HOR[0]))} % du capital au bout de ${HOR[0]} ans, ${fmt(pointDeFrais(N))} % à ${N} ans et ${fmt(pointDeFrais(HMAX))} % à ${HMAX} ans. L'effet croît avec la durée, car les frais s'appliquent chaque année à un capital qui grossit.`,
  },
  {
    q: "Pourquoi les frais pèsent-ils davantage avec le temps ?",
    a: `Les frais sont prélevés chaque année sur tout le capital accumulé. Plus il grossit, plus le prélèvement en euros augmente, et chaque euro prélevé ne rapporte plus rien ensuite. Pour un point de frais, la part absorbée passe ainsi de ${fmt(part(1, HOR[0]))} % à ${HOR[0]} ans à ${fmt(part(1, HMAX))} % à ${HMAX} ans.`,
  },
  {
    q: "Quels frais faut-il regarder en priorité sur un relevé ?",
    a: `Additionnez trois lignes : les frais de gestion du contrat, les frais courants des supports (de ${pct(FRAIS_TYPES.etf.fraisCourants.min)} pour un ETF à ${pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.max)} pour un fonds actif, ordres de grandeur) et les frais d'arbitrage. Comparez ensuite deux contrats sur ce total annuel, jamais sur une seule ligne.`,
  },
  {
    q: "Un conseil payant se justifie-t-il par rapport à des frais plus bas ?",
    a: `Oui si vous utilisez vraiment le service, non si vous êtes à l'aise pour gérer seul. Un conseil facturé ${pct(retro)} par an coûte environ ${euros(coutConseil)} sur ${N} ans dans notre exemple, soit ${fmt(nbErreurs)} fois la perte cristallisée en vendant ${euros(capVendu)} après une baisse de ${baisse} %. Il ne garantit aucun rendement supérieur.`,
  },
  {
    q: "Les frais peuvent-ils annuler l'avantage fiscal d'un PER ?",
    a: `Ils peuvent en manger une partie. La déduction joue une seule fois, à l'entrée et sous plafond, alors que les frais reviennent chaque année et se cumulent. Avant de choisir le contrat, comparez l'économie d'impôt que donne votre tranche marginale à l'écart de frais sur toute la durée.`,
  },
  {
    q: "Comment retrouver les frais de mon contrat ?",
    a: `Commencez par le relevé annuel, qui détaille le plus souvent les frais prélevés, puis ouvrez les conditions générales, la notice et le document d'informations clés du contrat. Pour les supports, demandez le document d'information clé de chaque fonds. Si un poste manque, interrogez le gestionnaire par écrit et conservez la réponse.`,
  },
];

export default function GuideFraisEffet20Ans() {
  return (
    <>
      <ArticleJsonLd path={PATH} titre={TITRE} description={DESCRIPTION} publie={V6_BIG5.publie} modifie={V6_BIG5.modifie} faq={FAQ} />
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Frais</span>
          <h1>{TITRE}</h1>
          <p className="sub">
            Ce qu'il vous reste après 10, 20 ou 30 ans selon les frais de votre contrat, et la
            méthode pour retrouver ces frais sur votre relevé.
          </p>
          <DatesPage publie={V6_BIG5.publie} modifie={V6_BIG5.modifie} />
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <EnBref>
            avec {euros(V)} par mois et un rendement brut supposé de {pct(BRUT)}, il vous reste{" "}
            {euros(cap(mini, N))} après {N} ans si les frais annuels sont de {pct(mini)}, contre{" "}
            {euros(cap(maxi, N))} s'ils sont de {pct(maxi)}. Un point de frais en plus retire
            environ {fmt(pointDeFrais(HMAX))} % du capital à {HMAX} ans.
          </EnBref>

          <p>
            Un point de frais passe inaperçu la première année. La vingtième, il se voit. Prenons
            un salarié fictif de 50 ans qui épargne {euros(V)} par mois et hésite entre deux contrats
            dont les frais annuels diffèrent de quelques dixièmes de point. Nous calculons ici ce
            que ces dixièmes lui coûtent après {N} ans. Les autres dépenses d'un plan sont dans{" "}
            <a href="/guide/combien-coute-une-retraite-par-capitalisation">combien coûte une retraite par capitalisation</a>.
            Si vous découvrez le sujet, lisez d'abord le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>{" "}
            ou parcourez <a href="/retraite-par-capitalisation">tous nos guides sur la retraite par capitalisation</a>.
          </p>

          <Sommaire
            items={[
              ["grille", "Quel capital final selon les frais et l'horizon ?"],
              ["part", "Quelle part du capital les frais absorbent-ils ?"],
              ["regle", "Que vaut la règle « 1 point de frais = X % du capital » ?"],
              ["rendement", "L'effet change-t-il selon le rendement brut ?"],
              ["conseil", "À partir de quand un conseil payant se justifie-t-il ?"],
              ["releve", "Comment lire ses frais sur un relevé ?"],
              ["pour-qui", "Dans quels cas les frais comptent le plus"],
              ["limites", "Ce que ce calcul ne dit pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre avis"],
            ]}
          />

          <h2 id="grille">Quel capital final selon les frais et l'horizon ?</h2>
          <Reponse>
            À {euros(V)} par mois et {pct(BRUT)} brut, le capital après {N} ans va de{" "}
            {euros(cap(mini, N))} avec {pct(mini)} de frais annuels à {euros(cap(maxi, N))} avec{" "}
            {pct(maxi)}, soit {euros(cap(mini, N) - cap(maxi, N))} d'écart pour {euros(totalVerse(V, N))}{" "}
            versés. L'écart s'agrandit encore si vous épargnez plus longtemps.
          </Reponse>
          <Definition terme="Frais annuels totaux">
            somme des frais de gestion du contrat, des frais courants des supports et des frais
            d'arbitrage moyens, en pourcentage de l'encours (la valeur de votre épargne). Comparez
            les contrats sur ce total.
          </Definition>
          <p>
            Nos hypothèses : un versement de {euros(V)} en fin de mois, un rendement brut de{" "}
            {pct(BRUT)} par an choisi pour le calcul, sans lien avec une performance réelle, des
            frais simplement déduits du rendement (approximation additive), ni frais d'entrée ni
            impôt.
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
            Deux contrats qui semblent proches à l'ouverture finissent très éloignés. À {HOR[0]} ans,
            l'écart entre {pct(mini)} et {pct(maxi)} est de {euros(cap(mini, HOR[0]) - cap(maxi, HOR[0]))} ;
            à {HMAX} ans, il est de {euros(cap(mini, HMAX) - cap(maxi, HMAX))}.
          </p>

          <h2 id="part">Quelle part du capital les frais absorbent-ils ?</h2>
          <Reponse>
            Avec {pct(maxi)} de frais annuels, {fmt(part(maxi, N))} % du capital théorique sans
            frais disparaît en {N} ans, et {fmt(part(maxi, HMAX))} % en {HMAX} ans. Avec{" "}
            {pct(mini)}, la part reste à {fmt(part(mini, N))} % en {N} ans. L'écart entre deux
            contrats devient donc bien plus visible à l'arrivée que sur la grille tarifaire.
          </Reponse>
          <Tableau
            legende="Part du capital théorique « sans frais » absorbée par les frais (mêmes hypothèses)"
            colonnes={["Frais annuels totaux", ...HOR.map((h) => `Après ${h} ans`)]}
            lignes={FRAIS.map((f) => [pct(f), ...HOR.map((h) => `${fmt(part(f, h))} %`)])}
          />
          <p>
            Ces pourcentages mesurent un manque à gagner : ce que les frais ôtent au capital que
            l'on aurait obtenu sans eux, à rendement brut identique. Un chiffre élevé ne veut pas
            dire que votre épargne a perdu de l'argent.
          </p>
          <ARetenir
            points={[
              `Pour ${pct(maxi)} de frais annuels, ${fmt(part(maxi, HMAX))} % du capital théorique est absorbé en ${HMAX} ans.`,
              "L'effet est presque proportionnel à l'écart de frais, et la durée l'accélère.",
              "Les frais d'entrée, non inclus ici, s'ajoutent sur chaque versement.",
            ]}
          />

          <h2 id="regle">Que vaut la règle « 1 point de frais = X % du capital à {HMAX} ans » ?</h2>
          <Reponse>
            Dans nos hypothèses, un point de frais annuel en plus retire environ{" "}
            {fmt(pointDeFrais(HMAX))} % du capital à {HMAX} ans, {fmt(pointDeFrais(N))} % à {N} ans
            et {fmt(pointDeFrais(HOR[0]))} % à {HOR[0]} ans. Le chiffre change avec le rendement
            brut supposé : retenez surtout qu'il grimpe avec les années.
          </Reponse>
          <Tableau
            legende="Effet d'un point de frais annuel supplémentaire, selon l'horizon (mêmes hypothèses)"
            colonnes={["Horizon", "Capital sans ce point", "Capital avec ce point", "Part retirée"]}
            lignes={HOR.map((h) => [`${h} ans`, euros(sansFrais(h)), euros(cap(1, h)), `${fmt(pointDeFrais(h))} %`])}
          />
          <p>
            L'effet grandit parce que le prélèvement annuel suit la valeur de l'épargne. Au bout de{" "}
            {HOR[0]} ans, le capital est modeste et le prélèvement aussi. À {HMAX} ans, le
            capital est plus de {Math.floor(sansFrais(HMAX) / sansFrais(HOR[0]))} fois plus grand, donc le
            prélèvement annuel aussi, et chaque euro prélevé ne rapporte plus rien ensuite. La
            règle est facile à retenir, mais refaites le calcul avec votre propre rendement avant de
            vous y fier.
          </p>

          <h2 id="rendement">L'effet change-t-il selon le rendement brut ?</h2>
          <Reponse>
            Oui, en pourcentage comme en euros. Sur la même durée et avec les mêmes versements, un
            point de frais retire{" "}{fmt(pointDeFrais(N, V6_BIG5.rendementsGrille[0]))} %
            du capital
            à {pct(V6_BIG5.rendementsGrille[0])} brut et {fmt(pointDeFrais(N, V6_BIG5.rendementsGrille[2]))} % à{" "}
            {pct(V6_BIG5.rendementsGrille[2])} brut, sur {N} ans. Le tableau donne les montants pour
            chaque niveau de frais.
          </Reponse>
          <Tableau
            legende={`Capital après ${N} ans selon le rendement brut et les frais (${euros(V)} par mois, ${maj})`}
            colonnes={["Rendement brut", ...FRAIS.map((f) => `Frais ${pct(f)}`)]}
            lignes={V6_BIG5.rendementsGrille.map((r) => [pct(r), ...FRAIS.map((f) => euros(cap(f, N, r)))])}
          />
          <p>
            Nous avons testé trois scénarios : défavorable (
            {pct(V6_BIG5.rendementsGrille[0])}), médian ({pct(V6_BIG5.rendementsGrille[1])}) et favorable (
            {pct(V6_BIG5.rendementsGrille[2])}). Regardez le premier : avec {pct(maxi)} de frais, le
            rendement net n'est plus que de{" "}
            {pct(V6_BIG5.rendementsGrille[0] - maxi)} par an. Hors versements, le capital stagne ou
            baisse en valeur nominale.
          </p>

          <h2 id="conseil">À partir de quand un conseil payant se justifie-t-il ?</h2>
          <Reponse>
            Un conseil facturé {pct(retro)} par an coûte environ {euros(coutConseil)} sur {N} ans
            dans notre exemple. Il se justifie si vous utilisez vraiment le service rendu, y compris
            pour éviter des erreurs de comportement, et si ce service vaut ce prix à vos yeux.
            Personne ne peut vous promettre un rendement supérieur en échange.
          </Reponse>
          <p>
            Pour situer ce montant, prenez un capital de {euros(capVendu)} vendu après une baisse de{" "}
            {baisse} % : la perte cristallisée est de {euros(perteCristallisee)}. Le coût du conseil
            représente {fmt(nbErreurs)} fois cette somme, et rien n'assure qu'un conseil évite une
            vente de ce type. Il faut donc que le service vous apporte autre chose. Si vous n'êtes
            pas tenté de vendre dans une baisse, si vous utilisez peu le service ou si les frais
            s'ajoutent à des supports déjà chers, vous risquez de payer pour rien. Les conditions de
            rémunération sont détaillées dans{" "}
            <a href="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">combien coûte un conseiller en gestion de patrimoine</a>{" "}
            (rétrocessions de l'ordre de {pct(CONSEIL.retrocessionAnnuelleTypique.min)} à{" "}
            {pct(CONSEIL.retrocessionAnnuelleTypique.max)}).
          </p>
          <ol>
            <li>Listez ce que le conseil fait pour vous : bilan, choix des placements, rééquilibrage, suivi, transmission.</li>
            <li>Demandez son coût total annuel en euros, rétrocessions comprises.</li>
            <li>Souvenez-vous de ce que vous avez fait lors de la dernière baisse de marché.</li>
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
            Additionnez-les en pourcentage de l'encours moyen, puis comparez à un autre contrat.
            Si un poste est introuvable, demandez-le par écrit.
          </Reponse>
          <h3>Le calcul, étape par étape</h3>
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
            pour choisir les fonds, <a href="/guide/etf-ou-fonds-actifs">ETF ou fonds actifs</a>.
          </p>

          <h2 id="pour-qui">Dans quels cas les frais comptent le plus</h2>
          <PourQui
            titrePour="Regardez les frais en premier si"
            titrePasPour="Ils comptent moins si"
            pour={[
              "vous épargnez pour plus de 15 ans : l'effet cumulé domine",
              "les frais des supports sont inconnus ou élevés",
              "vous versez régulièrement : chaque versement subit les frais d'entrée éventuels",
              "vous comparez deux contrats équivalents en risque",
            ]}
            pasPour={[
              "vous retirez bientôt (moins de cinq ans) et le montant est faible",
              "les frais élevés rémunèrent un service dont vous avez réellement besoin",
              "la différence de frais cache une différence de risque ou de garantie",
              "vous êtes à la veille de la sortie : l'impôt et l'ordre des retraits pèsent alors davantage",
            ]}
          />

          <h2 id="limites">Ce que ce calcul ne dit pas</h2>
          <ul>
            <li>Le rendement brut futur, qui peut être inférieur ou supérieur à notre hypothèse.</li>
            <li>Si une gestion plus chère fera mieux ou moins bien qu'une gestion moins chère : cela varie selon les périodes.</li>
            <li>Les frais exacts de votre contrat, qui peuvent différer de nos ordres de grandeur.</li>
            <li>L'impôt sur vos retraits, qui s'ajoute et n'est pas dans cette grille.</li>
          </ul>
          <h3>Erreurs fréquentes</h3>
          <ul>
            <li>Comparer un taux de frais de contrat à un taux de frais de support comme s'ils étaient équivalents.</li>
            <li>Ignorer les frais d'entrée sur un plan de versements mensuels.</li>
            <li>Confondre rendement brut et rendement net de frais.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre avis</h2>
          <p>
            Avec {euros(cap(mini, N) - cap(maxi, N))} d'écart sur {N} ans entre {pct(mini)} et{" "}
            {pct(maxi)} de frais, une heure passée à relire votre contrat est bien employée. Le
            moins cher n'est pas toujours le meilleur : des frais plus élevés peuvent payer une
            garantie ou un service dont vous vous servez. Mais au-delà de 15 ans d'épargne, un
            contrat cher sans contrepartie visible mérite d'être comparé à un autre.
          </p>
          <p>
            Vous pouvez tester vos chiffres dans le{" "}
            <a href="/simulateur-retraite">simulateur retraite</a>, puis comparer vos frais réels
            avec nous lors d'un <a href="/bilan-retraite">bilan retraite</a>. Comme les frais se
            négocient et se comparent différemment selon le statut, nous avons aussi des guides pour
            les <a href="/salaries">salariés</a>, les <a href="/independants">indépendants</a> et les{" "}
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé. Les chiffres
              sont calculés à partir des hypothèses affichées ({maj}), sans lien avec un cas réel ;
              aucun rendement n'est promis. Tout investissement comporte un risque de perte en
              capital, et les performances passées ne préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Mesurons ensemble ce que vous coûtent les frais de votre contrat" />
    </>
  );
}
