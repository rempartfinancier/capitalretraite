import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FaqSection, Sommaire, Sources, Tableau } from "../components/Contenu.jsx";
import { euros, pct } from "../components/hypotheses.js";
import { MUTUELLE as M, MUTUELLE_EXEMPLE as X } from "../components/hypotheses-articles.js";
import { FAQ_MUTUELLE as FAQ } from "../lib/articles-janv27-faq.js";

const SP = "https://www.service-public.gouv.fr/particuliers/vosdroits/";
const sources = [
  { label: "Service-Public, garder la complémentaire santé après le contrat de travail (F20744, vérifiée le 26 novembre 2025)", url: SP + "F20744" },
  { label: "Service-Public, complémentaire santé d'entreprise (F20739, vérifiée le 15 mai 2024)", url: SP + "F20739" },
  { label: "Service-Public, complémentaire santé et résiliation (F20314, vérifiée le 1er octobre 2026)", url: SP + "F20314" },
  { label: "Service-Public, complémentaire santé solidaire (F10027, vérifiée le 1er janvier 2027)", url: SP + "F10027" },
];

const avant = (X.cotisationTotale * X.partSalarie) / 100;
const annees = M.plafonds.map((p) => (X.cotisationTotale * (100 + p)) / 100);
const surcout = (annees[2] - avant) * 12;

