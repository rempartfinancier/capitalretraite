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
  AV_RACHAT,
  FISCALITE,
  RENDEMENTS,
  SIMU_DEFAUTS,
  TRANSMISSION,
  V6_BIG5,
  V6_SEPT_ERREURS,
  euros,
  pct,
} from "../components/hypotheses.js";
import {
  capitalConstitue,
  coutDesFrais,
  fmt,
  r2,
  tauxNetFrais,
  totalVerse,
  valeurApresSequence,
  versementPourCapital,
} from "../lib/big5-calculs.js";
import { pickSources } from "../lib/big5-sources.js";

const PATH = "/guide/sept-erreurs-plan-capitalisation-retraite";
const TITRE = "Les 7 erreurs qui ruinent un plan de capitalisation retraite";
const DESCRIPTION =
  "Commencer trop tard, frais élevés, 100 % fonds euros, vendre après une baisse, concentration, fiscalité, absence de réserve : coût chiffré et parade.";

const E = V6_SEPT_ERREURS;
const V = V6_BIG5.versementMensuel;
const N = V6_BIG5.dureeAnnees;
const BRUT = V6_BIG5.rendementBrutIllustratif;
const maj = V6_BIG5.maj;
const FRAIS = V6_BIG5.fraisAnnuelsGrille;
const fraisBas = FRAIS[0];
const fraisHaut = FRAIS[FRAIS.length - 1];

// 1. Commencer trop tard
const retard = E.retardAnnees;
const capTot = capitalConstitue(V, BRUT, N + retard);
const capTard = capitalConstitue(V, BRUT, N);
const versTard = versementPourCapital(capTot, BRUT, N);
const versTot = totalVerse(V, N + retard);

// 2. Frais élevés
const capFraisBas = capitalConstitue(V, tauxNetFrais(BRUT, fraisBas), N);
const capFraisHaut = capitalConstitue(V, tauxNetFrais(BRUT, fraisHaut), N);
const coutHaut = coutDesFrais(V, BRUT, fraisHaut, N);

// 3. 100 % fonds euros
const fe = RENDEMENTS.fondsEuros.moyen;
const rDiversifie = tauxNetFrais(SIMU_DEFAUTS.rendementAnnuel, SIMU_DEFAUTS.fraisAnnuels);
const capFE = capitalConstitue(V, fe, N);
const capDiv = capitalConstitue(V, rDiversifie, N);
const infl = V6_BIG5.inflationIllustrative;

// 4. Vendre après une baisse
const seq = E.sequenceBaisseReprise;
const resteInvesti = valeurApresSequence(E.capitalVendeur, seq);
const vendeur = valeurApresSequence(E.capitalVendeur * (1 + seq[0] / 100), Array(seq.length - 1).fill(E.rendementLiquiditesVendeur));
const ecartVente = resteInvesti - vendeur;

// 5. Concentration
const C = E.concentration;
const perteConcentree = (C.capital * C.partLignePct / 100) * (C.baisseLignePct / 100);
const perteDiversifiee = perteConcentree / C.nbLignesDiversifie;

// 6. Fiscalité
const gains = E.fiscaliteGainsRetrait;
const psAv = (gains * FISCALITE.prelevementsSociaux.assuranceVie) / 100;
const avant8 = (gains * (FISCALITE.pfuIR + FISCALITE.prelevementsSociaux.assuranceVie)) / 100;
const apres8 = (Math.max(gains - FISCALITE.avAbattementAnnuelSeul, 0) * FISCALITE.avTauxReduitApres8Ans) / 100 + psAv;

// 7. Réserve
const R = E.reserve;
const ventePourBesoin = R.besoinImprevu / (1 - R.baisseMarchePct / 100);
const surcoutReserve = ventePourBesoin - R.besoinImprevu;

