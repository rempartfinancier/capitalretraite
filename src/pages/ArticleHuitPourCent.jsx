import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FaqSection, Sommaire, Sources, Tableau } from "../components/Contenu.jsx";
import { VIDEOS, VideoRempart } from "../components/VideoRempart.jsx";
import { euros, FISCALITE, pct } from "../components/hypotheses.js";
import { VIDEO_BOURSE as X } from "../components/hypotheses-articles.js";
import { valeurReelle } from "../lib/capitalisation-calculs.js";
import { FAQ_BOURSE as FAQ } from "../lib/articles-video-faq.js";

const SP = "https://www.service-public.gouv.fr/particuliers/vosdroits/";
const sources = [
  { label: "Service-Public, plan d'épargne en actions (F2385, vérifiée le 22 mai 2026)", url: SP + "F2385" },
  { label: "Service-Public, prélèvements sociaux sur les placements (F2329, vérifiée le 30 juin 2026)", url: SP + "F2329" },
  { label: "Service-Public, fonctionnement de l'assurance-vie (F15274, vérifiée le 25 septembre 2026)", url: SP + "F15274" },
  { label: "FGDR, trois précautions avant de confier son argent (PDF, novembre 2026)", url: "https://www.garantiedesdepots.fr/sites/default/files/2026-11/Fiche%20Conseils%20Arnaques%20G%C3%A9n%C3%A9rique%20_11_2026.pdf" },
];

const PS = FISCALITE.prelevementsSociaux.per; // taux général 2026, applicable aussi aux gains du PEA (F2329)
const net = X.brutPct - X.fraisPct;
const final = (taux) => X.capital * Math.pow(1 + taux / 100, X.annees);
const brut = final(X.brutPct);
const apresFrais = final(net);
const apresImpot = apresFrais - ((apresFrais - X.capital) * PS) / 100;
const reel = valeurReelle(apresImpot, X.inflationPct, X.annees);
const dec = (n) => n.toLocaleString("fr-FR", { maximumFractionDigits: 1 });
const tauxReel = (Math.pow(reel / X.capital, 1 / X.annees) - 1) * 100;
const [bonne, mauvaise] = X.alternancePct;
const composee = (Math.sqrt((1 + bonne / 100) * (1 + mauvaise / 100)) - 1) * 100;
const rebond = (1 / (1 - X.baissePct / 100) - 1) * 100;
const attente = Math.log(1 / (1 - X.baissePct / 100)) / Math.log(1 + X.brutPct / 100);

