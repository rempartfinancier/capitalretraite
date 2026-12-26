import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  EnBref,
  Sommaire,
  Reponse,
  Definition,
  ARetenir,
  PourQui,
  Tableau,
  FaqSection,
  Sources,
  LiensConnexes,
} from "../components/Contenu.jsx";
import { V5_PAYS, V5_PAYS_AUTRES, V5_FRANCE, V5_MAJ } from "../components/hypotheses.js";
import { pickSources } from "../lib/capitalisation-sources.js";
import { FAQ } from "../lib/capitalisation-faq/pays.js";

// ---- Paramètres : tout vient de hypotheses.js (V5_PAYS) ----
const P = V5_PAYS;
const fr = (n) => n.toLocaleString("fr-FR");
const L = (nom) => P.lignes.find((l) => l.pays === nom);
const FRANCE = L("France");
const DANEMARK = L("Danemark");
const AUSTRALIE = L("Australie");
const PAYS_BAS = L("Pays-Bas");

// Exemple calculé : écarts d'actifs et de taux de remplacement (lecture, pas causalité).
const ratioDanemarkFrance = DANEMARK.actifsPibPct / FRANCE.actifsPibPct;
const ecartRemplacementFranceAustralie = FRANCE.remplacementNetPct - AUSTRALIE.remplacementNetPct;
const ecartRemplacementPaysBasFrance = PAYS_BAS.remplacementNetPct - FRANCE.remplacementNetPct;
const ecartRemplacementPaysBasDanemark = PAYS_BAS.remplacementNetPct - DANEMARK.remplacementNetPct;
const un = (n) => n.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 1 });

const SOMMAIRE = [
  ["tableau", "Que montrent les chiffres de l'OCDE ?"],
  ["quels-pays", "Quels pays ont la capitalisation, quels pays la répartition ?"],
  ["paysbas-danemark", "Pays-Bas et Danemark"],
  ["suede", "Que fait la Suède ?"],
  ["royaume-uni", "Comment fonctionne le Royaume-Uni ?"],
  ["australie-chili", "Australie et Chili : des cotisations obligatoires"],
  ["norvege", "La Norvège a-t-elle un fonds de pension ?"],
  ["etats-unis-canada", "Et les États-Unis et le Canada ?"],
  ["france", "Où se situe la France ?"],
  ["retenir", "Ce qu'on peut en conclure, et ce qu'on ne peut pas"],
  ["exemple", "Un calcul simple sur ces chiffres"],
  ["erreurs", "Les erreurs de lecture à éviter"],
  ["incertitudes", "Ce que nous ne savons pas"],
  ["faq", "Questions fréquentes"],
  ["synthese", "Notre avis"],
  ["aller-plus-loin", "Pour aller plus loin"],
  ["sources", "Sources officielles"],
];

