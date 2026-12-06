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
  GARANTIES,
  V4_EPARGNE_SALARIALE,
  V6_BIG5,
  V6_COLLECTIF,
  euros,
  pct,
} from "../components/hypotheses.js";
import { capitalConstitue, fmt, tauxNetFrais, totalVerse } from "../lib/big5-calculs.js";
import { pickSources } from "../lib/big5-sources.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const C = V6_COLLECTIF;
const R = C.rafp;
const O = C.ocde;
const PATH = "/guide/capitalisation-individuelle-collective-fonds-de-pension";
const TITRE = "Capitalisation individuelle, collective ou fonds de pension : les différences";
const DESCRIPTION =
  "PER individuel, PER d'entreprise, épargne salariale, RAFP, fonds de pension : gouvernance, frais, abondement, portabilité et risques comparés, avec exemples chiffrés.";

// Exemple d'abondement (versement du salarié : même effort net pour le salarié dans les deux cas)
const nIndiv = tauxNetFrais(C.tauxBrutPct, C.fraisIndividuelPct);
const nCollBas = tauxNetFrais(C.tauxBrutPct, C.fraisCollectifBasPct);
const nCollHaut = tauxNetFrais(C.tauxBrutPct, C.fraisCollectifHautPct);
const v = C.versementSalarieMensuel;
const vAb = v * (1 + C.abondementTauxPct / 100);
const duree = C.dureeAnnees;
const capIndiv = capitalConstitue(v, nIndiv, duree);
const capCollBas = capitalConstitue(vAb, nCollBas, duree);
const capCollHaut = capitalConstitue(vAb, nCollHaut, duree);
const capIndivFraisHauts = capitalConstitue(v, nCollHaut, duree);
const verseSalarie = totalVerse(v, duree);
const verseTotal = totalVerse(vAb, duree);
const abAnnuel = v * 12 * (C.abondementTauxPct / 100);

// Grille d'abondement
const gv = C.grilleVersementMensuel;
const gd = C.grilleDureeAnnees;
const grille = C.grilleTauxAbondementPct.map((t) => {
  const mensuel = gv * (1 + t / 100);
  const abAn = gv * 12 * (t / 100);
  return {
    t,
    abAn,
    conforme: abAn <= C.abondementPlafondAnnuel && t / 100 <= C.abondementMultipleMax,
    capital: capitalConstitue(mensuel, nIndiv, gd),
  };
});
const capGrille0 = grille[0].capital;

// RAFP : exemple de calcul avec les paramètres 2025
const traitement = R.traitementIndiciaireExemple;
const primes = (traitement * R.partPrimesExemplePct) / 100;
const assiette = Math.min(primes, (traitement * R.plafondAssietteSurTraitementPct) / 100);
const cotisationAn = (assiette * R.tauxCotisationPct) / 100;
const points = cotisationAn / R.valeurAcquisitionPoint2025;
const renteAn = points * R.valeurServicePoint2025;
const renteCarriere = renteAn * R.anneesExemple;
const parts = R.tauxCotisationPct / 2;

const seuilRente = V4_EPARGNE_SALARIALE.seuilRenteConvertibleMensuel;
const fgap = GARANTIES.fgapPlafondParAssureParAssureur;

