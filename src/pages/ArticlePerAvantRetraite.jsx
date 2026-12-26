import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FaqSection, Sommaire, Sources, Tableau } from "../components/Contenu.jsx";
import { euros, FISCALITE, pct, PER_PLAFOND as P } from "../components/hypotheses.js";
import { BAREME_IR_2026, impotUnePart as impot, PER_FIN_EXEMPLE as X } from "../components/hypotheses-articles.js";
import { FAQ } from "../lib/articles-dec-faq-per-fin.js";

const SP = "https://www.service-public.gouv.fr/particuliers/vosdroits/";
const sources = [
  { label: "Service-Public, plan d'épargne retraite (F34982, vérifiée le 12 octobre 2026)", url: SP + "F34982" },
  { label: "Service-Public, déduction des cotisations d'épargne retraite (F14709, vérifiée le 15 avril 2026)", url: SP + "F14709" },
  { label: "Service-Public, barème de l'impôt sur le revenu (F1419, vérifiée le 12 novembre 2026)", url: SP + "F1419" },
  { label: "Service-Public, impôt sur les indemnités de fin de contrat (F408, vérifiée le 15 avril 2026)", url: SP + "F408" },
];

const V = X.versement;
const gain = impot(X.revenuActif) - impot(X.revenuActif - V);
const gainModeste = impot(X.revenuActifModeste) - impot(X.revenuActifModeste - V);
const base = impot(X.revenuRetraite);
const coutUneFois = impot(X.revenuRetraite + V) - base;
const coutEtale = X.anneesEtalement * (impot(X.revenuRetraite + V / X.anneesEtalement) - base);
const seuil30 = BAREME_IR_2026[1].jusqua;
const plancher = (P.pass2025 * P.tauxPlancherPass) / 100;
const pfu = FISCALITE.pfuIR + FISCALITE.prelevementsSociaux.per;

