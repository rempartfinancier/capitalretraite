import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FaqSection, Sommaire, Sources, Tableau } from "../components/Contenu.jsx";
import { VIDEOS, VideoRempart } from "../components/VideoRempart.jsx";
import { euros, pct } from "../components/hypotheses.js";
import { DIVORCE, VIDEO_REPARTITION as X, eurosCts } from "../components/hypotheses-articles.js";
import { capitalConstitue, valeurReelle } from "../lib/capitalisation-calculs.js";
import { FAQ_REPARTITION as FAQ } from "../lib/articles-video-faq.js";

const SP = "https://www.service-public.gouv.fr/particuliers/vosdroits/";
const sources = [
  { label: "Service-Public, montant de la retraite du salarié (F21552, vérifiée le 1er septembre 2026)", url: SP + "F21552" },
  { label: "Service-Public, chômage et trimestres de retraite (F31249, vérifiée le 28 août 2025)", url: SP + "F31249" },
  { label: "Service-Public, pension de réversion (F13104, vérifiée le 1er janvier 2026)", url: SP + "F13104" },
];

const [infBasse, infHaute] = X.inflationsPct;
const reelBas = valeurReelle(X.recuPourUn, infHaute, X.ecartAnnees);
const reelHaut = valeurReelle(X.recuPourUn, infBasse, X.ecartAnnees);
const tauxImplicite = (Math.pow(X.recuPourUn, 1 / X.ecartAnnees) - 1) * 100;
const [haut, prudent] = X.rendementsPct;
const prudentNet = prudent - X.fraisPct;
const ligne = (libelle, taux) => {
  const capital = capitalConstitue(X.versementMensuel, taux, X.dureeAnnees);
  return [libelle, euros(capital), euros(valeurReelle(capital, X.inflationPct, X.dureeAnnees))];
};
const verse = X.versementMensuel * 12 * X.dureeAnnees;
const dernierVersement = valeurReelle(X.versementMensuel, X.inflationPct, X.dureeAnnees);
const unEuro = Math.pow(1 + prudentNet / 100, X.ecartAnnees);
const unEuroReel = valeurReelle(unEuro, X.inflationPct, X.ecartAnnees);

