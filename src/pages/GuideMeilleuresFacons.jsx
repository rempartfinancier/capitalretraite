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
  DECUMULATION,
  ENVELOPPES_NOV2026,
  FISCALITE,
  PER_PLAFOND,
  RETRAIT_CAPITAL,
  TRANSMISSION,
  V6_BIG5,
  V6_MEILLEURES,
  euros,
  pct,
} from "../components/hypotheses.js";
import { capitalConstitue, renteDepuisCapital, tauxNetFrais, totalVerse, valeurApresSequence, fmt } from "../lib/big5-calculs.js";
import { pickSources } from "../lib/big5-sources.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const B = V6_BIG5;
const M = V6_MEILLEURES;
const taux = B.rendementBrutIllustratif;
const frais = M.fraisMoyenIllustratifPct;
const tauxNet = tauxNetFrais(taux, frais);
const [rBas, , rHaut] = B.rendementsGrille;
const dureeRetraite = B.dureeRetraiteAnnees;
const tauxDecaissement = DECUMULATION.rendementCapitalPendantRetraits;
const psPer = FISCALITE.prelevementsSociaux.per;
const psAv = FISCALITE.prelevementsSociaux.assuranceVie;
const abattAvCouple = FISCALITE.avAbattementAnnuelCouple;
const plafondPea = ENVELOPPES_NOV2026.peaPlafondVersements;

const plafondPer = (revenu) => {
  const plancher = (PER_PLAFOND.pass2025 * PER_PLAFOND.tauxPlancherPass) / 100;
  const maxRevenus = PER_PLAFOND.pass2025 * PER_PLAFOND.multiplePassMaximum;
  const net = revenu * (1 - PER_PLAFOND.tauxAbattementFraisProfessionnels / 100);
  return Math.round(Math.max((Math.min(net, maxRevenus) * PER_PLAFOND.tauxRevenusActivite) / 100, plancher));
};

const profils = M.profils.map((p) => {
  const horizon = p.ageDepart - p.age;
  const versPer = (p.versementMensuel * p.repartition.per) / 100;
  const versPerAn = versPer * 12;
  const capital = (t) => capitalConstitue(p.versementMensuel, tauxNetFrais(t, frais), horizon, p.capitalInitial);
  const median = capital(taux);
  return {
    ...p,
    horizon,
    versPer,
    versPerAn,
    plafond: p.revenuNetImposable > 0 ? plafondPer(p.revenuNetImposable) : null,
    economie: (versPerAn * p.tmi) / 100,
    verse: totalVerse(p.versementMensuel, horizon, p.capitalInitial),
    bas: capital(rBas),
    median,
    haut: capital(rHaut),
    rente: renteDepuisCapital(median, tauxDecaissement, dureeRetraite),
  };
});
const [cadre, fonct, indep, proche, couple] = profils;

// Exemple de séquence défavorable sur la part actions du profil proche du départ
const sequenceCourte = RETRAIT_CAPITAL.sequenceDefavorable.slice(0, 2);
const partActions = M.partActionsProcheDepartPct;
const baseActions = (proche.median * partActions) / 100;
const apresChoc = valeurApresSequence(baseActions, sequenceCourte);
const perteChoc = baseActions - apresChoc;
const perteChocPct = (perteChoc / proche.median) * 100;

const rep = (p) => `PER ${p.repartition.per} %, assurance-vie ${p.repartition.av} %, PEA ${p.repartition.pea} %`;

