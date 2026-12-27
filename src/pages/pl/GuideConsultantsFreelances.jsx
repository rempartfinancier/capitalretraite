import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros, pct } from "../../components/hypotheses.js";
import { PER_PLAFOND } from "../../components/hypotheses.js";
import { PL_S09 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideConsultantsFreelances.meta.js";

const fr = (n, d = 1) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

export default function GuideConsultantsFreelances() {
  // Exemple illustratif : chiffre d'affaires annuel de 40 000 € en micro-BNC
  const ca = 40000;
  const cotCipav = (ca * C.tauxMicroCipav) / 100;
  const cotNonReg = (ca * C.tauxMicroNonReglementees) / 100;
  const abattement = (ca * C.abattementMicroBnc) / 100;
  const revenuImposable = ca - abattement;

  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="La plupart des freelances ne dépendent pas de la CIPAV. Quelle est votre caisse, ce que vous rapportent vos cotisations en micro ou en société, et comment compléter."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Consultant, formateur ou développeur, vous dépendez en règle générale du régime des indépendants, intégré au régime général. Selon Service-public, la CIPAV est réservée à une liste de professions réglementées (architectes, psychologues, ostéopathes…). En micro-entreprise, vous payez en 2026 {fr(C.tauxMicroNonReglementees)} % de votre chiffre d'affaires hors CIPAV, {fr(C.tauxMicroCipav)} % si vous en relevez. Un petit chiffre d'affaires valide des trimestres mais donne une petite pension.
          </EnBref>
          <Sommaire
            items={[
              ["caisse", "CIPAV ou régime des indépendants : trouver votre caisse"],
              ["micro", "Micro-BNC : ce que vous payez en 2026"],
              ["droits", "Combien de trimestres et de points en échange ?"],
              ["societe", "Micro, SASU ou EURL : l'effet sur votre retraite"],
              ["vigilance", "Années creuses et changements de statut"],
              ["epargne", "Épargner pour compléter"],
              ["demarche", "Par où commencer ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Profession libérale non réglementée">
            activité indépendante de service intellectuel ou de conseil (consultant, formateur, développeur, rédacteur…) qui ne relève ni d'un ordre ni d'un statut encadré par la loi. Selon Service-public, il n'en existe pas de liste officielle.
          </Definition>

          <h2 id="caisse">CIPAV ou régime des indépendants : trouver votre caisse</h2>
          <Reponse>
            C'est votre activité qui décide, et non l'étiquette « libéral ». Consultants, formateurs et autres professions non réglementées sont en règle générale rattachés au régime de sécurité sociale des indépendants, intégré au régime général, et cotisent via l'Urssaf, selon Service-public. La CIPAV ne couvre qu'une liste précise de professions réglementées.
          </Reponse>
          <p>
            Regardez d'abord votre attestation d'inscription : la caisse y figure, déterminée par l'activité déclarée (code APE). En cas de doute, demandez une confirmation écrite, elle prime sur tout ce que vous lirez ailleurs, y compris ici. La CIPAV donne la liste des professions qu'elle couvre :
          </p>
          <ul>
            <li>architectes, architectes d'intérieur, économistes de la construction, maîtres d'œuvre, géomètres-experts ;</li>
            <li>ingénieurs-conseils ;</li>
            <li>moniteurs de ski, guides de haute montagne, accompagnateurs de moyenne montagne ;</li>
            <li>ostéopathes, psychologues, psychothérapeutes, ergothérapeutes, diététiciens, chiropracteurs, psychomotriciens ;</li>
            <li>artistes non affiliés à la Maison des artistes ;</li>
            <li>experts en automobile, experts devant les tribunaux, mandataires judiciaires à la protection des majeurs ;</li>
            <li>guides-conférenciers.</li>
          </ul>
          <p>
            Un ingénieur-conseil est donc à la CIPAV, un consultant en stratégie ou un développeur freelance en règle générale n'y est pas. Si vous mêlez deux activités, ou si la vôtre est ambiguë, posez la question à l'Urssaf ou à la CIPAV. Et si vous relevez bien de la CIPAV, notre guide sur la <LienPL slug="architectes-retraite-cipav">retraite d\'un architecte libéral</LienPL> vous sera plus utile que celui-ci.
          </p>

          <h2 id="micro">Micro-BNC : ce que vous payez en 2026</h2>
          <Reponse>
            Un pourcentage de ce que vous encaissez, sans déduire vos charges. En 2026, il est de {fr(C.tauxMicroNonReglementees)} % pour les professions libérales non réglementées hors CIPAV et de {fr(C.tauxMicroCipav)} % pour celles qui en relèvent, selon Service-public. Si vous choisissez le versement libératoire de l'impôt, ajoutez {fr(C.versementLiberatoireBnc)} % du chiffre d'affaires.
          </Reponse>
          <Tableau
            legende={`Micro-entrepreneur libéral, paramètres ${C.annee} (Service-public, CIPAV)`}
            colonnes={["Paramètre", "Valeur", "Remarque"]}
            lignes={[
              ["Cotisations, libéral non réglementé (hors CIPAV)", `${fr(C.tauxMicroNonReglementees)} % du chiffre d'affaires`, "Rattachement au régime des indépendants"],
              ["Cotisations, libéral relevant de la CIPAV", `${fr(C.tauxMicroCipav)} % du chiffre d'affaires`, "Retraite de base, complémentaire et invalidité-décès"],
              ["Plafond de chiffre d'affaires micro-BNC", `${euros(C.plafondMicroBnc)} HT`, "Revenus 2026"],
              ["Abattement forfaitaire pour l'impôt", `${fr(C.abattementMicroBnc, 0)} %`, "Minimum de 305 €"],
              ["Franchise en base de TVA (activité libérale)", `${euros(C.franchiseTvaLiberal)} (seuil majoré ${euros(C.franchiseTvaLiberalMajore)})`, "Seuils inchangés pour 2026"],
            ]}
          />
          <p>
            Avec {euros(ca)} de chiffre d'affaires sur l'année et sans versement libératoire, vous versez environ {euros(cotNonReg)} de cotisations hors CIPAV, ou {euros(cotCipav)} avec la CIPAV (barème {C.annee}). Pour l'impôt, l'abattement de {fr(C.abattementMicroBnc, 0)} % ramène le revenu imposable à {euros(revenuImposable)}. Il faut encore compter la cotisation foncière des entreprises et d'éventuelles autres cotisations obligatoires. Les taux changent parfois d'une année à l'autre : ceux-ci datent de décembre 2026, l'Urssaf publie les taux en cours.
          </p>

          <h2 id="droits">Combien de trimestres et de points en échange ?</h2>
          <Reponse>
            Quatre trimestres au maximum par an, plus des points de complémentaire. En micro-entreprise, le revenu cotisé est reconstitué à partir du chiffre d'affaires. La CIPAV indique pour 2026 un trimestre par tranche de {euros(C.caParTrimestreCipav)} encaissés, soit quatre trimestres dès {euros(C.caQuatreTrimestresCipav)} de chiffre d'affaires.
          </Reponse>
          <p>
            Hors CIPAV, ces seuils ne valent pas. Un trimestre se valide avec {C.smicHeuresTrimestre} heures de SMIC de revenu cotisé, soit {euros(C.revenuTrimestreIndep)} au SMIC horaire de {fr(C.smicHoraire2026, 2)} € du 1er janvier {C.annee}. En micro, le chiffre d'affaires correspondant dépend du forfait de cotisation et de la part affectée à la retraite : vérifiez votre cas avec un simulateur officiel, car Service-public ne donne pas de seuil simple que nous puissions reprendre.
          </p>
          <p>
            Pour un indépendant qui n'est pas en micro, la retraite de base se cotise à {fr(C.baseIndepTaux, 2)} % jusqu'à 1 PASS ({euros(PER_PLAFOND.pass2026)}) et à {fr(C.baseIndepTauxAuDela, 2)} % au-delà, avec un minimum de {euros(C.baseIndepMinimale)}.
          </p>
          <p>
            Valider quatre trimestres est facile. Obtenir une pension correcte l'est moins, parce que le montant dépend aussi des points. À la CIPAV, un point rapporte par an {C.pointBaseLiberaux.toLocaleString("fr-FR", { minimumFractionDigits: 4 })} € dans le régime de base en {C.annee} et {fr(C.pointCipavComplementaire, 2)} € dans le complémentaire au 1er janvier {C.annee}. Un chiffre d'affaires modeste donne une carrière complète sur le papier et peu de points.
          </p>
          <p>
            Hors CIPAV, il existe aussi un régime complémentaire. Les fiches que nous avons consultées ne s'accordent pas sur son assiette et son plafond : prenez les valeurs sur le site de l'Urssaf. Les classes et le prix d'achat du point CIPAV sont dans les fiches de la caisse. Pour voir comment s'empilent les régimes, lisez <LienPL slug="cotisations-retraite-liberaux-regimes" /> ; pour le nombre de trimestres à réunir, <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ et la durée d'assurance</Link>.
          </p>

          <h2 id="societe">Micro, SASU ou EURL : l'effet sur votre retraite</h2>
          <Reponse>
            En micro-BNC, vous cotisez sur le chiffre d'affaires. En SASU, le président est assimilé salarié : il cotise au régime général sur sa rémunération, pas sur ses dividendes. En EURL, le gérant associé unique, travailleur non salarié, cotise sur sa rémunération et, à l'IS, sur les dividendes au-delà de {C.dividendesSeuilCapitalPct} % du capital.
          </Reponse>
          <Tableau
            legende="Retraite selon le statut du freelance (Service-public, fiches SAS et EURL, 2026)"
            colonnes={["Statut", "Régime social", "Assiette des cotisations", "Point de vigilance retraite"]}
            lignes={[
              ["Micro-BNC", "Indépendant (ou CIPAV selon l'activité)", "Chiffre d'affaires, sans déduction de charges", "Droits proportionnels au chiffre d'affaires encaissé"],
              ["SASU", "Assimilé salarié, régime général", "Rémunération du président ; dividendes non soumis à cotisations", "Une faible rémunération entraîne de faibles droits"],
              ["EURL (associé unique)", "Travailleur non salarié", `Rémunération ; dividendes au-delà de ${C.dividendesSeuilCapitalPct} % du capital si IS`, "Peu de rémunération, peu de droits"],
            ]}
          />
          <p>
            Se payer surtout en dividendes fait baisser les cotisations aujourd'hui et la pension demain. En SASU, une année sans rémunération est une année sans droits à la retraite. Si vous faites ce choix, prévoyez de placer une partie de ce que vous ne versez pas en cotisations. Le guide <LienPL slug="societe-exercice-selarl-sasu-retraite" /> compare les statuts en détail.
          </p>

          <h2 id="vigilance">Années creuses et changements de statut</h2>
          <Reponse>
            Vos droits suivent ce que vous avez déclaré et cotisé. Un freelance qui démarre tard, enchaîne les années irrégulières ou se rémunère peu peut valider moins de trimestres et de points qu'un salarié. Un taux de cotisation ne permet pas de deviner une pension : votre relevé de carrière montre la situation réelle.
          </Reponse>
          <p>
            Consultez ce relevé gratuitement sur <a href="https://www.info-retraite.fr" rel="noopener noreferrer" target="_blank">info-retraite.fr</a>. Cherchez les années où le chiffre d'affaires n'a pas suffi à valider 4 trimestres et vérifiez que chaque changement de statut apparaît, car la carrière se disperse alors entre plusieurs régimes. Certaines années manquantes peuvent se rattraper : voir <LienPL slug="rachat-trimestres-points-liberaux" />. Le <Link to="/simulateur-retraite">simulateur retraite</Link> donne ensuite une première estimation.
          </p>
          <p>
            Si vous pensez continuer des missions après votre retraite, sachez que la CIPAV a annoncé une évolution des règles du cumul emploi-retraite à compter du 1er janvier 2027. Interrogez votre caisse avant de liquider.
          </p>

          <h2 id="epargne">Épargner pour compléter</h2>
          <Reponse>
            Quand les revenus sont irréguliers, gardez d'abord de l'argent disponible : l'assurance-vie le permet. Le PER vient ensuite, si vous payez assez d'impôt pour que la déduction compte et si vous acceptez de bloquer la somme jusqu'à la retraite, sauf cas de déblocage. L'immobilier locatif est la troisième possibilité.
          </Reponse>
          <Tableau
            legende="PER, assurance-vie et immobilier pour un freelance"
            colonnes={["Solution", "Intérêt", "Contreparties"]}
            lignes={[
              ["PER", "Versements déductibles du revenu imposable, dans la limite d'un plafond", "Épargne bloquée jusqu'à la retraite (hors déblocage anticipé), fiscalité à la sortie, frais, risque de perte en capital sur les unités de compte"],
              ["Assurance-vie", "Épargne disponible, transmission, fiscalité spécifique", "Pas de déduction à l'entrée, frais, risque de perte en capital sur les unités de compte"],
              ["Immobilier locatif", "Revenus potentiels à la retraite", "Capital concentré, travaux et vacance locative, liquidité faible, endettement possible"],
            ]}
          />
          <p>
            Le plafond de déduction d'un PER se calcule en principe sur vos revenus professionnels : {pct(PER_PLAFOND.tauxRevenusActivite)} des revenus d'activité nets de frais de l'année précédente, retenus dans la limite de {PER_PLAFOND.multiplePassMaximum} PASS, avec un plancher de {pct(PER_PLAFOND.tauxPlancherPass)} du PASS. C'est la règle de l'administration fiscale pour les versements à partir de 2026, et la fiche officielle précise le report des plafonds et les conditions d'âge. Voir <LienPL slug="deduction-fiscale-retraite-liberaux" /> et <Link to="/strategies/per">notre page sur le PER</Link>.
          </p>
          <p>
            Les contrats Madelin ne sont plus commercialisés depuis le 1er octobre 2020. Si vous en avez un, vous pouvez le garder ou le transférer vers un PER : voir <LienPL slug="per-madelin-liberaux" />. Et si vous hésitez entre bloquer votre argent et le garder disponible, lisez <Link to="/guide/per-vs-assurance-vie-retraite">le comparatif PER et assurance-vie</Link>.
          </p>

          <h2 id="demarche">Par où commencer ?</h2>
          <Reponse>
            Confirmez votre caisse, puis ouvrez votre relevé de carrière. Estimez ensuite l'écart entre la pension qui se dessine et le revenu que vous voulez à la retraite. C'est seulement après que le choix d'un placement a un sens, selon votre horizon, votre impôt et les pertes que vous pouvez supporter.
          </Reponse>
          <p>
            Quatre documents suffisent : attestation d'affiliation, relevé de carrière, avis d'imposition, chiffre d'affaires ou rémunération des dernières années. Vous pouvez les reprendre avec nous dans un <Link to="/bilan-retraite">bilan retraite</Link>, sans engagement.
          </p>

          <ARetenir
            points={[
              "Consultant, formateur, développeur : en règle générale, votre caisse n'est pas la CIPAV.",
              "En micro-BNC, vous payez en 2026 25,6 % du chiffre d'affaires hors CIPAV et 23,2 % avec la CIPAV, charges non déduites.",
              "Quatre trimestres validés ne font pas une bonne pension : regardez aussi vos points, surtout si vous vous payez en dividendes.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public — Retraite du micro-entrepreneur (F23369)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F23369" },
              { label: "Service-public — Régime de retraite de l'entrepreneur individuel (F33841)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F33841" },
              { label: "Service-public — Régime micro-social (F37353)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F37353" },
              { label: "Service-public — Régime fiscal de la micro-entreprise (F23267)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F23267" },
              { label: "Service-public — Franchise en base de TVA (F21746)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F21746" },
              { label: "Service-public — Professions libérales réglementées et non réglementées (F23458)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F23458" },
              { label: "Service-public — SAS (F37366) et EURL (F37777)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F37366" },
              { label: "CIPAV — Qui est assuré à la CIPAV ?", url: "https://www.lacipav.fr/qui-est-assure-a-la-cipav" },
              { label: "CIPAV — Calcul de la retraite", url: "https://www.lacipav.fr/calcul-retraite" },
              { label: "CIPAV — Cotiser pour acquérir des droits", url: "https://www.lacipav.fr/cotiser-pour-acquerir-des-droits-retraite-prevoyance" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "cotisations-retraite-liberaux-regimes",
              "per-madelin-liberaux",
              "societe-exercice-selarl-sasu-retraite",
              "rachat-trimestres-points-liberaux",
              "deduction-fiscale-retraite-liberaux",
              "architectes-retraite-cipav",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/strategies/per", "Le PER pour préparer sa retraite"],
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
