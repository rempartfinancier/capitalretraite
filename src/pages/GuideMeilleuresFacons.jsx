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
    a: `Il n'existe pas de meilleure façon unique : cela dépend de l'objectif, de l'horizon, de la tranche marginale d'imposition, de la tolérance à la perte, du besoin de liquidité et de la transmission. Pour un cadre de ${cadre.age} ans, une piste de réflexion associe PER, assurance-vie et PEA, dans l'ordre que dicte la situation.`,
  },
  {
    q: "Quel placement privilégier à 50 ans pour la retraite ?",
    a: `À 50 ans, l'horizon restant (souvent douze à quinze ans) permet encore une part d'actions. Dans notre cas composite de fonctionnaire de ${fonct.age} ans, ${euros(fonct.versementMensuel)} par mois pendant ${fonct.horizon} ans donnent de l'ordre de ${euros(fonct.median)} avec ${fmt(taux, 1)} % brut et ${fmt(frais, 1)} % de frais, sans garantie.`,
  },
  {
    q: "Quel est le meilleur placement pour la retraite d'un fonctionnaire ?",
    a: "Il dépend du niveau de primes, qui comptent peu dans la pension, et du taux de remplacement visé. Un PER, une assurance-vie et un PEA se combinent selon la tranche d'imposition et le besoin de liquidité. La retraite additionnelle de la fonction publique reste modeste : chiffrer l'écart avec son dernier revenu est un préalable utile avant de choisir.",
  },
  {
    q: "Un indépendant peut-il utiliser les mêmes enveloppes qu'un salarié ?",
    a: "Oui pour l'assurance-vie et le PEA, qui ne dépendent pas du statut. Pour le PER, le plafond de déduction d'un travailleur non salarié se calcule sur le bénéfice professionnel et suit des règles propres. Mieux vaut le faire confirmer par son comptable ou sa caisse avant de verser, et conserver une réserve pour les années creuses.",
  },
  {
    q: "Que faire à 58 ans pour sa retraite par capitalisation ?",
    a: `Réduire le risque de séquence : à ${proche.age} ans, un repli de ${fmt(Math.abs(sequenceCourte[0]), 0)} % puis ${fmt(Math.abs(sequenceCourte[1]), 0)} % sur la part actions peut coûter de l'ordre de ${fmt(perteChocPct, 1)} % du capital total dans notre exemple. Sécuriser les besoins des premières années, puis laisser le reste investi, est une piste de réflexion.`,
  },
  {
    q: "PER, assurance-vie ou PEA : lequel en premier ?",
    a: `L'ordre dépend de la tranche marginale. Avec une TMI de ${pct(cadre.tmi)}, la déduction d'un versement sur PER pèse lourd mais l'imposition à la sortie reste à prévoir. Avec une TMI basse, assurance-vie et PEA gagnent en intérêt. Aucune règle n'est universelle : le calcul se fait cas par cas.`,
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
          <span className="eyebrow">Guide pratique · Meilleurs choix selon le profil</span>
          <h1>Meilleures façons de capitaliser pour sa retraite : selon votre profil</h1>
          <p className="sub">
            Cinq profils composites chiffrés, des enveloppes (pas des produits), un ordre de priorité
            et les limites de l'exercice. Mis à jour en {B.maj}.
          </p>
          <DatesPage publie={B.publie} modifie={B.modifie} />
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <ArticleJsonLd
            path="/guide/meilleures-facons-de-capitaliser-pour-sa-retraite-selon-son-profil"
            titre="Meilleures façons de capitaliser pour sa retraite : selon votre profil"
            description="Cinq profils composites chiffrés (cadre, fonctionnaire, indépendant, proche du départ, couple) : briques candidates, ordre de priorité, limites."
            publie={B.publie}
            modifie={B.modifie}
            faq={FAQ}
          />

          <EnBref>
            il n'existe pas de « meilleure » façon de capitaliser pour sa retraite, seulement une
            combinaison cohérente avec six critères : objectif, horizon, tranche marginale
            d'imposition, tolérance à la perte, besoin de liquidité et transmission. Nous chiffrons
            cinq profils composites, de {euros(fonct.versementMensuel)} à {euros(proche.versementMensuel)} par mois, avec
            des hypothèses affichées et aucune promesse de rendement.
          </EnBref>

          <p>
            Le cadre de {cadre.age} ans à {pct(cadre.tmi)} de TMI et le couple propriétaire de sa
            résidence principale ne posent pas la même question : le premier cherche surtout un
            effet fiscal, le second un équilibre entre une pierre déjà concentrée et un capital
            financier. Les cas ci-dessous sont des composites pédagogiques, sans lien avec une
            personne réelle. Cette page décrit des <strong>catégories d'enveloppes</strong> et
            la méthode pour les assembler ; pour le détail technique de chaque enveloppe prise
            isolément, voir notre{" "}
            <a href="/guide/meilleure-enveloppe-retraite">comparatif des enveloppes par objectif</a>.
            Le cadre général est dans le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>{" "}
            et sur le <a href="/retraite-par-capitalisation">hub dédié</a>. Selon votre statut, les
            espaces <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a> détaillent les règles propres
            à chacun.
          </p>

          <Sommaire
            items={[
              ["definition", "Que veut dire « meilleur » ?"],
              ["profils", "Quelles façons de capitaliser selon cinq profils ?"],
              ["recap", "Tableau récapitulatif et ordre de priorité"],
              ["difference", "En quoi diffère-t-il du comparatif des enveloppes ?"],
              ["sensibilite", "Que change un autre rendement ?"],
              ["inconnu", "Que ne savons-nous pas, et quelles erreurs éviter ?"],
              ["methode", "Quelle méthode, et quelles limites ?"],
              ["independance", "Quels conflits d'intérêts devez-vous connaître ?"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Que retenir de notre analyse ?"],
            ]}
          />

          <h2 id="definition">Que veut dire « meilleur » quand on capitalise pour sa retraite ?</h2>
          <Reponse>
            « Meilleur » n'a de sens que mesuré à six critères propres à chacun : l'objectif
            (revenu, capital ou transmission), l'horizon, la tranche marginale d'imposition, la
            tolérance à la perte, le besoin de liquidité et la volonté de transmettre. Changez un
            critère, la combinaison change.
          </Reponse>
          <Definition terme="Retraite par capitalisation">
            mode de constitution d'un revenu de retraite par l'épargne personnelle : des sommes
            sont versées et investies pendant la vie active, puis consommées ou converties en rente
            à la retraite. Elle complète la retraite par répartition, sans s'y substituer.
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
            Pour chaque profil, nous proposons des briques candidates (PER, assurance-vie, PEA, et
            en complément l'immobilier ou la SCPI), la raison de leur présence, leurs points de
            vigilance et un exemple chiffré. Ce sont des pistes de réflexion à confronter à votre
            situation, pas des recommandations.
          </Reponse>
          <div className="note">
            <p>
              Hypothèses communes : rendement brut de {fmt(taux, 1)} % par an, frais annuels totaux de{" "}
              {fmt(frais, 1)} %, soit {fmt(tauxNet, 1)} % net, versements mensuels réguliers, hors
              fiscalité de sortie. Ces valeurs relèvent d'une hypothèse d'école, ni d'une prévision ni
              d'une garantie. Les rendements passés ne préjugent pas des rendements futurs.
            </p>
          </div>

          <h3 id="profil-cadre">Profil 1 : le cadre de {cadre.age} ans à TMI élevée ({pct(cadre.tmi)})</h3>
          <p>
            <strong>Briques candidates :</strong> {rep(cadre)} du versement mensuel de {euros(cadre.versementMensuel)}.{" "}
            <strong>Pourquoi :</strong> à {pct(cadre.tmi)} de TMI, la déduction des versements sur
            PER peut constituer le principal levier ; l'assurance-vie et le PEA gardent des sommes accessibles.
            Le <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">guide PER ou assurance-vie selon l'âge et la TMI</a>{" "}
            détaille cet arbitrage.
          </p>
          <p>
            <strong>Exemple chiffré :</strong> {euros(cadre.versPer)} par mois sur le PER, soit{" "}
            {euros(cadre.versPerAn)} par an, dans la limite d'un plafond de déduction d'environ{" "}
            {euros(cadre.plafond)} pour {euros(cadre.revenuNetImposable)} de revenu net imposable
            (règle du PER, à confirmer sur votre avis d'imposition). L'économie d'impôt de la première
            année est de l'ordre de {euros(cadre.economie)} ({pct(cadre.tmi)} de {euros(cadre.versPerAn)}) :
            c'est un report d'imposition, non un gain, car la sortie en capital ou en rente sera
            imposée et soumise à {pct(psPer)} de prélèvements sociaux sur les gains. Sur {cadre.horizon} ans,
            {" "}{euros(cadre.versementMensuel)} par mois représentent {euros(cadre.verse)} versés et de l'ordre de{" "}
            {euros(cadre.median)} avec {fmt(tauxNet, 1)} % net.
          </p>
          <p>
            <strong>Points de vigilance :</strong> le blocage jusqu'à la retraite (hors cas de
            déblocage anticipé prévus par la loi) ; une TMI à la retraite qui ne baisserait pas
            autant qu'espéré ; des frais de gestion pilotée à vérifier contrat par contrat.
          </p>

          <h3 id="profil-fonctionnaire">Profil 2 : le fonctionnaire de {fonct.age} ans, sans régime complémentaire significatif</h3>
          <p>
            <strong>Briques candidates :</strong> {rep(fonct)} d'un versement de {euros(fonct.versementMensuel)} par mois.{" "}
            <strong>Pourquoi :</strong> la pension civile est calculée sur le traitement indiciaire
            et ignore l'essentiel des primes ; la retraite additionnelle de la fonction publique
            en compense une partie limitée. L'écart avec le dernier revenu, souvent plus marqué
            qu'un cadre du privé sur la part de primes, est le chantier principal ; voir{" "}
            <a href="/guide/capital-retraite-objectif-et-construction">construire son capital retraite</a>.
          </p>
          <p>
            <strong>Exemple chiffré :</strong> {euros(fonct.versementMensuel)} par mois pendant{" "}
            {fonct.horizon} ans, jusqu'à un départ à {fonct.ageDepart} ans : {euros(fonct.verse)} versés et de l'ordre de{" "}
            {euros(fonct.median)} à {fmt(tauxNet, 1)} % net. Transformé en retraits sur {dureeRetraite} ans à{" "}
            {fmt(tauxDecaissement, 1)} %, ce capital soutient environ {euros(fonct.rente)} par mois avant
            fiscalité, capital épuisé à la fin. Le PER absorbe {euros(fonct.versPerAn)} par an, bien en deçà
            d'un plafond d'environ {euros(fonct.plafond)} pour {euros(fonct.revenuNetImposable)} de revenu net imposable.
          </p>
          <p>
            <strong>Points de vigilance :</strong> un horizon court impose de ne pas surdoser les
            actions ; le taux de remplacement visé doit être chiffré avec les relevés officiels
            avant d'épargner (voir <a href="/simulateur-retraite">notre simulateur</a>) ; les
            hypothèses légales de calcul de pension évoluent.
          </p>

          <h3 id="profil-independant">Profil 3 : l'indépendant de {indep.age} ans</h3>
          <p>
            <strong>Briques candidates :</strong> {rep(indep)} d'un versement de {euros(indep.versementMensuel)} par mois.{" "}
            <strong>Pourquoi :</strong> la retraite obligatoire d'un indépendant est souvent plus
            basse que celle d'un salarié à revenu égal, et il n'a ni abondement employeur ni
            épargne salariale. Le PER, déductible du bénéfice dans un plafond propre aux
            travailleurs non salariés (calculé sur le bénéfice professionnel : à faire confirmer
            par votre comptable), pèse davantage ; l'assurance-vie et le PEA fournissent la
            liquidité dont l'activité a besoin.
          </p>
          <p>
            <strong>Exemple chiffré :</strong> {euros(indep.versementMensuel)} par mois pendant {indep.horizon} ans,
            soit {euros(indep.verse)} versés et de l'ordre de {euros(indep.median)} à {fmt(tauxNet, 1)} % net. La
            moitié du versement alimente le PER ({euros(indep.versPerAn)} par an) ; à {pct(indep.tmi)} de TMI,
            l'économie d'impôt annuelle atteindrait de l'ordre de {euros(indep.economie)} si le plafond le permet.
          </p>
          <p>
            <strong>Points de vigilance :</strong> des revenus irréguliers : un versement
            programmé fixe peut devenir pesant, et la réserve de précaution passe avant le PER ;
            l'entreprise elle-même est déjà un actif concentré, ce qui plaide pour diversifier
            ailleurs.
          </p>

          <h3 id="profil-proche">Profil 4 : le salarié de {proche.age} ans proche du départ</h3>
          <p>
            <strong>Briques candidates :</strong> {rep(proche)} des nouveaux versements ({euros(proche.versementMensuel)} par mois),
            sur un capital déjà investi de {euros(proche.capitalInitial)}.{" "}
            <strong>Pourquoi :</strong> avec {proche.horizon} ans devant soi, la question n'est plus
            de maximiser mais de protéger : la déduction du PER a encore un effet immédiat, et
            l'assurance-vie sert de poche de liquidité et d'outil de rachats programmés. Voir{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a> et{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">que faire en cas de krach avant la retraite</a>.
          </p>
          <p>
            <strong>Exemple chiffré :</strong> {euros(proche.capitalInitial)} déjà placés et {euros(proche.versementMensuel)} par
            mois pendant {proche.horizon} ans conduisent à de l'ordre de {euros(proche.median)} à {fmt(tauxNet, 1)} %
            net ({euros(proche.verse)} versés). Si {partActions} % de ce capital ({euros(baseActions)}) est en actions et
            subit {fmt(sequenceCourte[0], 0)} % puis {fmt(sequenceCourte[1], 0)} % juste avant le départ, cette
            part tombe à {euros(apresChoc)} : une perte de {euros(perteChoc)}, soit {fmt(perteChocPct, 1)} % du
            capital total. C'est le risque de séquence, qui ne se rattrape pas avec le temps quand on s'apprête à retirer.
          </p>
          <p>
            <strong>Points de vigilance :</strong> après {AV_RACHAT.dureeTauxReduitAnnees} ans de contrat, la
            fiscalité des gains d'assurance-vie devient plus douce : l'ancienneté de la poche d'assurance-vie compte
            autant que son montant. Anticiper la TMI de retraite aide aussi à juger si la déduction du PER garde un
            intérêt.
          </p>

          <h3 id="profil-couple">Profil 5 : le couple de {couple.age} ans avec résidence principale et patrimoine immobilier</h3>
          <p>
            <strong>Briques candidates :</strong> {rep(couple)} d'un versement de {euros(couple.versementMensuel)} par mois, sur{" "}
            {euros(couple.capitalInitial)} déjà investis ; une SCPI ou un bien locatif restent des compléments
            possibles, à ne pas ajouter par défaut (voir{" "}
            <a href="/guide/capitaliser-immobilier-ou-bourse-retraite">immobilier ou bourse pour capitaliser</a>).{" "}
            <strong>Pourquoi :</strong> la résidence principale ne produit pas de revenu et reste difficile à
            mobiliser ; le patrimoine financier est le seul à pouvoir servir de revenu complémentaire flexible. Un
            capital déjà largement immobilier plaide pour diversifier vers des actifs liquides.
          </p>
          <p>
            <strong>Exemple chiffré :</strong> {euros(couple.capitalInitial)} plus {euros(couple.versementMensuel)} par mois sur {couple.horizon} ans :
            {" "}{euros(couple.verse)} versés et de l'ordre de {euros(couple.median)} à {fmt(tauxNet, 1)} % net. Pour un couple marié ou pacsé soumis à imposition commune, l'abattement annuel
            sur les gains d'assurance-vie après {AV_RACHAT.dureeTauxReduitAnnees} ans est de {euros(abattAvCouple)} (contre {euros(FISCALITE.avAbattementAnnuelSeul)} pour une personne seule), avec {pct(psAv)} de prélèvements
            sociaux sur les gains ; chaque conjoint peut aussi ouvrir son propre PEA, plafonné à {euros(plafondPea)} de versements.
          </p>
          <p>
            <strong>Points de vigilance :</strong> la transmission : pour l'assurance-vie, l'abattement par
            bénéficiaire est de {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} sur les primes versées avant 70 ans, ce
            qui pèse dans l'arbitrage avec l'immobilier ; la rédaction de la clause bénéficiaire ; et le régime
            matrimonial, à faire valider par un notaire.
          </p>

          <ARetenir
            points={[
              "Le meilleur choix dépend de six critères : objectif, horizon, TMI, tolérance à la perte, liquidité, transmission.",
              `Une TMI de ${pct(cadre.tmi)} rend souvent la déduction du PER déterminante ; une TMI basse la rend secondaire.`,
              "Plus l'horizon est court, moins on peut se permettre le risque de séquence.",
              "Un patrimoine déjà très immobilier plaide pour diversifier vers des actifs financiers liquides.",
            ]}
          />

          <h2 id="recap">Quel tableau récapitulatif et quel ordre de priorité par profil ?</h2>
          <Reponse>
            L'ordre de priorité décrit la séquence dans laquelle une brique mérite d'être
            envisagée, jamais une obligation. Il suit un principe constant : réserve de précaution
            d'abord, puis la brique que la TMI ou l'horizon rend la plus utile, puis les poches
            flexibles. Chaque ordre se discute au cas par cas.
          </Reponse>
          <Tableau
            legende={`Profil → briques → ordre de priorité (illustratif, hypothèses de ${V6_MEILLEURES.maj})`}
            colonnes={["Profil", "Briques candidates", "Ordre de priorité à étudier", "Versé / capital illustratif"]}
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
            <li>Choisir la brique principale selon la TMI et l'horizon, puis la ou les briques de liquidité.</li>
            <li>Vérifier les frais de chaque enveloppe avec la <a href="/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation">grille de notation chiffrée</a>.</li>
            <li>Réviser une fois par an, et à chaque changement de situation.</li>
          </ol>

          <h2 id="difference">En quoi cette page diffère-t-elle du comparatif des enveloppes ?</h2>
          <Reponse>
            Le comparatif des enveloppes part de l'objectif (consommer, transmettre, rester
            polyvalent) et classe chaque enveloppe selon ce qu'elle fait de mieux. Cette page part
            de la personne : elle assemble plusieurs enveloppes pour un profil donné, puis chiffre
            cet assemblage sur la durée.
          </Reponse>
          <p>
            Les deux lectures se complètent : la première éclaire le rôle de chaque enveloppe ; la
            seconde montre ce que cela donne pour un cadre, un indépendant ou un couple. Pour le
            face-à-face technique, voir <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>,{" "}
            <a href="/guide/pea-ou-per-pour-la-retraite">PEA ou PER</a> et, pour assembler les trois, la{" "}
            <a href="/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision">matrice de décision PER, assurance-vie, PEA, SCPI</a>.
          </p>

          <h2 id="sensibilite">Que change un autre rendement ?</h2>
          <Reponse>
            Le rendement est l'hypothèse la plus incertaine : à {fmt(rBas, 1)} %, {fmt(taux, 1)} % ou{" "}
            {fmt(rHaut, 1)} % brut, le capital d'un même plan varie dans un rapport de l'ordre de un
            à un et demi sur vingt ans. Les chiffres ci-dessous sont une sensibilité d'hypothèses, jamais une
            prévision.
          </Reponse>
          <Tableau
            legende={`Capital final selon le rendement brut, après ${fmt(frais, 1)} % de frais annuels (illustratif)`}
            colonnes={["Profil", `Défavorable (${fmt(rBas, 1)} %)`, `Médian (${fmt(taux, 1)} %)`, `Favorable (${fmt(rHaut, 1)} %)`]}
            lignes={profils.map((p) => [p.libelle, euros(p.bas), euros(p.median), euros(p.haut)])}
          />
          <p>
            Ces trois scénarios ne sont ni des plus-bas ni des plus-hauts possibles : un
            repli prolongé ou une inflation plus forte pourraient faire pire. Pour tester vos
            propres chiffres, utilisez le <a href="/simulateur-retraite">simulateur de retraite</a>.
          </p>

          <PourQui
            titrePour="Quand une combinaison PER + assurance-vie + PEA a du sens"
            titrePasPour="Quand attendre ou la simplifier"
            pour={[
              "L'horizon dépasse une dizaine d'années et la réserve de précaution est constituée.",
              "La TMI actuelle est nettement supérieure à celle attendue à la retraite.",
              "Vous acceptez qu'une partie des sommes soit bloquée ou fluctue.",
            ]}
            pasPour={[
              "La réserve de précaution n'existe pas encore.",
              "Un projet à court terme (apport, travaux) mobilisera les sommes.",
              "Les frais de l'ensemble dépassent ce que les gains attendus justifient.",
            ]}
          />

          <h2 id="inconnu">Que ne savons-nous pas, et quelles erreurs éviter ?</h2>
          <Reponse>
            Nous ne savons ni les rendements futurs, ni la fiscalité des prochaines années, ni la
            situation de la personne derrière le profil. Les erreurs les plus fréquentes viennent
            de là : adopter une combinaison sans la tester sur sa propre TMI, son propre horizon et
            ses propres frais.
          </Reponse>
          <ul>
            <li>Choisir l'enveloppe avant l'objectif (par exemple un PER « parce que tout le monde en parle »).</li>
            <li>Ignorer la TMI de retraite : une déduction n'est qu'un report si l'impôt de sortie est équivalent.</li>
            <li>Négliger les frais cumulés : l'écart de {fmt(B.fraisAnnuelsGrille[1], 1)} % à {fmt(B.fraisAnnuelsGrille[3], 1)} % par an pèse lourd sur vingt ans (voir <a href="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite">l'effet des frais sur vingt ans</a>).</li>
            <li>Concentrer sur l'immobilier déjà possédé et sous-doter les actifs liquides.</li>
            <li>Rester sur un horizon de départ théorique sans tenir compte de la durée de cotisation réelle.</li>
          </ul>
          <p>
            Pour un panorama des écueils, voir <a href="/guide/sept-erreurs-plan-capitalisation-retraite">les sept erreurs d'un plan de capitalisation</a>{" "}
            et <a href="/guide/inconvenients-retraite-par-capitalisation">les inconvénients de la retraite par capitalisation</a>.
          </p>

          <h2 id="methode">Quelle méthode, et quelles limites ?</h2>
          <Reponse>
            Nous avons retenu six critères, bâti cinq profils composites aux versements, durées et
            revenus affichés, calculé les exemples avec une formule de capitalisation mensuelle et
            des frais retranchés du rendement. Aucune donnée de satisfaction de clients n'a été
            utilisée. Date de l'analyse : {B.maj}.
          </Reponse>
          <ul>
            <li><strong>Ce que la méthode mesure :</strong> l'effet de versements réguliers, d'un horizon et de frais sur un capital illustratif, et l'ordre des briques selon la TMI.</li>
            <li><strong>Ce qu'elle ne mesure pas :</strong> la performance réelle d'un contrat, la qualité d'un conseiller ou d'une plateforme, la satisfaction des clients, le risque propre à un fonds.</li>
            <li><strong>Limites :</strong> le rendement est supposé constant (il ne l'est jamais), la fiscalité de sortie n'est pas déduite des capitaux illustratifs, le plafond du PER d'un salarié est calculé selon la règle de droit commun et doit être confirmé sur votre avis d'imposition, les règles fiscales peuvent changer. Les valeurs de frais et de rendement sont des ordres de grandeur (hypothèses de {B.maj}).</li>
            <li><strong>Aucun produit n'est nommé</strong> : les profils parlent d'enveloppes ; aucun avis de client n'est cité ou inventé.</li>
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

          <h2 id="synthese">Que retenir de notre analyse ?</h2>
          <p>
            Il n'existe pas de meilleure façon de capitaliser pour sa retraite, mais il existe des
            combinaisons cohérentes avec une situation. À {pct(cadre.tmi)} de TMI, la déduction du
            PER devient un levier important ; à l'approche du départ, la gestion du risque de séquence passe
            devant la recherche de rendement ; pour un indépendant, la liquidité et la réserve précèdent
            l'épargne bloquée ; pour un couple déjà propriétaire, la diversification hors immobilier
            compte autant que l'effort mensuel. Les chiffres de cette page sont des illustrations : leur
            seule vocation est de montrer l'ordre de grandeur de chaque levier, pas de promettre un
            résultat. Les enveloppes sont des outils, la méthode consiste à partir de l'objectif et à
            vérifier les frais avant de choisir.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/retraite-par-capitalisation", "Hub retraite par capitalisation"],
              ["/guide/meilleure-enveloppe-retraite", "Quelle est la meilleure enveloppe pour préparer sa retraite ?"],
              ["/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation", "Grille de notation : PER, assurance-vie, courtier PEA, SCPI"],
              ["/guide/combien-coute-une-retraite-par-capitalisation", "Combien coûte une retraite par capitalisation ?"],
              ["/bilan-retraite", "Faire un bilan retraite personnalisé"],
            ]}
          />

          <Sources sources={pickSources("spPerDeduction", "spAvRachat", "spPea", "spPrelevementsSociaux", "infoRetraite", "rafp", "amfEpargnants")} />

          <div className="note">
            <p>
              Contenu pédagogique et général, sans lien avec un cas réel, qui ne constitue ni un conseil
              personnalisé ni une recommandation d'investissement. Les hypothèses (décembre 2026) sont
              des ordres de grandeur indicatifs ; les règles fiscales peuvent évoluer. Les rendements
              passés ne préjugent pas des rendements futurs : tout placement comporte un risque de perte
              en capital.
            </p>
          </div>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Un regard extérieur sur votre propre combinaison, sans engagement" />
    </>
  );
}