export const FAQ = [
  {
    q: "Quelle est la différence entre capitalisation individuelle et collective ?",
    a: `En capitalisation individuelle, vous ouvrez le contrat, choisissez les supports et décidez de vos versements : c'est le cas du PER individuel, de l'assurance-vie et du PEA. En capitalisation collective, l'entreprise ou un régime fixe le cadre : plan, supports proposés, cotisations, parfois un abondement de l'employeur. Vous gagnez en aide, vous perdez en liberté de choix.`,
  },
  {
    q: "Un fonds de pension existe-t-il en France ?",
    a: `Oui, sous un autre nom. Le droit français connaît le fonds de retraite professionnelle supplémentaire (FRPS), entité de droit privé dont l'activité principale est de couvrir des engagements de retraite professionnelle supplémentaire, créée par l'ordonnance du 6 avril 2017 et agréée par l'ACPR. Le régime public RAFP fonctionne aussi par capitalisation. Le système de base reste la répartition.`,
  },
  {
    q: "Qu'est-ce que le RAFP et est-ce un fonds de pension ?",
    a: `Le RAFP est un régime obligatoire par points et par capitalisation, créé en 2005 pour les fonctionnaires. Selon son rapport 2025, il gère ${fmt(R.actifsMdEur)} milliards d'euros pour ${fmt(R.cotisantsMillions)} millions d'agents cotisants. Ses actifs sont placés comme ceux d'un fonds de pension, mais l'affiliation est obligatoire et les droits sont des points, pas un compte individuel librement géré.`,
  },
  {
    q: "L'abondement de l'employeur vaut-il vraiment le coup ?",
    a: `C'est souvent l'avantage le plus fort d'un plan d'entreprise : dans notre exemple, ${euros(v)} par mois et un abondement de ${pct(C.abondementTauxPct)} donnent environ ${euros(capCollBas)} après ${duree} ans, contre ${euros(capIndiv)} sans abondement (hypothèses d'école, avant fiscalité). Il reste soumis au règlement du plan, à des plafonds légaux et à la durée de présence dans l'entreprise.`,
  },
  {
    q: "Que devient mon PER d'entreprise si je quitte mon employeur ?",
    a: `Selon la fiche service-public.gouv.fr F34982, le transfert d'un PER d'entreprise collectif vers un autre PER est possible à tout moment après le départ de l'entreprise ; pour un PER obligatoire, le transfert intervient à la fin de l'obligation d'adhérer, dans un délai maximal de ${C.transfertObligatoireDelaiMois} mois. L'épargne reste la vôtre, mais les frais et le choix des supports peuvent changer.`,
  },
  {
    q: "Peut-on sortir en capital d'un plan collectif ?",
    a: `Selon l'origine des sommes. Pour un PER d'entreprise, les versements volontaires et l'épargne salariale peuvent en principe sortir en capital, en rente ou en combinaison, alors que les droits issus de versements obligatoires de l'employeur sont liquidés en rente viagère, avec conversion en capital possible si la rente mensuelle ne dépasse pas ${euros(seuilRente)}. Le règlement du plan prime : à lire.`,
  },
  {
    q: "Qui porte le risque : moi ou l'organisme ?",
    a: `En capitalisation à cotisations définies, c'est vous : la valeur du compte varie avec les marchés et les frais, et la perte en capital est possible sur les unités de compte. Dans un régime en points comme le RAFP, le risque est mutualisé et piloté par le conseil d'administration, qui fixe la valeur du point. Aucun de ces modèles ne garantit un niveau de retraite.`,
  },
];

const sommaire = [
  ["difference", "Quelle différence entre capitalisation individuelle et collective ?"],
  ["individuelle", "Que recouvre la capitalisation individuelle ?"],
  ["collective", "Que recouvre la capitalisation collective via l'entreprise ?"],
  ["fonds-pension", "Qu'est-ce qu'un fonds de pension, et en existe-t-il en France ?"],
  ["rafp", "Qu'est-ce que le RAFP, régime public par capitalisation ?"],
  ["tableau", "Comment se comparent gouvernance, frais, portabilité et risque ?"],
  ["abondement", "Combien vaut l'abondement, en exemples chiffrés ?"],
  ["ocde", "Que montre le panorama international ?"],
  ["choisir", "Comment articuler les trois ?"],
  ["erreurs", "Quelles erreurs fréquentes éviter ?"],
  ["faq", "Questions fréquentes"],
  ["synthese", "Que retenir de notre analyse ?"],
];