export default function ArticleDeuxEurosPourUn() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Recevoir 2 € de retraite pour 1 € cotisé, est-ce une bonne affaire ?</h1>
          <p>Doubler sa mise paraît énorme. Tout dépend du temps qu'il a fallu et de ce que valent les euros à l'arrivée.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            « Les retraités touchent deux euros pour un euro cotisé. » La phrase circule, et elle énerve tout le monde.
            Les actifs y voient un privilège, les retraités une accusation. Avant de prendre parti, il vaut la peine de
            sortir la calculatrice. Alexandre Pollet l'a fait dans deux vidéos, et nous reprenons ici ses calculs avec
            leurs limites.
          </p>
          <p>
            Une précaution d'abord. Nous n'avons pas trouvé de source officielle permettant d'appliquer ce « deux pour
            un » à tous les retraités. Il dépend de l'année de naissance, de la carrière, de la durée de vie, et de la
            décision de compter ou non la part payée par l'employeur. Prenons-le donc comme une hypothèse.
          </p>
          <VideoRempart video={VIDEOS.deuxPourUn} />
          <Sommaire
            items={[
              ["double", "Le double, sur trente ans"],
              ["calcul", "500 € par mois pendant 43 ans"],
              ["correction", "Pourquoi ce calcul ne décrit pas un retraité d'aujourd'hui"],
              ["protection", "Ce qu'un placement ne paiera pas"],
              ["faire", "Et pour vous ?"],
              ["faq", "Questions fréquentes"],
            ]}
          />

          <h2 id="double">Le double, sur trente ans</h2>
          <p>
            Passer de 1 € à 2 €, c'est gagner 100 %. Pas 200 %, comme on l'entend parfois, puisque le premier euro était
            déjà à vous. Ensuite, il faut regarder le calendrier. Entre le milieu d'une carrière et le milieu d'une
            retraite, il s'écoule une trentaine d'années. Doubler en {X.ecartAnnees} ans revient à progresser
            d'environ {pct(Number(tauxImplicite.toFixed(1)))} par an.
          </p>
          <p>
            Or les prix montent aussi. Avec une inflation de {pct(infBasse)} par an, les 2 € reçus n'achètent plus que ce
            qu'achetaient {eurosCts(reelHaut)} au départ. Avec {pct(infHaute)}, on tombe à {eurosCts(reelBas)}. Autrement
            dit, à peu près la mise, en pouvoir d'achat.
          </p>
          <p>
            Ce raisonnement a une condition : que le « deux pour un » soit exprimé en euros courants, sans correction de
            l'inflation. Si l'étude citée devant vous a déjà neutralisé la hausse des prix, le résultat est bien
            meilleur pour le retraité. Demandez toujours lequel des deux on vous montre.
          </p>

          <h2 id="calcul">500 € par mois pendant 43 ans</h2>
          <p>
            L'autre vidéo pose la question inverse. Que donnerait la même régularité sur un placement ? L'hypothèse est
            de {euros(X.versementMensuel)} par mois pendant {X.dureeAnnees} ans, soit {euros(verse)} versés, avec un
            rendement constant de {pct(haut)}, puis de {pct(prudent)} pour rester prudent. Nous ajoutons une ligne avec{" "}
            {X.fraisPct} point de frais par an, et une colonne en euros d'aujourd'hui.
          </p>
          <VideoRempart video={VIDEOS.calcul43ans} />
          <Tableau
            legende={`Exemple fictif, versements jamais augmentés, avant impôt, inflation supposée de ${pct(X.inflationPct)} par an`}
            colonnes={["Rendement annuel supposé", "Capital en euros courants", "En euros d'aujourd'hui"]}
            lignes={[
              ligne(`${pct(haut)} brut`, haut),
              ligne(`${pct(prudent)} brut`, prudent),
              ligne(`${pct(prudent)} moins ${X.fraisPct} point de frais`, prudentNet),
            ]}
          />
          <p>
            La colonne de droite est celle qui compte pour vivre. Les montants y fondent de plus de moitié. Dans ce
            calcul, le dernier versement de {euros(X.versementMensuel)} n'en vaut d'ailleurs plus que{" "}
            {euros(dernierVersement)} actuels, puisque la somme n'a jamais été relevée.
          </p>
          <p>
            On peut aussi remettre les deux systèmes sur la même durée. Un euro placé {X.ecartAnnees} ans à{" "}
            {pct(prudentNet)} net de frais devient {eurosCts(unEuro)}, soit {eurosCts(unEuroReel)} une fois retirée une inflation
            de {pct(X.inflationPct)}. C'est mieux que les {eurosCts(reelHaut)} de tout à l'heure. Mais ce taux est une
            supposition, alors qu'un marché d'actions peut chuter lourdement sans prévenir. Personne ne vous doit ce
            résultat.
          </p>

          <h2 id="correction">Pourquoi ce calcul ne décrit pas un retraité d'aujourd'hui</h2>
          <p>
            Alexandre l'a corrigé lui-même sous sa vidéo : un retraité actuel n'a pas cotisé l'équivalent de{" "}
            {euros(X.versementMensuel)} par mois pendant toute sa carrière. Au début des années 1980, les salaires et les
            cotisations n'avaient rien à voir avec ceux de maintenant. Poser ces montants en face de sa pension et
            conclure qu'on lui a volé un million serait faux.
          </p>
          <p>
            L'exemple parle plutôt à quelqu'un qui commence à épargner. Il montre ce que produisent la durée et la
            régularité, à condition que le rendement soit au rendez-vous. Il ne dit pas non plus qu'on pourrait basculer
            du jour au lendemain. Les cotisations de ce mois-ci paient les pensions de ce mois-ci. Si les actifs
            plaçaient cet argent pour eux, il faudrait trouver ailleurs de quoi payer les retraités actuels. Notre
            guide <a href="/guide/capitalisation-ou-repartition-differences-risques">capitalisation ou répartition</a>{" "}
            détaille ce double paiement.
          </p>

          <h2 id="protection">Ce qu'un placement ne paiera pas</h2>
          <p>
            Comparer deux rendements laisse de côté une bonne partie du service rendu. La pension est versée jusqu'au
            décès, que vous viviez jusqu'à 70 ou 100 ans. Un capital, lui, peut s'épuiser. Sous conditions, un
            salarié au chômage continue de valider des trimestres. Le régime général prévoit un montant minimum de pension
            pour certaines carrières au taux plein, et une réversion de {pct(DIVORCE.reversionTaux)} de la retraite de base du
            défunt, sous condition d'âge et de ressources.
          </p>
          <p>
            Un compte en bourse ne fait rien de tout cela. Si vous cessez de verser parce que vous perdez votre emploi,
            il s'arrête de grossir. En contrepartie, il vous appartient, vous pouvez y puiser et ce qui reste va à vos
            proches. La pension, elle, dépend de règles que la loi peut modifier et s'éteint avec vous, hors réversion.
          </p>

          <h2 id="faire">Et pour vous ?</h2>
          <p>
            Notre avis est que la répartition reste la base, parce qu'elle couvre des risques qu'aucun épargnant ne peut
            porter seul. Rien ne dit qu'elle suffira à garder votre train de vie. La question utile porte donc sur la
            différence entre votre pension future et vos dépenses. Commencez par{" "}
            <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">estimer votre pension</a>, puis testez un
            effort d'épargne dans le <a href="/simulateur-retraite">simulateur</a> avec un taux qui ne vous arrange pas.
          </p>

          <FaqSection items={FAQ} />
          <Sources sources={sources} />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Votre pension suffira-t-elle ? Faisons le calcul ensemble." />
    </>
  );
}
