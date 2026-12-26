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
    a: `La bourse (ETF via PEA ou assurance-vie) coûte moins cher, se revend vite et répartit le risque. Le locatif direct donne accès au crédit et à un loyer, mais tout repose sur un bien qu'il faut gérer. Dans notre exemple de ${euros(cap0)} sur ${an} ans, le scénario médian donne ${euros(mediane(b).net20)} pour la bourse et ${euros(mediane(d).total)} pour le locatif, sans valeur de prévision.`,
  },
  {
    q: "Quels sont les frais de l'immobilier locatif par rapport aux ETF ?",
    a: `Dans nos hypothèses, un ETF coûte environ ${pct(fraisBourse)} par an, contrat compris. Un bien locatif supporte ${pct(D.fraisNotairePct)} de frais à l'achat, puis ${pct(D.gestionDelegueePct)} des loyers si la gestion est déléguée et ${pct(D.chargesNonRecuperablesPct)} de charges non récupérables. Une SCPI classique prélève ${pct(S.fraisSouscriptionPct)} à la souscription.`,
  },
  {
    q: "L'immobilier est-il plus sûr que la bourse ?",
    a: `Pas nécessairement. Ses baisses se voient moins, car il n'est pas coté chaque jour, mais tout repose sur un bien, une ville, un locataire, et la revente est lente. Le crédit amplifie aussi les pertes : une baisse de ${K.baisseValeurPct} % du prix coûte ${fmt((perteAvecCredit / cap0) * 100)} % de l'apport avec un crédit de ${euros(K.montant)}, contre ${fmt((perteSansCredit / cap0) * 100)} % sans crédit.`,
  },
  {
    q: "Peut-on investir en SCPI pour sa retraite ?",
    a: `Oui, si vous voulez de l'immobilier sans gérer de bien. Les frais d'entrée sont élevés (de l'ordre de ${pct(S.fraisSouscriptionPct)}), la revente dépend de la demande d'autres épargnants et les revenus sont imposés comme des revenus fonciers. Ni les loyers ni le prix de la part ne sont garantis.`,
  },
  {
    q: "L'immobilier locatif est-il imposé à l'IFI ?",
    a: `L'impôt sur la fortune immobilière concerne les foyers dont le patrimoine immobilier net taxable dépasse ${euros(F.ifiSeuilAssujettissement)} au 1er janvier, avec un barème qui commence à ${pct(F.ifiTauxPremiereTranche)} au-delà de ${euros(F.ifiSeuilBareme)}. Un bien locatif et des parts de SCPI comptent dans ce total. Les ETF d'actions détenus en PEA n'y entrent pas.`,
  },
  {
    q: "Quelle fiscalité sur les loyers et la revente d'un bien locatif ?",
    a: `Les loyers nets sont imposés au barème de l'impôt sur le revenu, plus ${pct(psImmo)} de prélèvements sociaux. La plus-value à la revente est imposée à ${pct(F.pvIR)} d'impôt sur le revenu et ${pct(psImmo)} de prélèvements sociaux, avec des abattements selon la durée de détention : après ${an} ans, ${pct(abIR)} d'abattement sur l'impôt et ${pct(abPS)} sur les prélèvements sociaux selon nos paramètres (à vérifier).`,
  },
  {
    q: "Peut-on combiner immobilier et bourse pour sa retraite ?",
    a: `Oui, et c'est souvent une bonne idée. Des actions diversifiées restent disponibles en cas d'imprévu ; l'immobilier apporte un loyer si vous acceptez d'immobiliser l'argent et de gérer. La proportion dépend de votre âge, de ce que vous possédez déjà, de votre impôt et du revenu dont vous aurez besoin.`,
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
          <span className="eyebrow">Comparatif</span>
          <h1>Capitaliser pour sa retraite : immobilier ou bourse ?</h1>
          <p className="sub">
            Nous avons placé la même somme pendant {an} ans en ETF, dans un logement loué et en SCPI,
            puis compté ce qu'il reste après frais et impôts. Le calcul et ses hypothèses sont plus
            bas.
          </p>
          <DatesPage publie={H.publie} modifie={H.modifie} />
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <EnBref>
            la bourse, avec des ETF, coûte peu et se revend vite. Le locatif direct permet
            d'emprunter et rapporte un loyer, mais tout dépend d'un seul bien, long à vendre. La SCPI
            vous décharge de la gestion contre des frais d'entrée élevés. Pour {euros(cap0)} placés{" "}
            {an} ans, notre scénario médian donne {euros(mediane(b).net20)} en bourse,{" "}
            {euros(mediane(d).total)} en locatif direct et {euros(mediane(s).total)} en SCPI, sans
            valeur de prévision.
          </EnBref>

          <p>
            Imaginons un cadre de 52 ans qui dispose de {euros(cap0)}. On lui a dit que « la pierre, ça
            ne ment pas » et que « les ETF, c'est moins cher et plus simple ». Il y a du vrai dans les
            deux. Pour l'aider à choisir, nous comparons trois façons de placer ses{" "}
            {euros(cap0)} pendant {an} ans, avec les frais, l'impôt et les risques de chacune. Si
            vous découvrez le sujet, commencez par{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">le guide complet de la retraite par capitalisation</a>{" "}
            ou par la page <a href="/retraite-par-capitalisation">retraite par capitalisation</a>.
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
              ["synthese", "Alors, pierre ou bourse ?"],
            ]}
          />

          <h2 id="difference">Quelles différences entre bourse, locatif direct et SCPI ?</h2>
          <Reponse>
            Avec un ETF, vous détenez des centaines d'entreprises, à faible coût, et vous revendez en
            quelques jours. Avec un logement loué, vous misez sur un seul bien, souvent à crédit, et
            vous le gérez. Une SCPI possède de nombreux immeubles et les gère pour vous, mais elle
            coûte cher à l'entrée et se revend lentement.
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
            Si vous penchez pour la bourse, il reste à choisir le compte (
            <a href="/guide/pea-ou-assurance-vie">PEA ou assurance-vie</a>) et le type de fonds (
            <a href="/guide/etf-ou-fonds-actifs">ETF ou fonds actifs</a>). Pour comparer toutes les
            solutions d'un coup, voir{" "}
            <a href="/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision">PER, assurance-vie, PEA, SCPI : la matrice de décision</a>.
          </p>

          <h2 id="frais">Quels frais, quel levier, quelle liquidité ?</h2>
          <Reponse>
            La bourse coûte le moins cher. En SCPI, les frais les plus visibles se paient à l'entrée ; en
            locatif, ils se dispersent entre le notaire, la vacance, les charges et la gestion. On
            emprunte surtout pour un bien en direct. Revendre prend quelques jours pour un ETF,
            plusieurs mois pour un logement.
          </Reponse>
          <p>
            Un logement demande du <strong>travail</strong> : locataires, travaux, impayés. Vous vous
            en chargez, ou vous payez un mandataire environ {pct(D.gestionDelegueePct)} des loyers
            dans notre hypothèse. Un ETF ne demande presque rien.
          </p>
          <p>
            Le <strong>risque</strong> ne se répartit pas non plus de la même façon. Avec un seul
            bien, vous dépendez d'un locataire, d'un quartier, d'une copropriété. Un ETF monde
            regroupe des milliers de sociétés, mais il baisse quand l'ensemble des marchés baisse.
          </p>
          <p>
            Reste la <strong>liquidité</strong>. À la retraite, un imprévu peut vous obliger à
            récupérer vite une partie de votre argent. C'est simple avec un PEA ou une
            assurance-vie, long avec un logement, qu'on ne peut pas vendre par morceaux.
          </p>
          <ARetenir
            points={[
              "Comparez les frais sur la même base : par an, tout compris, avant puis après impôt.",
              "Le crédit augmente le gain si les prix montent, et la perte s'ils baissent.",
              "Gardez une part de votre patrimoine disponible : la valeur d'un logement ne paie pas une dépense imprévue.",
            ]}
          />

          <h2 id="exemple">Que donnent ces trois options sur 20 ans à capital égal ?</h2>
          <Reponse>
            Pour {euros(cap0)} placés au départ, sans nouveau versement, le scénario médian donne
            environ {euros(mediane(b).net20)} (bourse, nets de prélèvements sociaux),{" "}
            {euros(mediane(d).total)} (locatif direct) et {euros(mediane(s).total)} (SCPI) après{" "}
            {an} ans. Ces chiffres dépendent des hypothèses ci-dessous et ne prédisent rien.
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
            Dans le scénario défavorable, la bourse ({euros(b[0].net20)}) reste
            devant le locatif sans revalorisation ({euros(d[0].total)}) et devant la SCPI dont le
            prix de part baisse ({euros(s[0].total)}). Dans le scénario médian, l'écart entre
            bourse et locatif direct est de {euros(mediane(b).net20 - mediane(d).total)}. Ce
            classement tient à nos hypothèses : si la bourse rapporte {pct(b[0].brut)} brut au lieu
            de {pct(b[1].brut)}, le résultat change.
          </p>
          <p>
            Après vacance, charges, gestion et impôt, le locatif direct ne rapporte que{" "}
            {fmt(rendementNetDirect)} % net par an du capital engagé, soit {euros(loyerNetApresImpot)}{" "}
            par an. La SCPI classique démarre avec {pct(S.fraisSouscriptionPct)} de moins, un retard
            qui pèse encore après {an} ans. Les écarts ont trois causes principales :
          </p>
          <ol>
            <li>les frais : ceux de la SCPI et du notaire se paient tout de suite, ceux de l'ETF s'étalent dans le temps ;</li>
            <li>l'impôt : les revenus immobiliers sont taxés chaque année, les gains du PEA seulement à la sortie ;</li>
            <li>le risque pris : un seul bien, ou une société de gestion, contre des milliers de lignes.</li>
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
            L'effet de levier joue dans les deux sens. Une baisse de prix de {K.baisseValeurPct} %{" "}
            double presque la perte sur l'apport quand on a emprunté. Il faut aussi pouvoir verser la
            différence chaque mois, y compris quand le logement est vide ou qu'il y a des travaux.
            Les intérêts d'emprunt sont en partie déductibles des revenus fonciers, ce qui allège la
            facture. Tous les coûts sont détaillés dans{" "}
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
            Ces règles changent. En 2026, les prélèvements sociaux du PEA sont ainsi passés à{" "}
            {pct(psPea)}, alors que ceux des revenus fonciers restent à {pct(psImmo)}, selon
            nos paramètres. Nous détaillons l'impôt de chaque placement dans <a href="/guide/immobilier-locatif-ou-assurance-vie">immobilier locatif ou assurance-vie</a>{" "}
            et <a href="/guide/per-ou-immobilier-locatif">PER ou immobilier locatif</a>.
          </p>

          <h2 id="marche">Que dit le marché des SCPI ?</h2>
          <Reponse>
            Selon l'ASPIM, le taux de distribution moyen des SCPI était de l'ordre de{" "}
            {pct(IMMO.scpiMarche.tauxDistribution2025)} en 2025, mais le prix de part moyen a
            baissé d'environ {pct(Math.abs(IMMO.scpiMarche.variationPrixPart2025))} et des parts
            restaient en attente de retrait. Un revenu élevé ne garantit donc ni le capital ni une
            sortie rapide.
          </Reponse>
          <p>
            Fin 2025, les parts en attente de retrait représentaient environ{" "}
            {pct(IMMO.scpiMarche.partsEnAttente2025Pct)} de la capitalisation, soit de l'ordre de{" "}
            {fmt(IMMO.scpiMarche.partsEnAttente2025Md)} milliards d'euros, selon les communiqués
            de l'ASPIM consultés en {maj}.
          </p>
          <p>
            Le taux de distribution rapporte le revenu versé au prix de la part. Il ne dit rien de
            l'évolution de ce prix, et rien ne le garantit pour les années suivantes. Une SCPI reste
            une option sérieuse si vous acceptez les frais d'entrée, une revente parfois lente et un
            prix de part qui varie. Voir <a href="/guide/scpi-preparer-sa-retraite">les SCPI pour préparer sa retraite</a>,{" "}
            <a href="/guide/scpi-ou-lmnp-pour-completer-sa-retraite">SCPI ou LMNP</a> et{" "}
            <a href="/guide/immobilier-et-retraite-guide-complet">le guide complet immobilier et retraite</a>.
          </p>
          <p>
            Deux autres sites traitent l'investissement
            immobilier : <a href="https://scpirentable.fr" target="_blank" rel="noopener noreferrer">scpirentable.fr</a>{" "}
            pour la pierre-papier et{" "}
            <a href="https://immobilierpassif.com" target="_blank" rel="noopener noreferrer">immobilierpassif.com</a>{" "}
            pour l'immobilier en général (liens vers des sites partenaires du réseau).
          </p>

          <h2 id="pourqui">Pour qui chaque option, et quand l'éviter ?</h2>
          <Reponse>
            Choisissez la bourse si vous voulez un placement simple, peu coûteux et disponible. Le
            locatif direct convient si vous acceptez de gérer un bien et d'y bloquer une grosse
            somme. La SCPI convient si vous voulez de l'immobilier sans gestion, malgré les frais
            d'entrée et une revente lente. On peut aussi les combiner.
          </Reponse>
          <PourQui
            titrePour="Quand chaque option a du sens"
            titrePasPour="Quand l'éviter ou attendre"
            pour={[
              "Bourse : horizon long, besoin de liquidité, peu de temps à consacrer, tolérance aux baisses.",
              "Locatif direct : patrimoine déjà diversifié, goût et temps pour la gestion, capacité à absorber vacance et travaux.",
              "SCPI : souhait d'immobilier sans gestion, horizon d'au moins une dizaine d'années, frais d'entrée acceptés.",
              "Combinaison : des placements disponibles pour les imprévus, de l'immobilier pour le revenu.",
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
            <li>Oublier que le crédit augmente aussi la perte quand les prix baissent.</li>
            <li>Mettre tout son patrimoine dans un seul type de placement.</li>
          </ul>
          <p>
            Personne ne sait comment évolueront sur {an} ans les prix de l'immobilier, les marchés
            d'actions, les loyers, les taux de crédit et l'impôt. Nos trois scénarios montrent
            seulement ce qui se passe quand on change les hypothèses. L'exemple ignore aussi les
            frais de revente, les gros travaux et les changements de TMI.
          </p>
          <p>
            Deux guides complètent celui-ci :{" "}
            <a href="/guide/inconvenients-retraite-par-capitalisation">les inconvénients de la retraite par capitalisation</a>{" "}
            et, si vous craignez une baisse juste avant votre départ,{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">le guide sur le krach avant la retraite</a>.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Alors, pierre ou bourse ?</h2>
          <p>
            Avec nos hypothèses et sans crédit, la bourse prend l'avantage : elle coûte moins cher,
            se revend vite et vous laisse tranquille. L'immobilier garde deux atouts, un loyer
            régulier et la possibilité d'emprunter, si vous avez le temps de gérer un bien et les
            moyens d'encaisser une baisse amplifiée par le crédit. Rien n'oblige à choisir l'un
            contre l'autre : beaucoup de patrimoines associent des placements disponibles et, quand
            le budget le permet, un peu d'immobilier.
          </p>
          <p>
            Testez vos propres chiffres avec le <a href="/simulateur-retraite">simulateur de retraite</a>,{" "}
            ou parlons-en lors d'un <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>,{" "}
            sans engagement. Les placements accessibles et l'impôt changent aussi avec le métier : voir les pages <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et <a href="/professions-liberales">professions libérales</a>. </p>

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
              Cette analyse est générale et ne constitue pas un conseil personnalisé. Les règles, taux
              et abattements cités sont ceux retenus en {maj} et peuvent évoluer. L'exemple est
              fictif et simplifie la fiscalité ; les rendements, frais et revalorisations sont des
              hypothèses. Cette page compare des catégories, pas des produits à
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
      <CtaBanner title="Vous hésitez entre pierre et bourse ? Voyons quand vous aurez besoin de cet argent." />
    </>
  );
}
