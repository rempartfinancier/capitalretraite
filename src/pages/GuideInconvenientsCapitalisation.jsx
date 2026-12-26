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
import {
  DECUMULATION,
  FISCALITE,
  SIMU_DEFAUTS,
  V6_BIG5,
  V6_INCONVENIENTS,
  euros,
  pct,
} from "../components/hypotheses.js";
import {
  capitalConstitue,
  capitalPourRente,
  coutDesFrais,
  fmt,
  renteDepuisCapital,
  tauxNetFrais,
  totalVerse,
  valeurReelle,
  versementPourCapital,
} from "../lib/big5-calculs.js";
import { pickSources } from "../lib/big5-sources.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const H = V6_BIG5;
const I = V6_INCONVENIENTS;
const maj = H.maj;
const vers = H.versementMensuel;
const an = H.dureeAnnees;
const brut = H.rendementBrutIllustratif;
const fraisBase = SIMU_DEFAUTS.fraisAnnuels;
const net = tauxNetFrais(brut, fraisBase);
const infl = H.inflationIllustrative;
const tauxRetraite = DECUMULATION.rendementCapitalPendantRetraits;
const dureeRetraite = H.dureeRetraiteAnnees;

// Exemple central : même plan, capital à la fin de la constitution
const verse = totalVerse(vers, an);
const capNet = capitalConstitue(vers, net, an);
const capReel = valeurReelle(capNet, infl, an);
const pertePouvoir = capNet - capReel;

// Sensibilité au rendement brut (frais constants)
const sensib = H.rendementsGrille.map((r) => ({
  brut: r,
  net: tauxNetFrais(r, fraisBase),
  cap: capitalConstitue(vers, tauxNetFrais(r, fraisBase), an),
}));

// Longévité : rente soutenable selon la durée de retraite
const longevite = I.horizonsLongeviteAnnees.map((d) => ({
  duree: d,
  rente: renteDepuisCapital(capNet, tauxRetraite, d),
}));
const rente25 = longevite[0].rente;
const rente35 = longevite[longevite.length - 1].rente;
const baisseRente = ((rente25 - rente35) / rente25) * 100;

// Frais : même plan, frais annuels différents
const fraisLignes = H.fraisAnnuelsGrille.map((f) => ({
  frais: f,
  cap: capitalConstitue(vers, tauxNetFrais(brut, f), an),
  cout: coutDesFrais(vers, brut, f, an),
}));
const fraisBas = fraisLignes[0];
const fraisHaut = fraisLignes[fraisLignes.length - 1];

// Inégalité d'accès : effort mensuel pour une rente cible
const effort = H.renteCiblesGrille.map((rente) => {
  const capCible = capitalPourRente(rente, tauxRetraite, dureeRetraite);
  const v20 = versementPourCapital(capCible, net, an);
  const v30 = versementPourCapital(capCible, net, 30);
  return { rente, capCible, v20, v30, part20: (v20 / I.revenuNetMensuelExemple) * 100, part30: (v30 / I.revenuNetMensuelExemple) * 100 };
});
const e1000 = effort.find((e) => e.rente === 1000) || effort[1];

const psPer = FISCALITE.prelevementsSociaux.per;
const psAv = FISCALITE.prelevementsSociaux.assuranceVie;

