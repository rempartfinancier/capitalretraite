import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FaqSection, Sommaire, Sources, Tableau } from "../components/Contenu.jsx";
import { euros, pct, TRANSMISSION as T, V3_REG_REVERSION as R } from "../components/hypotheses.js";
import { NON_MARIES as N, NON_MARIES_EXEMPLE as X } from "../components/hypotheses-articles.js";
import { FAQ_NON_MARIES as FAQ } from "../lib/articles-janv27-faq.js";

const SP = "https://www.service-public.gouv.fr/particuliers/vosdroits/";
const sources = [
  { label: "Service-Public, pension de réversion (F13104, vérifiée le 1er janvier 2026)", url: SP + "F13104" },
  { label: "Service-Public, union libre (F904, vérifiée le 27 avril 2026)", url: SP + "F904" },
  { label: "Service-Public, décès du partenaire de Pacs (F1621, vérifiée le 16 juin 2026)", url: SP + "F1621" },
  { label: "Service-Public, règles pour hériter (F2529, vérifiée le 16 juin 2026)", url: SP + "F2529" },
  { label: "Service-Public, droits de succession (F35794, vérifiée le 19 août 2026)", url: SP + "F35794" },
  { label: "Service-Public, impôt sur l'assurance-vie (F22414, vérifiée le 15 avril 2026)", url: SP + "F22414" },
  { label: "Service-Public, capital décès (F3005, vérifiée le 1er avril 2026)", url: SP + "F3005" },
  { label: "Service-Public, décès d'un proche et transfert du bail (F16507, vérifiée le 1er octobre 2026)", url: SP + "F16507" },
  { label: "Agirc-Arrco, réversion des conjoints", url: "https://reglementation.agirc-arrco.fr/home/liste-fiche-reglementaires/listes-area/liste-de-fiches-reglementaires/reversion-des-conjoints.html" },
];

const reversionBase = (X.pensionBase * R.tauxRegimeGeneral) / 100;
const reversionCompl = (X.complementaire * R.tauxAgircArrco) / 100;
const droits = ((X.legs - N.abattementTiers) * N.tauxTiers) / 100;