export const FAQ = [
  {
    q: "Quelles sont les erreurs les plus coûteuses dans un plan de capitalisation retraite ?",
    a: `Dans nos illustrations, les plus coûteuses sont commencer ${E.retardAnnees} ans plus tard (de l'ordre de ${euros(capTot - capTard)} de capital en moins à ${euros(V)} par mois), accepter des frais élevés (${euros(capFraisBas - capFraisHaut)} d'écart entre ${pct(fraisBas)} et ${pct(fraisHaut)} sur ${N} ans) et vendre après une baisse de marché. Hypothèses d'école, non des prévisions.`,
  },
  {
    q: "Combien coûte, en effort mensuel, le fait de commencer tard ?",
    a: `Nettement plus. Pour atteindre le capital qu'un plan de ${N + retard} ans aurait constitué à ${euros(V)} par mois, il faudrait verser environ ${euros(versTard)} par mois pendant ${N} ans dans nos hypothèses, soit ${fmt(versTard / V)} fois plus. Commencer tard reste préférable à ne pas commencer.`,
  },
  {
    q: "Peut-on tout placer sur un fonds en euros pour la retraite ?",
    a: `C'est possible et sécurisant pour le capital, mais le rendement net peut laisser peu de marge face à l'inflation. À ${euros(V)} par mois pendant ${N} ans, ${pct(fe)} par an laissent ${euros(capFE)} contre ${euros(capDiv)} à ${pct(rDiversifie)} net : écart d'hypothèses, sans garantie, la part risquée pouvant aussi perdre du capital.`,
  },
  {
    q: "Faut-il vendre quand les marchés baissent ?",
    a: `Vendre après une baisse transforme une perte provisoire en perte définitive et fait manquer la reprise éventuelle. Dans notre séquence d'école (une baisse de ${Math.abs(seq[0])} % puis trois années à ${pct(seq[1])}), rester investi laisse ${euros(resteInvesti)} contre ${euros(vendeur)} en vendant. La décision dépend de votre horizon et de votre tolérance au risque.`,
  },
  {
    q: "Pourquoi la concentration est-elle une erreur ?",
    a: `Parce qu'un seul incident pèse lourd. Avec ${pct(C.partLignePct)} d'un capital de ${euros(C.capital)} sur une seule ligne qui perd ${pct(C.baisseLignePct)}, la perte est de ${euros(perteConcentree)} ; répartie sur ${C.nbLignesDiversifie} lignes à poids égal, la même baisse sur une ligne coûte ${euros(perteDiversifiee)}. La diversification ne supprime pas le risque.`,
  },
  {
    q: "Quelle est l'erreur fiscale la plus fréquente à la sortie ?",
    a: `Retirer sans tenir compte de l'ancienneté des contrats et de l'ordre des enveloppes. Pour ${euros(gains)} de gains d'assurance-vie, l'impôt est d'environ ${euros(avant8)} avant ${AV_RACHAT.dureeTauxReduitAnnees} ans et ${euros(apres8)} après, dans nos hypothèses de personne seule. Chaque situation appelle une analyse cas par cas.`,
  },
  {
    q: "Une réserve de précaution est-elle nécessaire avant d'investir pour la retraite ?",
    a: `Elle limite le risque de devoir vendre au mauvais moment. Pour un besoin imprévu de ${euros(R.besoinImprevu)} pendant une baisse de ${R.baisseMarchePct} %, il faut vendre ${euros(ventePourBesoin)} de titres de départ : ${euros(surcoutReserve)} de plus que le besoin. Un repère usuel est de trois à six mois de dépenses, à adapter.`,
  },
];

