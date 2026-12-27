import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S04 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideExpertsComptables.meta.js";

const fr = (n, d = 2) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const nb = (n) => n.toLocaleString("fr-FR");

export default function GuideExpertsComptables() {
  const classeA = C.classes[0];
  const classeC = C.classes[2];
  const classeD = C.classes[3];
  const classeI = C.classes[8];
  const pensionClasseD = classeD[4] * C.complementaire.valeurPoint;
  const pensionClasseC = classeC[4] * C.complementaire.valeurPoint;
  const coutPointClasseD = classeD[3] / classeD[4];
  const baseT1Max = (C.pass * C.base.tauxT1) / 100;
  const baseT2Max = ((C.base.plafondT2 - C.pass) * C.base.tauxT2) / 100;

  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="À la CAVEC, votre revenu vous place dans l'une des neuf classes de la complémentaire. Barème 2026 complet, points obtenus, âge de départ et règles propres aux associés de cabinet."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            experts-comptables et commissaires aux comptes cotisent à la CAVEC. La retraite de base prélève 8,73 % des revenus jusqu'à {euros(C.pass)} en {C.annee}. La complémentaire fonctionne par classes : neuf cotisations forfaitaires, de {euros(classeA[3])} à {euros(classeI[3])} par an, converties en points qui valent chacun {fr(C.complementaire.valeurPoint, 4)} € de pension annuelle en {C.annee}, selon la CAVEC. Une prévoyance obligatoire complète l'ensemble.
          </EnBref>
          <Sommaire
            items={[
              ["caisse", "Que gère la CAVEC, et pour qui ?"],
              ["base", "Combien rapporte le régime de base ?"],
              ["complementaire", "Comment les classes de la complémentaire donnent-elles des points ?"],
              ["cotisations", "Quelle classe pour quel revenu en 2026 ?"],
              ["depart", "Pourquoi 65 et 67 ans comptent-ils tous les deux ?"],
              ["prevoyance", "Que verse la prévoyance en cas d'arrêt ou de décès ?"],
              ["cumul", "Peut-on garder des missions après la retraite ?"],
              ["reversion", "Que touche le conjoint en cas de décès ?"],
              ["societe", "Associé d'une société d'expertise comptable : qu'est-ce qui change ?"],
              ["epargne", "Où placer l'épargne de complément ?"],
              ["cabinet", "Peut-on compter sur la vente du cabinet ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="CAVEC">
            Caisse d'assurance vieillesse des experts-comptables et des commissaires aux comptes. Elle encaisse les cotisations et verse les pensions de base et complémentaire, ainsi que les prestations d'invalidité et de décès.
          </Definition>

          <h2 id="caisse">Que gère la CAVEC, et pour qui ?</h2>
          <Reponse>
            La CAVEC gère toute la retraite obligatoire des experts-comptables et des commissaires aux comptes. La complémentaire en points et la prévoyance invalidité-décès lui sont propres. Le régime de base, lui, relève de la CNAVPL et suit les mêmes règles pour tous les libéraux ; la CAVEC s'en occupe pour ses affiliés.
          </Reponse>
          <p>
            La caisse compte environ 22 000 cotisants et plus de 11 000 retraités, d'après les chiffres clés de son site, qui ne sont pas datés. Nous n'avons pas trouvé de pension moyenne dans ses publications. Pour la comparer aux autres caisses, voir le <LienPL slug="comparatif-caisses-retraite-liberaux">comparatif des caisses de retraite des libéraux</LienPL>.
          </p>

          <h2 id="base">Combien rapporte le régime de base ?</h2>
          <Reponse>
            Un point de base rapporte {fr(C.base.valeurPoint, 4)} € de pension annuelle au 1er janvier {C.annee}. Vos cotisations, proportionnelles au revenu dans la limite d'un plafond, donnent des points chaque année. Au départ, la caisse multiplie leur total par la valeur du point, puis applique le cas échéant une décote ou une surcote.
          </Reponse>
          <p>
            La cotisation {C.annee} est de {fr(C.base.tauxT1)} % du revenu jusqu'à {euros(C.pass)}, soit un plafond annuel de la sécurité sociale (PASS), puis de {fr(C.base.tauxT2)} % jusqu'à {euros(C.base.plafondT2)} (cinq PASS). Elle ne peut pas descendre sous {euros(C.base.cotisationMin)} ni dépasser {euros(C.base.cotisationMax)}. Par le calcul, la première tranche atteint au plus {euros(Math.round(baseT1Max))} et la seconde {euros(Math.round(baseT2Max))}. Selon la CAVEC, {euros(C.base.revenuTrimestre)} de revenu valident un trimestre, avec un maximum de quatre par an. Ces règles sont communes à tous les libéraux : voir <LienPL slug="cotisations-retraite-liberaux-regimes" />.
          </p>

          <h2 id="complementaire">Comment les classes de la complémentaire donnent-elles des points ?</h2>
          <Reponse>
            Chaque classe, de A à I, correspond à une cotisation forfaitaire et à un nombre de points fixe. Votre revenu détermine votre classe, mais vous pouvez en choisir une plus élevée. À la retraite, la pension annuelle est égale au total de vos points multiplié par la valeur de service du point.
          </Reponse>
          <Definition terme="Valeur de service et prix d'achat du point">
            la première est la pension annuelle que rapporte un point ; le second, la somme à cotiser pour l'obtenir. La CAVEC fixe les deux chaque année.
          </Definition>
          <p>
            En {C.annee}, un point s'achète {fr(C.complementaire.prixPoint, 3)} € (+ 2 % sur un an) et rapporte {fr(C.complementaire.valeurPoint, 4)} € par an (+ 1 % sur 2025), d'après l'actualité CAVEC du 12 janvier {C.annee}. Le prix monte donc plus vite que la pension servie. C'est voulu : la caisse affiche un rendement de {fr(C.complementaire.rendementPct)} % et prévoit de le ramener vers {fr(C.complementaire.rendementCiblePct)} % à 65 ans d'ici {C.complementaire.cibleAnnee}. Ce rendement compare la valeur du point à son prix. Il sert à piloter le régime et n'a rien de garanti pour le cotisant.
          </p>
          <p>
            <strong>Exemple avec le barème {C.annee}.</strong> Une année cotisée en classe C coûte {euros(classeC[3])} et donne {nb(classeC[4])} points, soit environ {euros(Math.round(pensionClasseC))} de pension annuelle brute. En classe D, {euros(classeD[3])} donnent {nb(classeD[4])} points et environ {euros(Math.round(pensionClasseD))} de pension. Le point y revient à environ {fr(coutPointClasseD, 2)} €, à peu près le même prix que dans les autres classes : cotiser plus haut achète davantage de points, sans remise. Le calcul vaut pour la valeur du point de {C.annee}, qui change chaque année.
          </p>

          <h2 id="cotisations">Quelle classe pour quel revenu en 2026 ?</h2>
          <Reponse>
            Le revenu de 2025 fixe la classe de {C.annee}, de A ({euros(classeA[3])} par an) à I ({euros(classeI[3])}). À cette cotisation s'ajoutent la base, à 8,73 % du revenu jusqu'à un PASS puis 1,87 % jusqu'à cinq PASS, et la prévoyance, de {euros(C.prevoyance.classe1)} à {euros(C.prevoyance.classe4)} par an.
          </Reponse>
          <Tableau
            legende={`Barème CAVEC ${C.annee} : classes de la retraite complémentaire, selon le revenu 2025 (source : CAVEC)`}
            colonnes={["Classe", "Revenu 2025", "Cotisation annuelle", "Points acquis"]}
            lignes={C.classes.map(([cl, min, max, cot, pts]) => [
              cl,
              max === null ? `Plus de ${euros(min - 1)}` : `${euros(min)} à ${euros(max)}`,
              euros(cot),
              nb(pts),
            ])}
          />
          <p>
            Les seuils comptent : le passage d'une tranche à l'autre augmente la cotisation d'un coup, et les points avec elle. Ne comparez pas ces tranches à celles des années passées. En {C.annee}, la CAVEC a remanié ses classes et créé la classe I, l'année même où l'assiette sociale des travailleurs non salariés était réformée.
          </p>
          <p>
            Vous pouvez opter pour une classe supérieure à la vôtre, selon la CAVEC. Avant de le faire, comparez ce surcoût à un versement sur un PER : dans un cas vous achetez une rente à vie, dans l'autre vous gardez un capital, avec un risque de perte. La part de cotisation déductible est expliquée dans <LienPL slug="deduction-fiscale-retraite-liberaux" />. Les experts-comptables salariés, eux, cotisent toujours en classe C ({euros(C.complementaire.salarieCotisation)}), quel que soit leur salaire.
          </p>

          <h2 id="depart">Pourquoi 65 et 67 ans comptent-ils tous les deux ?</h2>
          <Reponse>
            La complémentaire est à taux plein dès {C.complAgeTauxPlein} ans, alors que la base ne l'est automatiquement qu'à {C.ageTauxPleinAuto} ans. Avant, la base exige l'âge légal, de 62 à {C.ageLegalNes1969} ans selon la génération, et assez de trimestres : {C.trimestresNes1969} pour les personnes nées à partir de 1969, qui partent à {C.ageLegalNes1969} ans.
          </Reponse>
          <p>
            À la base, chaque trimestre manquant coûte {fr(C.decotePct)} % et chaque trimestre supplémentaire rapporte {fr(C.surcotePct)} %. À la complémentaire, la CAVEC applique une minoration de {C.complMinoration.map(([age, m]) => `${m} % à ${age} ans`).join(", ")}. Après {C.complAgeTauxPlein} ans, la majoration est de {fr(C.majorationComplPct)} % par trimestre, plafonnée à 25 %.
          </p>
          <p>
            Pensez à demander la complémentaire plusieurs mois avant la date voulue, car elle n'est pas versée automatiquement. Des départs anticipés existent pour carrière longue, inaptitude ou handicap, avec des conditions propres à chaque régime. L'âge légal indiqué ici (62 à 64 ans) vient d'une page non datée de la CAVEC : demandez-lui le tableau de votre génération. Le calcul général est dans nos guides sur <Link to="/guide/surcote-decote-retraite">la surcote et la décote</Link> et sur <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ et la durée d'assurance</Link>. Pour les montants, voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.
          </p>

          <h2 id="prevoyance">Que verse la prévoyance en cas d'arrêt ou de décès ?</h2>
          <Reponse>
            En cas d'arrêt de travail, {euros(C.prevoyance.ijJour)} par jour, du premier au {C.prevoyance.ijJoursMax}e jour. En cas d'invalidité, une rente. En cas de décès, un capital de {euros(C.prevoyance.capitalDeces1)} à {euros(C.prevoyance.capitalDeces4)} selon la classe. Il existe quatre classes de prévoyance, attribuées d'après le revenu, et chacune a sa propre cotisation annuelle.
          </Reponse>
          <p>
            La cotisation va de {euros(C.prevoyance.classe1)} à {euros(C.prevoyance.classe4)} par an. Au-delà de la durée couverte par la CAVEC, le régime de base prend le relais, selon la caisse. Comparez ces indemnités à ce que votre cabinet coûte chaque mois (loyer, salaires, logiciels) : si elles ne suffisent pas, une prévoyance individuelle peut combler la différence. Une réserve sur les montants : la page prévoyance de la CAVEC affiche encore des chiffres de 2025 pour certaines garanties, avec des cotisations inchangées en 2026. Les nôtres viennent de son actualité du 12 janvier 2026.
          </p>

          <h2 id="cumul">Peut-on garder des missions après la retraite ?</h2>
          <Reponse>
            Oui, à condition de rester inscrit à l'Ordre, selon la CAVEC, et de continuer à payer les cotisations tant que dure l'inscription. Si toutes vos retraites sont liquidées à taux plein, vos revenus ne sont pas plafonnés. Sinon, ils sont limités à un PASS, soit {euros(C.pass)} en {C.annee}.
          </Reponse>
          <p>
            Depuis le 1er juillet 2025, ces cotisations peuvent ouvrir de nouveaux droits à la complémentaire, dans la limite des points d'une classe D ({nb(classeD[4])} points), indique la CAVEC. Les nouveaux droits à la base sont eux aussi plafonnés, et rien ne s'ajoute après la seconde liquidation. La loi de financement de la sécurité sociale pour 2026 prévoit une réforme du cumul qui peut modifier ces plafonds. La CAVEC n'avait pas mis sa fiche à jour quand nous avons écrit cette page : appelez-la avant de fixer une date. Les règles générales sont dans <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">notre guide du cumul emploi-retraite</Link>.
          </p>

          <h2 id="reversion">Que touche le conjoint en cas de décès ?</h2>
          <Reponse>
            Selon la CAVEC, le conjoint marié peut recevoir {C.reversion.complementairePct} % de la complémentaire, pour les points acquis depuis 2009, et {C.reversion.basePct} % de la pension de base si ses ressources ne dépassent pas un plafond. Il faut en principe au moins {C.reversion.mariageMinAns} ans de mariage. Un remariage met fin au droit.
          </Reponse>
          <p>
            Le PACS et le concubinage ne donnent aucun droit à la réversion. Les couples mariés peuvent verser une cotisation facultative du conjoint, qui porte la réversion à 100 % pour les années concernées. Nous n'indiquons ni l'âge minimal pour la réversion de base, car les guides de la CAVEC ne donnent pas tous la même indication, ni le plafond de ressources. Les deux sont à demander à la caisse.
          </p>

          <h2 id="societe">Associé d'une société d'expertise comptable : qu'est-ce qui change ?</h2>
          <Reponse>
            Vous restez affilié à la CAVEC, mais vos cotisations ne portent plus forcément sur la même somme. La forme de la société, le statut social de l'associé et le partage entre rémunération et dividendes modifient l'assiette, donc les points acquis. Faites confirmer votre assiette par la caisse avant de changer votre rémunération.
          </Reponse>
          <p>
            Pour les associés gérants majoritaires, une nouvelle assiette s'applique en {C.annee} : elle part de la rémunération et y ajoute les dividendes, selon l'actualité de la CAVEC du 6 mai {C.annee}, à lire pour la formule exacte. Un gérant qui se versait peu de rémunération et beaucoup de dividendes a donc intérêt à refaire son calcul. Les règles des SELARL, SASU et EURL sont dans <LienPL slug="societe-exercice-selarl-sasu-retraite" />. Faute de source de la CAVEC, nous ne traitons ni la valeur du droit de présentation lors d'une cession, ni les particularités des commissaires aux comptes.
          </p>

          <h2 id="epargne">Où placer l'épargne de complément ?</h2>
          <Reponse>
            Sur un PER si vous êtes fortement imposé et que l'argent peut rester bloqué, sur une assurance-vie si vous voulez pouvoir le reprendre, dans l'immobilier ou dans votre société. Tous comportent des frais, un impôt et, selon les supports, un risque de perte. Le Madelin n'est plus souscriptible depuis le 1er octobre 2020.
          </Reponse>
          <Tableau
            legende="Quatre façons d'épargner à côté de la CAVEC"
            colonnes={["Solution", "Intérêt", "Limites"]}
            lignes={[
              ["PER individuel", "Versements en principe déductibles du revenu imposable dans des plafonds ; sortie en capital ou en rente", "Épargne bloquée jusqu'à la retraite sauf cas de déblocage prévus par la loi ; imposition à la sortie ; frais et risque de perte en capital sur les unités de compte"],
              ["Assurance-vie", "Argent disponible, avec un régime fiscal et successoral propre", "Pas de déduction à l'entrée ; frais ; capital non garanti sur les unités de compte ; fiscalité des gains au rachat"],
              ["Immobilier (SCPI, LMNP…)", "Des loyers possibles, sur un autre marché que les actions", "Illiquidité, vacance, frais, fiscalité, risque de perte en capital"],
              ["Épargne en société", "Garder une partie de l'épargne dans la société, si sa forme s'y prête", "Fiscalité et traitement social spécifiques ; dépend du statut de l'associé"],
            ]}
          />
          <p>
            Les cotisations à la CAVEC passent en charges professionnelles. L'épargne volontaire a ses propres plafonds de déduction, présentés dans <LienPL slug="per-madelin-liberaux" />. Si vous avez un ancien contrat, notre guide <Link to="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour un indépendant</Link> explique ce que vous pouvez en faire. Et pour savoir combien épargner, partez du <Link to="/simulateur-retraite">simulateur retraite</Link>.
          </p>

          <h2 id="cabinet">Peut-on compter sur la vente du cabinet ?</h2>
          <Reponse>
            Pas entièrement. Le prix dépend du repreneur, de la valeur retenue, de la façon de transmettre et de l'impôt sur la plus-value. Tant que rien n'est signé, mieux vaut calculer votre retraite sans cette somme, puis regarder à part ce qu'elle pourrait ajouter. Une vente retardée d'un an ne doit pas bloquer votre départ.
          </Reponse>
          <p>
            Vendre la clientèle ou les titres, faire entrer un collaborateur au capital, se retirer par étapes : chaque choix joue sur l'impôt, sur la date de départ et sur la période de cumul. Faites-les examiner par un avocat ou un confrère fiscaliste. Les principes sont dans <LienPL slug="transmission-cabinet-patientele-retraite" />.
          </p>

          <ARetenir
            points={[
              "Votre classe dépend du revenu de l'année précédente. Une classe plus haute coûte plus cher et donne plus de points, à un prix du point presque identique.",
              "Le rendement de la complémentaire doit baisser d'ici dix ans : les points achetés demain rapporteront un peu moins, à cotisation égale.",
              `La complémentaire est à taux plein à ${C.complAgeTauxPlein} ans, la base à ${C.ageTauxPleinAuto} ans si les trimestres manquent.`,
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "CAVEC — Vos cotisations retraite, prévoyance et options", url: "https://www.cavec.fr/vous-etes-liberal-tns/vos-cotisations/montant-de-vos-cotisations/vos-cotisations-retraite-prevoyance-et-options/" },
              { label: "CAVEC — Tout ce qui change pour vous en 2026 (12 janvier 2026)", url: "https://www.cavec.fr/2026/01/12/tout-ce-qui-change-pour-vous-en-2026/" },
              { label: "CAVEC — Le calcul de votre retraite", url: "https://www.cavec.fr/votre-retraite/votre-retraite/preparer-votre-retraite/le-calcul-de-votre-retraite/" },
              { label: "CAVEC — Quand partir : âge, trimestres et conditions de départ", url: "https://www.cavec.fr/votre-retraite/votre-retraite/preparer-votre-retraite/quand-partir-age-trimestres-et-conditions-de-depart/" },
              { label: "CAVEC — Le cumul emploi-retraite", url: "https://www.cavec.fr/votre-retraite/votre-retraite/le-cumul-emploi-retraite/" },
              { label: "CAVEC — La réversion", url: "https://www.cavec.fr/vous-etes-conjoint-ayant-droit/conjoint-ayant-droit/la-reversion/modalites-beneficiaires-et-montant-de-la-pension-de-reversion/" },
              { label: "CAVEC — Revenus et cotisations : ce que change la nouvelle assiette en 2026 (6 mai 2026)", url: "https://www.cavec.fr/2026/05/06/revenus-et-cotisations-ce-que-change-la-nouvelle-assiette-en-2026/" },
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
              "deduction-fiscale-retraite-liberaux",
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
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite d'expert-comptable." />
    </>
  );
}
