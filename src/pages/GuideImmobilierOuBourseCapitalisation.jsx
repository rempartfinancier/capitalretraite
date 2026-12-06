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
  FISCALITE,
  FRAIS_TYPES,
  IMMO,
  RENDEMENTS,
  V6_BIG5,
  V6_IMMOBOURSE,
  euros,
  pct,
} from "../components/hypotheses.js";
import { capitalConstitue, fmt } from "../lib/big5-calculs.js";
import { pickSources } from "../lib/big5-sources.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const H = V6_BIG5;
const C = V6_IMMOBOURSE;
const F = IMMO.scpiFiscalite;
const maj = H.maj;
const cap0 = C.capitalInitial;
const an = C.dureeAnnees;
const tmi = C.tmi;
const psPea = FISCALITE.prelevementsSociaux.pea;
const psImmo = FISCALITE.prelevementsSociaux.immobilier;
const reinv = C.tauxReinvestissementRevenus;
const noms = ["Défavorable", "Médian", "Favorable"];

// Bourse : ETF dans un PEA, frais totaux = ETF + contrat/courtage, imposition à la sortie (PS seuls après 5 ans)
const fraisBourse = C.bourse.fraisEtfPct + C.bourse.fraisContratPct;
const bourse = C.bourse.rendementsBrutsGrille.map((r) => {
  const netR = r - fraisBourse;
  const final = capitalConstitue(0, netR, an, cap0);
  const gains = Math.max(final - cap0, 0);
  const ps = (gains * psPea) / 100;
  return { brut: r, net: netR, final, impot: ps, net20: final - ps };
});

// SCPI en direct : frais d'entrée, revenus imposés au barème + prélèvements sociaux, réinvestis
const S = C.scpi;
const revenuScpiBrut = (cap0 * S.tauxDistribution) / 100;
const revenuScpiNet = (revenuScpiBrut * (100 - tmi - psImmo)) / 100;
const reinvScpi = capitalConstitue(revenuScpiNet / 12, reinv, an);
const scpi = S.variationPrixPartGrille.map((v) => {
  const valeur = cap0 * (1 - S.fraisSouscriptionPct / 100) * (1 + v / 100);
  return { var: v, valeur, total: valeur + reinvScpi };
});

// Immobilier locatif direct : sans crédit, vacance, charges, gestion déléguée, plus-value à la revente
const D = C.direct;
const bienSansCredit = cap0 / (1 + D.fraisNotairePct / 100);
const loyerBrutAn = (bienSansCredit * D.rendementBrut) / 100;
const loyerEncaisse = (loyerBrutAn * (12 - D.moisVacanceParAn)) / 12;
const loyerNetAvantImpot = (loyerEncaisse * (100 - D.chargesNonRecuperablesPct - D.gestionDelegueePct)) / 100;
const loyerNetApresImpot = (loyerNetAvantImpot * (100 - tmi - psImmo)) / 100;
const reinvDirect = capitalConstitue(loyerNetApresImpot / 12, reinv, an);
const anneesAbattement = Math.max(an - F.pvAnneesSansAbattement, 0);
const abIR = Math.min(anneesAbattement * F.pvAbattementIRParAn, 100);
const abPS = Math.min(anneesAbattement * F.pvAbattementPSParAn, 100);
const direct = D.revalorisationGrillePct.map((g) => {
  const prixFinal = bienSansCredit * Math.pow(1 + g / 100, an);
  const pv = Math.max(prixFinal - cap0, 0); // base d'acquisition = prix + frais de notaire (forfait simplifié)
  const impotPv = (pv * F.pvIR * (100 - abIR)) / 10000 + (pv * psImmo * (100 - abPS)) / 10000;
  return { reval: g, prixFinal, pv, impotPv, total: prixFinal - impotPv + reinvDirect };
});
const rendementNetDirect = (loyerNetApresImpot / cap0) * 100;

// Levier : même apport, crédit en plus
const K = D.credit;
// Mensualité d'un prêt amortissable : convention bancaire du taux mensuel proportionnel (taux nominal ÷ 12)
const tauxMensuelCredit = K.taux / 100 / 12;
const mensualite = (K.montant * tauxMensuelCredit) / (1 - Math.pow(1 + tauxMensuelCredit, -K.dureeAnnees * 12));
const bienCredit = (cap0 + K.montant) / (1 + D.fraisNotairePct / 100);
const loyerNetMensCredit =
  (((bienCredit * D.rendementBrut) / 100) * ((12 - D.moisVacanceParAn) / 12) * (100 - D.chargesNonRecuperablesPct - D.gestionDelegueePct)) / 100 / 12;
