import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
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
        sub="Ostéopathes, chiropracteurs, ergothérapeutes, diététiciens, psychomotriciens : une retraite construite uniquement à partir des cotisations, sans régime supplémentaire de conventionné."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Les ostéopathes et plusieurs autres praticiens non conventionnés (chiropracteurs, ergothérapeutes, diététiciens, psychomotriciens) figurent dans la liste des professions de la Cipav. Leur retraite repose sur le régime de base, le régime complémentaire et la prévoyance, construits à partir des cotisations. Selon la CNAVPL, la pension moyenne de base à la Cipav est de {nb(s.pensionBaseMoyenneCipavAn)} € par an (exercice {s.exercice}) : un ordre de grandeur à lire avec prudence.
          </EnBref>
          <Sommaire
            items={[
              ["caisse", "Quelle caisse de retraite pour un ostéopathe ou un praticien non conventionné ?"],
              ["debut", "Comment cotise-t-on en début d'activité ?"],
              ["pension", "Quel ordre de grandeur de pension et quel âge de liquidation ?"],
              ["comparer", "En quoi diffère-t-elle de celle d'un professionnel conventionné ?"],
              ["ecart", "Comment compléter sa retraite et à quoi faire attention ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Praticien non conventionné">
            professionnel qui exerce en libéral sans être lié par une convention nationale avec l'Assurance maladie ; il ne bénéficie donc pas de l'ASV, supplément de retraite financé en partie par l'Assurance maladie.
          </Definition>

          <h2 id="caisse">Quelle caisse de retraite pour un ostéopathe ou un praticien non conventionné ?</h2>
          <Reponse>
            La Cipav. Sa liste officielle des professions affiliées cite les ostéopathes, ainsi que les psychologues, psychothérapeutes, ergothérapeutes, diététiciens, chiropracteurs et psychomotriciens. L'affiliation est automatique, selon le code APE déclaré au guichet unique : {C.codeApe.osteopathe} pour un ostéopathe. Les cotisations sont appelées par l'Urssaf.
          </Reponse>
          <p>
            Le rattachement suit la profession déclarée à l'immatriculation. Cette page parle de « praticiens non conventionnés » en s'appuyant sur la liste de professions publiée par la Cipav, sans qualification juridique de profession réglementée ou non. Une personne qui exerce deux métiers, par exemple masseur-kinésithérapeute et ostéopathe, doit faire confirmer sa caisse d'affiliation auprès de l'Urssaf et des caisses concernées avant toute estimation. Nous n'avons pas trouvé, sur les pages officielles consultées, de règle précisant la caisse compétente dans ce cas : aucun rattachement n'est donc affirmé ici, ni à la Cipav ni à la CARPIMKO. Voir voir le guide sur la <LienPL slug="infirmiers-kines-retraite-carpimko" /> pour les auxiliaires médicaux. Pour une profession très proche, celle des psychologues, voir <LienPL slug="psychologues-retraite-liberaux" />. Le fonctionnement de la caisse (points, valeurs, trimestres, taux plein) est détaillé dans le guide sur la retraite des <LienPL slug="architectes-retraite-cipav" />, autre profession de la Cipav, et la situation des indépendants hors liste est traitée dans <LienPL slug="consultants-freelances-retraite-cipav" />. Pour situer la Cipav parmi les autres caisses : <LienPL slug="comparatif-caisses-retraite-liberaux" />.
          </p>

          <h2 id="debut">Comment cotise-t-on en début d'activité ?</h2>
          <Reponse>
            Pour le régime de base, la CNAVPL indique une assiette forfaitaire de {C.debutActivite.assiettePassPct} % du plafond de la Sécurité sociale pendant les {C.debutActivite.anneesAssietteForfaitaire} premières années, soit {euros(assietteDebut)} en {C.annee}, puis une régularisation sur le revenu réel. Les cotisations d'un praticien qui s'installe sont donc calculées avant que ses revenus ne soient connus.
          </Reponse>
          <p>
            Cette règle explique que les premiers appels de cotisations ne reflètent pas toujours l'activité réelle ; une régularisation intervient ensuite. Les modalités précises (report de la première année, aide à la création d'entreprise, cotisations de la micro-entreprise) ne sont pas détaillées ici et se confirment auprès de l'Urssaf et de la Cipav ; elles peuvent modifier sensiblement le montant du premier appel. En pratique, il est utile de prévoir une trésorerie pour la régularisation de la deuxième ou de la troisième année, lorsque le revenu réel dépasse l'assiette provisoire. Les droits acquis dépendent du statut : en micro-entreprise, un trimestre se valide par tranche de {nb(B.microEntrepreneur.caParTrimestre)} € de chiffre d'affaires en {C.annee}, soit au moins {euros(B.microEntrepreneur.ca4Trimestres)} pour quatre trimestres (Cipav).
          </p>

          <h2 id="pension">Quel ordre de grandeur de pension et quel âge de liquidation ?</h2>
          <Reponse>
            Selon le recueil statistique 2025 de la CNAVPL, la pension moyenne du régime de base des {nb(s.pensionnesCipav)} titulaires de droit direct de la Cipav s'élève à {nb(s.pensionBaseMoyenneCipavAn)} € par an (exercice {s.exercice}). Cette moyenne couvre toutes les carrières, y compris les plus courtes, et ne mesure pas une carrière complète.
          </Reponse>
          <p>
            Ces chiffres sont repris du recueil statistique de la CNAVPL tel que nous l'avons consulté ; le tableau exact et le millésime sont à vérifier dans le document source avant de s'en servir. Aucun revenu moyen des ostéopathes n'est donné : nous n'avons trouvé aucune statistique officielle de revenu propre à cette profession, et préférons n'avancer aucun chiffre plutôt qu'un chiffre non sourcé.
          </p>
          <p>
            Pour les liquidations de 2025, l'âge moyen est de {fr(s.ageLiquidationPL)} ans pour les libéraux de la Cipav et de {fr(s.ageLiquidationME)} ans pour les micro-entrepreneurs (CNAVPL). L'âge légal va de 62 à 64 ans selon l'année de naissance, et le taux plein est acquis à 67 ans quelle que soit la durée d'assurance (Cipav).
          </p>
          <p>
            <strong>Exemple illustratif</strong> (hypothèses : une seule année de cotisation au régime réel avec un revenu net de {euros(C.exempleRevenu)}, barème et valeurs du point {C.annee}) : cette année représente environ {euros(pensionBaseAn)} de pension annuelle de base et {euros(pensionComplAn)} de complémentaire, avant prélèvements, à taux plein. Le total dépend du nombre d'années cotisées : ce n'est ni une projection ni une promesse. Pour des ordres de grandeur comparés entre professions, voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.
          </p>

          <h2 id="comparer">En quoi diffère-t-elle de celle d'un professionnel conventionné ?</h2>
          <Reponse>
            À notre connaissance, un praticien non conventionné n'a pas accès à l'ASV, régime supplémentaire des professionnels de santé conventionnés, cofinancé par l'Assurance maladie. Ses droits reposent donc sur le régime de base, le complémentaire de la Cipav et la prévoyance, tous alimentés par ses seules cotisations. L'écart avec un professionnel conventionné dépend de la caisse et des revenus.
          </Reponse>
          <Tableau
            colonnes={["Étage", "Praticien de la Cipav", "Auxiliaire médical conventionné"]}
            lignes={[
              ["Régime de base", "CNAVPL, via la Cipav", "CNAVPL, via la CARPIMKO"],
              ["Régime complémentaire", "Cipav", "CARPIMKO"],
              ["ASV", "Non", "Oui, s'il est conventionné"],
              ["Invalidité-décès", "Cipav", "CARPIMKO"],
            ]}
            legende="Étages de retraite comparés. Sources : Cipav, CARPIMKO, CNAVPL."
          />
          <p>
            L'absence d'ASV à la Cipav est déduite de ses pages publiques, qui n'en font aucune mention ; la Cipav confirme la situation de chaque affilié. Le barème de cotisation complémentaire utilisé dans l'exemple ({B.complementaire.taux1} % jusqu'à 1 PASS, {B.complementaire.taux2} % de 1 à {B.complementaire.multiplePassMax} PASS) est celui de la fiche Cipav 2026 ; une autre publication du secteur mentionne des taux différents tout en indiquant que les appels provisionnels 2026 restent à ce barème. Le taux applicable figure sur l'appel de cotisations. Les sujets de TVA, d'usage du titre et de remboursement par l'assurance maladie hors convention ne relèvent pas de la retraite et ne sont pas traités ici.
          </p>
          <p>
            Le cumul emploi-retraite, le rachat de trimestres du régime de base (jusqu'à {B.rachat.maxTrimestres} trimestres sous conditions) et la retraite progressive sont décrits dans <LienPL slug="cumul-emploi-retraite-liberal" /> et <LienPL slug="rachat-trimestres-points-liberaux" />. Pour l'âge et la décote, voir notre <Link to="/guide/surcote-decote-retraite">guide sur la surcote et la décote</Link>.
          </p>

          <h2 id="ecart">Comment compléter sa retraite et à quoi faire attention ?</h2>
          <Reponse>
            Selon la situation, un plan d'épargne retraite individuel peut compléter la pension, ses versements pouvant être déductibles dans certaines limites. D'autres enveloppes existent. Chaque solution a des contreparties : capital bloqué jusqu'à la retraite sauf cas de déblocage légaux, fiscalité à la sortie, frais et risque de perte en capital.
          </Reponse>
          <p>
            Voir <LienPL slug="per-madelin-liberaux" /> pour les plafonds et la fiscalité du PER. Le Madelin n'est plus ouvert aux nouvelles souscriptions depuis le {B.madelinFermeture}. La cession de la patientèle en fin d'activité peut aussi entrer dans la réflexion : <LienPL slug="transmission-cabinet-patientele-retraite" />. Le <Link to="/simulateur-retraite">simulateur retraite</Link> donne un ordre de grandeur pédagogique, et le <Link to="/bilan-retraite">bilan retraite</Link> permet de faire le point sur l'ensemble de ses droits. Les autres professions de l'espace sont présentées dans le <Link to="/professions-liberales">hub des professions libérales</Link>.
          </p>

          <ARetenir
            points={[
              "Ostéopathes, chiropracteurs, ergothérapeutes, diététiciens, psychologues et psychomotriciens relèvent de la Cipav selon sa liste officielle.",
              "Sans ASV, la retraite repose sur le seul régime de base, le complémentaire et la prévoyance, construits à partir des cotisations.",
              `En début d'activité, l'assiette de base est forfaitaire (${C.debutActivite.assiettePassPct} % du PASS) pendant ${C.debutActivite.anneesAssietteForfaitaire} ans, puis régularisée.`,
              `La pension de base moyenne à la Cipav (${nb(s.pensionBaseMoyenneCipavAn)} € par an en ${s.exercice}) est une moyenne toutes carrières : le relevé de carrière donne les droits réels.`,
            ]}
          />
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
