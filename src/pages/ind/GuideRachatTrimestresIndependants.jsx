import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { LienPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S11 } from "../../components/hypotheses-pl.js";
import { IND_S10 as C } from "../../components/hypotheses-ind.js";
import meta from "./GuideRachatTrimestresIndependants.meta.js";

const fr = (n, d = 0) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const E = C.exemple;
const coef = (age) => {
  const bornes = [30, 35, 40, 45, 50, 55, 60, 65];
  const i = bornes.filter((b) => age >= b).length;
  return C.coefficientsAge[i][1];
};
const trimestresValides = Math.min(C.trimestresParAn, Math.floor(E.revenuAnneeIncomplete / C.revenuTrimestre));
const trimestresManquants = C.trimestresParAn - trimestresValides;
const coutTrimestre = (E.revenuMoyenAnnuel / C.trimestresParAn) * (C.tauxBase / 100) * coef(E.age);
const coutTotal = coutTrimestre * E.trimestresRachetes;
const tauxAvant = C.tauxPleinPct - C.decotePctParTrimestre * E.trimestresRachetes;
const pensionAvant = E.revenuMoyenAnnuel * (tauxAvant / 100) * (E.dureeAvantRachat / C.dureeRequise);
const pensionApres = E.revenuMoyenAnnuel * (C.tauxPleinPct / 100) * ((E.dureeAvantRachat + E.trimestresRachetes) / C.dureeRequise);
const gainAnnuel = pensionApres - pensionAvant;