const effortMensuel = mensualite - loyerNetMensCredit;
const perteSansCredit = (bienSansCredit * K.baisseValeurPct) / 100;
const perteAvecCredit = (bienCredit * K.baisseValeurPct) / 100;

const b = bourse;
const s = scpi;
const d = direct;
const mediane = (arr) => arr[1];

export const FAQ = [
  {
    q: "Immobilier ou bourse : que choisir pour préparer sa retraite ?",
    a: `Ni l'un ni l'autre n'est meilleur en soi : la bourse (ETF via PEA ou assurance-vie) offre des frais bas, de la liquidité et de la diversification, l'immobilier direct apporte le levier et un revenu, au prix de la concentration et de la gestion. Dans notre exemple de ${euros(cap0)} sur ${an} ans, le scénario médian donne ${euros(mediane(b).net20)} pour la bourse et ${euros(mediane(d).total)} pour le locatif direct, avant toute prévision.`,
  },
  {
    q: "Quels sont les frais de l'immobilier locatif par rapport aux ETF ?",
    a: `Un ETF en ligne cumule de l'ordre de ${pct(fraisBourse)} de frais annuels dans notre hypothèse, alors que le locatif direct supporte des frais d'achat de ${pct(D.fraisNotairePct)}, une gestion déléguée de ${pct(D.gestionDelegueePct)} des loyers et ${pct(D.chargesNonRecuperablesPct)} de charges non récupérables, et une SCPI classique ${pct(S.fraisSouscriptionPct)} à la souscription. Ces ordres de grandeur sont à vérifier produit par produit.`,
  },
  {
    q: "L'immobilier est-il plus sûr que la bourse ?",
    a: `Pas nécessairement. Il bouge moins visiblement parce qu'il n'est pas coté chaque jour, mais il est concentré sur un seul bien, une ville, un locataire, et peu liquide. Un levier amplifie aussi les pertes : une baisse de ${K.baisseValeurPct} % du prix coûte ${fmt((perteAvecCredit / cap0) * 100)} % de l'apport avec un crédit de ${euros(K.montant)}, contre ${fmt((perteSansCredit / cap0) * 100)} % sans crédit.`,
  },
  {
    q: "Peut-on investir en SCPI pour sa retraite ?",
    a: `Oui, c'est une manière d'investir dans l'immobilier sans gérer de bien, avec des revenus potentiels. Mais les frais d'entrée sont élevés (de l'ordre de ${pct(S.fraisSouscriptionPct)}), la sortie dépend de la demande des autres porteurs, les revenus sont imposés comme des revenus fonciers et le prix de la part peut baisser. Les loyers ne sont pas garantis.`,
  },
  {
    q: "L'immobilier locatif est-il imposé à l'IFI ?",
    a: `L'impôt sur la fortune immobilière concerne les foyers dont le patrimoine immobilier net taxable dépasse ${euros(F.ifiSeuilAssujettissement)} au 1er janvier, avec un barème qui commence à ${pct(F.ifiTauxPremiereTranche)} au-delà de ${euros(F.ifiSeuilBareme)}. Un bien locatif et les parts de SCPI entrent dans l'assiette, pas les ETF détenus en PEA : à vérifier selon votre situation.`,
  },
  {
    q: "Quelle fiscalité sur les loyers et la revente d'un bien locatif ?",
    a: `Les loyers nets sont imposés au barème de l'impôt sur le revenu, plus ${pct(psImmo)} de prélèvements sociaux. La plus-value à la revente est imposée à ${pct(F.pvIR)} d'impôt sur le revenu et ${pct(psImmo)} de prélèvements sociaux, avec des abattements selon la durée de détention : après ${an} ans, ${pct(abIR)} d'abattement sur l'impôt et ${pct(abPS)} sur les prélèvements sociaux selon nos paramètres (à vérifier).`,
  },
  {
    q: "Peut-on combiner immobilier et bourse pour sa retraite ?",
    a: `Oui, et c'est souvent la logique d'une répartition : une poche liquide en actions diversifiées, une poche immobilière selon la capacité à immobiliser et à gérer. Chaque poche répond à un risque différent. La proportion dépend de l'âge, du patrimoine existant, de la fiscalité et du besoin de revenu : à examiner cas par cas, sans règle universelle.`,
  },
];

