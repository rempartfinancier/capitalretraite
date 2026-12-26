import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FaqSection, Sommaire, Sources } from "../components/Contenu.jsx";
import { VIDEOS, VideoRempart } from "../components/VideoRempart.jsx";
import { euros, pct } from "../components/hypotheses.js";
import { VIDEO_BITCOIN as X } from "../components/hypotheses-articles.js";
import { FAQ_BITCOIN as FAQ } from "../lib/articles-video-faq.js";

const sources = [
  { label: "FGDR, questions fréquentes sur la garantie des dépôts (page en anglais)", url: "https://www.garantiedesdepots.fr/en/frequently-asked-questions" },
  { label: "BOFiP, cession d'actifs numériques à titre occasionnel (publié le 23 avril 2024)", url: "https://bofip.impots.gouv.fr/bofip/11969-PGP.html" },
  { label: "Service-Public, prélèvements sociaux (F2329, vérifiée le 30 juin 2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329" },
];

const [petite, grosse] = X.partsPct;
const montant = (part) => (X.capital * part) / 100;
const perte = (part) => (montant(part) * X.baissePct) / 100;

export default function ArticleBitcoinRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Faut-il du Bitcoin pour préparer sa retraite ?</h1>
          <p>Notre réponse est non pour l'argent dont vous vivrez. Pour une petite part que vous pouvez perdre, la discussion est ouverte.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            On vous en a peut-être parlé en famille, et vous vous demandez s'il est encore temps. Alexandre Pollet a un avis
            tranché, et il n'a pas de Bitcoin à titre personnel. Voici ses
            raisons, ce que répondent ses contradicteurs les plus sérieux, et la façon dont nous poserions le problème à
            quelques années du départ.
          </p>
          <VideoRempart video={VIDEOS.bitcoin} />
          <Sommaire
            items={[
              ["revenu", "Pas de loyer, pas de dividende"],
              ["contre", "Le meilleur argument en face"],
              ["horizon", "Le problème des dernières années"],
              ["part", "Raisonner en euros perdus"],
              ["impot", "Garantie et impôt"],
              ["faq", "Questions fréquentes"],
            ]}
          />

          <h2 id="revenu">Pas de loyer, pas de dividende</h2>
          <p>
            Un appartement loué rapporte un loyer. Une entreprise qui gagne de l'argent peut verser un dividende. Le
            Bitcoin ne verse rien. Pour en tirer un revenu, il faut en vendre un morceau, à quelqu'un qui accepte de le
            payer. Alexandre en conclut que la plupart des acheteurs espèrent surtout revendre plus cher.
          </p>
          <p>
            C'est son opinion, et elle a une conséquence pratique pour un retraité. Sans revenu à rattacher au prix, il
            est très difficile de dire si le cours est élevé ou bas. L'or a d'ailleurs le même défaut.
          </p>

          <h2 id="contre">Le meilleur argument en face</h2>
          <p>
            Ses défenseurs ont une réponse solide. La quantité de Bitcoins est plafonnée par le code, aucun État ne peut
            en créer pour payer ses dettes, et on peut le détenir sans passer par une banque. L'absence de revenu ne
            les gêne pas, puisqu'on ne demande pas de dividende à une réserve de valeur. Ils ajoutent qu'une petite part ne peut
            perdre que sa mise, alors que son gain possible n'a pas de plafond.
          </p>
          <p>
            Ce raisonnement se tient, surtout pour quelqu'un de jeune qui se méfie des monnaies. Il ne démontre pas que
            le prix montera. La rareté ne suffit pas, il faut aussi que d'autres en veuillent encore dans vingt ans, et
            aux conditions réglementaires de ce moment-là. Personne ne le sait, ni eux ni nous.
          </p>

          <h2 id="horizon">Le problème des dernières années</h2>
          <p>
            Là où nous suivons Alexandre sans réserve, c'est sur l'horizon. Le cours peut varier très fort en
            peu de temps. Après une baisse de {pct(X.baissePct)}, il faut que le prix double pour revenir au départ. À 30
            ans, on peut oublier la ligne et attendre. Quand la retraite commence, on retire tous les mois.
            Avec un cours divisé par deux, le même retrait oblige à vendre deux fois plus d'unités, et celles-là ne
            profiteront pas d'un éventuel rebond.
          </p>
          <p>
            Il en a aussi parlé dans une vidéo TikTok,{" "}
            <a
              href="https://www.tiktok.com/@lerempartfinancier/video/7722015067830635798"
              target="_blank"
              rel="noopener noreferrer"
            >
              « Bitcoin à la retraite : la pire idée ? »
            </a>
            .
          </p>

          <h2 id="part">Raisonner en euros perdus</h2>
          <p>
            Prenons un exemple fictif, une épargne de {euros(X.capital)} à deux ans du départ. Avec {pct(petite)} en
            Bitcoin, soit {euros(montant(petite))}, une chute de {pct(X.baissePct)} coûte {euros(perte(petite))}. C'est
            désagréable, et la retraite n'en dépend pas. Avec {pct(grosse)}, la même chute
            enlève {euros(perte(grosse))}. Là, il faut peut-être travailler plus longtemps.
          </p>
          <p>
            Si vous en voulez malgré tout, fixez la somme en euros en vous demandant ce que changerait sa disparition
            complète. Gardez à côté vos dépenses courantes et de quoi tenir quelques années sur des supports calmes. Et
            si une vieille ligne a beaucoup monté, regardez quelle place elle a prise. Une part choisie à 2 % peut en
            peser 15 sans que vous ayez rien décidé.
          </p>

          <h2 id="impot">Garantie et impôt</h2>
          <p>
            Le Bitcoin n'est pas couvert par la garantie des dépôts. Si vous le conservez vous-même, la perte de
            vos codes d'accès peut suffire à tout perdre. Pensez aussi à vos héritiers, qui devront savoir que cette
            épargne existe et comment y accéder.
          </p>
          <p>
            Pour un particulier qui vend de façon occasionnelle, la plus-value est taxée à {pct(X.impotPct)}, auxquels
            s'ajoutent les prélèvements sociaux, {pct(X.prelevementsSociauxPct)} en 2026 dans le cas général. En dessous
            de {euros(X.seuilCessions)} de ventes sur l'année, il n'y a pas d'impôt. Échanger un actif
            numérique contre un autre, sans complément en argent, ne déclenche pas la taxation. Une vente contre des euros,
            si.
          </p>
          <p>
            Pour le cœur de votre épargne retraite, nous préférons des supports dont on comprend d'où vient le revenu. Le
            guide pour{" "}
            <a href="/guide/securiser-son-capital-avant-la-retraite-glissement-progressif">
              sécuriser son capital avant le départ
            </a>{" "}
            explique comment réduire le risque année après année.
          </p>

          <FaqSection items={FAQ} />
          <Sources sources={sources} />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Une part de votre épargne vous inquiète ? Parlons-en avant le départ." />
    </>
  );
}