export default function ArticleMutuelleRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Garder la mutuelle de l'entreprise à la retraite : prix, droits, délais</h1>
          <p>Vous pouvez la conserver sans limite de durée. Mais vous paierez aussi la part de votre employeur.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            Sur votre fiche de paie, la mutuelle coûte peut-être 50 ou 60 € par mois. Vous vous dites qu'à ce prix, autant la garder
            après votre départ.
          </p>
          <p>
            Vous en avez le droit, à condition de le demander dans les <strong>{M.delaiMois} mois</strong> qui suivent la fin du contrat de
            travail. Mais le prix sera en général au moins le double, car votre employeur payait la moitié ou plus. C'est
            une bonne solution si vous avez de gros frais de santé au moment de partir. Sinon,
            comparez avant de signer.
          </p>
          <Sommaire
            items={[
              ["prix", "Le prix, année par année"],
              ["demande", "La demande et les dates à tenir"],
              ["perdre", "Ce que vous ne gardez pas"],
              ["choisir", "Garder ou changer ?"],
              ["solidaire", "Si votre pension est petite"],
              ["budget", "Une ligne à ajouter à votre budget"],
              ["faq", "Questions fréquentes"],
            ]}
          />

          <h2 id="prix">Le prix, année par année</h2>
          <p>
            La hausse est limitée pendant trois ans. La référence est le tarif total des salariés, part de l'employeur comprise, et
            pas la somme que vous lisiez sur votre bulletin de paie.
          </p>
          <p>
            Exemple fictif, avec une cotisation totale de {euros(X.cotisationTotale)} par mois dont l'employeur payait la moitié.
          </p>
          <Tableau
            legende="Cotisation mensuelle maximale pour le salarié devenu retraité"
            colonnes={["Période", "Limite légale", "Vous payez au plus"]}
            lignes={[
              ["Avant le départ", "L'employeur paie au moins la moitié", euros(avant)],
              ["1re année", "Tarif total des salariés", euros(annees[0])],
              ["2e année", `${pct(M.plafonds[1])} de plus au maximum`, euros(annees[1])],
              ["3e année", `${pct(M.plafonds[2])} de plus au maximum`, euros(annees[2])],
              ["À partir de la 4e année", "Aucune limite", "Tarif libre"],
            ]}
          />
          <p>
            La troisième année, ce retraité peut payer {euros(surcout)} de plus par an qu'au temps où il travaillait. Ce sont des maximums.
            Votre assureur peut demander moins, et le tarif des salariés peut lui-même évoluer. Demandez une proposition
            écrite avec les prix des trois premières années, puis la règle appliquée ensuite.
          </p>

          <h2 id="demande">La demande et les dates à tenir</h2>
          <p>
            L'assureur doit vous envoyer une proposition dans les {M.propositionMois} mois qui suivent la fin de votre contrat.
            N'attendez pas le courrier, qui peut se perdre. Deux mois avant le
            départ, demandez à votre employeur le nom de l'assureur, le numéro du contrat et le tarif total.
          </p>
          <p>
            Vous avez jusqu'à {M.delaiMois} mois après la fin du contrat de travail pour répondre. Passé ce délai, le droit est perdu. Notez
            la date limite et envoyez votre accord par un moyen qui laisse une preuve. Vérifiez aussi la date de début, pour ne pas
            rester un mois sans couverture alors qu'une opération est prévue.
          </p>
          <p>
            Ne confondez pas avec le maintien gratuit réservé aux personnes indemnisées par le chômage, limité à un
            an. Un départ à la retraite n'y donne pas droit. Si vous passez par{" "}
            <a href="/guide/licenciement-58-60-ans-avant-retraite">une période de chômage avant la retraite</a>, utilisez-le
            d'abord : le délai pour garder le contrat à vos frais commence à la fin de ce maintien.
          </p>

          <h2 id="perdre">Ce que vous ne gardez pas</h2>
          <p>
            Les remboursements de santé restent les mêmes qu'au moment du départ. Tout le reste s'arrête. La prévoyance de
            l'entreprise, qui pouvait verser un capital à votre famille en cas de décès, n'est pas comprise dans ce droit. Si
            elle comptait dans votre organisation, prévoyez la suite avant de partir.
          </p>
          <p>
            Votre époux ou votre épouse figurait sur le contrat ? L'assureur n'est pas obligé de maintenir sa couverture. Posez la
            question par écrit. C'est parfois ce qui décide un couple à prendre un nouveau contrat à deux.
          </p>

          <h2 id="choisir">Garder ou changer ?</h2>
          <p>
            Gardez-la, au moins la première année, si vous avez des soins coûteux prévus : prothèses, opération avec dépassements
            d'honoraires, traitement suivi. Les contrats d'entreprise remboursent souvent bien, et vous ne changerez rien au
            milieu des soins.
          </p>
          <p>
            Changez si vous payez pour des garanties dont vous n'avez plus l'usage. Un contrat choisi à 64 ans doit surtout couvrir
            l'hôpital, les dépassements d'honoraires de vos spécialistes, les dents et l'audition. Pour les lunettes, les
            prothèses dentaires et les aides auditives de l'offre 100 % santé, un contrat dit responsable suffit à ne
            rien avoir à payer.
          </p>
          <p>
            Demandez deux ou trois devis avec les mêmes garanties, et surtout la même question à chacun : combien paierai-je à 70 et à 75 ans ? Un tarif
            bas à 64 ans peut monter vite avec l'âge. Prenez vos dépenses de santé des deux dernières années et calculez ce
            qui vous serait resté à payer avec chaque contrat.
          </p>
          <p>
            Vous n'êtes pas enfermé. Après un an, un contrat individuel se résilie à tout moment.
            L'échéance à surveiller, si vous gardez celui de l'entreprise, est la fin de la troisième année. Refaites le tour
            des prix à ce moment-là.
          </p>

          <h2 id="solidaire">Si votre pension est petite</h2>
          <p>
            La complémentaire santé solidaire remplace une mutuelle. Elle est gratuite jusqu'à {euros(M.c2sSeul[0])} de ressources par an
            pour une personne seule et {euros(M.c2sCouple[0])} pour un couple. Jusqu'à {euros(M.c2sSeul[1])} et{" "}
            {euros(M.c2sCouple[1])}, elle demande une participation. Un forfait logement s'ajoute au calcul, même si vous êtes propriétaire.
          </p>
          <p>
            Les ressources regardées sont celles des douze mois précédents. Juste après votre départ, vos anciens salaires peuvent donc vous
            faire refuser. Refaites la demande quelques mois plus tard.
          </p>

          <h2 id="budget">Une ligne à ajouter à votre budget</h2>
          <p>
            Une estimation de pension ne dit rien de cette dépense, qui passait inaperçue sur la fiche de paie. Dans notre exemple, deux
            cotisations font {euros(X.cotisationTotale * 2)} par mois pour un couple, dès la première année. Inscrivez le montant d'un vrai devis, et prévoyez qu'il augmentera.
          </p>
          <p>
            Si cette somme crée un trou dans vos comptes, mieux vaut le savoir deux ans avant le départ. Vous avez encore le temps
            d'épargner un peu plus ou de décaler la date. Notre page{" "}
            <a href="/guide/capital-necessaire-completer-pension-retraite-65-ans">quel capital pour compléter sa pension</a>{" "}
            explique comment passer d'un besoin mensuel à un capital.
          </p>

          <FaqSection items={FAQ} />
          <Sources sources={sources} consultees="janvier 2027" />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Pension, mutuelle, impôts : que vous restera-t-il chaque mois ?" />
    </>
  );
}