export const FAQ = [
  {
    q: "Quelle est la meilleure façon de capitaliser pour sa retraite ?",
    a: `Celle qui correspond à votre impôt, à la date de votre départ et à ce que vous ferez de l'argent. Pour un cadre de ${cadre.age} ans à ${pct(cadre.tmi)} de TMI, nous regardons d'abord le PER, puis l'assurance-vie et le PEA. Avec une TMI basse, nous commençons par l'assurance-vie et le PEA.`,
  },
  {
    q: "Quel placement privilégier à 50 ans pour la retraite ?",
    a: `Il reste souvent douze à quinze ans avant le départ, ce qui permet encore une part d'actions. Dans notre exemple de fonctionnaire de ${fonct.age} ans, ${euros(fonct.versementMensuel)} par mois pendant ${fonct.horizon} ans donnent environ ${euros(fonct.median)} avec ${fmt(taux, 1)} % brut et ${fmt(frais, 1)} % de frais, sans garantie.`,
  },
  {
    q: "Quel est le meilleur placement pour la retraite d'un fonctionnaire ?",
    a: "Commencez par chiffrer l'écart entre votre dernier revenu et votre pension : il est d'autant plus grand que vous touchez beaucoup de primes, car elles comptent peu dans la pension et la retraite additionnelle reste modeste. Combinez ensuite PER, assurance-vie et PEA selon votre tranche d'imposition et l'argent que vous voulez garder disponible.",
  },
  {
    q: "Un indépendant peut-il utiliser les mêmes enveloppes qu'un salarié ?",
    a: "Oui pour l'assurance-vie et le PEA, qui ne dépendent pas du statut. Pour le PER, le plafond de déduction d'un travailleur non salarié se calcule sur le bénéfice professionnel et suit des règles propres. Faites-le confirmer par votre comptable ou votre caisse avant de verser, et gardez une réserve pour les années creuses.",
  },
  {
    q: "Que faire à 58 ans pour sa retraite par capitalisation ?",
    a: `Mettez à l'abri l'argent dont vous aurez besoin les premières années et laissez le reste investi. À ${proche.age} ans, un repli de ${fmt(Math.abs(sequenceCourte[0]), 0)} % puis ${fmt(Math.abs(sequenceCourte[1]), 0)} % sur la part actions peut coûter de l'ordre de ${fmt(perteChocPct, 1)} % du capital total dans notre exemple, juste au moment où vous commencez à retirer.`,
  },
  {
    q: "PER, assurance-vie ou PEA : lequel en premier ?",
    a: `Regardez votre tranche marginale. Avec une TMI de ${pct(cadre.tmi)}, le PER passe souvent en premier, car la déduction pèse lourd, mais il faut prévoir l'impôt à la sortie. Avec une TMI basse, l'assurance-vie et le PEA passent devant. Dans tous les cas, gardez une réserve disponible avant de bloquer de l'argent.`,
  },
  {
    q: "Un site peut-il classer objectivement les meilleurs placements retraite ?",
    a: "Pas sur des produits nommés : la qualité dépend du profil de chaque épargnant, et les classements reposent souvent sur des rémunérations commerciales. Nous décrivons donc des catégories et des critères, avec une méthode et des limites explicites, et nous signalons notre conflit d'intérêts potentiel.",
  },
];