export default function GuideSeptErreursCapitalisation() {
  return (
    <>
      <ArticleJsonLd path={PATH} titre={TITRE} description={DESCRIPTION} publie={V6_BIG5.publie} modifie={V6_BIG5.modifie} faq={FAQ} />
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide pratique · Erreurs à éviter</span>
          <h1>{TITRE}</h1>
          <p className="sub">
            Sept erreurs courantes, leur mécanisme, un coût chiffré quand il est calculable, la
            parade, un tableau récapitulatif et une check-list d'auto-audit. Hypothèses
            affichées, aucune promesse de rendement.
          </p>
          <DatesPage publie={V6_BIG5.publie} modifie={V6_BIG5.modifie} />
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <EnBref>
            sept erreurs dégradent le plus un plan de capitalisation : commencer tard, subir des
            frais élevés, tout placer en fonds en euros, vendre après une baisse, se concentrer,
            ignorer la fiscalité de sortie, négliger réserve et clause bénéficiaire. Commencer {retard} ans plus tard coûte de l'ordre de{" "}
            {euros(capTot - capTard)} de capital à {euros(V)} par mois.
          </EnBref>

          <p>
            Cas composite, sans lien avec une personne réelle : une cadre de 49 ans a ouvert un
            PER, une assurance-vie et un PEA au fil des conseils reçus. Dix ans plus tard, elle
            se demande pourquoi le total ne ressemble pas à ses attentes. Les causes sont
            rarement exotiques : ce sont toujours les mêmes erreurs. Cette liste complète le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>{" "}
            et la page <a href="/retraite-par-capitalisation">retraite par capitalisation</a>.
            Les calculs reposent sur {euros(V)} par mois et un rendement brut d'école de{" "}
            {pct(BRUT)} : ce sont des sensibilités, pas des prévisions.
          </p>

          <Sommaire
            items={[
              ["retard", "Erreur 1 : commencer trop tard"],
              ["frais", "Erreur 2 : accepter des frais élevés"],
              ["fonds-euros", "Erreur 3 : tout placer en fonds en euros"],
              ["vente", "Erreur 4 : vendre après une baisse"],
              ["concentration", "Erreur 5 : se concentrer"],
              ["fiscalite", "Erreur 6 : ignorer la fiscalité et l'ordre de sortie"],
              ["reserve", "Erreur 7 : pas de réserve, pas de clause bénéficiaire à jour"],
              ["recap", "Quelles sont les 7 erreurs, en un coup d'œil ?"],
              ["audit", "Comment auditer son propre plan ?"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Que retenir de notre analyse ?"],
            ]}
          />

          <h2 id="retard">Erreur 1 : commencer {retard} ans trop tard, quel coût ?</h2>
          <Reponse>
            Commencer {retard} ans plus tard réduit le capital de {euros(capTot)} à {euros(capTard)}{" "}
            à {euros(V)} par mois et {pct(BRUT)} brut, soit {euros(capTot - capTard)} de moins, alors
            que les versements ne diminuent que de {euros(versTot - totalVerse(V, N))}. Le temps
            travaille plus que le versement.
          </Reponse>
          <p>
            Mécanisme : les premiers versements restent investis le plus longtemps et produisent
            des intérêts sur intérêts. Les {retard} premières années pèsent donc plus que leur
            part dans les sommes versées. Pour rattraper, il faudrait verser environ{" "}
            {euros(versTard)} par mois pendant {N} ans, soit {fmt(versTard / V)} fois le versement de base.
            Comment l'éviter : commencer avec un petit montant plutôt que d'attendre le « bon »
            moment, puis l'augmenter. Le montant à viser dépend de l'âge : voir{" "}
            <a href="/guide/combien-epargner-par-mois-pour-la-retraite-selon-age">combien épargner par mois selon l'âge</a>{" "}
            et <a href="/guide/combien-faut-il-epargner-pour-la-retraite">combien faut-il épargner pour la retraite</a>.
          </p>

          <h2 id="frais">Erreur 2 : accepter des frais élevés, combien ça coûte ?</h2>
          <Reponse>
            Des frais annuels de {pct(fraisHaut)} au lieu de {pct(fraisBas)} laissent {euros(capFraisHaut)}{" "}
            au lieu de {euros(capFraisBas)} après {N} ans, soit {euros(capFraisBas - capFraisHaut)} de
            moins à rendement brut identique. Les frais cumulés s'élèvent à {euros(coutHaut)} par rapport à un plan sans frais.
          </Reponse>
          <p>
            Mécanisme : les frais sont prélevés chaque année sur l'encours et amputent le capital
            qui produirait les intérêts suivants. Comment l'éviter : additionner frais de contrat
            et frais de supports, demander le détail par écrit, comparer. Détails dans{" "}
            <a href="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite">frais de gestion : leur effet sur 20 ans</a>{" "}
            et <a href="/guide/combien-coute-une-retraite-par-capitalisation">combien coûte une retraite par capitalisation</a>.
          </p>

          <h2 id="fonds-euros">Erreur 3 : tout placer en fonds en euros, est-ce risqué ?</h2>
          <Reponse>
            Un plan 100 % fonds en euros protège le capital nominal mais expose à l'inflation et à
            un rendement faible. À {euros(V)} par mois pendant {N} ans, {pct(fe)} par an donnent{" "}
            {euros(capFE)} dans nos hypothèses, contre {euros(capDiv)} à {pct(rDiversifie)} net pour un
            portefeuille diversifié, qui peut en revanche perdre du capital.
          </Reponse>
          <p>
            Mécanisme : le rendement moyen des fonds en euros (de l'ordre de {pct(fe)} selon nos
            hypothèses) est proche de l'inflation supposée ({pct(infl)}) : le pouvoir d'achat
            progresse peu. Il ne s'agit pas de déconseiller le fonds en euros, utile pour la
            réserve, la part sécurisée et l'approche du départ, mais de ne pas en faire l'unique
            poche d'un plan de vingt ans. L'erreur symétrique, tout en supports risqués à
            l'approche de la retraite, est tout aussi coûteuse : l'allocation dépend de
            l'horizon et de la tolérance au risque. Voir{" "}
            <a href="/guide/pourquoi-votre-assurance-vie-rapporte-peu">pourquoi votre assurance-vie rapporte peu</a>{" "}
            et <a href="/guide/risques-assurance-vie">risques de l'assurance-vie</a>.
          </p>

          <h2 id="vente">Erreur 4 : vendre après une baisse, que perd-on ?</h2>
          <Reponse>
            Dans une séquence d'école (une baisse de {Math.abs(seq[0])} % puis trois années à{" "}
            {pct(seq[1])}), un capital de {euros(E.capitalVendeur)} reste à {euros(resteInvesti)} pour qui
            conserve ses positions, contre {euros(vendeur)} pour qui vend après la baisse et place à{" "}
            {pct(E.rendementLiquiditesVendeur)} : {euros(ecartVente)} d'écart.
          </Reponse>
          <p>
            Mécanisme : vendre après la baisse fige la perte et fait manquer la reprise, dont la
            date est imprévisible. Cette séquence est une hypothèse d'école, pas un historique :
            une reprise n'est jamais garantie, et l'inverse (une baisse prolongée) est possible.
            C'est pourquoi l'allocation doit être choisie avant la baisse, avec un niveau de
            risque que l'on est capable de supporter. Comment l'éviter : écrire sa règle (horizon,
            rééquilibrage annuel) à l'avance, et ne pas regarder son contrat chaque semaine.
          </p>

          <h2 id="concentration">Erreur 5 : se concentrer sur une ligne ou un actif, quel risque ?</h2>
          <Reponse>
            Avec {pct(C.partLignePct)} d'un capital de {euros(C.capital)} sur une seule ligne qui
            perd {pct(C.baisseLignePct)}, la perte est de {euros(perteConcentree)}. Avec{" "}
            {C.nbLignesDiversifie} lignes de poids égal, la même baisse sur une ligne coûte{" "}
            {euros(perteDiversifiee)}. La diversification réduit le risque propre à une ligne, pas
            celui du marché.
          </Reponse>
          <p>
            Mécanisme : concentrer sur un titre, un secteur, un pays, un seul bien immobilier ou un
            seul gestionnaire expose à un événement unique. Comment l'éviter : plafonner le poids
            de chaque ligne, répartir entre enveloppes et classes d'actifs, vérifier les
            expositions cachées (plusieurs fonds qui détiennent les mêmes titres). Voir aussi{" "}
            <a href="/guide/etf-ou-fonds-actifs">ETF ou fonds actifs</a> et, pour la pierre,{" "}
            <a href="/guide/cinq-erreurs-investissement-locatif-retraite">cinq erreurs de l'investissement locatif pour la retraite</a>.
          </p>

          <h2 id="fiscalite">Erreur 6 : ignorer la fiscalité et l'ordre de sortie, quel coût ?</h2>
          <Reponse>
            Pour {euros(gains)} de gains d'assurance-vie retirés, l'impôt est d'environ{" "}
            {euros(avant8)} avant {AV_RACHAT.dureeTauxReduitAnnees} ans et {euros(apres8)} après, dans nos
            hypothèses de personne seule : {euros(avant8 - apres8)} d'écart pour avoir simplement mal choisi la date du rachat.
          </Reponse>
          <p>
            Hypothèses : avant {AV_RACHAT.dureeTauxReduitAnnees} ans, prélèvement forfaitaire de{" "}
            {pct(FISCALITE.pfuIR)} plus prélèvements sociaux de {pct(FISCALITE.prelevementsSociaux.assuranceVie)} ;
            après, taux de {pct(FISCALITE.avTauxReduitApres8Ans)} sur les gains au-delà de l'abattement
            annuel de {euros(FISCALITE.avAbattementAnnuelSeul)} (taux réduit applicable aux primes versées jusqu'à 150 000 €, 12,8 % au-delà), plus prélèvements sociaux.
            Mécanisme : chaque enveloppe a sa propre règle, et l'ordre dans
            lequel on retire change le total d'impôt. Au-delà du retrait, la tranche marginale
            d'imposition à la sortie du PER est aussi à anticiper. Comment l'éviter : planifier
            les retraits plusieurs années à l'avance. Voir{" "}
            <a href="/guide/ordre-de-decaissement-retraite">ordre de décaissement à la retraite</a> et{" "}
            <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge et la TMI</a>.
          </p>

          <h2 id="reserve">Erreur 7 : pas de réserve, pas de clause bénéficiaire à jour, quels risques ?</h2>
          <Reponse>
            Sans réserve, un besoin imprévu de {euros(R.besoinImprevu)} pendant une baisse de{" "}
            {R.baisseMarchePct} % oblige à vendre {euros(ventePourBesoin)} de titres de départ, soit{" "}
            {euros(surcoutReserve)} de plus que le besoin. Une clause bénéficiaire obsolète peut en
            outre attribuer le capital à une personne que vous n'aviez plus en tête.
          </Reponse>
          <p>
            Mécanisme (réserve) : si l'épargne retraite sert à financer les imprévus, on vend
            quand il faut, pas quand on veut. Comment l'éviter : constituer d'abord une épargne de
            précaution, repère usuel de trois à six mois de dépenses, à adapter. Mécanisme
            (clause) : le capital d'une assurance-vie est transmis selon la clause désignée, et
            non selon le testament ; un divorce, une naissance ou un décès peuvent la rendre
            inadaptée. Les abattements de transmission de l'assurance-vie (de l'ordre de{" "}
            {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par bénéficiaire pour les versements
            avant 70 ans) ne servent que si la clause est exacte et à jour. Relisez-la à
            chaque événement de vie.
          </p>

          <h2 id="recap">Quelles sont les 7 erreurs, en un coup d'œil ?</h2>
          <Tableau
            legende={`Synthèse chiffrée (illustrations ${maj}, hypothèses affichées)`}
            colonnes={["Erreur", "Mécanisme", "Coût illustré", "Parade"]}
            lignes={[
              [`1. Commencer ${retard} ans trop tard`, "moins d'années d'intérêts composés", `${euros(capTot - capTard)} de capital en moins`, "commencer petit, augmenter ensuite"],
              ["2. Frais élevés", "prélèvement annuel sur l'encours", `${euros(capFraisBas - capFraisHaut)} entre ${pct(fraisBas)} et ${pct(fraisHaut)}`, "additionner et comparer les frais"],
              ["3. 100 % fonds en euros", "rendement proche de l'inflation", `${euros(capDiv - capFE)} d'écart d'hypothèses`, "allocation selon l'horizon"],
              ["4. Vendre après une baisse", "perte figée, reprise manquée", `${euros(ecartVente)} dans la séquence d'école`, "règle écrite à l'avance"],
              ["5. Concentration", "un événement unique pèse lourd", `${euros(perteConcentree)} contre ${euros(perteDiversifiee)}`, "plafonner chaque ligne"],
              ["6. Fiscalité ignorée", "date et ordre de sortie", `${euros(avant8 - apres8)} sur ${euros(gains)} de gains`, "planifier les retraits"],
              ["7. Pas de réserve ni de clause", "vente forcée, mauvais bénéficiaire", `${euros(surcoutReserve)} de titres vendus en plus`, "réserve, clause relue"],
            ]}
          />
          <Tableau
            legende="Part de chaque erreur dans la liste : ce qui est calculable et ce qui ne l'est pas"
            colonnes={["Erreur", "Calculable ?", "Pourquoi"]}
            lignes={[
              ["Commencer tard, frais", "oui", "dépend seulement des hypothèses affichées"],
              ["Fonds en euros, vente après baisse", "en partie", "dépend du rendement futur et de la séquence réelle, inconnus"],
              ["Concentration, réserve", "en partie", "dépend de l'événement qui survient"],
              ["Fiscalité, clause", "selon votre situation", "dépend de la législation et de votre profil à la sortie"],
            ]}
          />
          <ARetenir
            points={[
              "Les erreurs 1 et 2 se mesurent à l'avance ; les erreurs 4, 5 et 7 se préparent par des règles écrites.",
              "Aucune erreur ne se corrige par une promesse de rendement plus élevé.",
              "Un calcul d'école n'est pas une prévision : testez toujours plusieurs hypothèses.",
            ]}
          />

          <h2 id="audit">Comment auditer son propre plan ?</h2>
          <Definition terme="Auto-audit">
            revue annuelle de son plan de capitalisation à partir de questions fermées, qui permet
            de repérer une erreur avant qu'elle ne coûte.
          </Definition>
          <ol>
            <li>Ai-je commencé à épargner, même petit, ou est-ce que j'attends encore ?</li>
            <li>Connais-je le total annuel de mes frais (contrat plus supports) ?</li>
            <li>Ma part sécurisée est-elle adaptée à mon horizon, ni nulle ni totale ?</li>
            <li>Ai-je une règle écrite pour une baisse de marché ?</li>
            <li>Aucune ligne, aucun actif ne dépasse le poids que je me suis fixé ?</li>
            <li>Ai-je simulé l'impôt de sortie, et l'ordre des retraits ?</li>
            <li>Ma réserve couvre-t-elle au moins trois mois de dépenses ?</li>
            <li>Ma clause bénéficiaire a-t-elle été relue depuis mon dernier changement de situation ?</li>
          </ol>
          <p>
            Pour tester vos hypothèses, utilisez notre <a href="/simulateur-retraite">simulateur retraite</a>.
            Selon votre statut, les enveloppes et plafonds diffèrent : voir les espaces{" "}
            <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>

          <PourQui
            titrePour="Faire cet audit maintenant si"
            titrePasPour="Pas urgent si"
            pour={[
              "vous n'avez jamais relu vos frais ni votre clause bénéficiaire",
              "vous approchez de la retraite et n'avez pas simulé la fiscalité de sortie",
              "vous avez réagi à une baisse de marché par une vente",
              "vous détenez peu de lignes ou une seule enveloppe",
            ]}
            pasPour={[
              "vous avez fait cet audit récemment et rien n'a changé",
              "votre plan vient d'être ouvert et vos frais sont connus",
              "vous êtes accompagné et suivez un rapport annuel détaillé",
              "vos montants sont faibles et l'horizon très court",
            ]}
          />

          <h3>Ce que nous ne savons pas</h3>
          <ul>
            <li>Le rendement futur de chaque support, donc le coût réel d'une vente ou d'une absence de risque.</li>
            <li>La législation fiscale à la date de vos retraits.</li>
            <li>Votre tolérance au risque réelle lors d'une vraie baisse, que seule l'expérience révèle.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Que retenir de notre analyse ?</h2>
          <p>
            Les sept erreurs ont un point commun : elles sont invisibles année après année et
            visibles seulement au bilan. Dans nos illustrations, les deux plus coûteuses
            sont commencer trop tard ({euros(capTot - capTard)}) et laisser des frais élevés
            ({euros(capFraisBas - capFraisHaut)}). Les autres se préparent par des règles écrites : allocation,
            rééquilibrage, réserve, clause à jour, plan de sortie. Chiffres d'école, jamais
            des prévisions ; chaque situation appelle une analyse cas par cas, par exemple
            lors d'un <a href="/bilan-retraite">bilan retraite</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/combien-coute-une-retraite-par-capitalisation", "Combien coûte une retraite par capitalisation"],
              ["/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite", "Frais de gestion : effet sur 20 ans"],
              ["/guide/ordre-de-decaissement-retraite", "Ordre de décaissement à la retraite"],
              ["/guide/combien-epargner-par-mois-pour-la-retraite-selon-age", "Combien épargner par mois selon l'âge"],
              ["/guide/cinq-erreurs-investissement-locatif-retraite", "Cinq erreurs de l'investissement locatif"],
            ]}
          />

          <Sources sources={pickSources("spAvRachat", "spAvFonctionnement", "spPea", "spPerCotisations", "spPrelevementsSociaux", "impotsRevenusMobiliers", "amfEpargnants", "inseeInflation")} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle se
              limite à une piste de réflexion à examiner cas par cas. Les règles, plafonds et
              taux cités sont ceux en vigueur en {maj} et peuvent évoluer. Les exemples sont des
              composites pédagogiques, sans lien avec un cas réel, calculés sur des hypothèses
              affichées ; aucun rendement n'est promis. Tout investissement comporte un risque de
              perte en capital ; les performances passées ne préjugent pas des performances futures.
              Ce site est édité par EXP Capital, cabinet de conseil en gestion de patrimoine (CIF) :
              un accompagnement peut être rémunéré (honoraires et/ou commissions selon la mission,
              communiqués avant tout engagement), ce qui constitue un conflit d'intérêts potentiel
              que nous signalons.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Pour auditer votre plan et chiffrer ces erreurs sur votre situation, un bilan retraite est possible, sans engagement." />
    </>
  );
}
