import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S02 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideAvocats.meta.js";

const fr = (n, d = 2) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const nb = (n) => n.toLocaleString("fr-FR");

// Cotisation complémentaire : chaque tranche de revenu est taxée à son propre taux.
function cotisationComplementaire(revenu, taux) {
  let reste = revenu;
  let bas = 0;
  let total = 0;
  C.trancheComplementaire.forEach((haut, i) => {
    const part = Math.max(0, Math.min(reste, haut - bas));
    total += (part * taux[i]) / 100;
    reste -= part;
    bas = haut;
  });
  return total;
}

export default function GuideAvocats() {
  const revenu = C.exempleRevenuNet;
  const forfaitBase = C.forfaitBase.an6etPlus;
  const propBase = (Math.min(revenu, C.plafondBaseProportionnelle) * C.tauxBaseProportionnelle) / 100;
  const compC1 = cotisationComplementaire(revenu, C.tauxClasse1);
  const compC2 = cotisationComplementaire(revenu, C.tauxClasse2);
  const invDeces = C.forfaitInvaliditeDeces.an5etPlus;
  const totalC1 = forfaitBase + propBase + compC1 + invDeces;
  const pointsPour1000 = C.exempleCotisationPoints / C.coutPoint;
  const pensionPour1000 = pointsPour1000 * C.valeurPoint;
  const pointsCompC1 = compC1 / C.coutPoint;
  const pensionCompC1 = pointsCompC1 * C.valeurPoint;
  const baseMensuelle = C.pensionBaseEntiere / 12;
  const exTrimestres = 146;
  const exPensionBase = (C.pensionBaseEntiere / C.trimestresTauxPleinNes1969) * exTrimestres;
  const decoteMaxPct = C.decoteParTrimestrePct * C.decoteMaxTrimestresBase;

  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="À la CNBF, la retraite de base est la même pour tous les avocats, quel que soit le revenu. Le reste se joue sur la complémentaire et sur ce que vous mettez de côté."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un avocat à taux plein touche une retraite de base de {euros(C.pensionBaseEntiere)} par an en {C.annee}, qu'il ait gagné peu ou beaucoup : c'est un forfait, fixé par la CNBF. Seule la retraite complémentaire, en points, suit les revenus. Plus vos honoraires sont élevés, plus l'écart avec la pension se creuse, et plus la question d'une épargne personnelle se pose tôt.
          </EnBref>
          <Sommaire
            items={[
              ["caisse", "La CNBF, une caisse à part"],
              ["base", "La retraite de base : le même montant pour tous"],
              ["complementaire", "La complémentaire : des points selon vos revenus"],
              ["cotisations", "Ce que vous versez à la CNBF en 2026"],
              ["depart", "Quand quitter le barreau ?"],
              ["invalidite", "Arrêt de travail, invalidité, décès"],
              ["statuts", "Collaborateur, associé, salarié : qu'est-ce qui change ?"],
              ["cumul-rachat", "Continuer à exercer, racheter des trimestres"],
              ["epargne", "Épargner en plus de la CNBF"],
              ["cabinet", "Faut-il compter sur la vente du cabinet ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="CNBF">
            Caisse nationale des barreaux français, organisme de sécurité sociale des avocats : elle recouvre leurs cotisations et leur sert les pensions de retraite de base et complémentaire ainsi que les prestations d'invalidité et de décès.
          </Definition>

          <h2 id="caisse">La CNBF, une caisse à part</h2>
          <Reponse>
            Dès votre prestation de serment et votre inscription au barreau, vous êtes affilié à la CNBF, la Caisse nationale des barreaux français. Elle gère votre retraite de base, votre complémentaire et l'invalidité-décès. Elle est autonome : son régime de base n'est pas celui de la CNAVPL, commun aux autres libéraux.
          </Reponse>
          <p>
            Un médecin ou un architecte cotise à la base commune de la CNAVPL, puis à la complémentaire de sa propre caisse. Les avocats ont gardé leur propre régime de base, qui compte en trimestres et verse un forfait. Méfiez-vous donc des simulateurs et des articles écrits pour « les libéraux » en général. Le <LienPL slug="comparatif-caisses-retraite-liberaux">comparatif des caisses de retraite des libéraux</LienPL> montre ce qui sépare la CNBF des autres.
          </p>

          <h2 id="base">La retraite de base : le même montant pour tous</h2>
          <Reponse>
            La CNBF fixe chaque année un montant forfaitaire, sans aucun lien avec le revenu de l'avocat. Vous le touchez en entier si vous avez la durée d'assurance requise, de 166 à 172 trimestres selon votre année de naissance. S'il en manque, la pension est calculée au prorata des trimestres.
          </Reponse>
          <p>
            Le barème {C.annee} fixe ce forfait à <strong>{euros(C.pensionBaseEntiere)} par an</strong>, soit environ {euros(Math.round(baseMensuelle))} bruts par mois, après une revalorisation de {fr(C.revalorisationBasePct, 2)} % au 1<sup>er</sup> janvier {C.annee}. La CNBF donne l'exemple d'un avocat né en 1968 : avec {C.trimestresTauxPleinNes1969} trimestres il touche ce montant, avec 146 trimestres il touche {euros(Math.round(exPensionBase))} ({euros(C.pensionBaseEntiere)} ÷ {C.trimestresTauxPleinNes1969} × 146). L'ancienne règle dite « des quinze ans » ne s'applique plus aux pensions liquidées depuis le 1<sup>er</sup> janvier 2017.
          </p>
          <p>
            À carrière égale, un avocat qui déclarait 60 000 € et un autre qui en déclarait 300 000 ont la même retraite de base. Pour le premier, elle pèse lourd dans le revenu à remplacer. Pour le second, presque tout dépend de la complémentaire et de son épargne. La CNBF ne publie, dans les pages que nous avons consultées, ni pension moyenne ni taux de remplacement. Les repères disponibles pour les libéraux sont dans <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.
          </p>

          <h2 id="complementaire">La complémentaire : des points selon vos revenus</h2>
          <Reponse>
            Chaque année, vous cotisez un pourcentage de votre revenu, par tranches et selon la classe que vous avez choisie. La CNBF divise cette cotisation par le coût d'acquisition du point pour calculer vos points. À la retraite, votre pension annuelle est le total de vos points multiplié par la valeur de service du point.
          </Reponse>
          <Definition terme="Valeur de service et coût d'acquisition du point">
            la valeur de service est ce que rapporte un point chaque année à la retraite ; le coût d'acquisition est ce qu'il faut cotiser pour en obtenir un. La CNBF fixe les deux tous les ans.
          </Definition>
          <p>
            En {C.annee}, un point coûte {fr(C.coutPoint, 4)} € et rapporte {fr(C.valeurPoint, 4)} € par an (valeur au 1<sup>er</sup> janvier). Ainsi, {euros(C.exempleCotisationPoints)} de cotisation complémentaire donnent environ {fr(pointsPour1000, 0)} points, soit {euros(Math.round(pensionPour1000))} de pension annuelle brute <em>aux valeurs de {C.annee}</em>. Les deux valeurs changent chaque année : ce calcul donne le rendement d'aujourd'hui, il ne prédit pas votre pension.
          </p>
          <p>
            La complémentaire se demande au même âge et au même taux que la base. S'il vous manque des trimestres tous régimes confondus, elle peut donc subir la même minoration, 1,25 % par trimestre dans la limite de 25 %. La majoration de 10 % pour trois enfants s'y applique aussi, pour les pensions prenant effet depuis le 1<sup>er</sup> janvier 2024.
          </p>

          <h2 id="cotisations">Ce que vous versez à la CNBF en 2026</h2>
          <Reponse>
            Un avocat non salarié paie quatre choses : un forfait de base qui augmente avec l'ancienneté, {fr(C.tauxBaseProportionnelle, 1)} % de son revenu net jusqu'à un plafond, la complémentaire par tranches selon sa classe, et un forfait invalidité-décès. Les cotisations sont d'abord provisionnelles, puis régularisées sur le revenu réel.
          </Reponse>
          <Tableau
            legende={`Barème CNBF ${C.annee} : cotisations de l'avocat non salarié (source : CNBF)`}
            colonnes={["Régime", "Cotisation", "Détail"]}
            lignes={[
              ["Base, part forfaitaire", `${euros(C.forfaitBase.an1)} / ${euros(C.forfaitBase.an2)} / ${euros(C.forfaitBase.an3)} / ${euros(C.forfaitBase.an4et5)} / ${euros(C.forfaitBase.an6etPlus)}`, "Années 1, 2, 3, 4 et 5, puis 6e année et suivantes (ou avocat de 65 ans et plus)"],
              ["Base, part proportionnelle", `${fr(C.tauxBaseProportionnelle, 1)} % du revenu net`, `Dans la limite de ${euros(C.plafondBaseProportionnelle)} de revenu ; assiette provisoire de ${C.assietteDebutPassPct} % du PASS pour les 1re et 2e années`],
              ["Complémentaire, classe 1", C.tauxClasse1.map((t) => fr(t, 1) + " %").join(" / "), `Taux appliqués à chacune des 5 tranches de revenu, jusqu'à ${euros(C.trancheComplementaire[4])}`],
              ["Complémentaire, classe 2", C.tauxClasse2.map((t) => fr(t, 1) + " %").join(" / "), "Mêmes tranches ; classe choisie dans l'espace personnel en janvier"],
              ["Invalidité-décès", `${euros(C.forfaitInvaliditeDeces.an1a4)} (années 1 à 4) ou ${euros(C.forfaitInvaliditeDeces.an5etPlus)}`, `Forfait ; le barreau verse en outre ${euros(C.forfaitInvaliditeDeces.partBarreau)} par avocat non salarié`],
            ]}
          />
          <p>
            <strong>Exemple.</strong> Prenons un avocat fictif, inscrit depuis plus de cinq ans, avec un revenu net de {euros(revenu)} et le barème {C.annee}. Sa base lui coûte {euros(forfaitBase)} + {euros(Math.round(propBase))} = {euros(Math.round(forfaitBase + propBase))}. Sa complémentaire revient à environ {euros(Math.round(compC1))} en classe 1 et {euros(Math.round(compC2))} en classe 2, chaque tranche étant taxée à son propre taux. C'est notre lecture du barème en cinq tranches ; le simulateur officiel de la CNBF, dans l'espace avocats de cnbf.fr, permet de la confirmer. Avec {euros(invDeces)} d'invalidité-décès, il verse au total environ {euros(Math.round(totalC1))} par an en classe 1, hors contribution équivalente aux droits de plaidoirie, prélèvements sociaux et autres cotisations.
          </p>
          <p>
            Que lui rapporte cette année de cotisation ? En classe 1, les {euros(Math.round(compC1))} de complémentaire donnent environ {fr(pointsCompC1, 0)} points, soit {euros(Math.round(pensionCompC1))} de pension annuelle brute aux valeurs {C.annee}.
          </p>
          <p>
            Vous payez au 30 avril, en une fois, en paiement fractionné ou par prélèvement. Le premier calcul se fonde sur le revenu de l'avant-dernière année, puis il est révisé et régularisé : après une bonne année, gardez de la trésorerie pour le rattrapage. Un retard coûte une majoration de 5 %, puis 0,6 % par trimestre, selon la CNBF. Les cotisations des autres libéraux sont détaillées dans <LienPL slug="cotisations-retraite-liberaux-regimes" />.
          </p>

          <h2 id="depart">Quand quitter le barreau ?</h2>
          <Reponse>
            À partir de la génération 1969, l'âge légal est de {C.ageLegalNes1969} ans, et le taux plein demande {C.trimestresTauxPleinNes1969} trimestres tous régimes, ou d'attendre {C.ageTauxPleinAuto} ans. À défaut, la décote est de {fr(C.decoteParTrimestrePct)} % par trimestre manquant. Vous devez en principe avoir quitté le barreau pour toucher votre pension.
          </Reponse>
          <Tableau
            legende="Âge légal et durée d'assurance pour le taux plein (extrait, source : CNBF)"
            colonnes={["Année de naissance", "Âge légal", "Trimestres pour le taux plein"]}
            lignes={[
              ["1962", "62 ans et 6 mois", "169"],
              ["1963", "62 ans et 9 mois", "170"],
              ["1964", "62 ans et 9 mois", "171"],
              ["1966", "63 ans et 3 mois", "172"],
              ["1968", "63 ans et 9 mois", "172"],
              ["À partir de 1969", `${C.ageLegalNes1969} ans`, `${C.trimestresTauxPleinNes1969}`],
            ]}
          />
          <p>
            La décote est définitive. Elle peut atteindre {C.decoteMaxTrimestresBase} trimestres pour la base, soit {fr(decoteMaxPct, 0)} %, et se calcule sur le critère qui vous est le plus favorable, durée ou âge du taux plein. La surcote, {fr(C.surcoteParTrimestrePct)} % par trimestre cotisé au-delà, ne porte que sur la retraite de base : elle profite donc peu à un avocat dont la pension vient surtout de la complémentaire.
          </p>
          <p>
            La pension prend effet au premier jour d'un trimestre civil, et votre demande doit parvenir à la CNBF avant la fin du trimestre précédent. Une demande envoyée trop tard décale le départ d'un trimestre. Pour les règles générales, voir <Link to="/guide/surcote-decote-retraite">la surcote et la décote</Link> et <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ et la durée d'assurance</Link>.
          </p>

          <h2 id="invalidite">Arrêt de travail, invalidité, décès</h2>
          <Reponse>
            Pendant les 90 premiers jours d'arrêt, c'est le contrat de prévoyance de votre barreau qui paie. La CNBF prend ensuite le relais avec {euros(C.indemniteJournaliere)} par jour, puis une pension d'invalidité permanente. En cas de décès en activité, elle prévoit un capital de {euros(C.capitalDeces)} et une allocation aux orphelins.
          </Reponse>
          <p>
            La pension d'invalidité permanente vaut la moitié de la retraite de base entière, ou de la retraite de base proportionnelle au-delà de 20 ans d'ancienneté. Elle peut être versée jusqu'à 62 ans et complétée par le contrat du barreau. Il faut au moins 12 mois d'affiliation, un arrêt total d'activité et des cotisations à jour. Le capital-décès n'est pas imposable et se règle hors succession.
          </p>
          <p>
            Rapportez ces montants à vos charges de cabinet et à votre train de vie : si l'écart est grand, une prévoyance individuelle est à examiner, séparément de la retraite. La CNBF présente aussi sur son site les règles du conjoint collaborateur, son aide sociale et la contribution équivalente aux droits de plaidoirie, que nous ne traitons pas ici.
          </p>

          <h2 id="statuts">Collaborateur, associé, salarié : qu'est-ce qui change ?</h2>
          <Reponse>
            Tous cotisent à la CNBF. Ce qui change, c'est la base de calcul et qui paie. L'avocat salarié cotise sur son salaire brut, avec un partage entre l'employeur et lui. Celui qui exerce à titre libéral, collaborateur libéral compris, cotise sur son revenu professionnel et règle lui-même ses cotisations.
          </Reponse>
          <p>
            Le formulaire d'affiliation de la CNBF distingue trois modes d'exercice : libéral, salarié et associé. Pour l'avocat salarié, la cotisation de base comprend le forfait et {fr(C.tauxBaseProportionnelle, 1)} % du salaire brut dans la limite d'un plafond, et il supporte 40 % des cotisations.
          </p>
          <p>
            C'est pour l'associé que le sujet se complique. Dans une SELARL, une SELAS ou une autre structure, vos droits dépendent de votre qualification sociale (travailleur non salarié ou assimilé salarié) et de la part de rémunération par rapport aux dividendes. Le guide <LienPL slug="societe-exercice-selarl-sasu-retraite" /> compare les cas. Faites confirmer le vôtre par la CNBF et l'Urssaf.
          </p>

          <h2 id="cumul-rachat">Continuer à exercer, racheter des trimestres</h2>
          <Reponse>
            Jusqu'au 31 décembre 2026, vous pouvez toucher votre pension CNBF et continuer à exercer si vous avez le taux plein et avez liquidé vos droits dans tous les régimes. Pour les pensions prenant effet à partir du {C.cumulReformeDate}, la loi de financement de la sécurité sociale pour 2026 change la règle et fixe des plafonds de revenus.
          </Reponse>
          <p>
            Dans le régime actuel, l'avocat retraité qui exerce continue de cotiser. Il acquiert de nouveaux droits en retraite de base, aucun en complémentaire. Pour 2027, la CNBF a annoncé que les décrets d'application étaient parus au Journal officiel du 3 novembre 2026 et qu'elle mettrait à jour sa fiche pratique. Lisez cette fiche, avec ses paliers d'âge et ses plafonds, avant de choisir entre un départ fin 2026 et un départ en 2027. Le principe général est expliqué dans <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">notre guide du cumul emploi-retraite</Link>.
          </p>
          <p>
            Les études de droit et les débuts de carrière laissent parfois des trimestres vides. Entre 20 et 66 ans, la CNBF permet d'en racheter jusqu'à {C.rachatTrimestresMax}, pour des études supérieures diplômantes ou des années sans validation de 4 trimestres, à condition de n'avoir cotisé à aucun régime. Vous pouvez relever seulement la durée d'assurance tous régimes, ou ajouter aussi des droits dans le régime. Un arrêté fixe le prix, selon l'âge et l'option, et la CNBF indique qu'il est déductible des revenus professionnels. Voir aussi <Link to="/guide/combien-coute-rachat-trimestres-retraite">le coût d'un rachat de trimestres</Link>.
          </p>

          <h2 id="epargne">Épargner en plus de la CNBF</h2>
          <Reponse>
            Le PER est le premier à regarder si vous êtes fortement imposé, car ses versements se déduisent, mais l'argent est bloqué jusqu'à la retraite. L'assurance-vie reste disponible. L'immobilier et l'épargne logée dans votre société sont deux autres possibilités. Le Madelin, lui, n'est plus souscriptible depuis le {C.dateFermetureMadelin}.
          </Reponse>
          <Tableau
            legende="Quatre façons d'épargner en plus de la CNBF"
            colonnes={["Placement", "Ce qu'elle permet", "Contreparties à examiner"]}
            lignes={[
              ["PER individuel", "Versements en principe déductibles du revenu imposable dans des plafonds ; sortie en capital ou en rente à la retraite", "Épargne bloquée jusqu'à la retraite sauf cas de déblocage prévus par la loi ; imposition à la sortie ; frais et risque de perte en capital sur les supports en unités de compte"],
              ["Assurance-vie", "Épargne disponible, avec un cadre fiscal et successoral spécifique", "Pas de déduction à l'entrée ; frais ; capital non garanti sur les unités de compte ; fiscalité des gains au rachat"],
              ["Immobilier (SCPI, LMNP…)", "Diversification patrimoniale, revenus potentiels", "Illiquidité, vacance, frais, fiscalité des revenus et plus-values, risque de perte en capital"],
              ["Épargne en société", "Selon la structure, possibilité de loger une partie de l'épargne dans la société", "Fiscalité et traitement social spécifiques ; dépend du statut de l'associé"],
            ]}
          />
          <p>
            Vos cotisations CNBF sont déjà déductibles du revenu professionnel. L'épargne volontaire a ses propres plafonds, qui dépendent de votre revenu et de vos autres cotisations : les règles sont dans <LienPL slug="per-madelin-liberaux" />. Si vous avez encore un vieux contrat, lisez <Link to="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour un indépendant</Link>. Pour l'argent que vous voulez garder disponible, voir <LienPL slug="assurance-vie-scpi-lmnp-liberaux" />. Le <Link to="/simulateur-retraite">simulateur retraite</Link> vous aidera à fixer un montant avant de choisir un contrat.
          </p>

          <h2 id="cabinet">Faut-il compter sur la vente du cabinet ?</h2>
          <Reponse>
            Pas pour boucler votre budget. Le prix d'un cabinet peut compléter votre retraite, mais il dépend d'un repreneur, du mode de transmission, de la valorisation et de la fiscalité, que vous ne maîtrisez pas. Estimez votre pension sans lui, puis examinez la vente à part, comme un supplément possible.
          </Reponse>
          <p>
            Vendre, intégrer un collaborateur ou se retirer progressivement n'a pas le même effet sur l'impôt, sur le cumul et sur la date de départ. Le guide <LienPL slug="transmission-cabinet-patientele-retraite" /> expose les principes, à compléter par l'avis d'un confrère fiscaliste.
          </p>

          <ARetenir
            points={[
              `${euros(C.pensionBaseEntiere)} par an à taux plein en ${C.annee} : c'est toute la retraite de base d'un avocat, quel que soit son revenu.`,
              "Le reste vient des points de la complémentaire, dont la CNBF fixe le coût et la valeur chaque année.",
              `Si vous comptez exercer après votre retraite, comparez les règles avant et après le ${C.cumulReformeDate}.`,
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "CNBF — Barème des cotisations et prestations 2026", url: "https://www.cnbf.fr/wp-content/uploads/2026/01/Bareme-CNBF-2026.01.01.pdf" },
              { label: "CNBF — Les cotisations de l'avocat non-salarié", url: "https://www.cnbf.fr/espace-avocats/les-cotisations/les-cotisations-de-lavocat-non-salarie/" },
              { label: "CNBF — La préparation de la retraite", url: "https://www.cnbf.fr/espace-avocats/les-droits/la-preparation-de-la-retraite/" },
              { label: "CNBF — Demande de liquidation, calcul des droits", url: "https://www.cnbf.fr/espace-avocats/les-droits/demande-de-liquidation-calcul-des-droits/" },
              { label: "CNBF — Le cumul emploi-retraite", url: "https://www.cnbf.fr/espace-avocats/les-droits/le-cumul-emploi-retraite/" },
              { label: "CNBF — Rachat de trimestre", url: "https://www.cnbf.fr/espace-avocats/les-droits/rachat-de-trimestre/" },
              { label: "CNBF — L'invalidité-décès", url: "https://www.cnbf.fr/espace-avocats/les-droits/linvalidite-deces/" },
              { label: "CNBF — Les cotisations de l'avocat salarié et de son employeur", url: "https://www.cnbf.fr/espace-avocats/les-cotisations/les-cotisations-de-lavocat-salarie-et-de-son-employeur/" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "pension-moyenne-taux-remplacement-liberaux",
              "per-madelin-liberaux",
              "societe-exercice-selarl-sasu-retraite",
              "transmission-cabinet-patientele-retraite",
              "comparatif-caisses-retraite-liberaux",
              "assurance-vie-scpi-lmnp-liberaux",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension de retraite"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite d'avocat." />
    </>
  );
}
