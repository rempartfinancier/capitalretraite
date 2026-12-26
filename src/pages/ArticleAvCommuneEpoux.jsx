import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FaqSection, Sommaire, Sources } from "../components/Contenu.jsx";
import { VIDEOS, VideoRempart } from "../components/VideoRempart.jsx";
import { FAQ_AV_COMMUNE as FAQ } from "../lib/articles-video-faq.js";

const SP = "https://www.service-public.gouv.fr/particuliers/vosdroits/";
const sources = [
  { label: "Service-Public, fonctionnement de l'assurance-vie (F15274, vérifiée le 25 septembre 2026)", url: SP + "F15274" },
  { label: "Service-Public, habilitation judiciaire entre époux (F34327, vérifiée le 11 mars 2026)", url: SP + "F34327" },
  { label: "Service-Public, mandat de protection future (F16670, vérifiée le 26 juin 2026)", url: SP + "F16670" },
  { label: "Service-Public, communauté réduite aux acquêts (F835, vérifiée le 27 avril 2026)", url: SP + "F835" },
  { label: "Service-Public, droits de succession selon le lien avec le défunt (F35794)", url: SP + "F35794" },
  { label: "BOFiP, contrats souscrits par des époux avec des deniers communs (BOI-ENR-DMTG-10-10-20-20, 30 mars 2023, § 380 et 390)", url: "https://bofip.impots.gouv.fr/bofip/3456-PGP.html/identifiant=BOI-ENR-DMTG-10-10-20-20-20230330" },
];