export default function GuideMeilleuresFacons() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide</span>
          <h1>Meilleures façons de capitaliser pour sa retraite : selon votre profil</h1>
          <p className="sub">
            Un cadre, un fonctionnaire, un indépendant, un salarié proche du départ, un couple : que
            peuvent-ils ouvrir, dans quel ordre, et pour quel capital ? Mis à jour en {B.maj}.
          </p>
          <DatesPage publie={B.publie} modifie={B.modifie} />
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <ArticleJsonLd
            path="/guide/meilleures-facons-de-capitaliser-pour-sa-retraite-selon-son-profil"
            titre="Meilleures façons de capitaliser pour sa retraite : selon votre profil"
            description="Cinq profils composites chiffrés (cadre, fonctionnaire, indépendant, proche du départ, couple) : placements à étudier, ordre de priorité, limites."
            publie={B.publie}
            modifie={B.modifie}
            faq={FAQ}
          />

          <EnBref>
            avec une tranche d'imposition de {pct(cadre.tmi)}, étudiez d'abord le PER. Si vous êtes
            indépendant, constituez une réserve disponible avant de bloquer de l'argent. À quelques
            années du départ, protégez ce que vous avez déjà. Nous chiffrons ici cinq profils
            fictifs, de {euros(fonct.versementMensuel)} à {euros(proche.versementMensuel)} par mois.
          </EnBref>

          <p>
            Un cadre de {cadre.age} ans à {pct(cadre.tmi)} de TMI cherche surtout à payer moins
            d'impôt. Un couple déjà propriétaire de sa résidence principale a presque tout dans la
            pierre et manque d'argent disponible. Ils n'ont aucune raison d'ouvrir les mêmes
            contrats, ni dans le même ordre. Trouvez dans les cinq profils celui qui vous ressemble
            le plus, puis corrigez avec vos chiffres.
          </p>
          <p>
            Nous parlons de <strong>types de placement</strong>, sans nommer de produit. Le
            fonctionnement de chacun est dans notre{" "}
            <a href="/guide/meilleure-enveloppe-retraite">comparatif PER, PEA et assurance-vie par objectif</a>.
            Pour les bases, lisez le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>{" "}
            ou parcourez <a href="/retraite-par-capitalisation">tous nos guides sur le sujet</a>. Les
            règles propres à chaque statut sont dans les pages{" "}
            <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>

          <Sommaire
            items={[
              ["definition", "Que veut dire « meilleur » ?"],
              ["profils", "Quelles façons de capitaliser selon cinq profils ?"],
              ["recap", "Dans quel ordre s'y prendre, profil par profil ?"],
              ["difference", "Partir du profil ou de l'objectif ?"],
              ["sensibilite", "Que change un autre rendement ?"],
              ["inconnu", "Quelles erreurs éviter ?"],
              ["methode", "Comment avons-nous fait ces calculs ?"],
              ["independance", "Quels conflits d'intérêts devez-vous connaître ?"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre avis"],
            ]}
          />

          <h2 id="definition">Que veut dire « meilleur » quand on capitalise pour sa retraite ?</h2>
          <Reponse>
            Six critères comptent : l'objectif (revenu, capital ou transmission), le nombre d'années
            devant vous, votre tranche marginale d'imposition, les pertes que vous pouvez supporter,
            l'argent dont vous aurez besoin en route et l'envie de transmettre. Que l'un d'eux
            change, et le bon choix peut changer aussi.
          </Reponse>
          <Definition terme="Retraite par capitalisation">
            épargner et investir soi-même pendant sa vie active, puis dépenser ce capital ou le
            convertir en rente à la retraite. Elle complète la retraite par répartition sans la
            remplacer.
          </Definition>
          <Tableau
            legende="Les six critères qui définissent « meilleur » pour un épargnant"
            colonnes={["Critère", "Question à se poser", "Ce qu'il modifie en pratique"]}
            lignes={[
              ["Objectif", "Revenu régulier, capital disponible ou transmission ?", "Choix entre rente, retraits et clause bénéficiaire"],
              ["Horizon", "Dans combien d'années les sommes serviront-elles ?", "Part d'actifs risqués acceptable"],
              ["TMI", `Taux de ${pct(FISCALITE.tmiOptions[3])} ou de ${pct(FISCALITE.tmiOptions[2])} aujourd'hui, quel taux à la retraite ?`, "Intérêt de la déduction du PER"],
              ["Tolérance à la perte", "Que ferais-je si le capital reculait d'un cinquième ?", "Équilibre fonds sécurisés / supports de marché"],
              ["Liquidité", "Ai-je besoin de ces sommes avant la retraite ?", "PER (bloqué) contre assurance-vie et PEA"],
              ["Transmission", "Souhaité-je laisser un capital ?", "Assurance-vie, clause bénéficiaire, abattements"],
            ]}
          />

          <h2 id="profils">Quelles sont les meilleures façons de capitaliser selon cinq profils ?</h2>
          <Reponse>
            Pour chaque profil, nous indiquons une répartition possible entre PER, assurance-vie et
            PEA, avec l'immobilier ou la SCPI en complément. Nous expliquons pourquoi, ce que cela
            donne en euros et ce qui peut mal tourner. Votre âge, votre impôt et votre épargne
            actuelle peuvent mener à un autre dosage.
          </Reponse>
          <div className="note">
            <p>
              Les cinq calculs utilisent les mêmes hypothèses : rendement brut de {fmt(taux, 1)} % par
              an, frais annuels totaux de {fmt(frais, 1)} %, soit {fmt(tauxNet, 1)} % net, versements
              mensuels réguliers, impôt de sortie non compté. Ce rendement est choisi pour l'exemple
              et n'est pas garanti.
            </p>
          </div>

          <h3 id="profil-cadre">Profil 1 : le cadre de {cadre.age} ans à TMI élevée ({pct(cadre.tmi)})</h3>
          <p>
            <strong>Répartition étudiée :</strong> {rep(cadre)} du versement mensuel de {euros(cadre.versementMensuel)}.{" "}
            <strong>Pourquoi :</strong> à {pct(cadre.tmi)} de TMI, chaque versement sur le PER fait
            nettement baisser l'impôt. L'argent de l'assurance-vie et du PEA reste accessible en cas
            de besoin. Pour choisir entre les deux premiers, voyez notre guide{" "}
            <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge et la TMI</a>.
          </p>
          <p>
            <strong>Exemple chiffré :</strong> {euros(cadre.versPer)} par mois sur le PER, soit{" "}
            {euros(cadre.versPerAn)} par an, dans la limite d'un plafond de déduction d'environ{" "}
            {euros(cadre.plafond)} pour {euros(cadre.revenuNetImposable)} de revenu net imposable
            (règle du PER, à confirmer sur votre avis d'imposition). L'économie d'impôt de la première
            année est de l'ordre de {euros(cadre.economie)} ({pct(cadre.tmi)} de {euros(cadre.versPerAn)}).
            Une partie de cet impôt est seulement reportée, car la sortie en capital ou en rente sera
            imposée et soumise à {pct(psPer)} de prélèvements sociaux sur les gains. Sur {cadre.horizon} ans,
            {" "}{euros(cadre.versementMensuel)} par mois représentent {euros(cadre.verse)} versés, qui
            deviendraient environ {euros(cadre.median)} à {fmt(tauxNet, 1)} % net.
          </p>
          <p>
            <strong>À surveiller :</strong> l'argent du PER est bloqué jusqu'à la retraite, hors cas
            de déblocage anticipé prévus par la loi. Si votre TMI ne baisse pas autant que prévu une
            fois retraité, l'avantage fiscal se réduit. Vérifiez aussi les frais de la gestion
            pilotée, souvent appliquée par défaut.
          </p>

          <h3 id="profil-fonctionnaire">Profil 2 : le fonctionnaire de {fonct.age} ans, sans régime complémentaire significatif</h3>
          <p>
            <strong>Répartition étudiée :</strong> {rep(fonct)} d'un versement de {euros(fonct.versementMensuel)} par mois.{" "}
            <strong>Pourquoi :</strong> la pension civile est calculée sur le traitement indiciaire
            et ignore l'essentiel des primes ; la retraite additionnelle de la fonction publique
            n'en compense qu'une partie limitée. Plus les primes pèsent dans le revenu, plus la
            chute est forte au départ. C'est cet écart qu'il faut combler ; voyez comment{" "}
            <a href="/guide/capital-retraite-objectif-et-construction">construire son capital retraite</a>.
          </p>
          <p>
            <strong>Exemple chiffré :</strong> {euros(fonct.versementMensuel)} par mois pendant{" "}
            {fonct.horizon} ans, jusqu'à un départ à {fonct.ageDepart} ans, représentent {euros(fonct.verse)} versés,
            qui deviendraient environ {euros(fonct.median)} à {fmt(tauxNet, 1)} % net. En étalant les retraits
            sur {dureeRetraite} ans, avec un capital restant placé à {fmt(tauxDecaissement, 1)} %, cela donne
            environ {euros(fonct.rente)} par mois avant impôt, et il ne reste rien à la fin. Le PER reçoit{" "}
            {euros(fonct.versPerAn)} par an, bien en deçà d'un plafond d'environ {euros(fonct.plafond)} pour{" "}
            {euros(fonct.revenuNetImposable)} de revenu net imposable.
          </p>
          <p>
            <strong>À surveiller :</strong> avec {fonct.horizon} ans devant soi, la part d'actions
            doit rester mesurée. Chiffrez d'abord votre pension avec les relevés officiels, puis
            l'écart à combler dans <a href="/simulateur-retraite">notre simulateur</a>. Refaites le
            point de temps en temps, car les règles de calcul des pensions évoluent.
          </p>

          <h3 id="profil-independant">Profil 3 : l'indépendant de {indep.age} ans</h3>
          <p>
            <strong>Répartition étudiée :</strong> {rep(indep)} d'un versement de {euros(indep.versementMensuel)} par mois.{" "}
            <strong>Pourquoi :</strong> la retraite obligatoire d'un indépendant est souvent plus
            basse que celle d'un salarié à revenu égal, et il n'a ni abondement employeur ni
            épargne salariale. Le PER prend donc plus de place. Ses versements sont déductibles du
            bénéfice, dans un plafond propre aux travailleurs non salariés que votre comptable peut
            confirmer. L'assurance-vie et le PEA restent disponibles si l'activité a besoin
            d'argent.
          </p>
          <p>
            <strong>Exemple chiffré :</strong> {euros(indep.versementMensuel)} par mois pendant {indep.horizon} ans,
            soit {euros(indep.verse)} versés, deviendraient environ {euros(indep.median)} à {fmt(tauxNet, 1)} % net. La
            moitié du versement va sur le PER ({euros(indep.versPerAn)} par an). À {pct(indep.tmi)} de TMI,
            l'économie d'impôt annuelle serait de l'ordre de {euros(indep.economie)}, si le plafond le permet.
          </p>
          <p>
            <strong>À surveiller :</strong> quand les revenus varient, un versement automatique fixe
            peut devenir pesant. Remplissez la réserve de précaution avant le PER. Votre entreprise
            représente déjà une grosse part de ce que vous possédez : placez le reste ailleurs que
            dans votre secteur.
          </p>

          <h3 id="profil-proche">Profil 4 : le salarié de {proche.age} ans proche du départ</h3>
          <p>
            <strong>Répartition étudiée :</strong> {rep(proche)} des nouveaux versements ({euros(proche.versementMensuel)} par mois),
            sur un capital déjà investi de {euros(proche.capitalInitial)}.{" "}
            <strong>Pourquoi :</strong> à {proche.horizon} ans du départ, il faut surtout protéger ce
            qui est déjà là. La déduction du PER a encore un effet immédiat, et l'assurance-vie
            servira à programmer des retraits réguliers. Préparez-les dès maintenant avec{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a>, et lisez{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">que faire en cas de krach avant la retraite</a>.
          </p>
          <p>
            <strong>Exemple chiffré :</strong> {euros(proche.capitalInitial)} déjà placés et {euros(proche.versementMensuel)} par
            mois pendant {proche.horizon} ans donneraient environ {euros(proche.median)} à {fmt(tauxNet, 1)} %
            net ({euros(proche.verse)} versés). Supposons que {partActions} % de ce capital ({euros(baseActions)}) soit en
            actions et subisse {fmt(sequenceCourte[0], 0)} % puis {fmt(sequenceCourte[1], 0)} % juste avant le départ.
            Cette part tombe à {euros(apresChoc)}, soit une perte de {euros(perteChoc)}, ou {fmt(perteChocPct, 1)} % du
            capital total. C'est le risque de séquence : quand on s'apprête à retirer, on n'a plus le temps
            d'attendre la remontée.
          </p>
          <p>
            <strong>À surveiller :</strong> l'impôt sur les gains d'une assurance-vie s'allège après{" "}
            {AV_RACHAT.dureeTauxReduitAnnees} ans de contrat. Si vous n'en avez pas encore, ouvrez-en une sans tarder. Estimez aussi
            votre TMI de retraité : si elle ne baisse pas, la déduction du PER perd une bonne partie de son intérêt.
          </p>

          <h3 id="profil-couple">Profil 5 : le couple de {couple.age} ans avec résidence principale et patrimoine immobilier</h3>
          <p>
            <strong>Répartition étudiée :</strong> {rep(couple)} d'un versement de {euros(couple.versementMensuel)} par mois, sur{" "}
            {euros(couple.capitalInitial)} déjà investis. <strong>Pourquoi :</strong> la résidence principale ne
            produit pas de revenu, et on ne peut pas en vendre un morceau pour payer une dépense. C'est l'épargne
            financière qui complétera la pension. Une SCPI ou un bien locatif restent possibles, mais ils
            ajouteraient de la pierre à un patrimoine qui en contient déjà beaucoup (voir{" "}
            <a href="/guide/capitaliser-immobilier-ou-bourse-retraite">immobilier ou bourse pour capitaliser</a>).
          </p>
          <p>
            <strong>Exemple chiffré :</strong> {euros(couple.capitalInitial)} plus {euros(couple.versementMensuel)} par mois sur {couple.horizon} ans :
            {" "}{euros(couple.verse)} versés, qui deviendraient environ {euros(couple.median)} à {fmt(tauxNet, 1)} % net. Pour un couple marié ou pacsé soumis à imposition commune, l'abattement annuel
            sur les gains d'assurance-vie après {AV_RACHAT.dureeTauxReduitAnnees} ans est de {euros(abattAvCouple)} (contre {euros(FISCALITE.avAbattementAnnuelSeul)} pour une personne seule), avec {pct(psAv)} de prélèvements
            sociaux sur les gains. Chaque conjoint peut aussi ouvrir son propre PEA, plafonné à {euros(plafondPea)} de versements.
          </p>
          <p>
            <strong>À surveiller :</strong> pensez à la transmission. Pour l'assurance-vie, l'abattement par
            bénéficiaire est de {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} sur les primes versées avant 70 ans, un
            avantage que l'immobilier n'a pas. Soignez la rédaction de la clause bénéficiaire, et faites vérifier
            votre régime matrimonial par un notaire.
          </p>

          <ARetenir
            points={[
              `À ${pct(cadre.tmi)} de TMI, la déduction du PER est souvent déterminante ; avec une TMI basse, elle est secondaire.`,
              "Plus le départ est proche, moins vous pouvez vous permettre une forte baisse des marchés.",
              "Si vous possédez déjà beaucoup d'immobilier, renforcez l'épargne financière disponible.",
            ]}
          />

          <h2 id="recap">Dans quel ordre s'y prendre, profil par profil ?</h2>
          <Reponse>
            La réserve de précaution passe toujours en premier. Vient ensuite le placement que votre
            tranche d'imposition ou la date de votre départ rend le plus utile : souvent le PER à
            TMI élevée, l'assurance-vie pour un indépendant. Le reste va vers les placements dont
            vous pouvez sortir facilement.
          </Reponse>
          <Tableau
            legende={`Répartition et ordre de priorité par profil (exemples, hypothèses de ${V6_MEILLEURES.maj})`}
            colonnes={["Profil", "Répartition étudiée", "Ordre de priorité à étudier", "Versé / capital de l'exemple"]}
            lignes={[
              [`Cadre ${cadre.age} ans, TMI ${pct(cadre.tmi)}`, rep(cadre), "1. réserve ; 2. PER dans la limite du plafond ; 3. assurance-vie ; 4. PEA", `${euros(cadre.verse)} / ${euros(cadre.median)}`],
              [`Fonctionnaire ${fonct.age} ans`, rep(fonct), "1. réserve ; 2. chiffrer l'écart de revenu ; 3. PER et assurance-vie ; 4. PEA", `${euros(fonct.verse)} / ${euros(fonct.median)}`],
              [`Indépendant ${indep.age} ans`, rep(indep), "1. réserve élargie ; 2. assurance-vie ; 3. PER dans le plafond TNS ; 4. PEA", `${euros(indep.verse)} / ${euros(indep.median)}`],
              [`Salarié ${proche.age} ans`, rep(proche), "1. sécuriser les premières années de retrait ; 2. PER si TMI > TMI de retraite ; 3. assurance-vie", `${euros(proche.verse)} / ${euros(proche.median)}`],
              [`Couple ${couple.age} ans, résidence principale`, rep(couple), "1. réserve ; 2. diversifier hors immobilier ; 3. assurance-vie ; 4. PER selon TMI", `${euros(couple.verse)} / ${euros(couple.median)}`],
            ]}
          />
          <ol>
            <li>Constituer ou vérifier la réserve de précaution, avant toute épargne bloquée.</li>
            <li>Chiffrer l'écart entre la pension attendue (voir <a href="/guide/combien-faut-il-epargner-pour-la-retraite">combien épargner pour la retraite</a>) et le revenu souhaité.</li>
            <li>Choisir le placement principal selon la TMI et la date de départ, puis ceux qui resteront disponibles.</li>
            <li>Vérifier les frais de chaque contrat avec la <a href="/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation">grille de notation chiffrée</a>.</li>
            <li>Réviser une fois par an, et à chaque changement de situation.</li>
          </ol>

          <h2 id="difference">Partir du profil ou de l'objectif ?</h2>
          <Reponse>
            Partez du profil si l'un des cinq vous ressemble : vous verrez une répartition complète
            et son résultat en euros. Partez de l'objectif si vous savez déjà ce que vous voulez
            faire de l'argent, le dépenser ou le transmettre par exemple. Notre comparatif par
            objectif est alors plus direct.
          </Reponse>
          <p>
            Si vous hésitez seulement entre deux placements, lisez{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a> ou{" "}
            <a href="/guide/pea-ou-per-pour-la-retraite">PEA ou PER</a>. Pour les comparer tous d'un coup, prenez la{" "}
            <a href="/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision">matrice de décision PER, assurance-vie, PEA, SCPI</a>.
          </p>

          <h2 id="sensibilite">Que change un autre rendement ?</h2>
          <Reponse>
            Beaucoup, surtout sur longue durée. Selon que le rendement brut est de {fmt(rBas, 1)} %,{" "}
            {fmt(taux, 1)} % ou {fmt(rHaut, 1)} %, le capital d'un même plan varie à peu près de un à
            un et demi sur vingt ans. Personne ne connaît ce rendement d'avance : regardez les trois
            colonnes avant de fixer votre effort d'épargne.
          </Reponse>
          <Tableau
            legende={`Capital final selon le rendement brut, après ${fmt(frais, 1)} % de frais annuels (illustratif)`}
            colonnes={["Profil", `Défavorable (${fmt(rBas, 1)} %)`, `Médian (${fmt(taux, 1)} %)`, `Favorable (${fmt(rHaut, 1)} %)`]}
            lignes={profils.map((p) => [p.libelle, euros(p.bas), euros(p.median), euros(p.haut)])}
          />
          <p>
            La réalité peut sortir de cette fourchette : un repli prolongé ou une inflation plus
            forte pourraient faire pire que la première colonne. Testez vos propres chiffres dans le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>.
          </p>

          <PourQui
            titrePour="Ouvrir PER, assurance-vie et PEA a du sens si"
            titrePasPour="Attendez ou faites plus simple si"
            pour={[
              "Vous avez une dizaine d'années devant vous et une réserve de précaution.",
              "La TMI actuelle est nettement supérieure à celle attendue à la retraite.",
              "Vous acceptez qu'une partie de l'argent soit bloquée et qu'une autre varie.",
            ]}
            pasPour={[
              "Vous n'avez pas encore de réserve de précaution.",
              "Vous aurez bientôt besoin de l'argent pour un apport ou des travaux.",
              "Les frais de l'ensemble mangeraient une trop grande part des gains attendus.",
            ]}
          />

          <h2 id="inconnu">Quelles erreurs éviter ?</h2>
          <Reponse>
            La plus courante est de recopier une répartition toute faite, y compris l'une des
            nôtres, sans la tester avec sa propre TMI, sa date de départ et les frais de ses
            contrats. Ni les rendements futurs ni les impôts des prochaines années ne sont connus :
            gardez de quoi changer d'avis.
          </Reponse>
          <ul>
            <li>Ouvrir un contrat avant de savoir à quoi il servira (par exemple un PER « parce que tout le monde en parle »).</li>
            <li>Ignorer la TMI de retraite : si l'impôt de sortie est équivalent, la déduction n'aura fait que reporter l'impôt.</li>
            <li>Négliger les frais cumulés : l'écart de {fmt(B.fraisAnnuelsGrille[1], 1)} % à {fmt(B.fraisAnnuelsGrille[3], 1)} % par an pèse lourd sur vingt ans (voir <a href="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite">l'effet des frais sur vingt ans</a>).</li>
            <li>Ajouter de l'immobilier quand on en possède déjà beaucoup, et manquer d'argent disponible.</li>
            <li>Compter sur un âge de départ théorique sans vérifier sa durée de cotisation réelle.</li>
          </ul>
          <p>
            Nous chiffrons les plus coûteuses dans <a href="/guide/sept-erreurs-plan-capitalisation-retraite">les sept erreurs d'un plan de capitalisation</a>{" "}
            et <a href="/guide/inconvenients-retraite-par-capitalisation">les inconvénients de la retraite par capitalisation</a>.
          </p>

          <h2 id="methode">Comment avons-nous fait ces calculs ?</h2>
          <Reponse>
            Nous avons imaginé cinq profils, avec les versements, les durées et les revenus affichés
            plus haut. Le capital est calculé mois par mois, à un rendement constant dont nous
            retranchons les frais. Les profils sont fictifs et ne reprennent le dossier d'aucun
            client. Date de l'analyse : {B.maj}.
          </Reponse>
          <ul>
            <li><strong>Ce que ces calculs montrent :</strong> l'effet de versements réguliers, de la durée et des frais sur un capital, et l'ordre des placements selon la TMI.</li>
            <li><strong>Ce qu'ils ne montrent pas :</strong> la performance réelle d'un contrat, la qualité d'un conseiller ou d'une plateforme, le risque propre à un fonds.</li>
            <li><strong>Leurs limites :</strong> un rendement n'est jamais constant dans la réalité, et l'impôt de sortie n'est pas déduit des capitaux affichés. Le plafond du PER d'un salarié suit la règle de droit commun : le vôtre figure sur votre avis d'imposition. Les frais et le rendement sont des ordres de grandeur (hypothèses de {B.maj}).</li>
          </ul>

          <h2 id="independance">Quels conflits d'intérêts devez-vous connaître ?</h2>
          <p>
            Ce site est édité par EXP Capital, mandataire d'intermédiaire d'assurance (ORIAS n° 25005915) : un
            accompagnement peut être rémunéré (honoraires et/ou commissions selon la mission,
            communiqués avant tout engagement). C'est un conflit d'intérêts potentiel que nous
            signalons ; cette page décrit des catégories, pas des produits à vendre. Pour comprendre
            ce qu'un accompagnement coûte, voir <a href="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">le coût d'un conseiller en gestion de patrimoine</a>.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre avis</h2>
          <p>
            Quel que soit votre profil, commencez par la réserve de précaution. Ouvrez tôt une
            assurance-vie et un PEA, même avec peu d'argent, pour faire courir les délais fiscaux.
            Donnez la priorité au PER si votre TMI est élevée aujourd'hui et a des chances de baisser
            à la retraite. Avec une TMI basse, il peut attendre.
          </p>
          <p>
            À quelques années du départ, consacrez moins d'énergie à chercher du rendement et
            davantage à protéger les sommes que vous retirerez en premier. Si votre patrimoine est
            surtout immobilier, mettez vos nouveaux versements ailleurs. Et avant de signer quoi que
            ce soit, comparez les frais : à répartition égale, ils font une vraie différence au bout
            de vingt ans.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/retraite-par-capitalisation", "Tous nos guides sur la retraite par capitalisation"],
              ["/guide/meilleure-enveloppe-retraite", "Quelle est la meilleure enveloppe pour préparer sa retraite ?"],
              ["/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation", "Grille de notation : PER, assurance-vie, courtier PEA, SCPI"],
              ["/guide/combien-coute-une-retraite-par-capitalisation", "Combien coûte une retraite par capitalisation ?"],
              ["/bilan-retraite", "Faire un bilan retraite personnalisé"],
            ]}
          />

          <Sources sources={pickSources("spPerDeduction", "spAvRachat", "spPea", "spPrelevementsSociaux", "infoRetraite", "rafp", "amfEpargnants")} />

          <div className="note">
            <p>
              Cette page est générale et ne constitue ni un conseil personnalisé ni une recommandation
              d'investissement. Les hypothèses datent de décembre 2026, et les règles fiscales peuvent
              évoluer. Tout placement comporte un risque de perte en capital ; les rendements passés ne
              préjugent pas des rendements futurs.
            </p>
          </div>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Vous hésitez entre plusieurs placements ? Parlons-en, sans engagement" />
    </>
  );
}
