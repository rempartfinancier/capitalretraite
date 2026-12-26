import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { VIDEOS, VideoRempart } from "../components/VideoRempart.jsx";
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
  RETRAIT_CAPITAL,
  SIMU_DEFAUTS,
  V6_BIG5,
  V6_KRACH,
  euros,
  pct,
} from "../components/hypotheses.js";
import {
  capitalConstitue,
  fmt,
  renteDepuisCapital,
  tauxNetFrais,
  totalVerse,
  valeurApresSequence,
} from "../lib/big5-calculs.js";
import { pickSources } from "../lib/big5-sources.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const H = V6_BIG5;
const K = V6_KRACH;
const maj = H.maj;
const vers = H.versementMensuel;
const an = K.dureePlanAnnees;
const brut = H.rendementBrutIllustratif;
const frais = SIMU_DEFAUTS.fraisAnnuels;
const net = tauxNetFrais(brut, frais);
const tauxRetraite = DECUMULATION.rendementCapitalPendantRetraits;
const dureeRetraite = H.dureeRetraiteAnnees;

const verse = totalVerse(vers, an);
const capSans = capitalConstitue(vers, net, an);
const renteSans = renteDepuisCapital(capSans, tauxRetraite, dureeRetraite);

// Capital final après une baisse de d % survenue à la fin de l'année k du plan
const capitalApresKrach = (d, k) => {
  const avant = capitalConstitue(vers, net, k);
  const apres = valeurApresSequence(avant, [-d]);
  return capitalConstitue(vers, net, an - k, apres);
};
const grille = K.baissesPct.map((d) => ({
  d,
  cas: K.anneesDuKrach.map((k) => {
    const cap = capitalApresKrach(d, k);
    return { k, cap, perte: capSans - cap, rente: renteDepuisCapital(cap, tauxRetraite, dureeRetraite) };
  }),
  retablissement: Math.log(1 / (1 - d / 100)) / Math.log(1 + net / 100),
}));
const kTot = K.anneesDuKrach[0];
const kFin = K.anneesDuKrach[K.anneesDuKrach.length - 1];
const g20 = grille[0];
const g35 = grille[1];
const g50 = grille[2];

// Désensibilisation : même baisse des actions (scénario médian) selon la part en actions
const dMed = K.baissesPct[1];
const desens = K.partsActionsDesensibilisation.map((part) => {
  const perte = (part / 100) * dMed;
  const cap = valeurApresSequence(capSans, [-perte]);
  return { part, perte, cap, rente: renteDepuisCapital(cap, tauxRetraite, dureeRetraite) };
});

// Effet de séquence au décaissement : mêmes rendements, ordre inversé
const cap0 = RETRAIT_CAPITAL.capitalIllustratif;
const retrait = RETRAIT_CAPITAL.retraitAnnuelSequence;
const decaisser = (seq, reductionPct = 0, anneesReduites = 0) => {
  let c = cap0;
  let epuise = null;
  seq.forEach((r, i) => {
    const ret = i < anneesReduites ? retrait * (1 - reductionPct / 100) : retrait;
    c = valeurApresSequence(Math.max(c - ret, 0), [r]);
    if (c <= 0 && epuise === null) epuise = i + 1;
  });
  return { c, epuise };
};
const defav = decaisser(RETRAIT_CAPITAL.sequenceDefavorable);
const favor = decaisser(RETRAIT_CAPITAL.sequenceFavorable);
const flex = decaisser(RETRAIT_CAPITAL.sequenceDefavorable, K.retraitReduitPct, K.anneesRetraitReduit);
const nbAnSeq = RETRAIT_CAPITAL.sequenceDefavorable.length;
const moyenne = RETRAIT_CAPITAL.sequenceDefavorable.reduce((a, b) => a + b, 0) / nbAnSeq;
const tauxRetraitInitial = (retrait / cap0) * 100;
const reserves = K.anneesReserveGrille.map((a) => ({ a, montant: a * retrait, part: (a * retrait / cap0) * 100 }));