export default function GuideRachatTrimestresIndependants() {
  return (
    <>
      <EnTeteInd
        h1={meta.h1 || meta.title}
        sub="Années incomplètes, revenus faibles : le rachat « Madelin » de l'Assurance retraite permet de valider des trimestres supplémentaires. Conditions, coût, déduction et limites, avec les pages officielles datées."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un artisan, un commerçant ou un micro-entrepreneur peut racheter les trimestres manquants des {C.anneesRachetables} dernières années dont les cotisations sont régularisées, s'il est à jour de ses cotisations et rachète tous les trimestres manquants d'une année. Le coût dépend des revenus et de l'âge, le montant est déductible du revenu fiscal, et l'intérêt se mesure au cas par cas. Sources : Assurance retraite, décembre 2026.
          </EnBref>
          <Sommaire
            items={[
              ["quoi", "Qu'est-ce que le rachat Madelin de trimestres ?"],
              ["conditions", "Qui peut racheter, et à quelles conditions ?"],
              ["annees", "Quelles années peut-on racheter ?"],
              ["cout", "Combien coûte un trimestre racheté ?"],
              ["deduction", "Le rachat est-il déductible des impôts ?"],
              ["effets", "Que change le rachat pour la pension ?"],
              ["statuts", "Micro-entrepreneur, conjoint, cessation : quels cas particuliers ?"],
              ["per", "Rachat de trimestres ou PER : comment comparer ?"],
              ["demarche", "Comment faire la demande ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Rachat Madelin de trimestres">
            Dispositif de l'Assurance retraite qui permet à un travailleur indépendant, ou ancien indépendant, de compléter des années où son revenu cotisé n'a pas suffi à valider quatre trimestres, en payant une cotisation de rachat. Il n'a aucun rapport avec les contrats d'épargne retraite Madelin.
          </Definition>

          <h2 id="quoi">Qu'est-ce que le rachat Madelin de trimestres ?</h2>
          <Reponse>
            C'est un rachat qui permet de valider les quatre trimestres d'une année civile où l'activité d'indépendant n'a pas généré assez de revenu cotisé, même si aucun trimestre n'a été validé. Les trimestres rachetés sont des trimestres cotisés. Il ne faut pas le confondre avec les contrats Madelin d'épargne retraite.
          </Reponse>
          <p>
            Le dispositif a été créé par l'article 38 de la loi du 11 février 1994 et figure à l'article L. 634-2-1 du code de la sécurité sociale (Cnav, circulaire 2017-01, fiche 4.14). Son nom prête à confusion : les contrats d'épargne retraite « Madelin » ne sont plus commercialisables depuis le {PL_S11.dateFermetureMadelin}, alors que le rachat de trimestres reste ouvert aux indépendants qui remplissent les conditions. Le détail du régime de retraite concerné est dans <LienInd slug="regime-ssi-base-complementaire-independants" />.
          </p>
          <p>
            Le rachat Madelin ne se confond pas non plus avec le « versement pour la retraite » (rachat d'années d'études ou d'années incomplètes du régime général), qui obéit à d'autres règles : voir <Link to="/guide/combien-coute-rachat-trimestres-retraite">notre guide sur le coût du rachat de trimestres</Link>.
          </p>

          <h2 id="conditions">Qui peut racheter, et à quelles conditions ?</h2>
          <Reponse>
            Selon l'Assurance retraite, il faut relever ou avoir relevé de la retraite des travailleurs indépendants, être actif ou radié depuis moins de {C.delaiRadiationMois} mois, être à jour de ses cotisations de base et de retraite complémentaire, ne pas avoir validé quatre trimestres sur l'année tous régimes confondus, et racheter tous les trimestres manquants.
          </Reponse>
          <Tableau
            legende="Conditions du rachat Madelin au moment de la demande (Assurance retraite, pages consultées le 6 décembre 2026)"
            colonnes={["Condition", "Ce que dit l'Assurance retraite"]}
            lignes={[
              ["Statut", "Assuré relevant ou ayant relevé de l'assurance retraite des travailleurs indépendants (artisan, commerçant, libéral non réglementé) ; conjoint survivant dans certaines situations"],
              ["Situation à la demande", `Être actif ou radié depuis moins de ${C.delaiRadiationMois} mois`],
              ["Cotisations", "Être à jour des cotisations obligatoires d'assurance vieillesse de base et de retraite complémentaire dues au titre de l'activité d'indépendant"],
              ["Année concernée", `Ne pas avoir déjà validé ${C.trimestresParAn} trimestres sur l'année civile, tous régimes de sécurité sociale confondus`],
              ["Activité", "Avoir exercé à titre exclusif une ou plusieurs activités indépendantes durant les années complètes d'activité rachetées"],
              ["Étendue du rachat", "Racheter l'ensemble des trimestres manquants de l'année civile concernée"],
            ]}
          />
          <p>
            Un conjoint collaborateur ne peut pas faire de rachat Madelin, et un assuré qui n'a jamais été indépendant non plus : d'autres rachats existent pour lui. Les cotisations sont celles décrites dans <LienInd slug="artisans-retraite-ssi" /> pour les artisans.
          </p>

          <h2 id="annees">Quelles années peut-on racheter ?</h2>
          <Reponse>
            La demande porte sur les {C.anneesRachetables} dernières années pour lesquelles les cotisations dues au titre de l'activité d'indépendant ont été régularisées à la date de la demande, et pour lesquelles moins de {C.trimestresParAn} trimestres sont validés. Après une cessation d'activité, la demande se fait dans un délai de {C.delaiRadiationMois} mois, sauf reprise d'activité.
          </Reponse>
          <p>
            Pour apprécier une année, il faut connaître le nombre de trimestres validés, c'est-à-dire le revenu cotisé divisé par le seuil d'un trimestre. En {C.annee}, un trimestre correspond à {euros(C.revenuTrimestre)} de revenu cotisé (150 heures de Smic ; Service-public et Assurance retraite). <strong>Exemple illustratif</strong> : une année d'activité exclusive à {euros(E.revenuAnneeIncomplete)} de revenu cotisé valide {trimestresValides} trimestre ; il en manque {trimestresManquants}, et le rachat doit porter sur ces {trimestresManquants} trimestres ensemble.
          </p>
          <p>
            Avant toute simulation, le relevé de carrière est le document de départ : il indique, année par année, les trimestres validés et les années incomplètes (service « Consulter ma carrière »).
          </p>

          <h2 id="cout">Combien coûte un trimestre racheté ?</h2>
          <Reponse>
            Selon l'Assurance retraite, le coût d'un trimestre dépend de la moyenne des revenus d'indépendant cotisés (actualisés), du taux de cotisation de la retraite de base et de l'âge à la date de la demande. Il augmente avec les revenus passés et avec l'âge. Le chiffrage fiable est celui de la caisse, après simulation.
          </Reponse>
          <p>
            La fiche technique de la Cnav (circulaire 2017-01) décrit la formule : coût d'un trimestre = assiette × taux de cotisation de retraite de base en vigueur à la date de la demande × coefficient d'âge, l'assiette étant la moyenne trimestrielle des revenus non salariés cotisés, actualisés. Elle précise aussi une majoration exceptionnelle lorsque le rachat ne permettrait pas de valider autant de trimestres qu'il y a de trimestres civils entiers d'activité sur l'année.
          </p>
          <Tableau
            legende="Coefficient d'âge de la formule du coût (Cnav, circulaire 2017-01, fiche 4.14 ; à confirmer auprès de la caisse pour la date de la demande)"
            colonnes={["Âge à la demande", "Coefficient"]}
            lignes={C.coefficientsAge.map(([a, k]) => [a, fr(k, 3)])}
          />
          <p>
            <strong>Exemple illustratif</strong> (hypothèses : moyenne des revenus cotisés de {euros(E.revenuMoyenAnnuel)} par an, soit {euros(E.revenuMoyenAnnuel / C.trimestresParAn)} par trimestre ; taux de cotisation de base de {fr(C.tauxBase, 2)} % ; demande à {E.age} ans, coefficient {fr(coef(E.age), 3)}) : environ {euros(Math.round(coutTrimestre))} par trimestre, soit environ {euros(Math.round(coutTotal))} pour {E.trimestresRachetes} trimestres. Ce n'est ni un devis ni une projection : la caisse calcule sur la carrière réelle.
          </p>
          <p>
            Une fois la proposition reçue, le règlement doit parvenir dans les {C.delaiPaiementMois} mois ; en cas de règlement partiel ou d'absence de règlement, le rachat est annulé et le versement éventuel remboursé (Assurance retraite). La page officielle ne mentionne pas de paiement échelonné pour ce rachat : la possibilité éventuelle d'étaler le règlement se demande à la caisse.
          </p>

          <h2 id="deduction">Le rachat est-il déductible des impôts ?</h2>
          <Reponse>
            Oui, selon l'Assurance retraite : le montant du rachat Madelin est déductible du revenu fiscal. L'économie d'impôt dépend de la tranche marginale d'imposition et reste inférieure au coût payé. Les modalités de déclaration et l'effet du prélèvement à la source se vérifient auprès de l'administration fiscale avant de décider.
          </Reponse>
          <p>
            Cette déduction réduit le coût net du rachat sans le supprimer. Elle ne se confond pas avec la déduction des versements sur un PER ou sur un ancien contrat Madelin, qui obéit à un plafond propre et à la fiscalité de sortie décrits dans <LienInd slug="per-madelin-tns-independants" />. Le cumul de ces déductions dans une même déclaration se vérifie avec un professionnel.
          </p>

          <h2 id="effets">Que change le rachat pour la pension ?</h2>
          <Reponse>
            Les trimestres rachetés s'ajoutent à la durée d'assurance et sont cotisés : ils améliorent le taux de la retraite de base, comptent pour la carrière longue et pour les assurés handicapés, et limitent la décote de la retraite complémentaire. L'effet est nul si le taux plein est déjà acquis.
          </Reponse>
          <p>
            La pension de base est égale, à taux plein, à {C.tauxPleinPct} % du revenu annuel moyen, proratisée selon la durée d'assurance au régime ; chaque trimestre manquant par rapport à la durée requise entraîne une décote de {fr(C.decotePctParTrimestre, 2)} %, dans la limite de 20 trimestres, et la décote disparaît à {C.ageTauxPleinAuto} ans. Le rachat n'a donc d'intérêt, pour la retraite de base, que si des trimestres manquent réellement pour le taux plein ou la durée.
          </p>
          <p>
            <strong>Exemple illustratif</strong> (hypothèses : carrière entièrement au régime des indépendants, {E.dureeAvantRachat} trimestres acquis sur {C.dureeRequise} requis, revenu annuel moyen de {euros(E.revenuMoyenAnnuel)}, départ avant {C.ageTauxPleinAuto} ans, rachat de {E.trimestresRachetes} trimestres, revenu annuel moyen inchangé) : le taux passe de {fr(tauxAvant, 2)} % à {C.tauxPleinPct} % et la durée de {E.dureeAvantRachat} à {E.dureeAvantRachat + E.trimestresRachetes} trimestres. La pension annuelle de base passe d'environ {euros(Math.round(pensionAvant))} à environ {euros(Math.round(pensionApres))}, soit près de {euros(Math.round(gainAnnuel))} brut par an, à comparer au coût du rachat (environ {euros(Math.round(coutTotal))} avant déduction fiscale).
          </p>
          <p>
            Cet exemple omet la fiscalité de la pension, la retraite complémentaire, l'espérance de vie (incertaine) et les évolutions de règles : il illustre un mécanisme, pas un rendement. La pension moyenne des indépendants et le taux de remplacement sont détaillés dans <LienInd slug="pension-moyenne-taux-remplacement-independants" />.
          </p>

          <h2 id="statuts">Micro-entrepreneur, conjoint, cessation : quels cas particuliers ?</h2>
          <Reponse>
            Un micro-entrepreneur peut relever du dispositif s'il est à jour de ses cotisations et déclarations ; les périodes sans déclaration de chiffre d'affaires sont exclues. Un conjoint collaborateur en est exclu. Après la radiation, la demande doit intervenir sous {C.delaiRadiationMois} mois. Un conjoint survivant peut, dans certaines situations, demander un rachat.
          </Reponse>
          <p>
            L'exclusion des périodes sans déclaration vient de la fiche technique de 2017 : la méthode de calcul des droits en micro a évolué depuis, et la caisse reste seule à pouvoir confirmer les années rachetables. Pour un micro-entrepreneur, le nombre de trimestres validés se calcule à partir du forfait de cotisations payé : le détail figure dans <LienInd slug="micro-entrepreneurs-retraite" />. Pour un conjoint survivant, la demande est à formuler dans les {C.delaiRadiationMois} mois du décès, avant la liquidation de la réversion (Cnav, fiche 4.14). Si le rachat est payé après la liquidation de la retraite, les droits sont révisés à compter du mois suivant le versement, sans effet rétroactif sur les arrérages déjà versés.
          </p>
          <p>
            Les trimestres supplémentaires peuvent modifier la date à laquelle le taux plein est atteint, donc le moment où l'on peut liquider sa retraite et, le cas échéant, reprendre une activité : voir <LienInd slug="cumul-emploi-retraite-independant" />. Les professions libérales réglementées relèvent d'autres caisses, avec leurs propres rachats : voir <LienPL slug="rachat-trimestres-points-liberaux" />.
          </p>

          <h2 id="per">Rachat de trimestres ou PER : comment comparer ?</h2>
          <Reponse>
            Les deux ne se substituent pas. Le rachat achète un droit à pension chiffrable à l'avance, sans risque de marché, mais sans capital récupérable ni utilité si le taux plein est acquis. Le PER constitue une épargne déductible dans un plafond, soumise aux frais, aux marchés et à la fiscalité de sortie. Le choix dépend de la carrière.
          </Reponse>
          <Tableau
            legende="Rachat de trimestres et PER pour un indépendant : intérêt et contreparties (sans classement)"
            colonnes={["Critère", "Rachat Madelin de trimestres", "PER"]}
            lignes={[
              ["Ce que l'on obtient", "Des trimestres cotisés, donc un droit à pension chiffrable par la caisse", "Une épargne : capital ou rente à la sortie, selon la performance et les frais"],
              ["Risque", "Pas de risque de marché ; risque de ne pas récupérer sa mise si la retraite est courte ; règles susceptibles d'évoluer", "Risque de perte en capital sur les unités de compte ; frais ; fiscalité de sortie"],
              ["Disponibilité", "Aucune : le versement est définitif", "Bloqué jusqu'à la retraite, sauf cas de déblocage anticipé prévus par la loi"],
              ["Déduction fiscale", "Montant du rachat déductible du revenu fiscal (Assurance retraite)", "Versements déductibles dans la limite d'un plafond propre aux TNS"],
              ["Transmission", "Aucun capital transmissible", "Capital transmissible au décès, selon le contrat et la fiscalité applicable"],
              ["Utilité", "Surtout si des trimestres manquent pour le taux plein ou la carrière longue", "Complément de revenu, indépendamment du nombre de trimestres"],
            ]}
          />
          <p>
            Une démarche prudente consiste à chiffrer le rachat auprès de la caisse, puis à le comparer à l'effort d'épargne équivalent, en tenant compte de l'âge de départ visé et des autres sources de revenus. Le guide général <Link to="/guide/rachat-de-trimestres-ou-per-que-choisir">Rachat de trimestres ou PER</Link> détaille la méthode ; la comparaison PER, assurance-vie et SCPI pour un indépendant est dans <LienInd slug="comparatif-per-assurance-vie-scpi-independants" />.
          </p>

          <h2 id="demarche">Comment faire la demande ?</h2>
          <Reponse>
            On commence par télécharger son relevé de carrière, puis on utilise le service gratuit « Simuler le coût d'un rachat de trimestres Madelin » de l'espace personnel. La demande s'adresse à la caisse régionale du lieu de résidence, qui vérifie l'éligibilité, simule l'effet sur la retraite et chiffre le coût avant l'accord.
          </Reponse>
          <ol>
            <li>Consulter son relevé de carrière et repérer les années incomplètes parmi les {C.anneesRachetables} dernières années.</li>
            <li>Simuler le nombre de trimestres rachetables et le coût estimatif en ligne (service gratuit).</li>
            <li>Contacter la caisse régionale pour vérifier l'éligibilité, obtenir une simulation de l'effet sur la retraite et une estimation du coût.</li>
            <li>Donner son accord, puis régler dans les {C.delaiPaiementMois} mois suivant la proposition.</li>
          </ol>
          <p>
            Pour situer le rachat dans une vision globale de la retraite, le <Link to="/simulateur-retraite">simulateur de retraite</Link> donne un ordre de grandeur, et le <Link to="/bilan-retraite">bilan retraite</Link> permet d'en parler avec un conseiller. Les statuts d'indépendant se distinguent selon la profession : voir <LienInd slug="artisans-retraite-ssi" /> ou le hub <Link to="/independants">retraite des indépendants</Link>.
          </p>

          <ARetenir
            points={[
              `Le rachat Madelin porte sur les ${C.anneesRachetables} dernières années régularisées et exige de racheter tous les trimestres manquants d'une année.`,
              "Il suppose d'être à jour de ses cotisations ; conjoint collaborateur et périodes sans déclaration en micro sont exclus.",
              "Le coût dépend des revenus passés, du taux de cotisation et de l'âge ; la caisse seule chiffre une demande.",
              "Le montant est déductible du revenu fiscal selon l'Assurance retraite ; l'économie d'impôt reste inférieure au coût.",
              "L'intérêt dépend des trimestres réellement manquants : à mesurer avant de décider, y compris face à un PER.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Assurance retraite — Le rachat de trimestres", url: "https://www.lassuranceretraite.fr/portail-info/home/actif/ma-carriere/rachat-trimestres-retraite.html" },
              { label: "Assurance retraite — Simuler le coût d'un rachat de trimestres Madelin", url: "https://www.lassuranceretraite.fr/portail-info/hors-menu/annexe/services-en-ligne/rachat-madelin-ti.html" },
              { label: "Assurance retraite — Travailleurs indépendants : le rachat de trimestres (mis à jour le 2 novembre 2026)", url: "https://www.lassuranceretraite.fr/portail-info/hors-menu/actualites-nationales/actif/2025/travailleurs-independants-le-rac.html" },
              { label: "Cnav — circulaire 2017-01 du 13 janvier 2017, fiche 4.14 « Rachat Madelin »", url: "https://legislation.lassuranceretraite.fr/Pdf/circulaire_cnav_2017_01_13012017_fiche_4_14.pdf" },
              { label: "Service-public — Retraite des artisans et commerçants (fiche F33841)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F33841" },
            ]}
            consultees="6 décembre 2026"
          />
          <LiensInd
            slugs={[
              "regime-ssi-base-complementaire-independants",
              "pension-moyenne-taux-remplacement-independants",
              "micro-entrepreneurs-retraite",
              "cumul-emploi-retraite-independant",
              "comparatif-per-assurance-vie-scpi-independants",
              "artisans-retraite-ssi",
              "per-madelin-tns-independants",
            ]}
            autres={[
              ["/guide/combien-coute-rachat-trimestres-retraite", "Combien coûte le rachat de trimestres ?"],
              ["/guide/rachat-de-trimestres-ou-per-que-choisir", "Rachat de trimestres ou PER : que choisir ?"],
              ["/simulateur-retraite", "Simulateur retraite"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite d'indépendant." />
    </>
  );
}
