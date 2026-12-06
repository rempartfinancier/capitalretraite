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
        sub="CIPAV ou Assurance retraite ? Micro-BNC ou société ? Ce que construisent vraiment vos cotisations, et les pistes d'épargne pour compléter, avec leurs contreparties."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un consultant ou un formateur indépendant ne relève en règle générale pas de la CIPAV : selon Service-public, les libéraux non réglementés sont rattachés au régime des indépendants, intégré au régime général. La CIPAV couvre une liste de professions réglementées (architectes, psychologues, ostéopathes…). En micro-entreprise, le taux de cotisations 2026 est de {fr(C.tauxMicroNonReglementees)} % du chiffre d'affaires hors CIPAV et de {fr(C.tauxMicroCipav)} % pour la CIPAV.
          </EnBref>
          <Sommaire
            items={[
              ["caisse", "Un consultant ou un freelance relève-t-il de la CIPAV ?"],
              ["micro", "Quelles cotisations en micro-BNC en 2026 ?"],
              ["droits", "Quels droits à la retraite ces cotisations construisent-elles ?"],
              ["societe", "Micro-BNC, SASU ou EURL : quelles différences pour la retraite ?"],
              ["vigilance", "Pourquoi surveiller le niveau de droits acquis ?"],
              ["epargne", "Quelles solutions d'épargne pour compléter sa retraite ?"],
              ["demarche", "Par où commencer ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Profession libérale non réglementée">
            Activité indépendante de service intellectuel ou de conseil (consultant, formateur, développeur, rédacteur…) qui ne relève pas d'un ordre ou d'un statut encadré par la loi ; selon Service-public, il n'existe pas de liste officielle de ces professions.
          </Definition>

          <h2 id="caisse">Un consultant ou un freelance relève-t-il de la CIPAV ?</h2>
          <Reponse>
            En règle générale, non. Service-public indique que les professions libérales non réglementées, comme les consultants et les formateurs, sont rattachées au régime de sécurité sociale des indépendants, intégré au régime général, et cotisent via l'Urssaf. La CIPAV, elle, couvre une liste précise de professions réglementées : le critère est l'activité exercée, pas l'étiquette « libéral ».
          </Reponse>
          <p>
            Cette distinction repose sur les fiches Service-public citées en source ; en cas de doute sur une activité précise, la confirmation écrite de la caisse prime. L'intitulé de ce guide reprend la recherche la plus courante, mais la première vérification à faire est donc celle de sa propre affiliation : elle figure sur l'attestation d'inscription et se détermine selon l'activité déclarée (code APE). Selon la CIPAV, relèvent de son périmètre :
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
            Un psychologue, un ostéopathe ou un ingénieur-conseil relève donc de la CIPAV ; un consultant en stratégie, un formateur ou un développeur freelance relève, en règle générale, du régime des indépendants. Si l'activité est mixte ou ambiguë, la caisse d'affiliation se confirme auprès de l'Urssaf ou de la CIPAV. Pour une profession typique de la CIPAV, voir notre guide sur <LienPL slug="architectes-retraite-cipav" />.
          </p>

          <h2 id="micro">Quelles cotisations en micro-BNC en 2026 ?</h2>
          <Reponse>
            En micro-entreprise, les cotisations sociales sont un pourcentage du chiffre d'affaires encaissé, sans déduction de charges. Pour 2026, Service-public indique {fr(C.tauxMicroNonReglementees)} % pour les professions libérales non réglementées hors CIPAV et {fr(C.tauxMicroCipav)} % pour celles relevant de la CIPAV. L'option pour le versement libératoire de l'impôt ajoute {fr(C.versementLiberatoireBnc)} % du chiffre d'affaires.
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
            <strong>Exemple illustratif</strong> (hypothèses : {euros(ca)} de chiffre d'affaires annuel, barème {C.annee}, hors versement libératoire) : cotisations d'environ {euros(cotNonReg)} hors CIPAV ou {euros(cotCipav)} avec la CIPAV ; revenu imposable après abattement de {fr(C.abattementMicroBnc, 0)} %, {euros(revenuImposable)}. Ces montants ne tiennent compte ni de la cotisation foncière des entreprises ni d'éventuelles autres cotisations obligatoires. Ces taux sont ceux publiés par Service-public à la date de consultation (décembre 2026) ; ils peuvent évoluer d'une année à l'autre et se vérifient sur le site officiel de l'Urssaf avant tout calcul. Le micro-social n'est pas une option « sans cotisation » : il simplifie le calcul, il ne dispense pas de cotiser.
          </p>

          <h2 id="droits">Quels droits à la retraite ces cotisations construisent-elles ?</h2>
          <Reponse>
            Les cotisations valident des trimestres (régime de base) et des points (complémentaire), avec 4 trimestres au maximum par an. En micro-entreprise, le revenu cotisé est reconstitué à partir du chiffre d'affaires : en 2026, la CIPAV indique 1 trimestre par tranche de {euros(C.caParTrimestreCipav)} de chiffre d'affaires, soit 4 à partir de {euros(C.caQuatreTrimestresCipav)}.
          </Reponse>
          <p>
            Pour les indépendants hors CIPAV, Service-public précise qu'un trimestre se valide par {C.smicHeuresTrimestre} heures de SMIC de revenu cotisé, soit {euros(C.revenuTrimestreIndep)} avec un SMIC horaire de {fr(C.smicHoraire2026, 2)} € au 1er janvier {C.annee} ; la retraite de base de ces indépendants est cotisée à {fr(C.baseIndepTaux, 2)} % jusqu'à 1 PASS ({euros(PER_PLAFOND.pass2026)}) et {fr(C.baseIndepTauxAuDela, 2)} % au-delà, avec une cotisation minimale de {euros(C.baseIndepMinimale)}. En micro-entreprise, le niveau de chiffre d'affaires nécessaire pour valider un trimestre se calcule à partir du forfait de cotisation et de la part affectée à la retraite : un simulateur officiel permet de le vérifier pour son cas ; aucun seuil de chiffre d'affaires par trimestre n'est donc avancé ici pour un micro-entrepreneur hors CIPAV, les seuils ci-dessus ne valant que pour la CIPAV.
          </p>
          <p>
            Côté CIPAV, la valeur de service du point du régime de base est de {C.pointBaseLiberaux.toLocaleString("fr-FR", { minimumFractionDigits: 4 })} € en {C.annee} et celle du complémentaire de {fr(C.pointCipavComplementaire, 2)} € au 1er janvier {C.annee}, selon la caisse. Un chiffre d'affaires modeste valide donc des trimestres, mais peu de points : la durée d'assurance ne dit rien du niveau de la pension. Pour les indépendants hors CIPAV, un régime complémentaire existe aussi, dont les paramètres (assiette, plafond) sont publiés avec des écarts selon les fiches consultées : ils ne sont pas repris ici et se lisent sur le site de l'Urssaf. De même, les classes et la valeur d'achat du point du complémentaire de la CIPAV se consultent dans les fiches de la caisse. Aucune pension moyenne n'est avancée ici : le niveau réel dépend de la carrière et du statut. Voir aussi <LienPL slug="cotisations-retraite-liberaux-regimes" /> pour l'architecture des régimes des libéraux et <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ et la durée d'assurance</Link>.
          </p>

          <h2 id="societe">Micro-BNC, SASU ou EURL : quelles différences pour la retraite ?</h2>
          <Reponse>
            Le statut change l'assiette des cotisations. En micro-BNC, elles portent sur le chiffre d'affaires. Le président de SASU, assimilé salarié, cotise au régime général sur sa rémunération, pas sur ses dividendes. Le gérant associé unique d'EURL, travailleur non salarié, cotise sur sa rémunération ; à l'IS, les dividendes au-delà de {C.dividendesSeuilCapitalPct} % du capital s'y ajoutent.
          </Reponse>
          <Tableau
            legende="Retraite selon le statut du freelance (Service-public, fiches SAS et EURL, 2026)"
            colonnes={["Statut", "Régime social", "Assiette des cotisations", "Point de vigilance retraite"]}
            lignes={[
              ["Micro-BNC", "Indépendant (ou CIPAV selon l'activité)", "Chiffre d'affaires, sans déduction de charges", "Droits proportionnels au chiffre d'affaires encaissé"],
              ["SASU", "Assimilé salarié, régime général", "Rémunération du président ; dividendes non soumis à cotisations", "Une faible rémunération entraîne de faibles droits"],
              ["EURL (associé unique)", "Travailleur non salarié", `Rémunération ; dividendes au-delà de ${C.dividendesSeuilCapitalPct} % du capital si IS`, "Arbitrage rémunération / dividendes à examiner"],
            ]}
          />
          <p>
            Choisir de se verser peu de rémunération et beaucoup de dividendes réduit les cotisations aujourd'hui, mais aussi les droits acquis demain : c'est un arbitrage, pas une économie sans contrepartie. Le sujet est détaillé dans <LienPL slug="societe-exercice-selarl-sasu-retraite" />.
          </p>

          <h2 id="vigilance">Pourquoi surveiller le niveau de droits acquis ?</h2>
          <Reponse>
            Parce que les droits dépendent directement des revenus déclarés et des cotisations versées. Un freelance aux revenus irréguliers, qui démarre tard, alterne les statuts ou se rémunère peu peut valider moins de trimestres ou moins de points qu'un salarié. Aucun montant de pension ne se déduit d'un taux de cotisation : le relevé de carrière donne la situation réelle.
          </Reponse>
          <p>
            Les points de vigilance les plus fréquents : années à faible chiffre d'affaires qui ne valident pas 4 trimestres, changements de statut qui dispersent la carrière entre plusieurs régimes, absence de suivi du relevé de carrière. Le relevé de carrière se consulte gratuitement sur <a href="https://www.info-retraite.fr" rel="noopener noreferrer" target="_blank">info-retraite.fr</a>. La CIPAV a annoncé une évolution des règles du cumul emploi-retraite à compter du 1er janvier 2027 ; ses modalités ne sont pas détaillées ici et se consultent auprès de la caisse concernée avant de liquider. Pour un ordre de grandeur, voir notre <Link to="/simulateur-retraite">simulateur retraite</Link>, dont les résultats restent des estimations illustratives. Certaines années manquantes peuvent se rattraper : voir <LienPL slug="rachat-trimestres-points-liberaux" />.
          </p>

          <h2 id="epargne">Quelles solutions d'épargne pour compléter sa retraite ?</h2>
          <Reponse>
            Selon la situation, trois familles existent : le plan d'épargne retraite (versements déductibles dans la limite d'un plafond, capital bloqué jusqu'à la retraite sauf cas de déblocage), l'assurance-vie (disponible à tout moment, fiscalité propre) et l'investissement immobilier. Aucune ne garantit un résultat : chacune comporte des frais, une fiscalité et, selon le support, un risque de perte en capital.
          </Reponse>
          <Tableau
            legende="Solutions d'épargne retraite pour un freelance : avantages et contreparties"
            colonnes={["Solution", "Intérêt", "Contreparties"]}
            lignes={[
              ["PER", "Versements déductibles du revenu imposable, dans la limite d'un plafond", "Épargne bloquée jusqu'à la retraite (hors déblocage anticipé), fiscalité à la sortie, frais, risque de perte en capital sur les unités de compte"],
              ["Assurance-vie", "Épargne disponible, transmission, fiscalité spécifique", "Pas de déduction à l'entrée, frais, risque de perte en capital sur les unités de compte"],
              ["Immobilier locatif", "Revenus potentiels à la retraite", "Capital concentré, travaux et vacance locative, liquidité faible, endettement possible"],
            ]}
          />
          <p>
            Pour un indépendant, le plafond de déduction des versements sur un PER se calcule en principe à partir des revenus professionnels : {pct(PER_PLAFOND.tauxRevenusActivite)} des revenus d'activité nets de frais de l'année précédente, retenus dans la limite de {PER_PLAFOND.multiplePassMaximum} PASS, avec un plancher de {pct(PER_PLAFOND.tauxPlancherPass)} du PASS, selon l'administration fiscale (versements à partir de 2026, voir la fiche officielle pour les règles de report et d'âge). Les contrats Madelin ne sont plus commercialisés depuis le 1er octobre 2020 ; ceux qui existent déjà peuvent se transférer vers un PER. Le comparatif des enveloppes est détaillé dans <LienPL slug="per-madelin-liberaux" /> et <LienPL slug="deduction-fiscale-retraite-liberaux" />. Voir aussi <Link to="/strategies/per">notre page sur le PER</Link> et <Link to="/guide/per-vs-assurance-vie-retraite">le comparatif PER et assurance-vie</Link>.
          </p>

          <h2 id="demarche">Par où commencer ?</h2>
          <Reponse>
            Quatre vérifications simples ouvrent la démarche : confirmer sa caisse d'affiliation, consulter son relevé de carrière, estimer l'écart entre les droits acquis et le revenu visé à la retraite, puis comparer les solutions selon son horizon, sa fiscalité et sa tolérance au risque. Un échange avec un professionnel permet de situer sa situation, sans que cela vaille conseil personnalisé.
          </Reponse>
          <p>
            Ces éléments se rassemblent facilement : attestation d'affiliation, relevé de carrière, avis d'imposition, chiffre d'affaires ou rémunération des dernières années. Notre <Link to="/bilan-retraite">bilan retraite</Link> propose un cadrage structuré, sans engagement.
          </p>

          <ARetenir
            points={[
              "La CIPAV ne couvre qu'une liste de professions réglementées : un consultant ou un formateur relève en règle générale du régime des indépendants.",
              "En micro-BNC, les cotisations 2026 sont de 25,6 % du chiffre d'affaires hors CIPAV et de 23,2 % avec la CIPAV, sans déduction de charges.",
              "Le statut (micro, SASU, EURL) et l'arbitrage rémunération / dividendes changent les droits acquis : le relevé de carrière est la référence.",
              "PER, assurance-vie, immobilier : chaque solution a ses contreparties (blocage, frais, fiscalité, risque de perte en capital).",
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