export const FAQ = [
  {
    q: "Que se passe-t-il si la bourse s'effondre juste avant ma retraite ?",
    a: `Le capital disponible baisse au pire moment, car il est à son maximum et ne peut plus être reconstitué par de nouveaux versements. Dans notre exemple de ${euros(vers)} par mois pendant ${an} ans, une baisse de ${g35.d} % la dernière année ramène ${euros(capSans)} à ${euros(g35.cas[2].cap)}, et la rente mensuelle soutenable de ${euros(renteSans)} à ${euros(g35.cas[2].rente)} (scénario hypothétique).`,
  },
  {
    q: "Un krach au début du plan est-il aussi grave qu'un krach à la fin ?",
    a: `Non, à effort égal. Une baisse de ${g35.d} % après un an de versements ne coûte que ${euros(g35.cas[0].perte)} sur le capital final, contre ${euros(g35.cas[2].perte)} la dernière année. Le capital étant alors faible, la baisse porte sur peu d'argent et les versements suivants se placent à des cours plus bas. C'est le risque de séquence.`,
  },
  {
    q: "Faut-il vendre en cas de krach avant la retraite ?",
    a: `Vendre après une forte baisse transforme une perte provisoire en perte définitive, et prive du rebond éventuel. La question utile se pose avant : quelle part du capital doit être à l'abri au départ ? Une règle écrite à l'avance (désensibilisation, réserve de retraits) évite de décider dans la panique, sans garantir qu'elle suffira.`,
  },
  {
    q: "Comment protéger son capital à l'approche de la retraite ?",
    a: `Les parades courantes sont la désensibilisation progressive vers des supports moins volatils, une part en fonds en euros, une réserve de liquidité couvrant quelques années de retraits, des retraits flexibles, le report du départ ou un cumul emploi-retraite. Avec ${desens[1].part} % en actions, une baisse de ${dMed} % des actions ne coûte que ${fmt(desens[1].perte)} % au portefeuille.`,
  },
  {
    q: "Combien de temps faut-il pour retrouver son capital après un krach ?",
    a: `Cela dépend de la baisse et du rendement suivant, que personne ne connaît. À titre d'illustration, avec ${pct(net)} net par an et sans nouveau versement, il faut environ ${fmt(g20.retablissement)} ans pour compenser une baisse de ${g20.d} %, ${fmt(g35.retablissement)} ans pour ${g35.d} % et ${fmt(g50.retablissement)} ans pour ${g50.d} %. Un rebond plus rapide ou plus lent reste possible.`,
  },
  {
    q: "Que faire pendant la baisse quand on est déjà retraité ?",
    a: `Éviter de vendre davantage de parts pour financer les mêmes retraits : puiser dans la réserve de liquidité, réduire temporairement les retraits ou reporter les dépenses non essentielles. Dans notre exemple, réduire de ${K.retraitReduitPct} % les retraits pendant ${K.anneesRetraitReduit} ans laisse ${euros(flex.c)} après ${nbAnSeq} ans, contre ${euros(defav.c)} sans ajustement.`,
  },
  {
    q: "Peut-on repousser son départ après un krach ?",
    a: `Oui, c'est l'une des parades les plus efficaces, si la santé et l'emploi le permettent : chaque année de report laisse le capital se rétablir, ajoute des versements et raccourcit la période de retraits. Elle a un coût personnel et dépend de la carrière et des règles du régime obligatoire (surcote, cumul emploi-retraite) : à examiner cas par cas.`,
  },
];