export default function ArticleAvCommuneEpoux() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Assurance-vie commune entre époux, ce qu'il faut savoir avant de signer</h1>
          <p>Un seul contrat pour deux, cela paraît naturel. Vérifiez qui pourra retirer l'argent, et ce qui se passe au premier décès.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            Vous avez un compte joint, une maison à deux, alors pourquoi pas une assurance-vie à deux ? Certains assureurs
            le proposent. On parle de co-souscription, ou de co-adhésion pour un contrat de groupe. L'intention est
            bonne. Les ennuis arrivent plus tard, quand l'un des deux ne peut plus signer ou quand les
            enfants demandent d'où venait l'argent.
          </p>
          <VideoRempart video={VIDEOS.avCommune} />
          <Sommaire
            items={[
              ["signatures", "Deux signatures pour un retrait"],
              ["deces", "Premier ou second décès, il faut choisir"],
              ["origine", "D'où vient l'argent ?"],
              ["separes", "Deux contrats font souvent aussi bien"],
              ["questions", "À demander par écrit à l'assureur"],
              ["faq", "Questions fréquentes"],
            ]}
          />

          <h2 id="signatures">Deux signatures pour un retrait</h2>
          <p>
            Dans une assurance-vie classique, le retrait appartient au souscripteur. Avec deux souscripteurs, le contrat
            demande souvent l'accord des deux. Tant que tout va bien, c'est une formalité. Imaginez maintenant que votre
            mari ou votre femme soit dans le coma après un accident. Vous avez besoin d'argent pour adapter la maison, et
            l'assureur attend une signature qui ne viendra pas.
          </p>
          <p>
            Une issue existe, mais elle passe par le juge des tutelles. Il peut vous habiliter à agir au nom de
            votre conjoint, sur la base de certificats médicaux, pour certains actes ou de façon générale. Il faut monter
            le dossier et attendre la décision, au pire moment. Un mandat de protection future, établi à l'avance, permet
            de désigner la personne qui vous représentera. Si vous tenez au contrat commun, réglez ce point en même temps.
          </p>
          <p>
            La séparation pose la même difficulté. Deux personnes qui ne se parlent plus doivent encore signer ensemble.
          </p>

          <h2 id="deces">Premier ou second décès, il faut choisir</h2>
          <p>
            Un contrat à deux têtes doit dire quand il se termine. S'il se dénoue au premier décès, l'assureur verse le
            capital aux bénéficiaires désignés, le plus souvent le conjoint, qui est exonéré de droits de succession.
            L'argent est disponible, mais le contrat s'arrête et son ancienneté avec lui.
          </p>
          <p>
            S'il se dénoue au second décès, le survivant garde le contrat et rien n'est versé. Les enfants désignés
            devront attendre. Côté impôt, l'administration admet, pour les successions ouvertes depuis le 1er janvier
            2016, que la valeur d'un contrat alimenté avec de l'argent commun et non dénoué échappe aux droits de
            succession au premier décès. Au second, les capitaux versés suivent les règles habituelles de
            l'assurance-vie.
          </p>
          <p>
            Attention à la portée de cette tolérance. Elle est fiscale. Elle ne règle pas ce que les héritiers peuvent se réclamer entre
            eux, en particulier s'il y a des enfants d'une première union. C'est au notaire de vous dire si votre régime
            matrimonial permet le dénouement au second décès, et avec quelles précautions.
          </p>

          <h2 id="origine">D'où vient l'argent ?</h2>
          <p>
            Sans contrat de mariage, vous êtes en communauté réduite aux acquêts. Les salaires et l'épargne constituée
            pendant le mariage sont communs. Un héritage ou une donation reçus par un seul des deux restent en principe à
            lui. Et un bien est présumé commun tant qu'on ne prouve pas le contraire.
          </p>
          <p>
            Exemple fictif : Claire hérite de 80 000 € de sa mère et les verse sur le contrat ouvert avec Paul, à côté de
            40 000 € d'économies du couple. Dix ans après, qui possède quoi ? Si personne n'a gardé de trace, la
            discussion sera pénible. Et si l'on considère que Claire a voulu avantager Paul, une partie du versement
            pourrait être regardée comme une donation indirecte.
          </p>
          <p>
            Alexandre Pollet insiste sur ce risque dans sa vidéo, y compris pour les couples mariés sous un régime de
            communauté. Nous partageons sa prudence. L'appréciation se fait au cas par cas, et nous ne pouvons pas vous
            dire ici comment votre dossier serait jugé. Notre position est simple : on évite de verser un
            héritage sur un contrat commun sans en avoir parlé au notaire, et on conserve l'acte de succession avec la
            preuve du virement.
          </p>

          <h2 id="separes">Deux contrats font souvent aussi bien</h2>
          <p>
            Pour la plupart des besoins que nous venons de voir, nous commencerions par deux contrats, un chacun, avec le
            conjoint comme bénéficiaire. Chacun retire sans demander l'autre signature. L'origine des
            fonds se suit mieux. Si l'un décède, le survivant touche un capital et garde son propre contrat. Il faut en
            revanche accepter que votre conjoint puisse retirer sans vous, ou modifier sa clause bénéficiaire.
          </p>
          <p>
            Le contrat commun garde des partisans pour une raison sérieuse : au second décès, le survivant conserve toute
            l'épargne dans la même enveloppe, sans devoir replacer un capital à un âge avancé. Pour un couple sans enfant
            d'une autre union, avec une épargne entièrement commune, l'idée peut se défendre. Notre guide sur{" "}
            <a href="/guide/epargne-retraite-en-couple-et-transmission">l'épargne retraite en couple</a> aide à répartir
            l'ensemble, et celui sur{" "}
            <a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">la clause bénéficiaire</a> à rédiger
            la désignation.
          </p>

          <h2 id="questions">À demander par écrit à l'assureur</h2>
          <ul>
            <li>Faut-il deux signatures pour un retrait, une avance, un changement de support ?</li>
            <li>Que se passe-t-il si l'un de nous ne peut plus signer ?</li>
            <li>Le contrat se termine-t-il au premier ou au second décès, et peut-on changer d'avis ?</li>
            <li>Peut-on séparer le contrat en deux en cas de divorce ?</li>
            <li>Comment indiquer qu'un versement vient d'un héritage ?</li>
          </ul>
          <p>
            Montrez les réponses à votre notaire avec votre contrat de mariage, si vous en avez un. Tant qu'elles restent
            vagues, ne signez pas.
          </p>

          <FaqSection items={FAQ} />
          <Sources sources={sources} />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un contrat ou deux ? Regardons ce qui protège le mieux votre couple." />
    </>
  );
}