export default function ArticleHuitPourCent() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>8 % par an en bourse, est-ce réaliste ?</h1>
          <p>Comme hypothèse brute sur une longue durée, cela se discute. Comme revenu sur lequel compter, non.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            « C'est une utopie. » Le commentaire a été laissé à propos des 8 % par an en bourse, et Alexandre Pollet lui a
            répondu en vidéo. Il lui donne raison à moitié, et nous aussi. Le chiffre peut servir dans un calcul sur vingt
            ou trente ans d'actions. Il devient trompeur dès qu'on le lit comme la somme qui arrivera sur votre compte.
          </p>
          <VideoRempart video={VIDEOS.huitPourCent} />
          <Sommaire
            items={[
              ["reste", "Ce qui reste des 8 %"],
              ["moyenne", "Une moyenne que vous ne verrez jamais"],
              ["temps", "Combien de temps avez-vous ?"],
              ["garanti", "Si on vous le garantit, partez"],
              ["taux", "Le taux à mettre dans votre calcul"],
              ["faq", "Questions fréquentes"],
            ]}
          />

          <h2 id="reste">Ce qui reste des 8 %</h2>
          <p>
            Prenons {euros(X.capital)} placés {X.annees} ans dans un PEA, avec {pct(X.brutPct)} par an avant frais.
            Supposons {X.fraisPct} point de frais annuels et {pct(X.inflationPct)} d'inflation. Après cinq ans de
            détention, les gains retirés d'un PEA échappent à l'impôt sur le revenu mais supportent les prélèvements
            sociaux, {pct(PS)} en 2026 dans le cas général.
          </p>
          <Tableau
            legende="Exemple fictif, taux constant, retrait en une fois au bout de la période"
            colonnes={["Étape", "Capital"]}
            lignes={[
              [`À ${pct(X.brutPct)}, sans rien retirer`, euros(brut)],
              [`Après ${X.fraisPct} point de frais par an`, euros(apresFrais)],
              ["Après prélèvements sociaux", euros(apresImpot)],
              ["En euros d'aujourd'hui", euros(reel)],
            ]}
          />
          <p>
            Vos {euros(X.capital)} ont un peu plus que doublé en pouvoir d'achat. Cela correspond à environ {dec(tauxReel)} %
            par an. Très correct, et assez loin des {pct(X.brutPct)} de l'affiche. Le plus gros écart vient de
            l'inflation, que vous ne choisissez pas. Les frais, eux, se négocient ou se comparent : notre guide sur{" "}
            <a href="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite">l'effet des frais sur 20 ans</a> montre
            où les chercher.
          </p>

          <h2 id="moyenne">Une moyenne que vous ne verrez jamais</h2>
          <p>
            La bourse ne verse pas {pct(X.brutPct)} chaque 31 décembre. Imaginez une année à +{bonne} % suivie d'une
            année à {mauvaise} %. La moyenne affichée est bien de {pct((bonne + mauvaise) / 2)}. Votre argent, lui, n'a
            progressé que de {dec(composee)} % par an, car la baisse s'applique à une somme plus grosse. Plus un
            placement secoue, plus l'écart se creuse.
          </p>
          <p>
            Méfiez-vous donc d'une « performance moyenne » sans autre précision. Demandez le rendement annualisé, la
            période exacte et si les dividendes et les frais sont compris. Changer l'année de départ suffit parfois à
            changer la conclusion.
          </p>

          <h2 id="temps">Combien de temps avez-vous ?</h2>
          <p>
            Après une chute de {pct(X.baissePct)}, il faut une hausse de {pct(Math.round(rebond))} pour revenir au point
            de départ. À {pct(X.brutPct)} par an sans accroc, cela prendrait entre six et sept ans. À 35 ans, vous
            pouvez attendre et continuer d'acheter. À 63 ans, avec des retraits prévus dans dix-huit mois, la même
            baisse vous oblige à vendre au plus bas.
          </p>
          <p>
            Voilà pourquoi le même chiffre peut être raisonnable pour l'un et dangereux pour l'autre. L'argent dont vous
            aurez besoin dans les prochaines années n'a pas grand-chose à faire en actions. Notre guide sur{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">le krach avant la retraite</a> traite ce cas.
          </p>

          <h2 id="garanti">Si on vous le garantit, partez</h2>
          <p>
            Les actions ne garantissent ni rendement ni capital. Service-Public le rappelle pour le PEA, et
            l'assureur ne garantit que le nombre d'unités de compte de votre contrat, jamais leur valeur. Quelqu'un qui
            vous promet {pct(X.brutPct)} garantis vous cache donc le risque, ou pire.
          </p>
          <p>
            Le Fonds de garantie des dépôts met en garde contre les placements présentés comme très rentables et sans
            risque de perte, et contre les arguments du genre « garanti par l'AMF ». Il conseille de se méfier des offres
            non sollicitées et de rappeler l'établissement au numéro trouvé sur son site officiel. Un interlocuteur
            sérieux acceptera sans difficulté que vous preniez ce temps.
          </p>

          <h2 id="taux">Le taux à mettre dans votre calcul</h2>
          <p>
            Pour une projection de retraite, nous préférons partir plus bas et raisonner après frais. Faites tourner
            le <a href="/simulateur-retraite">simulateur</a> trois fois, avec un taux optimiste, un taux moyen et un taux
            décevant. Regardez surtout la troisième version. Si elle vous laisse de quoi vivre, le reste est du bonus.
            Si elle vous met en difficulté, mieux vaut le savoir maintenant, pendant qu'il est encore possible de verser
            un peu plus ou de décaler le départ.
          </p>

          <FaqSection items={FAQ} />
          <Sources sources={sources} />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Votre projet de retraite tient-il avec un rendement plus bas ? Vérifions." />
    </>
  );
}