export default function GuideCapitalisationPaysEtrangers() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Retraite par capitalisation · international</span>
          <h1>Retraite par capitalisation à l'étranger : pays et enseignements</h1>
          <p className="sub">
            Pays-Bas, Danemark, Suède, Royaume-Uni, Australie, Chili : ce que montrent les données
            de l'OCDE, et ce qu'on peut en retenir pour la France sans conclure trop vite. Publié le{" "}
            {V5_MAJ} · mis à jour le {V5_MAJ}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <EnBref>
            selon l'OCDE (Pensions at a Glance 2025), les actifs de retraite représentent{" "}
            {fr(DANEMARK.actifsPibPct)} % du PIB au Danemark, {fr(PAYS_BAS.actifsPibPct)} % aux
            Pays-Bas et {fr(AUSTRALIE.actifsPibPct)} % en Australie, contre {fr(FRANCE.actifsPibPct)} %
            en France ; l'ensemble de la zone OCDE atteint {fr(P.moyenneOcdeActifsPibPct)} % (agrégat pondéré, tiré par
            les États-Unis). Aucun des pays étudiés ici ne
            repose sur la seule capitalisation : la plupart combinent une pension publique, une
            part obligatoire ou quasi obligatoire et de l'épargne individuelle. Aucun de ces
            systèmes ne se transpose tel quel en France.
          </EnBref>

          <p>
            Dès qu'il est question de développer la retraite par capitalisation en France, on cite le
            Danemark, les Pays-Bas ou l'Australie. Imaginons un lecteur, Julien, 45 ans, qui tombe sur
            un article affirmant que « les Néerlandais ont tout capitalisé ». Est-ce vrai ? Nous
            sommes partis des tableaux de l'OCDE, complétés pays par pays par les sources nationales.
            Pour la définition et la comparaison avec la répartition, voir le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet</a> et la page{" "}
            <a href="/guide/capitalisation-ou-repartition-differences-risques">capitalisation ou répartition</a>.
          </p>

          <Sommaire items={SOMMAIRE} />

          <h2 id="tableau">Que montrent les chiffres de l'OCDE ?</h2>
          <Reponse>
            Selon l'OCDE (Pensions at a Glance 2025), les actifs de retraite varient de{" "}
            {fr(L("Allemagne").actifsPibPct)} % du PIB en Allemagne à {fr(DANEMARK.actifsPibPct)} % au
            Danemark. Les taux de remplacement net s'écartent moins, et un pays riche en actifs n'a pas
            forcément un taux élevé.
          </Reponse>
          <p>
            Pour l'ensemble de la zone OCDE, le rapport entre actifs totaux et somme des PIB est de{" "}
            {fr(P.moyenneOcdeActifsPibPct)} %, un chiffre tiré par les États-Unis (71 % des actifs).
          </p>
          <Definition terme="Actifs de retraite en % du PIB">
            valeur des actifs détenus par les fonds de pension, contrats d'assurance retraite et autres
            prestataires de retraite, hors réserves publiques des régimes par répartition, rapportée au produit intérieur brut du pays. Il mesure le poids de la
            capitalisation et ne dit rien du niveau des pensions.
          </Definition>
          <Definition terme="Taux de remplacement net">
            rapport entre la pension nette et le revenu net d'activité antérieur, ici pour une
            carrière complète au salaire moyen, dans les régimes obligatoires. L'OCDE le calcule
            avec un âge de pension propre à chaque pays.
          </Definition>
          <Tableau
            legende="Actifs de retraite (en % du PIB, fin 2024 ou dernière année disponible) et taux de remplacement net (carrière complète, salaire moyen). Source : OCDE, Pensions at a Glance 2025, tableaux 9.2 et 4.4"
            colonnes={["Pays", "Actifs de retraite, % du PIB", "Taux de remplacement net", "Âge de pension (modèle OCDE)"]}
            lignes={[
              ...P.lignes.map((l) => [l.pays, fr(l.actifsPibPct) + " %", fr(l.remplacementNetPct) + " %", l.agePension + " ans"]),
              ["Ensemble OCDE (agrégé)", fr(P.moyenneOcdeActifsPibPct) + " %", fr(P.moyenneOcdeRemplacementNetPct) + " %", "n.a."],
            ]}
          />
          <div className="note">
            <p>
              Les taux de remplacement ne sont pas strictement comparables d'un pays à l'autre. Ils
              dépendent du périmètre
              retenu (régimes obligatoires publics et privés), de la durée de carrière supposée et de
              l'âge de pension propre à chaque pays. Au Chili et en Australie, l'OCDE distingue
              aussi hommes et femmes : la valeur affichée est celle des hommes. Au Danemark et aux
              Pays-Bas, une part importante des actifs relève de fonds de pension professionnels
              collectifs obligatoires ou quasi obligatoires. N'y lisez donc pas un classement.
            </p>
          </div>

          <h2 id="quels-pays">Quels pays ont la capitalisation, quels pays la répartition ?</h2>
          <Reponse>
            Tous les pays étudiés mélangent les deux. La capitalisation pèse lourd au Danemark, aux
            Pays-Bas et en Australie. La France et l'Allemagne reposent surtout sur la répartition.
            La Suède et le Royaume-Uni se situent entre les deux. La frontière bouge un peu selon le
            critère retenu.
          </Reponse>
          <Tableau
            legende="Les systèmes en bref (classification indicative, d'après les actifs OCDE et les sources nationales citées)"
            colonnes={["Pays", "Poids de la capitalisation (actifs, % du PIB)", "Lecture"]}
            lignes={[
              ["Danemark", fr(DANEMARK.actifsPibPct) + " %", "Capitalisation très développée, fonds professionnels collectifs obligatoires ou quasi obligatoires"],
              ["Pays-Bas", fr(PAYS_BAS.actifsPibPct) + " %", "Fonds professionnels collectifs ; réforme en cours"],
              ["Australie", fr(AUSTRALIE.actifsPibPct) + " %", "Cotisation employeur obligatoire (" + fr(P.australieSuperGuaranteePct) + " %)"],
              ["Suède", fr(L("Suède").actifsPibPct) + " %", "Mixte : compte notionnel et part capitalisée"],
              ["Royaume-Uni", fr(L("Royaume-Uni").actifsPibPct) + " %", "Auto-adhésion à un régime professionnel (minimum " + fr(P.royaumeUniAutoEnrolmentTotalPct) + " %)"],
              ["Chili", fr(L("Chili").actifsPibPct) + " %", "Comptes individuels, réforme de 2025"],
              ["France", fr(FRANCE.actifsPibPct) + " %", "Répartition dominante, capitalisation facultative"],
              ["Allemagne", fr(L("Allemagne").actifsPibPct) + " %", "Répartition dominante"],
            ]}
          />
          <p>
            Le tableau simplifie. Un pays très capitalisé peut verser aussi une pension publique de
            base, et un pays de répartition peut détenir des réserves publiques (la France :{" "}
            {fr(P.reservesPubliquesFrancePibPct)} % du PIB selon l'OCDE). Pour comparer deux pays,
            regardez comment ils <em>combinent</em> ces étages.
          </p>

          <h2 id="paysbas-danemark">Pays-Bas et Danemark</h2>
          <Reponse>
            Les Pays-Bas et le Danemark affichent les actifs de retraite les plus élevés du tableau
            ({fr(PAYS_BAS.actifsPibPct)} % et {fr(DANEMARK.actifsPibPct)} % du PIB). Dans les deux
            cas, une part importante passe par des fonds de pension professionnels collectifs,
            obligatoires ou quasi obligatoires. On est loin de l'épargnant qui ouvre seul un contrat.
          </Reponse>
          <h3>Pays-Bas</h3>
          <p>
            Julien a donc lu trop vite : à côté des fonds professionnels collectifs, les Néerlandais
            ont une pension publique. Leur système est en pleine réforme. La loi sur l'avenir des pensions, en vigueur depuis le 1er
            juillet 2023, organise le passage vers de nouveaux contrats à cotisations définies, avec
            une date limite de transition fixée au {P.paysBasTransitionLimite.split(" (")[0]}. Ce calendrier, plusieurs fois ajusté, s'étend jusqu'en 2028 selon les informations
            disponibles à la date de publication. Le taux de remplacement net de l'OCDE est de {fr(PAYS_BAS.remplacementNetPct)} %, le
            plus élevé du tableau, pour un âge de pension de {PAYS_BAS.agePension} ans dans le modèle.
          </p>
          <h3>Danemark</h3>
          <p>
            Le Danemark présente le niveau d'actifs le plus élevé ({fr(DANEMARK.actifsPibPct)} % du
            PIB) et un taux de remplacement net de {fr(DANEMARK.remplacementNetPct)} %, pour un âge de
            pension de {DANEMARK.agePension} ans dans le modèle de l'OCDE. Cet âge tardif compte
            quand on compare le Danemark à ses voisins.
          </p>

          <h2 id="suede">Que fait la Suède ?</h2>
          <Reponse>
            La Suède combine la répartition et la capitalisation dans une même cotisation de{" "}
            {fr(P.suedeCotisationTotalPct)} % de la base de pension : {P.suedeCotisationNotionnellePct} %
            vont à un compte notionnel (financé par répartition) et {fr(P.suedeCotisationPremiumPct)} %
            à des comptes individuels capitalisés, selon Pensionsmyndigheten.
          </Reponse>
          <Definition terme="Compte notionnel">
            système de répartition dans lequel chaque assuré a un compte virtuel : les cotisations y
            sont inscrites et revalorisées selon un indice, puis converties en pension à la retraite.
            Aucune épargne réelle n'est constituée, contrairement à la capitalisation.
          </Definition>
          <p>
            La part capitalisée est donc minoritaire dans la cotisation obligatoire suédoise. Les
            actifs de retraite atteignent néanmoins{" "}
            {fr(L("Suède").actifsPibPct)} % du PIB, car s'y ajoutent d'autres régimes, notamment
            professionnels. Le taux de remplacement net de l'OCDE est de{" "}
            {fr(L("Suède").remplacementNetPct)} %, pour un âge de pension de {L("Suède").agePension} ans
            dans le modèle.
          </p>

          <h2 id="royaume-uni">Comment fonctionne le Royaume-Uni ?</h2>
          <Reponse>
            Le Royaume-Uni repose sur une pension publique de base et sur l'auto-enrolment :
            les salariés éligibles sont inscrits automatiquement à un régime professionnel. Selon
            GOV.UK, la cotisation minimale est de {P.royaumeUniAutoEnrolmentTotalPct} % du revenu
            éligible, dont {P.royaumeUniAutoEnrolmentEmployeurPct} % pour l'employeur.
          </Reponse>
          <p>
            Avec l'auto-enrolment, le salarié est inscrit par défaut et doit faire la démarche de
            sortir s'il ne veut pas cotiser. Les actifs de retraite représentent {fr(L("Royaume-Uni").actifsPibPct)} %
            du PIB, et le taux de remplacement net de l'OCDE est de {fr(L("Royaume-Uni").remplacementNetPct)} %. Une
            seconde Pensions Commission, créée en 2025, doit rendre son rapport final au printemps 2027.
          </p>

          <h2 id="australie-chili">Australie et Chili : des cotisations obligatoires</h2>
          <Reponse>
            L'Australie impose une cotisation employeur de {fr(P.australieSuperGuaranteePct)} % depuis le
            1er juillet 2025 (super guarantee). Le Chili a réformé en 2025 son système de comptes
            individuels : une nouvelle cotisation employeur s'ajoute à la cotisation salariale de 10 %, pour atteindre
            {" "}{fr(P.chiliCotisationEmployeurTotalPct)} % du salaire à terme, avec une composante de redistribution.
          </Reponse>
          <h3>Australie</h3>
          <p>
            Les actifs de retraite atteignent {fr(AUSTRALIE.actifsPibPct)} % du PIB. Le taux de
            remplacement net de l'OCDE est de {fr(AUSTRALIE.remplacementNetPct)} % pour l'homme au
            salaire moyen, l'OCDE présentant aussi une valeur pour les femmes. Le taux de
            cotisation de {fr(P.australieSuperGuaranteePct)} % est, selon les informations publiques
            disponibles à la date de mise à jour, le dernier relèvement légiféré.
          </p>
          <h3>Chili</h3>
          <p>
            La loi n° 21.735 (2025) crée une cotisation employeur qui atteindra{" "}
            {fr(P.chiliCotisationEmployeurTotalPct)} % du salaire en 2033 (dont 4,5 % vers les comptes
            individuels et le reste vers un nouveau Seguro Social), en plus de la cotisation salariale
            de 10 % aux comptes individuels ; elle absorbe l'ancienne prime d'assurance
            invalidité-survie, selon la note technique du gouvernement chilien. Elle introduit aussi une composante de redistribution : l'OCDE
            parle de réforme systémique. Les actifs représentent {fr(L("Chili").actifsPibPct)} % du
            PIB, et le taux de remplacement net est de {fr(L("Chili").remplacementNetPct)} % pour les
            hommes. Selon l'exposé de la loi, le législateur a revu ce système de comptes individuels
            parce qu'il jugeait les pensions insuffisantes.
          </p>

          <h2 id="norvege">La Norvège a-t-elle un fonds de pension ?</h2>
          <Reponse>
            Pas au sens strict. Le fonds souverain norvégien, géré par NBIM, est un fonds
            d'épargne publique alimenté par les revenus pétroliers. Aucun Norvégien n'y possède de
            compte individuel. On le cite pourtant souvent, à tort, comme un exemple de retraite par
            capitalisation.
          </Reponse>
          <p>
            NBIM publie chaque année la performance de ce fonds souverain (voir le communiqué sur les
            résultats 2025). Elle ne dit rien des pensions des Norvégiens, et c'est pourquoi la
            Norvège ne figure pas dans notre tableau.
          </p>

          <h2 id="etats-unis-canada">Et les États-Unis et le Canada ?</h2>
          <Reponse>
            Les États-Unis et le Canada associent une pension publique à une épargne retraite, chez
            l'employeur ou individuelle, qui pèse lourd. Selon l'OCDE, leurs actifs
            de retraite atteignent {fr(V5_PAYS_AUTRES.etatsUnisActifsPibPct)} % du PIB aux États-Unis et{" "}
            {fr(V5_PAYS_AUTRES.canadaActifsPibPct)} % au Canada. Leurs mécanismes sont propres à chaque pays
            et ne se transposent pas tels quels.
          </Reponse>
          <p>
            Nous n'entrons pas dans le détail de ces deux pays : leurs comptes d'employeur, leurs
            comptes individuels et leurs régimes publics relèvent d'une fiscalité et d'un droit du
            travail à part. Les chiffres complets figurent dans les tableaux de l'OCDE cités en source.
          </p>

          <h2 id="france">Où se situe la France ?</h2>
          <Reponse>
            Selon l'OCDE, les actifs de retraite de la France représentent {fr(FRANCE.actifsPibPct)} %
            du PIB, contre {fr(P.moyenneOcdeActifsPibPct)} % pour l'ensemble de la zone OCDE (agrégat pondéré), auxquels
            s'ajoutent des réserves publiques de {fr(P.reservesPubliquesFrancePibPct)} % du PIB. Le
            taux de remplacement net est de {fr(FRANCE.remplacementNetPct)} %.
          </Reponse>
          <p>
            La France finance donc ses retraites surtout par répartition. Selon la DREES (édition 2026), la retraite supplémentaire par
            capitalisation pèse environ {V5_FRANCE.partCotisationsSupplementairesPct} % des
            cotisations et {V5_FRANCE.partPrestationsSupplementairesPct} % des prestations. Pour les
            placements disponibles en France, voir{" "}
            <a href="/guide/retraite-par-capitalisation-en-france-quelles-enveloppes">la capitalisation en France : quelles enveloppes ?</a>{" "}
            Faut-il aller plus loin ? C'est un choix politique, sur lequel ces chiffres ne tranchent
            pas.
          </p>

          <h2 id="retenir">Ce qu'on peut en conclure, et ce qu'on ne peut pas</h2>
          <Reponse>
            La plupart des pays combinent plusieurs étages. On épargne davantage là où c'est
            obligatoire ou automatique, l'épargnant supporte alors le risque de marché, et les règles
            sont souvent réformées. En revanche, rien dans ces chiffres ne permet de dire qu'un
            système étranger fonctionnerait aussi bien en France.
          </Reponse>
          <ARetenir
            titre="Ce que les chiffres montrent"
            points={[
              "Presque tous les systèmes sont mixtes, avec une pension publique et un étage capitalisé.",
              "Le niveau d'épargne tient beaucoup à l'obligation ou à l'adhésion automatique, en plus de la fiscalité.",
              "Dans un système à cotisations définies, l'épargnant porte le risque de marché et de longévité.",
              "Les réformes sont fréquentes : Pays-Bas (transition en cours), Chili (réforme de 2025), Royaume-Uni (nouvelle Pensions Commission).",
              "Un taux de remplacement plus élevé ne prouve pas qu'un système est plus efficace.",
            ]}
          />
          <h3>Ce qu'ils ne prouvent pas</h3>
          <ul>
            <li>
              <strong>Que la capitalisation « fonctionne mieux ».</strong> Les chiffres ne permettent pas
              d'isoler l'effet de la capitalisation des autres facteurs : démographie, histoire,
              niveau des salaires, âge de départ, fiscalité.
            </li>
            <li>
              <strong>Que la France pourrait copier un modèle.</strong> Passer à un système plus
              capitalisé suppose de financer en même temps les pensions actuelles et l'épargne
              future. Personne n'a de réponse simple à cette transition.
            </li>
            <li>
              <strong>Que la répartition serait « dépassée ».</strong> Plusieurs pays très
              capitalisés conservent un étage public substantiel. Sur la situation française, lisez
              ce que dit le COR :{" "}
              <a href="/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor">la répartition est-elle en danger ?</a>
            </li>
          </ul>
          <p>
            Les risques propres à la capitalisation (krach, inflation, longévité, frais) sont
            décrits dans la page{" "}
            <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">risques de la capitalisation</a>.
          </p>
          <PourQui
            pour={[
              "Vous voulez suivre le débat sur les retraites avec des chiffres sourcés",
              "Vous cherchez à situer la France par rapport à l'OCDE",
              "Vous êtes étudiant ou journaliste et il vous faut des ordres de grandeur datés",
            ]}
            pasPour={[
              "Vous cherchez un produit à souscrire ou un classement de pays",
              "Vous voudriez appliquer le système d'un autre pays à votre propre retraite",
              "Vous attendez une prévision sur l'avenir du système français",
            ]}
          />

          <h2 id="exemple">Un calcul simple sur ces chiffres</h2>
          <Reponse>
            Rapportés à la France, les actifs de retraite sont environ {un(ratioDanemarkFrance)} fois
            plus élevés au Danemark, alors que la moitié des pays de l'OCDE sont sous{" "}
            {V5_PAYS_AUTRES.ocdeMedianeSousPct} % du PIB. Le taux de remplacement net de la France est supérieur de{" "}
            {un(ecartRemplacementFranceAustralie)} points à celui de l'Australie, mais inférieur de{" "}
            {un(ecartRemplacementPaysBasFrance)} points à celui des Pays-Bas.
          </Reponse>
          <div className="note">
            <p>
              Ces écarts sont calculés uniquement à partir du tableau OCDE ci-dessus. Ils ne disent
              rien des causes et ne prévoient rien.
            </p>
          </div>
          <ol>
            <li>
              Actifs en % du PIB : Danemark {fr(DANEMARK.actifsPibPct)} % ; France {fr(FRANCE.actifsPibPct)} %,
              soit un rapport d'environ {un(ratioDanemarkFrance)}.
            </li>
            <li>
              Taux de remplacement net : France {fr(FRANCE.remplacementNetPct)} % ; Australie{" "}
              {fr(AUSTRALIE.remplacementNetPct)} %, soit un écart de {un(ecartRemplacementFranceAustralie)} points.
            </li>
            <li>
              Pays-Bas {fr(PAYS_BAS.remplacementNetPct)} % ; Danemark {fr(DANEMARK.remplacementNetPct)} %,
              soit un écart de {un(ecartRemplacementPaysBasDanemark)} points entre deux pays à forte
              capitalisation.
            </li>
          </ol>
          <p>
            Rapportés au PIB, les actifs de l'Australie dépassent largement ceux de la France, et son taux de remplacement est
            pourtant plus bas. Avoir beaucoup d'actifs ne suffit donc pas à garantir un taux élevé :
            le périmètre des régimes, l'âge de pension et la carrière type jouent aussi.
          </p>

          <h2 id="erreurs">Les erreurs de lecture à éviter</h2>
          <Reponse>
            Méfiez-vous des taux de remplacement comparés sans préciser le périmètre, des articles
            qui prennent un fonds souverain pour un fonds de pension et de ceux qui présentent un
            pays comme « tout capitalisé ». Vérifiez aussi si une réforme est en cours : un chiffre de
            quelques années peut décrire un système qui a changé.
          </Reponse>
          <ul>
            <li>Comparer des taux de remplacement sans tenir compte de l'âge de pension (65 à 74 ans selon les pays).</li>
            <li>Confondre actifs de retraite, réserves publiques et fonds souverain.</li>
            <li>Citer un pays sans date ni source, alors que les systèmes changent.</li>
            <li>Déduire d'un tableau de l'OCDE un jugement de valeur sur un modèle.</li>
            <li>Oublier que, dans un système capitalisé, l'épargnant porte le risque de marché.</li>
          </ul>

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <Reponse>
            Nous ignorons si les réformes en cours atteindront leurs objectifs, et comment ces
            systèmes auront évolué dans dix ou vingt ans. Plusieurs calendriers, aux Pays-Bas et au
            Royaume-Uni notamment, peuvent encore être ajustés. Les chiffres de cette page sont datés
            de décembre 2026.
          </Reponse>
          <p>
            Les actifs et les taux de remplacement sont ceux de l'édition 2025 de l'OCDE ; une
            édition plus récente pourra les modifier, d'autant que les données ont des millésimes
            différents selon les pays (fin 2024 ou dernière année disponible). Selon l'OCDE (Pensions
            Outlook 2026), les actifs de retraite de l'ensemble de ses pays atteignent{" "}
            {fr(P.actifsOcde2025PibPct)} % du PIB fin 2025, réserves publiques comprises ; le tableau
            ci-dessus (Pensions at a Glance 2025, fin 2024) ne retient que les actifs des prestataires
            de retraite, hors réserves publiques, d'où {fr(P.moyenneOcdeActifsPibPct)} %.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre avis</h2>
          <p>
            Ne choisissez pas votre camp sur un tableau de l'OCDE. La place de la capitalisation varie
            beaucoup d'un pays à l'autre, elle s'ajoute presque toujours à une pension publique, et
            ses résultats tiennent autant aux règles d'adhésion et au risque supporté qu'au principe
            lui-même.
          </p>
          <p>
            Si vous préparez votre retraite en France, ces comparaisons changent peu de choses pour
            vous. Commencez par estimer votre pension, regardez ce qui manquera, puis choisissez parmi
            les placements disponibles ici. Le bilan retraite, sans engagement, sert à faire ce calcul
            avec vos chiffres.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/retraite-par-capitalisation-en-france-quelles-enveloppes", "La capitalisation en France : quelles enveloppes ?"],
              ["/guide/capitalisation-ou-repartition-differences-risques", "Capitalisation ou répartition : différences et risques"],
              ["/guide/preparer-sa-retraite-guide-complet", "Préparer sa retraite : le guide complet"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension et son taux de remplacement"],
              ["/guide/meilleure-enveloppe-retraite", "Quelle enveloppe pour la retraite ?"],
              ["/simulateur-retraite", "Simulateur de retraite"],
            ]}
          />

          <Sources
            sources={pickSources("ocdePag2025", "ocdeOutlook2026", "pensionsmyndigheten", "govukAutoEnrolment", "chiliReforme", "nbim2025", "drees2026")}
          />

          <p>
            Selon votre métier, voyez aussi les espaces dédiés aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>. Ces outils et pages sont informatifs et ne constituent pas un conseil personnalisé.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner
        title="Situer votre retraite dans ce paysage"
        button="Bilan retraite gratuit (15 min)"
        to="/bilan-retraite"
      />
    </>
  );
}
