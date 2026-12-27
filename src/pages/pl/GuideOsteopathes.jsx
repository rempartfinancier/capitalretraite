import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros, PER_PLAFOND } from "../../components/hypotheses.js";
import { PL_S03 as B } from "../../components/hypotheses-pl.js";
import { PL_S27 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideOsteopathes.meta.js";

const fr = (n, d = 2) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const nb = (n) => n.toLocaleString("fr-FR");

export default function GuideOsteopathes() {
  const pass = PER_PLAFOND.pass2026;
  const assietteDebut = Math.round((pass * C.debutActivite.assiettePassPct) / 100);
  const s = C.statCnavpl;
  const pointsCompl = (Math.min(C.exempleRevenu, pass) * B.complementaire.taux1) / 100 / B.complementaire.valeurAchatPoint;
  const pointsBase = Math.min(C.exempleRevenu, pass) / B.base.euroParPointT1;
  const pensionBaseAn = pointsBase * B.base.valeurServicePoint;
  const pensionComplAn = pointsCompl * B.complementaire.valeurServicePoint;

  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="Vos séances ne sont pas conventionnées, et votre retraite non plus : aucune part n'est payée par l'Assurance maladie. Ce que donne la Cipav à un ostéopathe, un chiropracteur, un ergothérapeute, un diététicien ou un psychomotricien."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un ostéopathe libéral est affilié à la Cipav, comme les chiropracteurs, ergothérapeutes, diététiciens et psychomotriciens. Il n'a pas de troisième étage de retraite cofinancé par l'Assurance maladie : sa pension vient uniquement de ses cotisations. La retraite de base moyenne servie par la Cipav n'est que de {nb(s.pensionBaseMoyenneCipavAn)} € par an (CNAVPL, exercice {s.exercice}), complémentaire non comprise et carrières courtes incluses. L'épargne personnelle compte donc beaucoup.
          </EnBref>
          <Sommaire
            items={[
              ["caisse", "Ostéopathe : Cipav ou CARPIMKO ?"],
              ["debut", "Les premières années d'installation"],
              ["pension", "Combien touche-t-on, et à quel âge ?"],
              ["comparer", "Ce que change l'absence de convention"],
              ["ecart", "Se constituer un complément"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Praticien non conventionné">
            professionnel qui exerce en libéral sans être lié à l'Assurance maladie par une convention nationale. Il n'a pas droit à l'ASV, le supplément de retraite que l'Assurance maladie finance en partie.
          </Definition>

          <h2 id="caisse">Ostéopathe : Cipav ou CARPIMKO ?</h2>
          <Reponse>
            La Cipav. Sa liste officielle cite les ostéopathes, à côté des chiropracteurs, ergothérapeutes, diététiciens, psychomotriciens, psychologues et psychothérapeutes. Vous y êtes affilié automatiquement, d'après le code APE déclaré au guichet unique : {C.codeApe.osteopathe} pour un ostéopathe. Les cotisations sont ensuite appelées par l'Urssaf. La CARPIMKO, elle, accueille les auxiliaires médicaux.
          </Reponse>
          <p>
            La question se pose surtout si vous êtes à la fois masseur-kinésithérapeute et ostéopathe. Nous n'avons trouvé aucune règle sur ce cas dans les pages officielles consultées, et nous ne pouvons donc pas vous dire laquelle des deux caisses est compétente. Demandez une réponse à l'Urssaf et aux deux caisses avant toute estimation. Le guide sur la <LienPL slug="infirmiers-kines-retraite-carpimko">retraite des infirmiers et kinés à la CARPIMKO</LienPL> vous montrera ce qui les sépare.
          </p>
          <p>
            Nous parlons de « praticiens non conventionnés » par commodité, à partir de la liste de la Cipav, sans nous prononcer sur le caractère réglementé ou non de chaque métier. Pour le fonctionnement de la caisse (points, trimestres, taux plein), lisez le guide consacré aux <LienPL slug="architectes-retraite-cipav">architectes, eux aussi à la Cipav</LienPL>. Il en existe un autre pour les <LienPL slug="psychologues-retraite-liberaux">psychologues et psychothérapeutes</LienPL>, un pour les <LienPL slug="consultants-freelances-retraite-cipav">consultants et freelances</LienPL>, et un <LienPL slug="comparatif-caisses-retraite-liberaux">comparatif de toutes les caisses</LienPL>.
          </p>

          <h2 id="debut">Les premières années d'installation</h2>
          <Reponse>
            Les {C.debutActivite.anneesAssietteForfaitaire} premières années, la cotisation de base est calculée sur un revenu fictif : {C.debutActivite.assiettePassPct} % du plafond de la Sécurité sociale, soit {euros(assietteDebut)} en {C.annee}, selon la CNAVPL. Une régularisation suit, sur la base du revenu réel. Si votre cabinet se remplit vite, vous aurez donc un rattrapage à payer.
          </Reponse>
          <p>
            Mettez de l'argent de côté dès les premiers mois : la régularisation arrive en deuxième ou en troisième année, souvent au moment où l'on achète du matériel ou où l'on change de local. Le report de la première année, l'aide à la création d'entreprise et les cotisations de la micro-entreprise peuvent modifier sensiblement le premier appel. Demandez à l'Urssaf et à la Cipav ce qui s'applique à votre installation.
          </p>
          <p>
            En micro-entreprise, le calcul est différent. Un trimestre est validé pour chaque tranche de {nb(B.microEntrepreneur.caParTrimestre)} € de chiffre d'affaires en {C.annee}, et il en faut au moins {euros(B.microEntrepreneur.ca4Trimestres)} pour en valider quatre (Cipav).
          </p>

          <h2 id="pension">Combien touche-t-on, et à quel âge ?</h2>
          <Reponse>
            Les {nb(s.pensionnesCipav)} retraités de la Cipav (titulaires de droit direct) touchent en moyenne {nb(s.pensionBaseMoyenneCipavAn)} € par an du régime de base, selon le recueil statistique 2025 de la CNAVPL (exercice {s.exercice}). Beaucoup n'y ont cotisé que quelques années. Une carrière complète d'ostéopathe donnerait un autre résultat, tout comme l'ajout de la complémentaire.
          </Reponse>
          <p>
            Le recueil ne distingue pas les métiers, et nous n'avons trouvé aucune statistique officielle sur le revenu des ostéopathes. Un exemple aide davantage. Prenons une année au régime réel avec un revenu net de {euros(C.exempleRevenu)}, au barème et aux valeurs du point de {C.annee}. Cette seule année ajoute environ {euros(pensionBaseAn)} à la pension annuelle de base et {euros(pensionComplAn)} à la complémentaire, avant prélèvements et à taux plein. Multipliez par le nombre d'années que vous pensez cotiser à ce niveau de revenu pour avoir une première idée, puis comparez avec votre relevé de carrière.
          </p>
          <p>
            Les libéraux de la Cipav qui ont pris leur retraite en 2025 avaient en moyenne {fr(s.ageLiquidationPL)} ans, et les micro-entrepreneurs {fr(s.ageLiquidationME)} ans (CNAVPL). L'âge légal va de 62 à 64 ans selon l'année de naissance. À 67 ans, le taux plein est acquis quelle que soit la durée d'assurance (Cipav).
          </p>
          <p>
            Ces chiffres sont ceux du recueil tel que nous l'avons consulté ; reportez-vous au document source si vous devez les citer. Le guide <LienPL slug="pension-moyenne-taux-remplacement-liberaux">pension et taux de remplacement d'un libéral</LienPL> compare plusieurs professions.
          </p>

          <h2 id="comparer">Ce que change l'absence de convention</h2>
          <Reponse>
            Un kiné conventionné a droit à l'ASV, une retraite supplémentaire que l'Assurance maladie finance en partie. À notre connaissance, un ostéopathe n'a rien d'équivalent. Il lui reste la base et la complémentaire, payées par ses seules cotisations. L'écart de pension entre les deux varie selon les revenus et les règles de chaque caisse.
          </Reponse>
          <Tableau
            colonnes={["Étage", "Praticien de la Cipav", "Auxiliaire médical conventionné"]}
            lignes={[
              ["Régime de base", "CNAVPL, via la Cipav", "CNAVPL, via la CARPIMKO"],
              ["Régime complémentaire", "Cipav", "CARPIMKO"],
              ["ASV", "Non", "Oui, s'il est conventionné"],
              ["Invalidité-décès", "Cipav", "CARPIMKO"],
            ]}
            legende="Les régimes d'un praticien de la Cipav et d'un auxiliaire médical conventionné. Sources : Cipav, CARPIMKO, CNAVPL."
          />
          <p>
            Les pages publiques de la Cipav ne mentionnent aucune ASV, et c'est ce qui nous fait conclure qu'elle n'existe pas ; la caisse peut vous le confirmer. Pour la complémentaire, notre exemple utilise le barème de la fiche Cipav 2026 : {B.complementaire.taux1} % jusqu'à 1 PASS (le plafond annuel de la Sécurité sociale), puis {B.complementaire.taux2} % de 1 à {B.complementaire.multiplePassMax} PASS. Une autre publication du secteur donne des taux différents, tout en précisant que les appels provisionnels 2026 restent à ce barème. Votre appel de cotisations indique le taux retenu pour vous.
          </p>
          <p>
            Il existe trois façons d'améliorer ou d'aménager sa pension en fin de carrière : le rachat de trimestres du régime de base, jusqu'à {B.rachat.maxTrimestres} sous conditions (voir <LienPL slug="rachat-trimestres-points-liberaux">rachat de trimestres et de points</LienPL>), la retraite progressive et le <LienPL slug="cumul-emploi-retraite-liberal">cumul emploi-retraite</LienPL>. Avant de choisir une date, regardez aussi notre <Link to="/guide/surcote-decote-retraite">guide sur la surcote et la décote</Link>.
          </p>

          <h2 id="ecart">Se constituer un complément</h2>
          <Reponse>
            Commencez par une épargne disponible, utile quand les revenus dépendent du nombre de séances. Le plan d'épargne retraite vient ensuite, si vous payez assez d'impôt pour profiter de la déduction des versements, qui est limitée. L'argent y est bloqué jusqu'à la retraite, sauf cas légaux, et la sortie est imposée.
          </Reponse>
          <p>
            Dans un PER comme dans une assurance-vie, regardez les frais et le risque : les supports investis en unités de compte peuvent perdre de la valeur. Les plafonds et la fiscalité sont expliqués dans <LienPL slug="per-madelin-liberaux">PER ou Madelin pour un libéral</LienPL> ; le Madelin n'accepte plus de nouvelles souscriptions depuis le {B.madelinFermeture}. La vente de la patientèle peut aussi apporter un capital en fin d'activité, et se prépare plusieurs années avant : voyez <LienPL slug="transmission-cabinet-patientele-retraite">céder son cabinet ou sa patientèle</LienPL>.
          </p>
          <p>
            Pour une première estimation, utilisez le <Link to="/simulateur-retraite">simulateur retraite</Link>. Le <Link to="/bilan-retraite">bilan retraite</Link> reprend ensuite l'ensemble de vos droits. Les autres métiers ont leur page dans l'espace <Link to="/professions-liberales">professions libérales</Link>.
          </p>

          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Cipav — Qui est assuré à la Cipav (professions et codes APE)", url: "https://www.lacipav.fr/qui-est-assure-a-la-cipav" },
              { label: "Cipav — Cotiser pour acquérir des droits à la retraite et à la prévoyance", url: "https://www.lacipav.fr/cotiser-pour-acquerir-des-droits-retraite-prevoyance" },
              { label: "Cipav — À quel âge prendre ma retraite ?", url: "https://www.lacipav.fr/quel-age-prendre-retraite" },
              { label: "CNAVPL — Guide 2026 (cotisations des régimes de base et complémentaires)", url: "https://www.cnavpl.fr/wp-content/uploads/2026/10/Guide-2026.pdf" },
              { label: "CNAVPL — Recueil statistique 2025", url: "https://www.cnavpl.fr/wp-content/uploads/2026/04/Recueil-2025_VersionWEB.pdf" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "comparatif-caisses-retraite-liberaux",
              "per-madelin-liberaux",
              "pension-moyenne-taux-remplacement-liberaux",
              "cotisations-retraite-liberaux-regimes",
              "architectes-retraite-cipav",
              "consultants-freelances-retraite-cipav",
              "psychologues-retraite-liberaux",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/surcote-decote-retraite", "Surcote et décote"],
              ["/bilan-retraite", "Bilan retraite"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de professionnel libéral." />
    </>
  );
}