export default function GuideCapitalisationIndivCollective() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide comparatif · Retraite par capitalisation</span>
          <h1>{TITRE}</h1>
          <p className="sub">
            PER individuel, plan d'entreprise, RAFP, fonds de pension : qui décide, qui paie les
            frais, qui porte le risque, et ce que vaut un abondement, avec des exemples chiffrés et
            sans promesse de rendement.
          </p>
          <DatesPage publie={V6_BIG5.publie} modifie={V6_BIG5.modifie} />
        </div>
      </section>
      <ArticleJsonLd
        path={PATH}
        titre={TITRE}
        description={DESCRIPTION}
        publie={V6_BIG5.publie}
        modifie={V6_BIG5.modifie}
        faq={FAQ}
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            la capitalisation individuelle (PER individuel, assurance-vie, PEA) laisse le choix des
            supports à l'épargnant ; la capitalisation collective (PER d'entreprise, épargne
            salariale) s'exerce dans un cadre fixé par l'employeur, souvent avec un abondement ; un
            fonds de pension est l'organisme qui gère ces capitaux. Le risque de marché reste porté
            par l'épargnant, sauf dans les régimes en points.
          </EnBref>

          <p>
            « Mon entreprise me propose un plan retraite : est-ce mieux que mon propre PER ? » et «
            la France n'a-t-elle pas de fonds de pension ? » reviennent régulièrement. Les deux
            questions touchent à la même distinction : qui choisit, qui gère et qui supporte le
            risque. Cette page pose le vocabulaire, compare les trois modèles dans des tableaux et
            chiffre l'effet d'un abondement sur un cas composite, sans lien avec un cas réel. Elle
            complète notre{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>{" "}
            et la page <a href="/retraite-par-capitalisation">retraite par capitalisation</a>.
          </p>

          <Sommaire items={sommaire} />

          <h2 id="difference">Quelle différence entre capitalisation individuelle et collective ?</h2>
          <Reponse>
            En capitalisation individuelle, vous ouvrez le contrat, choisissez les supports et
            décidez des versements. En capitalisation collective, un cadre commun (plan d'entreprise
            ou régime) fixe les règles, souvent avec une participation de l'employeur. Dans les deux
            cas, le capital est placé sur les marchés : seule la gouvernance change.
          </Reponse>
          <Definition terme="Retraite par capitalisation">
            système dans lequel les cotisations sont placées, et où la retraite provient du capital
            constitué et de ses revenus, par opposition à la retraite par répartition, où les
            cotisations des actifs financent les pensions du moment.
          </Definition>
          <Definition terme="Fonds de pension">
            organisme qui collecte des cotisations, les investit et verse une retraite ; en France,
            le statut juridique le plus proche est le fonds de retraite professionnelle
            supplémentaire (FRPS).
          </Definition>

          <h2 id="individuelle">Que recouvre la capitalisation individuelle ?</h2>
          <Reponse>
            Le PER individuel, l'assurance-vie et le PEA : vous êtes seul titulaire, vous choisissez
            les supports et le montant des versements, sans aide de l'employeur. Le PER individuel est
            « entièrement alimenté par vos versements, sans aide de votre employeur », selon
            service-public.gouv.fr, et ses versements avant 70 ans sont déductibles par principe.
          </Reponse>
          <p>
            Avantage : liberté de choix et indépendance vis-à-vis de l'employeur. Inconvénient :
            c'est à vous de choisir, de surveiller les frais et de tenir dans la durée. Le transfert
            d'un PER individuel est gratuit après {C.transfertIndividuelGratuitApresAns} ans de
            détention ; avant, les frais sont plafonnés à {pct(C.transfertIndividuelFraisMaxPct)} de
            l'épargne accumulée (fiche F34982). Pour les duels entre enveloppes individuelles, voir{" "}
            <a href="/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision">la matrice de décision</a>{" "}
            et <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>.
          </p>

          <h2 id="collective">Que recouvre la capitalisation collective via l'entreprise ?</h2>
          <Reponse>
            Le PER d'entreprise collectif, le PER d'entreprise obligatoire, et plus largement
            l'épargne salariale (participation, intéressement, abondement). Le plan est mis en place
            par l'entreprise, les supports sont ceux de son règlement, et l'employeur peut abonder.
            Ouvert à tous les salariés, il peut exiger une ancienneté de {C.ancienneteMaxMois} mois
            au plus.
          </Reponse>
          <p>
            Selon la fiche service-public.gouv.fr F34982 (consultée en décembre 2026), le droit
            distingue trois PER : individuel, d'entreprise collectif et d'entreprise obligatoire. Le
            PER d'entreprise obligatoire concerne tous les salariés ou certaines catégories définies
            objectivement, avec une adhésion obligatoire, et la fiche indique qu'il « succède aux
            contrats article 83 », anciens contrats collectifs obligatoires. Ce que nous ne détaillons
            pas : les règlements de plans (très variables) et les anciens contrats, à lire
            document par document. Le versant « sortie à la retraite » est traité dans{" "}
            <a href="/guide/debloquer-pee-perco-depart-retraite">débloquer son PEE et son PERCO au départ en retraite</a>.
          </p>

          <h2 id="fonds-pension">Qu'est-ce qu'un fonds de pension, et en existe-t-il en France ?</h2>
          <Reponse>
            Un fonds de pension est l'organisme qui gère un capital de retraite pour le compte
            d'affiliés. La France n'a pas de fonds de pension au sens anglo-saxon généralisé, mais
            elle connaît le fonds de retraite professionnelle supplémentaire (FRPS), créé en 2017 :
            une entité de droit privé dont l'activité principale est de couvrir des engagements de
            retraite professionnelle supplémentaire.
          </Reponse>
          <p>
            Le FRPS résulte de l'ordonnance n° 2017-484 du 6 avril 2017 ; son activité suppose un
            agrément de l'ACPR, et le Code des assurances (titre VIII, articles L381-1 et suivants)
            lui impose une marge de solvabilité. Ces références sont à vérifier sur Légifrance, que
            nous ne pouvons pas tester automatiquement. Pour l'épargnant, l'important est que
            l'organisme gestionnaire (assureur, gestionnaire d'actifs, FRPS) ne change pas la
            logique : à cotisations définies, le risque de marché reste le vôtre.
          </p>

          <h2 id="rafp">Qu'est-ce que le RAFP, régime public par capitalisation ?</h2>
          <Reponse>
            Le RAFP, retraite additionnelle de la fonction publique, est un régime obligatoire par
            points et par capitalisation créé en 2005 : {fmt(R.cotisantsMillions)} millions d'agents
            cotisent, et il gère {fmt(R.actifsMdEur)} milliards d'euros d'actifs fin 2025 (rapport
            annuel 2025 de l'ERAFP). Il complète la pension principale sur une partie des primes.
          </Reponse>
          <p>
            Paramètres lus dans le rapport annuel 2025 : les primes et rémunérations accessoires sont
            cotisées jusqu'à {R.plafondAssietteSurTraitementPct} % du traitement indiciaire brut, au
            taux global de {R.tauxCotisationPct} % (réparti à parts égales : {parts} % employeur,{" "}
            {parts} % agent). En 2025, {fmt(R.valeurAcquisitionPoint2025 * 100, 2)} € de cotisations
            achètent 100 points, et 100 points ajoutent {fmt(R.valeurServicePoint2025 * 100, 2)} €
            de rente annuelle. Le conseil d'administration, de {R.membresConseil} membres, fixe ces
            valeurs. Le taux de rendement interne annualisé depuis la création est de{" "}
            {pct(R.tauxRendementInterne)}, mais ce chiffre passé n'est pas une promesse.
          </p>
          <h3>Exemple composite : ce que représente un an de cotisation</h3>
          <p>
            Un agent au traitement indiciaire brut de {euros(traitement)} par an, avec{" "}
            {pct(R.partPrimesExemplePct)} de primes ({euros(primes)}). L'assiette est plafonnée à{" "}
            {pct(R.plafondAssietteSurTraitementPct)} du traitement, soit {euros(assiette)} ;
            cotisation totale {euros(cotisationAn)} par an, soit environ {fmt(points, 0)} points et
            une rente annuelle d'environ {fmt(renteAn, 0)} € pour une année cotisée. Sur{" "}
            {R.anneesExemple} ans aux mêmes paramètres : environ {euros(renteCarriere)} par an,
            soit environ {euros(renteCarriere / 12)} par mois. Hypothèse d'école : les paramètres
            évoluent chaque année, et la rente moyenne liquidée en 2025 est de {euros(R.renteMoyenneLiquidee2025)} par an
            parce que le régime monte en charge. Pour la situation complète des fonctionnaires, voir{" "}
            <a href="/guide/retraite-fonctionnaires-completer">compléter sa retraite de fonctionnaire</a>.
          </p>

          <h2 id="tableau">Comment se comparent gouvernance, frais, portabilité et risque ?</h2>
          <Reponse>
            Les trois modèles se distinguent par la gouvernance et l'aide de l'employeur, pas par la
            nature des marchés. Le tableau compare huit points : qui décide du placement, les frais,
            l'abondement, la portabilité, la sortie, la protection en cas de défaillance et le
            risque porté.
          </Reponse>
          <Tableau
            legende="Comparatif de trois modèles (décembre 2026). Règles de service-public.gouv.fr F34982, ERAFP 2025 ; frais : ordres de grandeur."
            colonnes={["Critère", "Individuelle (PER individuel, assurance-vie, PEA)", "Collective d'entreprise (PER d'entreprise, épargne salariale)", "Régime en points (RAFP)"]}
            lignes={[
              ["Qui décide du placement", "Vous, parmi les supports du contrat", "L'entreprise fixe le plan et les supports ; vous choisissez parmi eux", `Le conseil d'administration (${R.membresConseil} membres) fixe la politique de placement ; l'agent n'arbitre pas`],
              ["Gouvernance", "Contrat entre vous et l'assureur ou l'établissement", "Règlement de plan négocié ou décidé par l'employeur ; gestionnaire choisi par l'entreprise", "Établissement (ERAFP) dirigé par un conseil d'administration d'inspiration paritaire"],
              ["Frais", "Choisis par vous : contrat en ligne ou bancaire, supports", `Selon le plan ; fonds d'épargne salariale souvent plus chers, de l'ordre de ${pct(C.fraisCollectifHautPct)} par an (hypothèse haute)`, "Frais de gestion intégrés au régime, non choisis par l'agent"],
              ["Abondement employeur", "Aucun", `Possible : plafonné à ${C.abondementMultipleMax} fois votre versement et à ${euros(C.abondementPlafondAnnuel)} par an (plafond de 16 % du PASS, valeur 2026)`, `Cotisation employeur de ${parts} % de l'assiette`],
              ["Portabilité", `Transfert vers un autre PER, gratuit après ${C.transfertIndividuelGratuitApresAns} ans`, `Après départ de l'entreprise : à tout moment ; en poste : une fois tous les ${C.transfertEnPosteTousLesAns} ans`, "Droits acquis en points, attachés à l'affiliation (pas de choix de gestionnaire)"],
              ["Sortie", "Capital, rente ou les deux (PER) ; retrait à tout moment (assurance-vie)", "Capital, rente ou mixte ; rente obligatoire pour les versements obligatoires", `Rente ; capital en dessous de ${fmt(R.seuilPointsCapital, 0)} points environ (rapport 2025)`],
              ["Protection en cas de défaillance", `Contrats d'assurance : garantie de ${euros(fgap)} par assuré et par assureur (FGAP)`, "Selon le gestionnaire (assureur, société de gestion) : à lire dans le règlement", "Régime obligatoire ; un taux de couverture économique est publié chaque année dans le rapport de l'ERAFP"],
              ["Risque porté", "L'épargnant (marchés, frais, longévité)", "L'épargnant sur les supports, avec un abondement en plus", "Mutualisé dans le régime ; la valeur du point est révisable"],
            ]}
          />
          <p>
            Ce tableau décrit des catégories, pas des produits. Le seuil de points du RAFP
            pour une sortie en capital se lit dans le rapport annuel ; nous ne l'interprétons pas davantage.
          </p>

          <h2 id="abondement">Combien vaut l'abondement, en exemples chiffrés ?</h2>
          <Reponse>
            Pour {euros(v)} versés chaque mois pendant {duree} ans, un abondement de{" "}
            {pct(C.abondementTauxPct)} fait passer le capital estimé de {euros(capIndiv)} à{" "}
            {euros(capCollBas)}, même si les frais du plan collectif sont plus élevés ({euros(capCollHaut)} à{" "}
            {pct(C.fraisCollectifHautPct)} de frais). L'abondement est un apport de l'employeur, pas un rendement.
          </Reponse>
          <p>
            Hypothèses : rendement brut {pct(C.tauxBrutPct)} ; frais de {pct(C.fraisIndividuelPct)}{" "}
            sur le PER individuel (net {pct(nIndiv)}), de {pct(C.fraisCollectifBasPct)} puis de{" "}
            {pct(C.fraisCollectifHautPct)} sur le plan collectif (net {pct(nCollBas)} puis{" "}
            {pct(nCollHaut)}) ; durée {duree} ans ; capitaux avant fiscalité et avant inflation. Vous
            versez {euros(verseSalarie)} au total ; avec abondement, {euros(verseTotal)} entrent dans
            le plan.
          </p>
          <Tableau
            legende="Même versement du salarié, avec ou sans abondement. Hypothèses d'école."
            colonnes={["Situation", "Versement mensuel (salarié + abondement)", "Net de frais", "Capital après " + duree + " ans"]}
            lignes={[
              ["PER individuel, sans abondement", euros(v), pct(nIndiv), euros(capIndiv)],
              [`PER d'entreprise, abondement ${pct(C.abondementTauxPct)}, frais bas`, euros(vAb), pct(nCollBas), euros(capCollBas)],
              [`PER d'entreprise, abondement ${pct(C.abondementTauxPct)}, frais élevés`, euros(vAb), pct(nCollHaut), euros(capCollHaut)],
              ["Sans abondement, frais élevés (comparaison)", euros(v), pct(nCollHaut), euros(capIndivFraisHauts)],
            ]}
          />
          <p>
            Lecture : l'abondement ({euros(abAnnuel)} par an dans l'exemple) pèse davantage que la
            différence de frais, tant qu'il existe. Mais des frais de {pct(C.fraisCollectifHautPct)}{" "}
            sur vingt ans ôtent environ {euros(capCollBas - capCollHaut)} au capital par rapport à
            des frais de {pct(C.fraisCollectifBasPct)} : c'est pourquoi on lit toujours le coût du
            plan (voir <a href="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite">l'effet des frais sur vingt ans</a>).
          </p>
          <h3>Sensibilité au taux d'abondement</h3>
          <Tableau
            legende={`${euros(gv)} versés par mois pendant ${gd} ans, net ${pct(nIndiv)}. L'abondement dépend du règlement du plan ; les plafonds légaux s'appliquent.`}
            colonnes={["Taux d'abondement", "Abondement par an", "Dans les plafonds légaux ?", "Capital estimé", "Écart avec l'absence d'abondement"]}
            lignes={grille.map((g) => [
              pct(g.t),
              euros(g.abAn),
              g.conforme ? "Oui" : "Non, à plafonner",
              euros(g.capital),
              euros(g.capital - capGrille0),
            ])}
          />
          <p>
            Ce tableau mesure une sensibilité, pas une attente : les taux de la grille sont des
            hypothèses (le taux réel figure dans le règlement du plan), et l'abondement peut cesser si vous quittez l'entreprise ou si le règlement change.
            Pour l'épargne salariale et ses déblocages, voir{" "}
            <a href="/guide/debloquer-pee-perco-depart-retraite">débloquer son PEE et son PERCO</a>.
            Pour les indépendants, qui n'ont pas de plan d'entreprise, voir{" "}
            <a href="/guide/retraite-independants-per-ou-madelin">PER ou contrat Madelin</a>.
          </p>

          <h2 id="ocde">Que montre le panorama international ?</h2>
          <Reponse>
            Selon l'OCDE (Pensions Outlook 2026), les actifs de retraite des pays de l'OCDE
            atteignaient environ {O.actifsBillionsUsd} billions de dollars fin 2025, soit {O.partPibPct} % du PIB
            en agrégé. Les écarts sont très grands : {O.pays100pct} pays dépassent 100 % du PIB, {O.pays20pct} sont sous 20 %.
          </Reponse>
          <p>
            Ce total comprend {fmt(O.reservesPublicRepartitionBillionsUsd)} billions de dollars de
            réserves de régimes publics par répartition. Autrement dit, « capitalisation » recouvre
            des réalités très différentes selon les pays : régimes professionnels obligatoires,
            plans personnels volontaires, fonds de réserve publics. Le même rapport relève que la
            France a cherché à augmenter la participation aux plans de retraite via la réforme de la
            loi Pacte, qui a simplifié l'offre autour de trois types de PER. Nous ne reprenons pas
            d'autres chiffres du rapport : la lecture détaillée et la comparaison avec la France sont
            à faire dans la source. Pour une comparaison par pays, voir notre{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet</a>.
          </p>

          <h2 id="choisir">Comment articuler capitalisation individuelle, collective et régimes en points ?</h2>
          <Reponse>
            Dans cet ordre de questions : existe-t-il un plan d'entreprise avec abondement ? Les
            frais du plan sont-ils raisonnables ? Reste-t-il de la place pour un PER ou une
            assurance-vie individuels ? L'abondement se saisit d'abord, puis on complète avec la
            liberté de l'individuel, sous réserve des plafonds de déduction communs.
          </Reponse>
          <ol>
            <li>Lister les plans existants : PEE, PER collectif, PER obligatoire, anciens contrats.</li>
            <li>Relever l'abondement, les frais et les supports de chaque plan.</li>
            <li>Mesurer le plafond de déduction restant avant d'ouvrir un PER individuel.</li>
            <li>Décider la part individuelle selon la TMI et la liquidité voulue.</li>
            <li>Revoir chaque année : départ de l'entreprise, changement de règlement, transferts.</li>
          </ol>

          <PourQui
            titrePour="Quand le plan collectif vaut le coup"
            titrePasPour="Quand le préférer moins"
            pour={[
              "Un abondement existe et vous pouvez en bénéficier pleinement.",
              "Les frais du plan restent proches de ceux d'un contrat individuel.",
              "Vous restez plusieurs années dans l'entreprise.",
            ]}
            pasPour={[
              "Les frais du plan sont élevés et l'abondement est faible ou nul.",
              "Vous prévoyez de quitter l'entreprise : vérifiez les conditions de transfert.",
              "Les supports sont très limités par rapport à vos besoins.",
            ]}
          />

          <ARetenir
            points={[
              "Individuelle ou collective : la différence tient à la gouvernance et à l'aide de l'employeur, pas aux marchés.",
              `L'abondement est l'avantage propre du collectif : ${euros(capCollBas)} contre ${euros(capIndiv)} dans notre exemple, avant fiscalité.`,
              "Un fonds de pension est un organisme gestionnaire ; en France le statut proche est le FRPS ; le RAFP est un régime public par capitalisation.",
              "En cotisations définies, le risque de marché reste à l'épargnant ; dans un régime en points, il est mutualisé mais la valeur du point est révisable.",
              "Aucun modèle ne garantit un niveau de retraite.",
            ]}
          />

          <h2 id="erreurs">Quelles erreurs fréquentes éviter ?</h2>
          <ul>
            <li>
              <strong>Croire que « collectif » veut dire « garanti ».</strong> Un plan d'entreprise
              reste investi sur des supports soumis aux marchés.
            </li>
            <li>
              <strong>Ignorer les frais du plan.</strong> Les fonds d'épargne salariale peuvent être
              plus chers qu'un contrat individuel ; on lit le document d'information.
            </li>
            <li>
              <strong>Oublier le plafond commun de déduction.</strong> Les versements volontaires sur
              un PER d'entreprise et sur un PER individuel se partagent le même plafond de
              déduction, propre à chaque membre du foyer (mutualisable entre conjoints sur option),
              et ce plafond est réduit de l'abondement et des cotisations obligatoires de l'employeur.
            </li>
            <li>
              <strong>Confondre RAFP et PER.</strong> Le RAFP est obligatoire, en points, non
              transférable ; le PER est un compte.
            </li>
            <li>
              <strong>Laisser un ancien plan dormir.</strong> Après un départ, la portabilité existe :
              voir <a href="/guide/transferer-son-per-frais-demarche">le transfert de PER</a>.
            </li>
          </ul>

          <h2 id="inconnu">Que ne savons-nous pas ?</h2>
          <p>
            Nous ne connaissons pas le règlement de votre plan, ses frais réels ni le taux
            d'abondement que votre employeur applique. Les paramètres du RAFP changent chaque année
            et ce que vous toucherez dépend de votre carrière. Les chiffres internationaux sont ceux
            du rapport cité, à la date de sa publication. Les exemples sont des hypothèses d'école.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Que retenir de notre analyse ?</h2>
          <p>
            La capitalisation individuelle donne le contrôle ; la collective apporte, quand il existe,
            l'abondement ; les régimes en points mutualisent le risque. Un fonds de pension n'est pas
            un produit mais un gestionnaire. Pour un salarié de 45 à 60 ans, la démarche raisonnable
            est de compter d'abord ce qu'offre l'entreprise, de vérifier les frais, puis de compléter à
            titre individuel selon la TMI, la liquidité et la transmission. Pour la méthode de choix
            entre enveloppes individuelles, voir la{" "}
            <a href="/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision">matrice de décision</a> ;
            pour un chiffrage personnel, le <a href="/simulateur-retraite">simulateur de retraite</a> et
            le <a href="/bilan-retraite">bilan retraite</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/retraite-par-capitalisation", "Retraite par capitalisation : le point d'entrée"],
              ["/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision", "PER, assurance-vie, PEA, SCPI : la matrice de décision"],
              ["/guide/debloquer-pee-perco-depart-retraite", "Débloquer son PEE et son PERCO au départ en retraite"],
              ["/guide/retraite-fonctionnaires-completer", "Retraite des fonctionnaires : comment la compléter"],
              ["/guide/retraite-independants-per-ou-madelin", "Retraite des indépendants : PER ou Madelin"],
            ]}
          />

          <Sources
            sources={pickSources("spPerDeduction", "rafp2025", "rafp", "ocdeOutlook2026", "spPerCotisations", "amfEpargnants", "assuranceRetraite")}
          />

          <div className="note">
            <p>
              <strong>Note de conformité.</strong> Contenu pédagogique et général, sans conseil
              personnalisé ni recommandation de produit. Les cas présentés sont fictifs et
              composites ; les rendements retenus sont des hypothèses d'école, pas des projections.
              Les rendements passés ne préjugent pas des rendements futurs. Règles de service-public.gouv.fr
              et chiffres des rapports cités à vérifier sur les sources officielles. Ce site est édité
              par EXP Capital, cabinet de conseil en gestion de patrimoine (CIF) : un accompagnement
              peut être rémunéré (honoraires et/ou commissions selon la mission, communiqués avant
              tout engagement), ce qui constitue un conflit d'intérêts potentiel que nous signalons.
            </p>
          </div>

          <p>
            Pour prolonger cette lecture : les espaces dédiés aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>. Ces outils et pages sont informatifs et ne constituent pas un conseil personnalisé.
          </p>
          <AuthorBox />
          <RiskNotice />
          <CtaBanner title="Faire le point sur votre épargne retraite, sans engagement" />
        </div>
      </section>
    </>
  );
}