export default function ArticlePerAvantRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Faut-il verser sur son PER juste avant la retraite ?</h1>
          <p>Souvent oui la dernière année pleine, à condition de soigner la sortie autant que l'entrée.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            L'idée est séduisante : verser une grosse somme sur un PER la dernière année,
            déduire, puis tout récupérer une fois retraité. Le raisonnement tient debout. Votre salaire est au plus
            haut, votre pension sera plus basse, et l'écart entre les deux tranches d'impôt joue en votre faveur.
          </p>
          <p>
            Il a pourtant une faiblesse. L'économie se voit tout de suite, l'impôt arrive plus tard, et une sortie mal
            organisée peut en reprendre l'essentiel. Regardons les deux côtés.
          </p>
          <Sommaire
            items={[
              ["exemple", "Le même versement, deux sorties"],
              ["tranche", "Regardez jusqu'où descend votre tranche"],
              ["annee", "Dernière année pleine ou année du départ"],
              ["plafond", "Un plafond calculé sur l'année d'avant"],
              ["apres", "Verser encore après le départ"],
              ["abstenir", "Quand il vaut mieux s'abstenir"],
              ["faq", "Questions fréquentes"],
            ]}
          />

          <h2 id="exemple">Le même versement, deux sorties</h2>
          <p>
            Imaginons une personne seule, sans enfant à charge, avec {euros(X.revenuActif)} de revenu net imposable la
            dernière année de travail puis {euros(X.revenuRetraite)} une fois à la retraite. Elle verse {euros(V)} et
            les déduit. Pour ne regarder que l'effet de l'impôt, on suppose que le placement n'a rien gagné ni rien
            perdu, qu'il n'y a pas de frais et que le barème de 2026 reste le même. Dans la réalité, aucun de ces
            points n'est acquis.
          </p>
          <Tableau
            legende="Exemple fictif, une part, impôt brut avant décote, réductions et crédits"
            colonnes={["", "Impôt"]}
            lignes={[
              ["Économie l'année du versement", euros(gain)],
              [`Impôt si les ${euros(V)} sortent en une fois`, euros(coutUneFois)],
              [`Impôt si la sortie s'étale sur ${X.anneesEtalement} ans`, euros(coutEtale)],
            ]}
          />
          <p>
            Sortis d'un coup, les {euros(V)} poussent la plus grande partie du retrait dans la tranche à 30 %. Il
            ne reste que {euros(gain - coutUneFois)} d'avantage. Étalés sur {X.anneesEtalement} ans, ils restent à 11 %
            et l'avantage monte à {euros(gain - coutEtale)}. Même versement, même contrat. Seul le calendrier de
            sortie a changé.
          </p>
          <p>
            Il faut encore ajouter les gains éventuels. À la sortie en capital, ils supportent le prélèvement
            forfaitaire de {pct(pfu)} en 2026. Et les frais du contrat viennent en déduction de tout le reste : sur
            une détention de deux ou trois ans, des frais d'entrée de quelques pour cent peuvent manger une bonne
            partie de l'intérêt. Demandez la grille avant de verser.
          </p>

          <h2 id="tranche">Regardez jusqu'où descend votre tranche</h2>
          <p>
            On vous dira « vous êtes à 30 %, vous économisez 30 % ». C'est vrai pour la partie de votre revenu qui
            dépasse {euros(seuil30)} par part, selon le barème appliqué en 2026 aux revenus de 2025. En dessous, un
            euro déduit ne rapporte plus que 11 centimes.
          </p>
          <p>
            Avec {euros(X.revenuActifModeste)} de revenu imposable au lieu de {euros(X.revenuActif)}, le versement de{" "}
            {euros(V)} ne fait plus économiser que {euros(gainModeste)}. Si la sortie se fait ensuite en une fois, l'impôt
            repris ({euros(coutUneFois)}) dépasse le gain. Dans ce cas, verser seulement ce qui dépasse le seuil de la
            tranche est plus malin que de remplir son plafond. Un couple fera le même calcul avec ses deux parts.
          </p>

          <h2 id="annee">Dernière année pleine ou année du départ</h2>
          <p>
            La dernière année complète de salaire est généralement la plus simple à défendre, parce que le revenu est
            connu et élevé. L'année du départ est plus trompeuse. Partez en avril et vous aurez trois mois de salaire
            et neuf mois de pension : la tranche peut déjà avoir baissé.
          </p>
          <p>
            Une exception mérite attention. L'indemnité touchée lors d'un départ volontaire à la retraite est
            imposable en totalité, en dehors d'un plan de sauvegarde de l'emploi. Si elle est importante, elle peut
            ramener l'année du départ dans une tranche haute, et un versement PER retrouve alors son intérêt. Comparez
            avec le système du quotient, expliqué dans notre guide sur{" "}
            <a href="/guide/indemnite-depart-retraite-impot-que-faire">l'indemnité de départ</a>.
          </p>

          <h2 id="plafond">Un plafond calculé sur l'année d'avant</h2>
          <p>
            Pour un salarié, la déduction est limitée à {pct(P.tauxRevenusActivite)} des revenus d'activité de l'année
            précédente, après frais professionnels. Pour un versement en 2026, le plancher est de {euros(plancher)}.
            L'épargne retraite de votre entreprise peut en consommer une partie. Le bon chiffre est celui imprimé sur
            votre avis d'impôt.
          </p>
          <p>
            Ce décalage d'un an aide les futurs retraités. L'année du départ, votre plafond se fonde encore sur une
            année entière de salaire. Les plafonds non utilisés s'ajoutent : jusqu'en 2027 pour le reliquat de 2024,
            jusqu'en 2028 pour celui de 2025, et pendant {P.reportAnneesPlafondsDepuis2026} ans pour ceux qui naissent
            à partir de 2026. Le détail est dans{" "}
            <a href="/guide/plafond-per-versement-avant-31-decembre-2026">notre guide sur le plafond du PER</a>. Avoir
            un gros plafond n'oblige à rien.
          </p>

          <h2 id="apres">Verser encore après le départ</h2>
          <p>
            C'est possible. Tant que votre plan n'est pas entièrement liquidé et que le
            contrat ne fixe pas d'âge limite, vous pouvez continuer à l'alimenter. Ces nouveaux versements sont
            disponibles à tout moment. Ils restent déductibles jusqu'à {P.ageFinDeduction} ans.
          </p>
          <p>
            Avec une pension imposée à 11 %, l'opération n'apporte en général pas grand-chose. Elle peut servir une
            année exceptionnelle. Si vous pensez garder cette porte ouverte, évitez de vider complètement le plan
            à la première occasion.
          </p>

          <h2 id="abstenir">Quand il vaut mieux s'abstenir</h2>
          <p>
            Si votre pension vous laisse dans la même tranche que votre salaire, le PER ne fait que reporter l'impôt.
            Ce report peut avoir son utilité, mais il ne justifie pas à lui seul une grosse opération de dernière minute. Le cas se présente quand l'un des deux continue à travailler, car son salaire s'ajoute à votre pension sur la
            déclaration commune.
          </p>
          <p>
            Abstenez-vous aussi de verser l'argent des premiers mois de retraite. Entre le dernier salaire et une
            pension bien calée, il y a parfois des dépenses en plus et un dossier qui traîne. Avant le départ, un PER
            reste bloqué jusqu'à l'âge légal ou à l'obtention de votre pension, hors accidents de la vie et
            achat de la résidence principale. Et si vous
            choisissez des unités de compte, leur valeur peut baisser juste au moment où vous comptiez sortir.
          </p>
          <p>
            Dernier effet à surveiller, la sortie en capital augmente votre revenu fiscal de référence. Un gros retrait
            peut faire monter le{" "}
            <a href="/guide/csg-retraite-taux-selon-revenu-fiscal">taux de CSG sur votre pension</a> deux ans plus
            tard. C'est une raison de plus d'étaler, et de poser le calendrier de sortie par écrit avant de faire le
            virement. Notre guide sur <a href="/guide/fiscalite-sortie-per">la fiscalité de sortie du PER</a> vous y
            aidera.
          </p>

          <FaqSection items={FAQ} />
          <Sources sources={sources} />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Dernière année de salaire ? Vérifions si un versement PER a du sens." />
    </>
  );
}