export default function GuideImmobilierOuBourseCapitalisation() {
  return (
    <>
      <ArticleJsonLd
        path="/guide/capitaliser-immobilier-ou-bourse-retraite"
        titre="Capitaliser pour sa retraite : immobilier ou bourse ?"
        description="Bourse (ETF), immobilier locatif direct ou SCPI : frais, levier, liquidité, fiscalité et exemple chiffré sur 20 ans à effort égal, hypothèses affichées."
        publie={H.publie}
        modifie={H.modifie}
        faq={FAQ}
      />
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide · Retraite par capitalisation · Comparatif de classes d'actifs</span>
          <h1>Capitaliser pour sa retraite : immobilier ou bourse ?</h1>
          <p className="sub">
            ETF via PEA ou assurance-vie, locatif en direct, SCPI : frais, levier, liquidité,
            fiscalité et un exemple chiffré à effort égal sur {an} ans, hypothèses affichées,
            sans promesse de rendement.
          </p>
          <DatesPage publie={H.publie} modifie={H.modifie} />
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <EnBref>
            la bourse (ETF) offre frais bas, liquidité et diversification ; l'immobilier direct,
            levier et revenus, mais concentration et faible liquidité ; la SCPI délègue la gestion
            contre des frais d'entrée élevés. À {euros(cap0)} de départ et {an}{" "}
            ans, le scénario médian donne {euros(mediane(b).net20)} (bourse), {euros(mediane(d).total)}{" "}
            (locatif direct) et {euros(mediane(s).total)} (SCPI), sans valeur de prévision.
          </EnBref>

          <p>
            Prenons un cas composite, sans lien avec une personne réelle : un cadre de 52 ans
            dispose de {euros(cap0)} et hésite entre « la pierre, ça ne ment pas » et « les ETF,
            c'est moins cher et plus simple ». Les deux phrases sont partielles. Ce guide compare
            des classes d'actifs, pas des produits : mêmes {euros(cap0)} au départ, même durée de{" "}
            {an} ans, et trois façons de les placer, avec les frais, la fiscalité et les
            risques qui vont avec. Les principes communs à toutes les enveloppes sont posés dans{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">le guide complet de la retraite par capitalisation</a>{" "}
            et sur la page <a href="/retraite-par-capitalisation">retraite par capitalisation</a>.
          </p>

          <Sommaire
            items={[
              ["difference", "Quelles différences entre bourse, locatif direct et SCPI ?"],
              ["frais", "Quels frais, quel levier, quelle liquidité ?"],
              ["exemple", "Que donnent ces trois options sur 20 ans à capital égal ?"],
              ["levier", "Que change un crédit ?"],
              ["fiscalite", "Quelle fiscalité : IFI, loyers, plus-values ?"],
              ["marche", "Que dit le marché des SCPI ?"],
              ["pourqui", "Pour qui chaque option, et quand l'éviter ?"],
              ["erreurs", "Quelles erreurs éviter, et que ne savons-nous pas ?"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Que retenir de notre analyse ?"],
            ]}
          />

          <h2 id="difference">Quelles différences entre bourse, locatif direct et SCPI ?</h2>
          <Reponse>
            La bourse (ETF) offre diversification, frais bas et liquidité. Le locatif direct
            concentre l'effort sur un bien, avec levier et gestion. La SCPI mutualise de
            nombreux biens, délègue la gestion, mais coûte cher à l'entrée et se revend
            lentement. Les risques, la fiscalité et la charge de travail diffèrent nettement.
          </Reponse>
          <Definition terme="Pierre-papier">
            investissement immobilier indirect, le plus souvent en parts de SCPI (société civile
            de placement immobilier) : l'épargnant détient des parts d'une société qui possède
            et gère de nombreux immeubles, et perçoit des revenus (loyers nets) sans gérer
            lui-même un bien.
          </Definition>
          <Tableau
            legende="Trois façons de capitaliser, comparées sur les mêmes critères (ordres de grandeur, à confronter produit par produit)"
            colonnes={["Critère", "Bourse (ETF via PEA ou assurance-vie)", "Immobilier locatif direct", "SCPI (pierre-papier)"]}
            lignes={[
              [
                "Ticket d'entrée",
                "Faible, progressif",
                "Élevé (achat d'un bien, apport)",
                "Faible à moyen, par parts",
              ],
              [
                "Frais",
                `Environ ${pct(fraisBourse)} par an dans notre hypothèse (ETF ${pct(FRAIS_TYPES.etf.fraisCourants.min)} à ${pct(FRAIS_TYPES.etf.fraisCourants.max)}, plus contrat)`,
                `Notaire ${pct(FRAIS_TYPES.immobilierLocatif.fraisNotaireAncien.min)} à ${pct(FRAIS_TYPES.immobilierLocatif.fraisNotaireAncien.max)}, gestion ${pct(FRAIS_TYPES.immobilierLocatif.fraisGestionLocative.min)} à ${pct(FRAIS_TYPES.immobilierLocatif.fraisGestionLocative.max)} des loyers, charges`,
                `Souscription de l'ordre de ${pct(FRAIS_TYPES.scpiEntree.min)} à ${pct(FRAIS_TYPES.scpiEntree.max)} (SCPI classiques), gestion incluse dans la distribution`,
              ],
              [
                "Levier (crédit)",
                "Rare, déconseillé en règle générale pour un plan retraite",
                "Fréquent, amplifie gains et pertes",
                "Possible, plus rare",
              ],
              [
                "Liquidité",
                "Élevée (vente en quelques jours)",
                "Faible (mois de vente, frais de cession)",
                "Moyenne à faible (dépend du marché des parts)",
              ],
              [
                "Concentration",
                "Faible (centaines à milliers de lignes)",
                "Très forte (un bien, une ville, un locataire)",
                "Moyenne (plusieurs immeubles, un gestionnaire)",
              ],
              [
                "Charge de gestion",
                "Faible (arbitrages ponctuels)",
                "Élevée, ou coûteuse si déléguée",
                "Faible",
              ],
              [
                "Fiscalité des revenus",
                `PEA : prélèvements sociaux ${pct(psPea)} à la sortie`,
                `Barème de l'impôt sur le revenu + ${pct(psImmo)}`,
                `Idem revenus fonciers : barème + ${pct(psImmo)} en direct`,
              ],
              [
                "IFI",
                "Non pour les ETF actions",
                "Oui, au-delà du seuil",
                "Oui pour les parts détenues, au-delà du seuil",
              ],
            ]}
          />
          <p>
            Pour une approche enveloppe par enveloppe, voir{" "}
            <a href="/guide/pea-ou-assurance-vie">PEA ou assurance-vie</a> et{" "}
            <a href="/guide/etf-ou-fonds-actifs">ETF ou fonds actifs</a> ; pour la matrice de
            choix d'ensemble,{" "}
            <a href="/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision">PER, assurance-vie, PEA, SCPI : la matrice de décision</a>.
          </p>

          <h2 id="frais">Quels frais, quel levier, quelle liquidité ?</h2>
          <Reponse>
            Les frais sont les plus bas en bourse, les plus visibles en SCPI (entrée) et les plus
            dispersés en locatif direct (notaire, vacance, charges, gestion). Le levier existe
            surtout en immobilier direct. La liquidité va de quelques jours (ETF) à plusieurs
            mois (bien en direct) : un critère décisif pour une retraite.
          </Reponse>
          <p>
            Trois points ressortent. D'abord, la <strong>charge de gestion</strong> : un bien se
            gère (locataires, travaux, impayés), soit par vous, soit par un mandataire à environ{" "}
            {pct(D.gestionDelegueePct)} des loyers dans notre hypothèse ; un ETF demande peu
            d'actes. Ensuite, la <strong>concentration</strong> : un seul bien expose à un
            locataire, un quartier, une copropriété ; un ETF monde en expose à des milliers de
            sociétés, sans éliminer le risque de marché global. Enfin, la{" "}
            <strong>liquidité</strong> : à la retraite, vendre vite une partie de son patrimoine
            pour un imprévu est simple avec un PEA ou une assurance-vie, long avec un bien.
          </p>
          <ARetenir
            points={[
              "Les frais ne se comparent qu'une fois mis sur la même base (annuelle, tout compris, avant et après impôt).",
              "Le levier rend l'immobilier plus performant en cas de hausse, et plus dangereux en cas de baisse.",
              "Une retraite exige de la liquidité : un patrimoine trop concentré sur un bien peut être riche sans être disponible.",
            ]}
          />

          <h2 id="exemple">Que donnent ces trois options sur 20 ans à capital égal ?</h2>
          <Reponse>
            Pour {euros(cap0)} placés au départ, sans nouveau versement, le scénario médian donne
            environ {euros(mediane(b).net20)} (bourse, nets de prélèvements sociaux),{" "}
            {euros(mediane(d).total)} (locatif direct) et {euros(mediane(s).total)} (SCPI) après{" "}
            {an} ans. Ces chiffres dépendent des hypothèses ci-dessous : ils ne prédisent rien.
          </Reponse>
          <Tableau
            legende="Hypothèses de l'exemple (décembre 2026, ordres de grandeur)"
            colonnes={["Option", "Hypothèses principales"]}
            lignes={[
              [
                "Bourse",
                `ETF diversifiés dans un PEA, rendement brut ${C.bourse.rendementsBrutsGrille.map((r) => pct(r)).join(" / ")}, frais totaux ${pct(fraisBourse)} par an, prélèvements sociaux ${pct(psPea)} sur les gains à la sortie, impôt sur le revenu nul après ${FISCALITE.peaExonerationIRApres} ans`,
              ],
              [
                "Locatif direct",
                `Bien de ${euros(bienSansCredit)} (apport de ${euros(cap0)} frais de notaire de ${pct(D.fraisNotairePct)} inclus), rendement brut ${pct(D.rendementBrut)}, ${D.moisVacanceParAn} mois de vacance par an, ${pct(D.chargesNonRecuperablesPct)} de charges non récupérables, gestion déléguée ${pct(D.gestionDelegueePct)}, revalorisation du bien ${D.revalorisationGrillePct.map((r) => pct(r)).join(" / ")} par an, TMI ${pct(tmi)} + ${pct(psImmo)}, plus-value avec abattements de durée de détention, sans frais de revente`,
              ],
              [
                "SCPI",
                `Parts détenues en direct, taux de distribution ${pct(S.tauxDistribution)} du prix de souscription, frais de souscription ${pct(S.fraisSouscriptionPct)}, prix de part ${S.variationPrixPartGrille.map((r) => `${r > 0 ? "+" : ""}${r} %`).join(" / ")} sur la période, revenus imposés à ${pct(tmi)} + ${pct(psImmo)}`,
              ],
              [
                "Revenus réinvestis",
                `Les revenus nets des deux options immobilières sont réinvestis chaque mois à ${pct(reinv)} par an (ordre de grandeur d'un fonds en euros, ${RENDEMENTS.fondsEuros.periode})`,
              ],
            ]}
          />
          <Tableau
            legende={`Patrimoine net après ${an} ans pour ${euros(cap0)} au départ, selon trois scénarios de sensibilité (pas des prévisions)`}
            colonnes={["Scénario", "Bourse (ETF via PEA)", "Locatif direct (sans crédit)", "SCPI (en direct)"]}
            lignes={noms.map((nom, i) => [
              nom,
              `${euros(b[i].net20)} (brut ${pct(b[i].brut)})`,
              `${euros(d[i].total)} (revalorisation ${pct(d[i].reval)})`,
              `${euros(s[i].total)} (prix de part ${s[i].var > 0 ? "+" : ""}${s[i].var} %)`,
            ])}
          />
          <p>
            Lecture : dans le scénario défavorable, la bourse ({euros(b[0].net20)}) reste
            devant le locatif sans revalorisation ({euros(d[0].total)}) et devant la SCPI dont le
            prix de part baisse ({euros(s[0].total)}). Dans le scénario médian, l'écart entre
            bourse et locatif direct est de {euros(mediane(b).net20 - mediane(d).total)}. Ce
            classement tient à nos hypothèses : un rendement brut en bourse de {pct(b[0].brut)} et
            non {pct(b[1].brut)} suffit à changer le résultat. Le locatif direct, après vacance, charges, gestion et impôt, rapporte{" "}
            {fmt(rendementNetDirect)} % net par an du capital engagé ({euros(loyerNetApresImpot)}{" "}
            par an) ; la SCPI classique démarre avec {pct(S.fraisSouscriptionPct)} de moins, ce
            qui pèse sur {an} ans. Trois points expliquent l'essentiel des écarts :
          </p>
          <ol>
            <li>Frais : les frais d'entrée de la SCPI et du notaire sont payés tout de suite, ceux de l'ETF s'étalent.</li>
            <li>Part de la fiscalité : les revenus immobiliers sont imposés chaque année, les gains du PEA seulement à la sortie.</li>
            <li>Part du risque : un seul bien, ou une société de gestion, contre des milliers de lignes.</li>
          </ol>

          <h2 id="levier">Que change un crédit ?</h2>
          <Reponse>
            Un crédit permet d'acheter un bien plus grand avec le même apport, ce qui amplifie à
            la fois gains et pertes. Avec {euros(K.montant)} de crédit à {pct(K.taux)} sur{" "}
            {K.dureeAnnees} ans, la mensualité est de {euros(mensualite)} et une baisse de{" "}
            {K.baisseValeurPct} % du prix coûte {fmt((perteAvecCredit / cap0) * 100)} % de l'apport.
          </Reponse>
          <Tableau
            legende={`Même apport de ${euros(cap0)}, avec et sans crédit (hypothèses du tableau précédent, assurance emprunteur non comprise)`}
            colonnes={["", "Sans crédit", `Avec crédit de ${euros(K.montant)}`]}
            lignes={[
              ["Valeur du bien acheté", euros(bienSansCredit), euros(bienCredit)],
              [
                "Mensualité de crédit",
                "aucune",
                `${euros(mensualite)} (${pct(K.taux)}, ${K.dureeAnnees} ans)`,
              ],
              [
                "Effort mensuel avant impôt, après loyers nets",
                "aucun (le bien rapporte)",
                euros(effortMensuel),
              ],
              [
                `Perte si le prix baisse de ${K.baisseValeurPct} %`,
                `${euros(perteSansCredit)} (${fmt((perteSansCredit / cap0) * 100)} % de l'apport)`,
                `${euros(perteAvecCredit)} (${fmt((perteAvecCredit / cap0) * 100)} % de l'apport)`,
              ],
            ]}
          />
          <p>
            L'effet de levier est symétrique : la même variation de prix de {K.baisseValeurPct} %{" "}
            double presque la perte sur l'apport. À cela s'ajoute l'effort de trésorerie mensuel,
            qui doit rester soutenable, y compris en cas de vacance ou de travaux. Les intérêts
            d'emprunt sont en partie déductibles des revenus fonciers, ce qui atténue l'effort :
            le calcul se fait cas par cas. Pour le détail des coûts, voir{" "}
            <a href="/guide/combien-coute-un-investissement-locatif">combien coûte un investissement locatif</a>.
          </p>

          <h2 id="fiscalite">Quelle fiscalité : IFI, loyers, plus-values ?</h2>
          <Reponse>
            Les loyers nets subissent le barème de l'impôt sur le revenu et {pct(psImmo)} de
            prélèvements sociaux ; la plus-value, {pct(F.pvIR)} plus {pct(psImmo)}, avec abattements
            pour durée ; l'IFI, au-delà de {euros(F.ifiSeuilAssujettissement)} d'immobilier net
            taxable. La bourse en PEA sort sans impôt sur le revenu après{" "}
            {FISCALITE.peaExonerationIRApres} ans.
          </Reponse>
          <Tableau
            legende="Fiscalité comparée (taux lus dans nos paramètres de décembre 2026)"
            colonnes={["Élément", "Bourse (PEA)", "Locatif direct ou SCPI en direct"]}
            lignes={[
              [
                "Revenus courants",
                "Pas de revenu imposé dans le PEA tant que l'on ne retire rien",
                `Barème de l'impôt sur le revenu (TMI ${pct(tmi)} dans l'exemple) + ${pct(psImmo)} de prélèvements sociaux`,
              ],
              [
                "Gains à la sortie",
                `Prélèvements sociaux ${pct(psPea)} ; impôt sur le revenu nul après ${FISCALITE.peaExonerationIRApres} ans`,
                `Plus-value : ${pct(F.pvIR)} d'impôt + ${pct(psImmo)} de prélèvements sociaux, abattements dès la ${F.pvAnneesSansAbattement + 1}e année (${pct(F.pvAbattementIRParAn)} par an pour l'impôt, ${pct(F.pvAbattementPSParAn)} pour les prélèvements sociaux)`,
              ],
              [
                "Après " + an + " ans de détention",
                "Sans objet",
                `Abattements de ${pct(abIR)} (impôt) et ${pct(abPS)} (prélèvements sociaux) dans notre calcul simplifié`,
              ],
              [
                "IFI",
                "Non pour les ETF actions",
                `Oui au-delà de ${euros(F.ifiSeuilAssujettissement)} de patrimoine immobilier net, barème dès ${euros(F.ifiSeuilBareme)} (${pct(F.ifiTauxPremiereTranche)})`,
              ],
            ]}
          />
          <p>
            Ces règles changent : les prélèvements sociaux du PEA, par exemple, sont passés à{" "}
            {pct(psPea)} en 2026 alors que ceux des revenus fonciers restent à {pct(psImmo)}, selon
            nos paramètres. Le détail de la fiscalité, enveloppe par enveloppe, est
            dans <a href="/guide/immobilier-locatif-ou-assurance-vie">immobilier locatif ou assurance-vie</a>{" "}
            et <a href="/guide/per-ou-immobilier-locatif">PER ou immobilier locatif</a>.
          </p>

          <h2 id="marche">Que dit le marché des SCPI ?</h2>
          <Reponse>
            Selon l'ASPIM, le taux de distribution moyen des SCPI était de l'ordre de{" "}
            {pct(IMMO.scpiMarche.tauxDistribution2025)} en 2025, mais le prix de part moyen a
            baissé d'environ {pct(Math.abs(IMMO.scpiMarche.variationPrixPart2025))} et des parts
            restaient en attente de retrait. Revenu élevé ne signifie ni capital garanti ni sortie
            immédiate.
          </Reponse>
          <p>
            Fin 2025, les parts en attente de retrait représentaient environ{" "}
            {pct(IMMO.scpiMarche.partsEnAttente2025Pct)} de la capitalisation, soit de l'ordre de{" "}
            {fmt(IMMO.scpiMarche.partsEnAttente2025Md)} milliards d'euros, selon les communiqués
            de l'ASPIM (ordres de grandeur, consultés en {maj}). Un taux de
            distribution est un revenu rapporté à un prix de part, pas une performance garantie. La
            SCPI reste une option sérieuse pour qui accepte les frais d'entrée, l'illiquidité
            relative et la variabilité du prix de part ; elle ne se juge pas sur un taux seul.{" "}
            Voir <a href="/guide/scpi-preparer-sa-retraite">les SCPI pour préparer sa retraite</a>,{" "}
            <a href="/guide/scpi-ou-lmnp-pour-completer-sa-retraite">SCPI ou LMNP</a> et{" "}
            <a href="/guide/immobilier-et-retraite-guide-complet">le guide complet immobilier et retraite</a>.
          </p>
          <p>
            Pour approfondir, deux sites partenaires du réseau traitent l'investissement
            immobilier : <a href="https://scpirentable.fr" target="_blank" rel="noopener noreferrer">scpirentable.fr</a>{" "}
            pour la pierre-papier et{" "}
            <a href="https://immobilierpassif.com" target="_blank" rel="noopener noreferrer">immobilierpassif.com</a>{" "}
            pour l'immobilier en général (liens vers des sites partenaires du réseau).
          </p>

          <h2 id="pourqui">Pour qui chaque option, et quand l'éviter ?</h2>
          <Reponse>
            La bourse convient à qui veut de la simplicité, de la liquidité et des frais bas. Le
            locatif direct convient à qui accepte de gérer, de concentrer et d'immobiliser. La
            SCPI convient à qui veut de l'immobilier sans gestion et tolère frais d'entrée et
            liquidité réduite. Combiner les poches est fréquent, selon le profil.
          </Reponse>
          <PourQui
            titrePour="Quand chaque option a du sens"
            titrePasPour="Quand l'éviter ou attendre"
            pour={[
              "Bourse : horizon long, besoin de liquidité, peu de temps à consacrer, tolérance aux baisses.",
              "Locatif direct : patrimoine déjà diversifié, goût et temps pour la gestion, capacité à absorber vacance et travaux.",
              "SCPI : souhait d'immobilier sans gestion, horizon d'au moins une dizaine d'années, frais d'entrée acceptés.",
              "Combinaison : une poche liquide pour les imprévus et une poche immobilière pour le revenu.",
            ]}
            pasPour={[
              "Bourse : incapacité à supporter les baisses, besoin du capital à court terme.",
              "Locatif direct : tout le patrimoine sur un seul bien, crédit qui fragilise le budget, départ proche et besoin de liquidité.",
              "SCPI : besoin de revente rapide, attente d'un revenu garanti, achat uniquement pour le taux affiché.",
              "Toute option : absence d'épargne de précaution ou raisonnement uniquement fiscal.",
            ]}
          />

          <h2 id="erreurs">Quelles erreurs éviter, et que ne savons-nous pas ?</h2>
          <ul>
            <li>Comparer un rendement brut immobilier à un rendement net de frais en bourse : les bases diffèrent.</li>
            <li>Oublier la vacance, la taxe foncière, les travaux et l'impôt dans le calcul du locatif.</li>
            <li>Prendre un taux de distribution de SCPI pour une performance garantie.</li>
            <li>Sous-estimer le levier : il rend l'immobilier plus fragile quand les prix baissent.</li>
            <li>Concentrer tout son patrimoine sur une seule classe d'actifs.</li>
          </ul>
          <p>
            Ce que nous ne savons pas : l'évolution des prix de l'immobilier et des marchés
            d'actions, des loyers, des taux de crédit et de la fiscalité sur {an} ans. Les
            scénarios de ce guide sont des sensibilités d'hypothèses, jamais des prévisions, et
            l'exemple ignore les frais de revente, les gros travaux et les changements de TMI.
            Pour les risques de la capitalisation en général, voir{" "}
            <a href="/guide/inconvenients-retraite-par-capitalisation">les inconvénients de la retraite par capitalisation</a>{" "}
            et, pour l'effet d'une baisse proche du départ,{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">le guide sur le krach avant la retraite</a>.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Que retenir de notre analyse ?</h2>
          <p>
            Bourse ou immobilier n'est pas la bonne question : la bonne question est ce qu'on est
            prêt à gérer, à immobiliser et à risquer. À {euros(cap0)} et {an} ans, notre scénario
            médian donne {euros(mediane(b).net20)} en ETF via PEA, {euros(mediane(d).total)} en
            locatif direct et {euros(mediane(s).total)} en SCPI, avec des écarts qui s'inversent
            selon l'hypothèse. La bourse l'emporte sur les frais, la liquidité et la simplicité ;
            l'immobilier sur le revenu régulier et, avec crédit, sur le levier, au prix de la
            concentration et de la gestion. Un patrimoine retraite robuste associe souvent une
            poche liquide et, si la situation s'y prête, une poche immobilière.
          </p>
          <p>
            Pour tester vos propres hypothèses, le <a href="/simulateur-retraite">simulateur de retraite</a>{" "}
            est un point de départ, et le <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>{" "}
            permet de poser le cadre, sans engagement. Selon votre statut, les enveloppes disponibles et la fiscalité diffèrent : voir les espaces <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et <a href="/professions-liberales">professions libérales</a>. </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/retraite-par-capitalisation", "Retraite par capitalisation : la page de référence"],
              ["/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision", "PER, assurance-vie, PEA, SCPI : la matrice de décision"],
              ["/guide/immobilier-locatif-ou-assurance-vie", "Immobilier locatif ou assurance-vie"],
              ["/guide/per-ou-immobilier-locatif", "PER ou immobilier locatif"],
              ["/guide/scpi-ou-lmnp-pour-completer-sa-retraite", "SCPI ou LMNP pour compléter sa retraite"],
              ["/guide/immobilier-et-retraite-guide-complet", "Immobilier et retraite : le guide complet"],
              ["/guide/combien-coute-un-investissement-locatif", "Combien coûte un investissement locatif ?"],
            ]}
          />

          <Sources
            sources={[
              ...pickSources("aspim", "spPrelevementsSociaux", "spPea", "amfEpargnants", "impotsRevenusMobiliers", "bofip"),
              {
                label: "Service-Public.gouv.fr — Plus-values immobilières : calcul et imposition, fiche F10864",
                url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F10864",
              },
            ]}
          />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle se
              limite à une piste de réflexion à examiner cas par cas. Les règles, taux et
              abattements cités sont ceux retenus en {maj} et peuvent évoluer. Les exemples sont
              des composites pédagogiques, sans lien avec un cas réel ; les rendements, frais et
              revalorisations sont des hypothèses d'école, non des prévisions, et l'exemple
              simplifie la fiscalité. Cette page compare des catégories, pas des produits à
              vendre : le site est édité par EXP Capital, cabinet de conseil en gestion de
              patrimoine (CIF), dont l'accompagnement peut être rémunéré, ce qui constitue un
              conflit d'intérêts potentiel. Tout investissement comporte un risque de perte en
              capital ; les performances passées ne préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Avant de choisir entre pierre et bourse, regardons ensemble votre liquidité et votre horizon." />
    </>
  );
}