export default function ArticleCoupleNonMarie() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Vivre ensemble sans être mariés : ce que l'autre touchera à votre décès</h1>
          <p>Pas de réversion, parfois pas d'héritage. Ce qui se corrige facilement, et ce qui demande de se marier.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            Vous vivez ensemble depuis vingt ans. Pour vos amis et vos enfants, vous êtes un couple comme un autre. Pour
            les caisses de retraite, non.
          </p>
          <p>
            Si vous mourez sans être mariés, votre compagne ou votre compagnon ne touchera <strong>aucune pension de réversion</strong>, même avec
            un Pacs. En union libre, l'autre n'hérite de rien non plus sans testament, et paie {pct(N.tauxTiers)} de droits
            sur presque tout ce que vous lui léguez. Le Pacs règle la question de l'impôt. Seul le mariage ouvre la réversion.
          </p>
          <Sommaire
            items={[
              ["comparer", "Marié, pacsé, en union libre : la comparaison"],
              ["reversion", "La réversion en chiffres"],
              ["heritage", "L'héritage : le testament ne suffit pas toujours"],
              ["logement", "Qui reste dans le logement"],
              ["assurance-vie", "L'assurance-vie, le moyen le plus simple"],
              ["marier", "Faut-il se marier à 60 ans ?"],
              ["faq", "Questions fréquentes"],
            ]}
          />

          <h2 id="comparer">Marié, pacsé, en union libre : la comparaison</h2>
          <Tableau
            legende="Assurance-vie : versements faits avant 70 ans. Capital décès : celui de la Sécurité sociale. « Possible » : sous conditions."
            colonnes={["Au décès de l'un", "Mariés", "Pacsés", "Union libre"]}
            lignes={[
              ["Pension de réversion", "Possible", "Non", "Non"],
              ["Héritage sans testament", "Oui", "Non", "Non"],
              ["Droits de succession", "Aucun", "Aucun", `${pct(N.tauxTiers)} après ${euros(N.abattementTiers)}`],
              ["Impôt sur l'assurance-vie", "Aucun", "Aucun", `${pct(N.tauxAv)} au-delà de ${euros(T.abattementSuccessionAvParBeneficiaire)}`],
              ["Capital décès", "Possible", "Possible", "Non"],
            ]}
          />

          <h2 id="reversion">La réversion en chiffres</h2>
          <p>
            Exemple fictif. Un retraité du privé touche {euros(X.pensionBase)} de retraite de base et {euros(X.complementaire)} de
            complémentaire. Sa compagne a 66 ans et de petites ressources. Mariée, elle pourrait recevoir{" "}
            {euros(reversionBase)} de réversion de base et {euros(reversionCompl)} de l'Agirc-Arrco, soit{" "}
            {euros(reversionBase + reversionCompl)} par mois. Pacsée ou en union libre, elle reçoit zéro.
          </p>
          <p>
            Sur quinze ans, l'écart approche {euros(Math.round(((reversionBase + reversionCompl) * 180) / 10000) * 10000)}. Il faudrait une
            belle assurance-vie pour le compenser.
          </p>
          <p>
            La réversion de base est réservée aux survivants dont les ressources restent sous un plafond, {euros(R.plafondRessourcesSeul)} par an pour une personne
            seule en 2026. La complémentaire n'a pas de plafond. Si vous avez chacun une bonne retraite, l'enjeu se
            limite donc à la complémentaire. Les détails sont dans notre guide sur{" "}
            <a href="/guide/pension-de-reversion-conditions-demarche">la pension de réversion</a>.
          </p>

          <h2 id="heritage">L'héritage : le testament ne suffit pas toujours</h2>
          <p>
            Ni le Pacs ni les années de vie commune ne font de l'autre un héritier. Il faut un testament. Il peut
            porter sur tout ce que la loi ne réserve pas à vos enfants : la moitié de vos biens avec un enfant, le tiers avec deux, le
            quart avec trois ou plus.
          </p>
          <p>
            Reste l'impôt. Un legs de {euros(X.legs)} à un partenaire de Pacs ne supporte aucun droit. Le même legs à un
            concubin lui coûte {euros(droits)}. Il ne lui reste que {euros(X.legs - droits)}. En union libre, un testament seul donne donc plus
            au fisc qu'à l'autre.
          </p>
          <p>
            Si vous refusez le mariage, le Pacs accompagné d'un testament est le minimum. Sans testament,
            l'exonération du Pacs ne sert à rien, puisqu'il n'y a rien à recevoir.
          </p>

          <h2 id="logement">Qui reste dans le logement</h2>
          <p>
            Si vous êtes locataires et que vous avez signé tous les deux, le bail continue. Si l'un des deux seulement a signé, l'autre peut
            en obtenir le transfert. En union libre, il doit prouver une vie commune notoire d'au moins un an. Le plus simple est
            de faire ajouter son nom au bail dès maintenant.
          </p>
          <p>
            Si le logement vous appartient, le partenaire de Pacs peut y rester gratuitement {N.logementPacsMois} mois après le
            décès. Le concubin n'a aucun droit sur un bien qui n'est pas à son nom. Et si vous avez acheté à deux, le
            survivant se retrouve copropriétaire avec vos héritiers, qui peuvent vouloir vendre. Un notaire peut prévoir
            autre chose dans un testament ou dans l'acte d'achat. Faites-le avant la retraite, tant que rien ne presse.
          </p>

          <h2 id="assurance-vie">L'assurance-vie, le moyen le plus simple</h2>
          <p>
            Vous désignez qui vous voulez, marié ou non. Pour des versements faits avant 70 ans, chaque bénéficiaire
            reçoit jusqu'à {euros(T.abattementSuccessionAvParBeneficiaire)} sans impôt. Dans notre exemple, {euros(X.assuranceVie)} placés ainsi
            arrivent en entier à la compagne, alors qu'un testament lui en aurait pris plus de la moitié.
          </p>
          <p>
            Après 70 ans, c'est différent : au-delà de {euros(T.abattementSuccessionAvApres70Collectif)} versés, tous bénéficiaires réunis, les sommes
            rejoignent les droits de succession, donc les {pct(N.tauxTiers)} pour un concubin. Si vous vivez en union
            libre, versez avant cet anniversaire.
          </p>
          <p>
            Surveillez la rédaction. Une clause qui dit « mon conjoint » désigne en principe un époux.
            Écrivez le nom, le prénom et la date de naissance, et relisez{" "}
            <a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">comment rédiger la clause bénéficiaire</a>.
            Gardez aussi en tête que des versements démesurés par rapport à vos moyens peuvent être contestés par vos enfants.
          </p>

          <h2 id="marier">Faut-il se marier à 60 ans ?</h2>
          <p>
            Quand l'un a une bonne pension et l'autre une petite, oui, c'est à envisager sérieusement. Aucun placement ne
            remplace aussi bien une rente versée à vie. La fiche officielle sur la réversion de base n'indique pas de durée minimale de
            mariage, mais d'autres régimes peuvent en demander une : interrogez chaque caisse.
          </p>
          <p>
            Deux situations invitent à la prudence. Si l'un de vous touche déjà une réversion de l'Agirc-Arrco
            après un veuvage, le remariage la supprime pour toujours. D'après l'Agirc-Arrco, le Pacs ne la supprime pas, mais faites-le confirmer par écrit avant de signer. Et si vous avez des enfants d'une première
            union, le mariage change leur part d'héritage. Voyez un notaire avant de fixer la date.
          </p>
          <p>
            Si vous restez comme vous êtes, faites au moins trois choses cette année : un testament, une clause
            bénéficiaire à jour, et le calcul du revenu de chacun s'il se retrouvait seul.
          </p>

          <FaqSection items={FAQ} />
          <Sources sources={sources} consultees="janvier 2027" />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="De quoi vivrait l'autre sans vous ? Faisons le calcul ensemble." />
    </>
  );
}