export default function GuideKrachAvantRetraite() {
  return (
    <>
      <ArticleJsonLd
        path="/guide/krach-avant-la-retraite-que-faire"
        titre="Krach juste avant la retraite : que se passe-t-il et que faire ?"
        description="Une forte baisse juste avant le départ pèse sur votre capital. Scénarios chiffrés, effet de séquence, parades et check-list, sans promesse de rendement."
        publie={H.publie}
        modifie={H.modifie}
        faq={FAQ}
      />
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide · Retraite par capitalisation · Risque de séquence</span>
          <h1>Krach juste avant la retraite : que se passe-t-il et que faire ?</h1>
          <p className="sub">
            Trois baisses hypothétiques, trois moments, un même plan d'épargne : l'effet sur le
            capital et sur la rente, l'effet de séquence au décaissement, les parades et une
            check-list pour la baisse.
          </p>
          <DatesPage publie={H.publie} modifie={H.modifie} />
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <EnBref>
            une baisse des marchés pèse d'autant plus que le capital est élevé : dans notre exemple
            de {euros(vers)} par mois pendant {an} ans, une baisse hypothétique de {g35.d} % la
            dernière année coûte {euros(g35.cas[2].perte)} sur {euros(capSans)}, contre{" "}
            {euros(g35.cas[0].perte)} si elle survient après un an. Sept parades courantes existent, aucune
            ne garantit le résultat.
          </EnBref>

          <p>
            Prenons un cas composite, sans lien avec une personne réelle : une salariée de 62 ans
            a constitué son capital pendant trente ans. À six mois de son départ, les marchés
            chutent. Faut-il partir quand même ? Vendre ? Attendre ? Ce guide répond sans
            alarmisme ni promesse. Les baisses utilisées ici sont des scénarios hypothétiques de
            sensibilité, volontairement non historiques : le but est de mesurer un ordre de
            grandeur, pas de prédire. Pour le cadre général, voir{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">le guide complet de la retraite par capitalisation</a>{" "}
            et la page <a href="/retraite-par-capitalisation">retraite par capitalisation</a>.
          </p>

          <Sommaire
            items={[
              ["effet", "Que se passe-t-il si la bourse chute juste avant la retraite ?"],
              ["rente", "Quel effet sur la rente soutenable ?"],
              ["sequence", "Qu'est-ce que le risque de séquence au décaissement ?"],
              ["parades", "Quelles parades avant et après le départ ?"],
              ["desensibiliser", "Désensibiliser : combien cela change-t-il ?"],
              ["reserve", "Faut-il une réserve de liquidité de quelques années de retraits ?"],
              ["pendant", "Que faire pendant la baisse ?"],
              ["pourqui", "Quand ces parades valent-elles le coup, quand les éviter ?"],
              ["erreurs", "Quelles erreurs face à un krach, et quelles inconnues ?"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Que retenir de notre analyse ?"],
            ]}
          />

          <h2 id="effet">Que se passe-t-il si la bourse chute juste avant la retraite ?</h2>
          <Reponse>
            Le capital baisse au pire moment : il est au maximum, les versements restants sont
            négligeables et il n'y a plus d'années pour le reconstituer. Dans notre exemple, une
            baisse hypothétique de {g35.d} % la dernière année ramène {euros(capSans)} à{" "}
            {euros(g35.cas[2].cap)}, soit {euros(g35.cas[2].perte)} de moins.
          </Reponse>
          <Definition terme="Risque de séquence">
            risque que l'ordre dans lequel surviennent les rendements, et pas seulement leur
            moyenne, modifie le résultat final : une baisse proche du départ pèse plus lourd
            qu'une baisse du même pourcentage au début du plan, parce qu'elle porte sur un capital
            plus grand.
          </Definition>
          <p>
            L'exemple : {euros(vers)} par mois pendant {an} ans, soit {euros(verse)} versés, à{" "}
            {pct(brut)} brut et {pct(frais)} de frais annuels, soit {pct(net)} net (hypothèses
            d'école, pas une prévision). Sans baisse, le capital atteint {euros(capSans)}. Nous
            appliquons ensuite une baisse unique du capital, à la fin de l'année 1, de l'année 15
            ou de l'année {kFin} (la dernière), puis nous reprenons au même rendement net et avec
            les mêmes versements jusqu'à la fin du plan.
          </p>
          <Tableau
            legende={`Capital final après une baisse unique hypothétique, plan de ${euros(vers)} par mois sur ${an} ans (sans baisse : ${euros(capSans)})`}
            colonnes={[
              "Baisse hypothétique",
              `Année ${K.anneesDuKrach[0]} : capital final`,
              `Année ${K.anneesDuKrach[1]} : capital final`,
              `Année ${kFin} (dernière) : capital final`,
              `Perte, année ${kFin}`,
            ]}
            lignes={grille.map((g) => [
              `${g.d} %`,
              euros(g.cas[0].cap),
              euros(g.cas[1].cap),
              euros(g.cas[2].cap),
              euros(g.cas[2].perte),
            ])}
          />
          <p>
            La lecture est simple. Une baisse de {g50.d} % après {kTot} an ne retire que{" "}
            {euros(g50.cas[0].perte)} du capital final, parce que le capital était encore petit et
            que les {an - kTot} ans suivants font le reste. La même baisse la dernière année retire{" "}
            {euros(g50.cas[2].perte)}. Ce n'est pas un jugement sur la probabilité de tels
            épisodes, que personne ne connaît : c'est la mesure de l'exposition d'un capital au
            moment où il est le plus gros.
          </p>

          <VideoRempart video={VIDEOS.krach} />

          <h2 id="rente">Quel effet sur la rente soutenable ?</h2>
          <Reponse>
            La rente soutenable diminue dans la même proportion que le capital. Avec{" "}
            {euros(capSans)}, elle est de {euros(renteSans)} par mois sur {dureeRetraite} ans à{" "}
            {pct(tauxRetraite)} ; après une baisse de {g35.d} % la dernière année, elle tombe à{" "}
            {euros(g35.cas[2].rente)}, soit {euros(renteSans - g35.cas[2].rente)} de moins chaque mois.
          </Reponse>
          <Tableau
            legende={`Rente mensuelle soutenable sur ${dureeRetraite} ans à ${pct(tauxRetraite)}, selon la baisse et son moment (sans baisse : ${euros(renteSans)})`}
            colonnes={[
              "Baisse hypothétique",
              `Année ${K.anneesDuKrach[0]}`,
              `Année ${K.anneesDuKrach[1]}`,
              `Année ${kFin} (dernière)`,
              "Années pour rétablir le capital, sans nouveau versement",
            ]}
            lignes={grille.map((g) => [
              `${g.d} %`,
              euros(g.cas[0].rente),
              euros(g.cas[1].rente),
              euros(g.cas[2].rente),
              `${fmt(g.retablissement)} ans à ${pct(net)} net`,
            ])}
          />
          <p>
            La dernière colonne est une règle de trois, pas une prévision : à {pct(net)} net par
            an, compenser une baisse de {g50.d} % demande {fmt(g50.retablissement)} ans, alors que
            les marchés rebondissent parfois bien plus vite et parfois bien plus lentement.
            L'enseignement pratique est que, près du départ, on ne mise pas sur le rebond : on
            décide à l'avance de la part du capital qui doit être à l'abri.
          </p>
          <ARetenir
            points={[
              "Plus le capital est élevé, plus une même baisse en pourcentage coûte cher en euros.",
              "Un krach en début de plan est atténué par les versements suivants ; un krach en fin de plan ne l'est pas.",
              "La rente soutenable suit le capital : une baisse de capital de x % réduit la rente de x %.",
            ]}
          />

          <h2 id="sequence">Qu'est-ce que le risque de séquence au décaissement ?</h2>
          <Reponse>
            C'est le même risque, après le départ : quand on retire de l'argent chaque année, une
            baisse en début de retraite oblige à vendre plus de parts à bas prix, ce qui réduit
            le capital qui pourra rebondir. Avec les mêmes rendements dans un ordre inversé, le
            capital final diffère de {euros(favor.c - defav.c)} dans notre exemple.
          </Reponse>
          <p>
            Hypothèses de l'exemple (tirées de nos paramètres de {RETRAIT_CAPITAL.maj}) : capital
            de départ {euros(cap0)}, retrait annuel fixe de {euros(retrait)} (soit{" "}
            {pct(fmt(tauxRetraitInitial))} du capital la première année), sur {nbAnSeq} ans. Deux
            séquences de rendements annuels fictifs, non historiques, ont la même moyenne
            arithmétique ({pct(fmt(moyenne))}) mais un ordre inverse : les mauvaises années
            d'abord, ou à la fin.
          </p>
          <Tableau
            legende="Deux séquences de rendements identiques en moyenne, ordre inversé, mêmes retraits"
            colonnes={["Séquence", "Rendements annuels supposés (%)", `Capital après ${nbAnSeq} ans`]}
            lignes={[
              [
                "Défavorable : baisses d'abord",
                RETRAIT_CAPITAL.sequenceDefavorable.join(" ; "),
                defav.epuise ? `épuisé en année ${defav.epuise}` : euros(defav.c),
              ],
              [
                "Favorable : baisses à la fin",
                RETRAIT_CAPITAL.sequenceFavorable.join(" ; "),
                favor.epuise ? `épuisé en année ${favor.epuise}` : euros(favor.c),
              ],
            ]}
          />
          <p>
            Mêmes rendements, même moyenne, mêmes retraits : seul l'ordre change, et l'écart est
            de {euros(favor.c - defav.c)} après {nbAnSeq} ans. C'est la raison d'être de la
            gestion du décaissement, que développent{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement à la retraite</a>{" "}
            et <a href="/guide/combien-retirer-par-mois-capital-retraite">combien retirer par mois de son capital</a>.
          </p>

          <h2 id="parades">Quelles parades avant et après le départ ?</h2>
          <Reponse>
            Sept parades courantes : désensibiliser progressivement, détenir une part en fonds en
            euros, garder une réserve de liquidité de quelques années de retraits, retirer de façon
            flexible, reporter le départ, cumuler emploi et retraite, ou déléguer à une gestion
            pilotée. Chacune a un coût ou une limite, résumés ci-dessous.
          </Reponse>
          <Tableau
            legende="Parades au risque de krach avant ou pendant le départ"
            colonnes={["Parade", "Ce qu'elle fait", "Sa limite"]}
            lignes={[
              [
                "Désensibilisation progressive",
                "Réduit la part d'actions à mesure que le départ approche",
                "Réduit aussi le rendement attendu ; mal calée, elle fige une perte",
              ],
              [
                "Fonds en euros",
                "Offre une poche sans baisse nominale du capital",
                "Rendement incertain, souvent inférieur à l'inflation sur certaines périodes ; limites selon contrat",
              ],
              [
                "Réserve de liquidité (quelques années de retraits)",
                "Évite de vendre pendant la baisse",
                "Ne couvre que la durée prévue ; coût d'opportunité en période haussière",
              ],
              [
                "Retraits flexibles",
                "Réduit ou suspend les retraits pendant la baisse",
                "Suppose une marge dans le budget ; difficile si les charges sont fixes",
              ],
              [
                "Reporter le départ",
                "Laisse le capital se rétablir, ajoute des versements",
                "Dépend de la santé, de l'emploi et du régime obligatoire",
              ],
              [
                "Cumul emploi-retraite",
                "Réduit les retraits pendant quelques années",
                "Dépend de l'accès à une activité et de ses règles",
              ],
              [
                "Gestion pilotée",
                "Automatise la désensibilisation",
                "Frais supplémentaires ; règles propres à chaque contrat",
              ],
            ]}
          />
          <p>
            Sur la gestion pilotée, voir{" "}
            <a href="/guide/gestion-pilotee-ou-gestion-libre">gestion pilotée ou gestion libre</a>{" "}
            ; sur le cumul, <a href="/guide/cumul-emploi-retraite-comment-ca-marche">cumul emploi-retraite : comment ça marche</a>.
          </p>

          <h2 id="desensibiliser">Désensibiliser : combien cela change-t-il ?</h2>
          <Reponse>
            Avec {desens[1].part} % du capital en actions, une baisse de {dMed} % des actions ne
            coûte que {fmt(desens[1].perte)} % au portefeuille au lieu de {dMed} %, si la poche
            restante est supposée stable. Le capital passe alors de {euros(capSans)} à{" "}
            {euros(desens[1].cap)}, au prix d'un rendement attendu plus faible.
          </Reponse>
          <Tableau
            legende={`Même baisse hypothétique de ${dMed} % des actions la dernière année, selon la part du capital en actions (poche restante supposée stable)`}
            colonnes={["Part en actions", "Baisse du portefeuille", "Capital après la baisse", "Rente mensuelle soutenable"]}
            lignes={desens.map((x) => [
              `${x.part} %`,
              `${fmt(x.perte)} %`,
              euros(x.cap),
              euros(x.rente),
            ])}
          />
          <p>
            Ce tableau ne montre qu'un côté : la désensibilisation limite la perte en cas de
            baisse, mais abaisse le rendement en cas de hausse et reste exposée à l'inflation.
            Fixer le niveau de prudence est une question de situation (autres revenus, besoin de
            capital, tolérance à la baisse), à examiner cas par cas.
          </p>

          <h2 id="reserve">Faut-il une réserve de liquidité de quelques années de retraits ?</h2>
          <Reponse>
            Mettre de côté, sur un support stable, l'équivalent de deux à cinq années de retraits
            permet de ne pas vendre pendant la baisse. Pour {euros(retrait)} de retraits annuels,
            cela représente de {euros(reserves[0].montant)} à {euros(reserves[reserves.length - 1].montant)},
            soit {fmt(reserves[0].part)} % à {fmt(reserves[reserves.length - 1].part)} % d'un capital
            de {euros(cap0)}.
          </Reponse>
          <Tableau
            legende={`Réserve de liquidité pour ${euros(retrait)} de retraits annuels sur un capital de ${euros(cap0)}`}
            colonnes={["Années de retraits couvertes", "Montant mis de côté", "Part du capital"]}
            lignes={reserves.map((r) => [`${r.a} ans`, euros(r.montant), `${fmt(r.part)} %`])}
          />
          <p>
            Deuxième parade au décaissement : les retraits flexibles. Dans la séquence
            défavorable ci-dessus, réduire de {K.retraitReduitPct} % les retraits pendant{" "}
            {K.anneesRetraitReduit} ans laisse {euros(flex.c)} après {nbAnSeq} ans, au lieu de{" "}
            {euros(defav.c)} : {euros(flex.c - defav.c)} de mieux, au prix d'une baisse de revenu
            temporaire de {euros((retrait * K.retraitReduitPct) / 100)} par an. Une réserve et une
            flexibilité se complètent : l'une finance, l'autre réduit le besoin.
          </p>

          <h2 id="pendant">Que faire pendant la baisse ?</h2>
          <Reponse>
            Ne pas décider dans l'urgence : relire le plan écrit à l'avance, vérifier la réserve
            de liquidité, réduire temporairement les retraits si le budget le permet, et ne pas
            vendre davantage pour financer des dépenses reportables. Les décisions difficiles se
            prennent avant la baisse, pas pendant.
          </Reponse>
          <ol>
            <li>Relire le plan écrit à l'avance (part visée en actions, réserve, règles de retrait).</li>
            <li>Vérifier le montant de la réserve de liquidité et le nombre d'années qu'elle couvre.</li>
            <li>Ne pas vendre pour « se mettre à l'abri » sans règle : une perte provisoire devient définitive.</li>
            <li>Si l'on retire déjà : puiser d'abord dans la réserve, réduire temporairement les retraits.</li>
            <li>Si le départ est proche : examiner un report de quelques mois ou un cumul emploi-retraite.</li>
            <li>Ne pas arrêter les versements d'un plan encore en phase de constitution.</li>
            <li>Mettre à jour l'estimation de la rente, et la comparer à vos besoins réels.</li>
            <li>Prendre un avis, au cas par cas, avant toute décision irréversible.</li>
          </ol>

          <h2 id="pourqui">Quand ces parades valent-elles le coup, quand les éviter ?</h2>
          <PourQui
            titrePour="Quand les parades ont du sens"
            titrePasPour="Quand les éviter ou les repenser"
            pour={[
              "Le départ est dans les cinq à dix ans et le capital pèse lourd dans le revenu futur.",
              "Les autres revenus (pensions, loyers) ne couvrent pas un revenu réduit.",
              "Une baisse de plusieurs dizaines de pour cent serait mal vécue : le risque comportemental est élevé.",
              "Un plan écrit existe et sera appliqué sans y toucher au moindre bruit de marché.",
            ]}
            pasPour={[
              "Le capital n'est qu'un complément et le départ est lointain : la désensibilisation précoce coûte du rendement.",
              "Les parades sont décidées dans la panique, après la baisse.",
              "Tout est mis en fonds en euros sans regarder l'inflation ni les frais.",
              "La réserve est si grande qu'elle prive le capital de tout effet sur vingt ans.",
            ]}
          />

          <h2 id="erreurs">Quelles erreurs face à un krach, et quelles inconnues ?</h2>
          <ul>
            <li>Vendre en pleine baisse pour « arrêter les dégâts », puis racheter plus haut.</li>
            <li>Attendre le rebond pour partir, sans plan B si la baisse dure.</li>
            <li>Tout désensibiliser trop tôt, et perdre dix ans de rendement potentiel.</li>
            <li>Confondre un fonds en euros « garanti » avec un capital qui garde son pouvoir d'achat.</li>
            <li>Ne pas avoir chiffré, avant, le revenu minimal acceptable à la retraite.</li>
          </ul>
          <p>
            Ce que nous ne savons pas : si, quand et à quel niveau surviendra une baisse, combien
            de temps elle durera, ni comment vous réagirez en la vivant. Les scénarios de ce guide
            sont hypothétiques, sans lien avec un épisode passé précis, et aucun rendement futur
            n'est garanti. Pour comparer ces risques aux autres limites de la capitalisation,
            voir <a href="/guide/inconvenients-retraite-par-capitalisation">les inconvénients de la retraite par capitalisation</a>.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Que retenir de notre analyse ?</h2>
          <p>
            Un krach juste avant la retraite est le pire moment pour un capital individuel : il
            est au maximum et ne peut plus être reconstitué. Dans notre exemple, la même baisse de{" "}
            {g35.d} % coûte {euros(g35.cas[0].perte)} après un an de plan, {euros(g35.cas[1].perte)}{" "}
            après quinze ans et {euros(g35.cas[2].perte)} la dernière année. La réponse n'est pas
            de prédire, mais de décider à l'avance : part du capital à l'abri, réserve de
            quelques années de retraits, souplesse sur les retraits, possibilité de reporter le
            départ. Aucune de ces parades n'est gratuite ni sûre.
          </p>
          <p>
            Pour chiffrer votre propre situation, le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> permet de tester d'autres
            hypothèses, le{" "}
            <a href="/guide/capital-retraite-objectif-et-construction">guide sur l'objectif et la construction du capital retraite</a>{" "}
            en donne la méthode, et le <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>{" "}
            pose le cadre avant de décider. Les règles de départ et de cumul varient selon le statut :
            voir nos espaces <a href="/salaries">salariés</a>,{" "}
            <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/retraite-par-capitalisation", "Retraite par capitalisation : la page de référence"],
              ["/guide/inconvenients-retraite-par-capitalisation", "Inconvénients et risques de la retraite par capitalisation"],
              ["/guide/gestion-pilotee-ou-gestion-libre", "Gestion pilotée ou gestion libre"],
              ["/guide/ordre-de-decaissement-retraite", "L'ordre de décaissement à la retraite"],
              ["/guide/combien-retirer-par-mois-capital-retraite", "Combien retirer par mois de son capital retraite"],
              ["/guide/cumul-emploi-retraite-comment-ca-marche", "Cumul emploi-retraite : comment ça marche"],
            ]}
          />

          <Sources
            sources={pickSources(
              "amfEpargnants",
              "spAvFonctionnement",
              "spAvRachat",
              "spPea",
              "spPerCotisations",
              "spAgeDepart",
              "assuranceRetraite",
              "infoRetraite",
            )}
          />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle se
              limite à une piste de réflexion à examiner cas par cas. Les règles et taux cités sont
              ceux retenus en {maj} et peuvent évoluer. Les exemples sont des composites
              pédagogiques, sans lien avec un cas réel ; les baisses, rendements et frais sont des
              hypothèses d'école, non des prévisions ni des épisodes historiques. Tout
              investissement comporte un risque de perte en capital ; les performances passées ne
              préjugent pas des performances futures. Ce site est édité par EXP Capital, cabinet de
              conseil en gestion de patrimoine (CIF) : un accompagnement peut être rémunéré
              (honoraires et/ou commissions selon la mission, communiqués avant tout engagement),
              ce qui constitue un conflit d'intérêts potentiel que nous signalons.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Avant le départ, vérifions ensemble la part de votre capital exposée aux marchés." />
    </>
  );
}