export const FAQ = [
  {
    q: "Quels sont les inconvénients de la retraite par capitalisation ?",
    a: `Le capital peut baisser, et une chute juste avant le départ pèse plus que les autres. L'inflation et les frais le grignotent, il peut s'épuiser si vous vivez longtemps, et l'argent d'un PER est bloqué. La fiscalité peut aussi changer. L'épargnant porte seul tous ces risques, sans mutualisation. Le tableau de ce guide indique, pour chacun, comment le réduire et jusqu'où.`,
  },
  {
    q: "Quels sont les risques de la retraite par capitalisation ?",
    a: `Le capital disponible au départ peut être plus faible que prévu, ou durer moins longtemps que la retraite. Dans notre exemple de ${euros(vers)} par mois pendant ${an} ans, il va de ${euros(sensib[0].cap)} à ${euros(sensib[2].cap)} selon le rendement brut supposé (${pct(sensib[0].brut)} à ${pct(sensib[2].brut)}).`,
  },
  {
    q: "Peut-on perdre de l'argent avec la retraite par capitalisation ?",
    a: `Oui. Les placements en actions et en immobilier peuvent baisser, y compris l'année du départ. Les supports garantis en capital peuvent perdre en pouvoir d'achat : avec ${pct(infl)} d'inflation par an, ${euros(capNet)} n'achètent plus que ${euros(capReel)} de biens d'aujourd'hui au bout de ${an} ans. Une perte totale est improbable sur un portefeuille diversifié, une perte partielle, temporaire ou durable, reste possible.`,
  },
  {
    q: "Le blocage du PER est-il un inconvénient de la capitalisation ?",
    a: `Oui, si vous risquez d'avoir besoin de l'argent. Le PER est conçu pour une sortie à l'âge de la retraite, avec des déblocages anticipés limités aux cas prévus par la loi (achat de la résidence principale, accidents de la vie comme l'invalidité, le décès du conjoint ou le surendettement). Le blocage aide en revanche à ne pas toucher à son épargne.`,
  },
  {
    q: "La retraite par capitalisation protège-t-elle de l'inflation ?",
    a: `Pas automatiquement. Un placement en actions ou en immobilier peut suivre l'inflation à long terme, sans garantie ; un support garanti en capital peut la subir. Avec ${pct(infl)} d'inflation annuelle (hypothèse), un capital de ${euros(capNet)} perd ${euros(pertePouvoir)} de pouvoir d'achat en ${an} ans. Comparez donc toujours des rendements nets de frais et d'inflation.`,
  },
  {
    q: "Que se passe-t-il si je vis plus longtemps que mon capital ?",
    a: `Le capital s'épuise et il ne reste que vos pensions. Avec ${euros(capNet)} placés à ${pct(tauxRetraite)}, la rente mensuelle soutenable passe de ${euros(rente25)} sur ${longevite[0].duree} ans à ${euros(rente35)} sur ${longevite[longevite.length - 1].duree} ans. Une rente viagère couvre ce risque de longévité, mais vous ne disposez plus librement de la partie convertie.`,
  },
  {
    q: "Quel est l'effet des frais sur un plan de retraite par capitalisation ?",
    a: `Les frais sont prélevés chaque année sur l'encours, donc leur effet se cumule. Pour ${euros(vers)} par mois pendant ${an} ans à ${pct(brut)} brut, il reste ${euros(fraisBas.cap)} avec des frais annuels de ${pct(fraisBas.frais)}, contre ${euros(fraisHaut.cap)} avec ${pct(fraisHaut.frais)} : ${euros(fraisBas.cap - fraisHaut.cap)} d'écart pour le même effort d'épargne, avant impôt.`,
  },
  {
    q: "La retraite par capitalisation est-elle réservée à ceux qui ont de gros revenus ?",
    a: `Non, mais elle profite davantage à ceux qui épargnent tôt et beaucoup. Pour viser ${euros(e1000.rente)} par mois pendant ${dureeRetraite} ans, il faut un capital de ${euros(e1000.capCible)} : environ ${euros(e1000.v20)} par mois pendant ${an} ans, ou ${euros(e1000.v30)} pendant 30 ans, selon nos hypothèses. Beaucoup de foyers ne peuvent pas fournir cet effort.`,
  },
];

export default function GuideInconvenientsCapitalisation() {
  return (
    <>
      <ArticleJsonLd
        path="/guide/inconvenients-retraite-par-capitalisation"
        titre="Inconvénients et risques de la retraite par capitalisation"
        description="Risque de marché, de séquence, inflation, longévité, frais, illiquidité : les inconvénients de la capitalisation, chiffrés, avec parades et limites."
        publie={H.publie}
        modifie={H.modifie}
        faq={FAQ}
      />
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide</span>
          <h1>Inconvénients et risques de la retraite par capitalisation</h1>
          <p className="sub">
            Dix risques passés en revue, avec un exemple chiffré, les moyens de les réduire et leurs
            limites.
          </p>
          <DatesPage publie={H.publie} modifie={H.modifie} />
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <EnBref>
            la retraite par capitalisation fait porter à l'épargnant seul le risque de marché, de
            séquence, d'inflation, de longévité, de frais et de changement fiscal. Pour{" "}
            {euros(vers)} par mois pendant {an} ans, le capital va de {euros(sensib[0].cap)} à{" "}
            {euros(sensib[2].cap)} selon le rendement supposé. On peut réduire chacun de ces risques,
            sans en supprimer aucun.
          </EnBref>

          <p>
            Vous avez sans doute lu que « la capitalisation, c'est l'avenir » et, ailleurs, que
            « c'est un pari dangereux ». Dans les faits, elle déplace les risques de la collectivité
            vers l'épargnant. Ce guide les liste, les chiffre quand c'est possible, et indique pour
            chacun ce qui peut l'atténuer et jusqu'où. Pour la vue d'ensemble, voir{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">
              le guide complet de la retraite par capitalisation
            </a>{" "}
            et <a href="/retraite-par-capitalisation">tous nos guides sur la capitalisation</a>.
          </p>

          <Sommaire
            items={[
              ["inconvenients", "Quels sont les inconvénients de la retraite par capitalisation ?"],
              ["marche", "Peut-on perdre de l'argent (risque de marché et de séquence) ?"],
              ["inflation", "L'inflation grignote-t-elle le capital ?"],
              ["longevite", "Que se passe-t-il si l'on vit plus longtemps que son capital ?"],
              ["frais", "Combien les frais retirent-ils sur 20 ans ?"],
              ["illiquidite", "Un PER est-il bloqué, et la fiscalité peut-elle changer ?"],
              ["acces", "La capitalisation est-elle accessible à tous ?"],
              ["verites", "Que valent les arguments pour et contre ?"],
              ["inadapte", "Pour qui la capitalisation est-elle inadaptée ?"],
              ["inconnu", "Que ne savons-nous pas ?"],
              ["erreurs", "Quelles erreurs éviter ?"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Ce que nous retenons"],
            ]}
          />

          <h2 id="inconvenients">Quels sont les inconvénients de la retraite par capitalisation ?</h2>
          <Reponse>
            L'épargnant est seul. Il porte le risque de marché, de séquence, d'inflation et de
            longévité, paie des frais, ne peut pas toujours récupérer son argent et dépend d'une
            fiscalité modifiable, sans mutualisation avec les autres. Chaque risque peut être
            réduit, aucun ne disparaît complètement.
          </Reponse>
          <Definition terme="Retraite par capitalisation">
            mode de financement de la retraite dans lequel chacun constitue, par ses versements
            et leur placement, un capital ou une rente qui lui revient personnellement, par
            opposition à la retraite par répartition, où les cotisations des actifs financent les
            pensions des retraités du moment.
          </Definition>
          <Tableau
            legende={`Dix risques de la capitalisation individuelle, selon nos hypothèses de ${maj}`}
            colonnes={["Risque", "Qui le porte", "Comment l'atténuer", "Limite de l'atténuation"]}
            lignes={[
              [
                "Marché (baisse des actions, de l'immobilier)",
                "L'épargnant seul",
                "Diversifier, allonger l'horizon, lisser les versements",
                "La diversification n'empêche pas les baisses simultanées ; l'horizon n'est pas garanti",
              ],
              [
                "Séquence (baisse juste avant ou après le départ)",
                "L'épargnant seul, au pire moment",
                "Sécuriser progressivement, réserve de liquidité, retraits flexibles",
                "Sécuriser réduit aussi le rendement attendu ; une réserve ne couvre que quelques années",
              ],
              [
                "Inflation",
                "L'épargnant (pouvoir d'achat)",
                "Supports réels (actions, immobilier), rentes indexées",
                "Aucune garantie de suivre l'inflation ; une rente indexée coûte plus cher à l'entrée",
              ],
              [
                "Longévité",
                "L'épargnant (capital épuisé trop tôt)",
                "Retraits prudents, rente viagère sur une partie",
                "La rente viagère rend le capital moins disponible et moins transmissible",
              ],
              [
                "Frais",
                "L'épargnant, chaque année",
                "Comparer les frais totaux, supports peu coûteux",
                "Il faut chercher les contrats à frais bas, et souvent gérer soi-même",
              ],
              [
                "Illiquidité (PER, immobilier, SCPI)",
                "L'épargnant (argent non disponible)",
                "Garder une épargne de précaution hors placements retraite",
                "Une épargne de précaution ne rapporte presque rien",
              ],
              [
                "Fiscalité mouvante",
                "L'épargnant (règles qui changent)",
                "Répartir entre des placements imposés différemment",
                "Aucune répartition ne protège d'un changement général de règles",
              ],
              [
                "Comportement (vendre en panique, attendre trop)",
                "L'épargnant (lui-même)",
                "Plan automatique, règles écrites à l'avance",
                "Il faut encore s'y tenir le jour où les marchés chutent",
              ],
              [
                "Inégalité d'accès (capacité d'épargne)",
                "Les foyers qui épargnent peu ou tard",
                "Épargner tôt, même peu ; utiliser l'épargne salariale",
                "Un plan démarré tard demande un effort que beaucoup ne peuvent pas fournir",
              ],
              [
                "Absence de mutualisation",
                "L'épargnant (pas de partage du risque)",
                "Combiner avec une rente viagère ou les régimes obligatoires",
                "Le risque est réduit sur la part mutualisée, au prix de la liberté sur cette part",
              ],
            ]}
          />
          <p>
            La retraite par répartition porte d'autres risques (démographiques, réglementaires, de
            niveau des pensions), que nous traitons dans d'autres guides. La liste ci-dessus montre ce
            que vous prenez en charge si vous épargnez vous-même pour votre retraite.
          </p>

          <h2 id="marche">Peut-on perdre de l'argent (risque de marché et de séquence) ?</h2>
          <Reponse>
            Oui. Un support investi en actions ou en immobilier peut baisser, y compris l'année
            du départ. Le risque de séquence désigne l'ordre des rendements : une baisse juste
            avant ou juste après le départ pèse bien plus qu'une baisse au début de la
            constitution, car le capital est alors à son maximum.
          </Reponse>
          <p>
            Le plan de référence de ce guide : {euros(vers)} par mois pendant {an} ans, soit{" "}
            {euros(verse)} versés, avec {pct(brut)} de rendement brut et {pct(fraisBase)} de
            frais annuels, donc {pct(net)} net. Ces taux sont des hypothèses. Le
            capital obtenu est de {euros(capNet)}. Faisons varier seulement le rendement brut.
          </p>
          <Tableau
            legende={`Capital après ${an} ans pour ${euros(vers)} par mois (${euros(verse)} versés), frais de ${pct(fraisBase)} par an, scénarios de sensibilité`}
            colonnes={["Scénario", "Rendement brut supposé", "Rendement net de frais", "Capital obtenu", "Écart avec les sommes versées"]}
            lignes={sensib.map((s, i) => [
              ["Défavorable", "Médian", "Favorable"][i],
              pct(s.brut),
              pct(s.net),
              euros(s.cap),
              euros(s.cap - verse),
            ])}
          />
          <p>
            Pour le même effort, le résultat varie
            de {euros(sensib[2].cap - sensib[0].cap)} entre le scénario le plus sombre et le
            plus favorable. Le risque de séquence s'ajoute à cet écart : nous le détaillons, avec
            des baisses hypothétiques chiffrées, dans{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">notre guide sur le krach juste avant la retraite</a>
            . Sur les placements eux-mêmes, voir{" "}
            <a href="/guide/risques-assurance-vie">les risques de l'assurance-vie</a> et{" "}
            <a href="/guide/inconvenients-du-pea">les inconvénients du PEA</a>.
          </p>
          <ARetenir
            points={[
              "Un horizon long et une bonne diversification réduisent le risque de marché, sans le supprimer.",
              "Le risque de séquence est maximal autour du départ : mieux vaut alors sécuriser une partie du capital.",
              "Un support garanti en capital évite la perte en euros, mais pas la perte de pouvoir d'achat.",
            ]}
          />

          <h2 id="inflation">L'inflation grignote-t-elle le capital ?</h2>
          <Reponse>
            Oui, si le rendement ne la dépasse pas. Avec {pct(infl)} d'inflation
            par an (hypothèse), {euros(capNet)} dans {an} ans achèteraient autant que{" "}
            {euros(capReel)} aujourd'hui. Le capital perd {euros(pertePouvoir)}{" "}
            de pouvoir d'achat sans qu'aucune ligne de votre relevé ne baisse.
          </Reponse>
          <p>
            L'inflation agit aussi après le départ : une rente fixe perd de sa valeur chaque
            année, comme l'explique{" "}
            <a href="/guide/inconvenients-rente-viagere">le guide sur les inconvénients de la rente viagère</a>.
            L'INSEE publie l'indice des prix à la consommation, qui permet de suivre l'évolution
            réelle. Quand vous comparez deux placements, regardez toujours leur rendement net de
            frais et d'inflation.
          </p>

          <h2 id="longevite">Que se passe-t-il si l'on vit plus longtemps que son capital ?</h2>
          <Reponse>
            Le capital s'épuise si les retraits dépassent ce qu'il peut soutenir : c'est le risque
            de longévité. À capital égal, plus la retraite dure, plus la rente mensuelle
            soutenable baisse : de {euros(rente25)} sur {longevite[0].duree} ans à {euros(rente35)}{" "}
            sur {longevite[longevite.length - 1].duree} ans pour {euros(capNet)} placés à{" "}
            {pct(tauxRetraite)}.
          </Reponse>
          <Tableau
            legende={`Rente mensuelle soutenable d'un capital de ${euros(capNet)}, placé à ${pct(tauxRetraite)} pendant les retraits, selon la durée de retraite`}
            colonnes={["Durée de retraite", "Rente mensuelle soutenable", "Écart avec la durée la plus courte"]}
            lignes={longevite.map((l) => [
              `${l.duree} ans`,
              euros(l.rente),
              l.duree === longevite[0].duree ? "référence" : `${fmt(((l.rente - rente25) / rente25) * 100)} %`,
            ])}
          />
          <p>
            Passer de {longevite[0].duree} à {longevite[longevite.length - 1].duree} ans de
            retraite réduit la rente soutenable de {fmt(baisseRente)} %. Personne ne sait à
            l'avance combien de temps il vivra. Un régime obligatoire ou une rente viagère mutualise
            ce risque ; la capitalisation individuelle le laisse à l'épargnant. En pratique, on
            prévoit une marge sur la durée, ou on convertit une partie du capital en rente, en
            acceptant d'en disposer moins librement. Pour fixer le niveau de retraits, voir{" "}
            <a href="/guide/combien-retirer-par-mois-capital-retraite">combien retirer par mois de son capital retraite</a>{" "}
            et <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a>.
          </p>

          <h2 id="frais">Combien les frais retirent-ils sur 20 ans ?</h2>
          <Reponse>
            Les frais sont prélevés chaque année sur l'encours, et leur effet se cumule comme un
            rendement négatif. Pour {euros(vers)} par mois pendant {an} ans, passer de{" "}
            {pct(fraisBas.frais)} à {pct(fraisHaut.frais)} de frais annuels fait tomber le
            capital de {euros(fraisBas.cap)} à {euros(fraisHaut.cap)} avant impôt.
          </Reponse>
          <Tableau
            legende={`Même plan (${euros(vers)} par mois, ${an} ans, ${pct(brut)} brut), frais annuels différents`}
            colonnes={["Frais annuels totaux", "Capital obtenu", "Coût cumulé des frais", "Écart avec les frais les plus bas"]}
            lignes={fraisLignes.map((l) => [
              pct(l.frais),
              euros(l.cap),
              euros(l.cout),
              l === fraisLignes[0] ? "référence" : euros(l.cap - fraisBas.cap),
            ])}
          />
          <p>
            Ces chiffres supposent des frais tout compris (contrat, supports, arbitrages). Reste à
            savoir si un fonds actif rapporte assez pour justifier les siens : nous en parlons dans{" "}
            <a href="/guide/combien-coute-une-retraite-par-capitalisation">notre guide sur le coût d'une retraite par capitalisation</a>{" "}
            et <a href="/guide/etf-ou-fonds-actifs">notre comparatif ETF et fonds actifs</a>. Un
            conseil rémunéré fait partie de ces frais : il se compare à ce qu'il apporte, au cas par cas.
          </p>

          <h2 id="illiquidite">Un PER est-il bloqué, et la fiscalité peut-elle changer ?</h2>
          <Reponse>
            Un PER est bloqué jusqu'à la retraite, sauf cas de déblocage prévus par la loi
            (achat de la résidence principale, invalidité, décès du conjoint, surendettement,
            notamment). Ce blocage évite de dépenser son épargne trop tôt, mais il prive de
            souplesse. Quant à la fiscalité, elle a déjà changé et peut encore le faire.
          </Reponse>
          <p>
            L'argent versé sur un PER, comme celui investi en immobilier direct ou en SCPI, n'est pas
            disponible à tout moment ni à prix garanti. Constituez donc d'abord une épargne de
            précaution séparée. Les règles bougent aussi : selon nos hypothèses de {maj},
            les prélèvements sociaux sur les gains du PER, du PEA et du compte-titres sont passés
            à {pct(psPer)} en 2026, tandis que l'assurance-vie reste à {pct(psAv)}. Les modalités d'application à chaque type de PER (assurantiel ou compte-titres) sont à vérifier auprès de votre gestionnaire.
            Un avantage fiscal annoncé à l'entrée ne dit rien de l'impôt à la sortie dans
            vingt ans. Avant de vous décider, voir{" "}
            <a href="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</a>.
          </p>

          <h2 id="acces">La capitalisation est-elle accessible à tous ?</h2>
          <Reponse>
            Non, pas également. Elle récompense les foyers qui épargnent tôt et beaucoup. Pour viser{" "}
            {euros(e1000.rente)} par mois pendant {dureeRetraite} ans, il faut un capital de{" "}
            {euros(e1000.capCible)} : environ {euros(e1000.v20)} par mois pendant {an} ans, ou{" "}
            {euros(e1000.v30)} pendant 30 ans, selon nos hypothèses.
          </Reponse>
          <Tableau
            legende={`Effort mensuel pour une rente complémentaire de ${dureeRetraite} ans, rendement net ${pct(net)} avant retraite, ${pct(tauxRetraite)} pendant les retraits`}
            colonnes={[
              "Rente visée",
              "Capital nécessaire au départ",
              `Versement mensuel sur ${an} ans`,
              `Part d'un revenu net de ${euros(I.revenuNetMensuelExemple)}`,
              "Versement mensuel sur 30 ans",
              "Part du même revenu",
            ]}
            lignes={effort.map((e) => [
              euros(e.rente),
              euros(e.capCible),
              euros(e.v20),
              `${fmt(e.part20)} %`,
              euros(e.v30),
              `${fmt(e.part30)} %`,
            ])}
          />
          <p>
            Pour une rente de {euros(e1000.rente)}, disposer de 30 ans au lieu de {an} réduit
            l'effort mensuel de {euros(e1000.v20)} à {euros(e1000.v30)}. Mais tous les foyers ne
            peuvent ni commencer tôt ni épargner autant, et la capitalisation reproduit les écarts de
            revenu et d'âge de départ. Elle s'ajoute aux régimes obligatoires, sans les remplacer.
          </p>
          <p>
            Il faut aussi compter avec soi-même : on peut vendre en pleine baisse, interrompre les
            versements ou courir après la dernière performance. Un plan automatique et des règles
            écrites réduisent ce risque sans l'annuler. Enfin, personne ne compense vos mauvaises
            années ni ne partage le risque que vous viviez longtemps. Pour construire votre plan,
            voir{" "}
            <a href="/guide/combien-epargner-par-mois-pour-la-retraite-selon-age">combien épargner par mois selon l'âge</a>.
          </p>

          <h2 id="verites">Que valent les arguments pour et contre ?</h2>
          <Reponse>
            Ceux qui vendent la capitalisation oublient souvent de dire que le rendement n'est pas
            garanti, que les frais se cumulent et que le risque est individuel. Ses détracteurs
            exagèrent quand ils parlent de casino : un portefeuille diversifié, détenu longtemps
            et à frais maîtrisés, n'est pas un pari, même s'il peut perdre en capital.
          </Reponse>
          <Tableau
            legende="Six affirmations courantes, vérifiées"
            colonnes={["Affirmation courante", "Ce qui est vrai", "Ce qui est omis ou exagéré"]}
            lignes={[
              [
                "« La bourse rapporte 7 % par an sur le long terme »",
                "Des moyennes de long terme existent, avec des écarts importants",
                "On omet les frais, la fiscalité, l'inflation et les décennies faibles",
              ],
              [
                "« Avec un PER, vous économisez de l'impôt »",
                "La déduction à l'entrée est réelle",
                "On omet que la sortie est imposée, et que l'avantage dépend de la tranche d'imposition",
              ],
              [
                "« La capitalisation est un casino »",
                "Le risque de perte en capital existe",
                "Un portefeuille diversifié sur longue durée n'est pas un pari ; le risque se réduit",
              ],
              [
                "« Capitaliser, c'est échapper aux risques de la répartition »",
                "Les risques sont différents",
                "On remplace des risques collectifs par des risques individuels, plus visibles sur son relevé",
              ],
              [
                "« Les frais sont faibles »",
                "Des contrats à frais bas existent",
                "Le coût total (contrat, supports, conseil) peut être élevé selon les choix",
              ],
              [
                "« L'argent est à vous, vous en disposez librement »",
                "Vrai pour l'assurance-vie et le PEA",
                "Faux pour le PER avant la retraite, hors cas prévus ; l'immobilier est lent à vendre",
              ],
            ]}
          />

          <h2 id="inadapte">Pour qui la capitalisation est-elle inadaptée ?</h2>
          <Reponse>
            Elle ne convient pas si vous n'avez pas d'épargne de précaution, si votre horizon est
            inférieur à une dizaine d'années ou si l'effort d'épargne met en difficulté le budget
            courant. Évitez-la aussi si vous ne supportez pas de voir votre capital baisser : vous
            risqueriez de vendre au pire moment.
          </Reponse>
          <PourQui
            titrePour="Quand la capitalisation a du sens"
            titrePasPour="Quand l'éviter ou attendre"
            pour={[
              "Une épargne de précaution est déjà constituée, hors placements retraite.",
              "L'horizon dépasse dix ans, avec une tolérance réelle aux baisses.",
              "Elle complète des régimes obligatoires déjà estimés (relevé de carrière consulté).",
              "L'effort mensuel reste soutenable sans fragiliser le budget.",
            ]}
            pasPour={[
              "Aucune réserve de liquidité : un imprévu forcerait à vendre au mauvais moment.",
              "Un crédit à taux élevé non remboursé reste à traiter d'abord.",
              "Le départ est proche et tout le capital serait exposé aux actions.",
              "La seule motivation est l'économie d'impôt, sans regarder la sortie ni les frais.",
            ]}
          />
          <p>
            Avant de fixer un effort d'épargne, commencez par estimer vos droits sur
            info-retraite.fr. Deux foyers aux revenus identiques peuvent arriver à des réponses
            différentes selon leurs pensions, leur épargne déjà constituée et leur date de départ.
          </p>

          <h2 id="inconnu">Que ne savons-nous pas ?</h2>
          <ul>
            <li>Les rendements des vingt prochaines années : nos scénarios montrent seulement ce que change une hypothèse.</li>
            <li>L'inflation future, et donc le rendement réel que vous obtiendrez.</li>
            <li>Votre durée de vie, donc la durée réelle des retraits.</li>
            <li>Les règles fiscales de la sortie dans dix ou vingt ans.</li>
            <li>Votre réaction en cas de forte baisse, que vous ne connaîtrez qu'en la vivant.</li>
          </ul>

          <h2 id="erreurs">Quelles erreurs éviter ?</h2>
          <Reponse>
            Les erreurs les plus fréquentes : investir sans épargne de précaution, juger un
            produit sur son seul avantage fiscal, ignorer les frais totaux, garder tout son capital
            en actions à l'approche du départ et vendre en panique. Les sept règles ci-dessous,
            fixées à l'avance, aident à les éviter.
          </Reponse>
          <ol>
            <li>Estimer ses droits obligatoires sur info-retraite.fr avant de fixer un montant d'épargne.</li>
            <li>Constituer une épargne de précaution hors placements retraite.</li>
            <li>Additionner tous les frais (contrat, supports, arbitrages, conseil) en pourcentage annuel.</li>
            <li>Choisir une répartition cohérente avec l'horizon, et réduire progressivement le risque près du départ.</li>
            <li>Écrire à l'avance la règle en cas de forte baisse (ne pas vendre, ne pas arrêter les versements).</li>
            <li>Comparer chaque année le plan et la réalité, et ajuster.</li>
            <li>Prévoir la sortie (rente, retraits, ordre de décaissement) avant d'entrer.</li>
          </ol>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Ce que nous retenons</h2>
          <p>
            La capitalisation complète utilement une pension quand on a une réserve de côté, plus de dix
            ans devant soi et des frais bas. Vous en portez seul le risque, et l'écart peut être large :
            dans notre exemple de {euros(vers)} par mois, le capital varie
            de {euros(sensib[0].cap)} à {euros(sensib[2].cap)} selon le rendement.
          </p>
          <p>
            Vous pouvez tester vos propres hypothèses avec le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>, ou nous poser vos questions lors
            du <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>. Les contraintes
            changent aussi avec le statut : voir les espaces <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et <a href="/professions-liberales">professions libérales</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/retraite-par-capitalisation", "Retraite par capitalisation : tous les guides"],
              ["/guide/krach-avant-la-retraite-que-faire", "Krach juste avant la retraite : que se passe-t-il et que faire ?"],
              ["/guide/combien-coute-une-retraite-par-capitalisation", "Combien coûte une retraite par capitalisation ?"],
              ["/guide/risques-assurance-vie", "Les risques de l'assurance-vie"],
              ["/guide/inconvenients-du-pea", "Les inconvénients du PEA"],
              ["/guide/faut-il-ouvrir-un-per", "Faut-il ouvrir un PER ?"],
              ["/guide/inconvenients-rente-viagere", "Les inconvénients de la rente viagère"],
            ]}
          />

          <Sources
            sources={pickSources(
              "amfEpargnants",
              "spPerCotisations",
              "spAvFonctionnement",
              "spPea",
              "spPrelevementsSociaux",
              "inseeInflation",
              "ocdeOutlook2026",
              "infoRetraite",
            )}
          />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé. Les règles,
              plafonds et taux cités sont ceux retenus en {maj} et peuvent évoluer. Les exemples ne
              correspondent à aucun cas réel ; les rendements et frais sont
              des hypothèses, non des prévisions. Tout investissement comporte un risque
              de perte en capital ; les performances passées ne préjugent pas des performances
              futures. Ce site est édité par EXP Capital, cabinet de conseil en gestion de
              patrimoine (CIF) : un accompagnement peut être rémunéré (honoraires et/ou commissions
              selon la mission, communiqués avant tout engagement), ce qui constitue un conflit
              d'intérêts potentiel que nous signalons.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Vous hésitez à capitaliser ? Parlons-en." />
    </>
  );
}
