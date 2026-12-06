import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { LienPL } from "../../components/PL.jsx";
import { euros, PER_PLAFOND } from "../../components/hypotheses.js";
import { IND_S03 as C } from "../../components/hypotheses-ind.js";
import meta from "./GuideMicroEntrepreneurs.meta.js";

const fr = (n, d = 1) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

// Reconstitution des droits selon la méthode Service-public / circulaire Cnav 2026-12 :
// forfait = CA × taux ; part retraite de base = forfait × répartition ; revenu cotisé = part / taux de retraite de base ;
// trimestres = revenu cotisé / (150 × Smic horaire), arrondi à l'entier inférieur, 4 au maximum.
const droits = (ca, taux) => {
  const forfait = (ca * taux) / 100;
  const revenuCotise = (forfait * C.repartitionBase) / C.tauxCotisationRetraiteBase;
  const trimestres = Math.min(C.trimestresMaxAn, Math.floor(revenuCotise / C.revenuTrimestre));
  const points = Math.floor((forfait * C.repartitionComplementaire) / C.valeurAcquisitionPointRci);
  return { forfait, revenuCotise, trimestres, points };
};
// Chiffre d'affaires annuel minimal pour n trimestres (indicatif, arrondi à la dizaine supérieure)
const caPourTrimestres = (n, taux) =>
  Math.ceil((n * C.revenuTrimestre * C.tauxCotisationRetraiteBase) / ((taux / 100) * C.repartitionBase) / 10) * 10;

export default function GuideMicroEntrepreneurs() {
  const ca = 12100; // exemple illustratif repris des exemples de Service-public
  const vente = droits(ca, C.tauxVente);
  const services = droits(ca, C.tauxServicesBic);

  return (
    <>
      <EnTeteInd
        h1={meta.h1 || meta.title}
        sub="Auto-entrepreneur ou micro-entrepreneur : comment le chiffre d'affaires se transforme en trimestres et en points, ce que cela donne à la retraite, et les pistes pour compléter."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            En micro-entreprise, les cotisations sont un pourcentage du chiffre d'affaires ({fr(C.tauxVente)} % pour la vente, {fr(C.tauxServicesBic)} % pour les prestations de services BIC, {fr(C.tauxBncNonReglemente)} % pour les libéraux non réglementés en {C.annee}). Elles valident au plus {C.trimestresMaxAn} trimestres par an, selon un calcul qui dépend de l'activité. Le droit à pension existe, mais un chiffre d'affaires modeste valide peu de trimestres et peu de points.
          </EnBref>
          <Sommaire
            items={[
              ["regime", "Un micro-entrepreneur est-il un indépendant comme les autres ?"],
              ["cotisations", "Quelles cotisations en 2026 ?"],
              ["trimestres", "Comment sont validés les trimestres ?"],
              ["circulaire", "Que change la circulaire Cnav d'avril 2026 ?"],
              ["pension", "Quelle pension attendre ?"],
              ["liberal", "Et un micro-entrepreneur libéral ou à la Cipav ?"],
              ["rachat", "Peut-on racheter des trimestres ?"],
              ["cumul", "Peut-on rester en micro après la retraite ?"],
              ["epargne", "Quelles pistes d'épargne pour compléter ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Micro-entrepreneur">
            Entrepreneur individuel relevant du régime micro-social et du micro-fiscal : ses cotisations sociales sont calculées en pourcentage de son chiffre d'affaires encaissé, sans déduction de charges (appellation courante : auto-entrepreneur).
          </Definition>

          <h2 id="regime">Un micro-entrepreneur est-il un indépendant comme les autres ?</h2>
          <Reponse>
            Oui pour l'affiliation, non pour le calcul. Un micro-entrepreneur artisan, commerçant ou libéral non réglementé relève, pour la retraite, du régime des travailleurs indépendants, géré par l'Assurance retraite. Mais ses cotisations portent sur le chiffre d'affaires, et non sur un revenu net : ses droits sont reconstitués à partir du forfait réellement payé.
          </Reponse>
          <p>
            Il ne faut pas confondre les statuts : le micro-entrepreneur cotise sur son chiffre d'affaires, le travailleur non salarié classique (par exemple le gérant majoritaire) sur son revenu professionnel, et le président de SASU, assimilé salarié, sur sa rémunération. Le comparatif des droits ouverts par chaque statut est détaillé dans <LienInd slug="comparatif-statuts-retraite-independants" />, et l'architecture commune du régime (base et complémentaire) dans <LienInd slug="regime-ssi-base-complementaire-independants" />.
          </p>

          <h2 id="cotisations">Quelles cotisations en 2026 ?</h2>
          <Reponse>
            Selon Service-public, le versement social forfaitaire 2026 est de {fr(C.tauxVente)} % du chiffre d'affaires pour la vente de marchandises, {fr(C.tauxServicesBic)} % pour les prestations de services BIC et {fr(C.tauxBncNonReglemente)} % pour les libéraux non réglementés hors Cipav. Il couvre notamment la maladie, les allocations familiales, l'invalidité-décès et la retraite de base et complémentaire.
          </Reponse>
          <Tableau
            legende={`Régime micro-social, paramètres ${C.annee} (Service-public, fiche F37353, vérifiée le 21 février 2026)`}
            colonnes={["Activité", "Taux sur le chiffre d'affaires", "Plafond de chiffre d'affaires"]}
            lignes={[
              ["Vente de marchandises", `${fr(C.tauxVente)} %`, euros(C.plafondCaCommerce)],
              ["Prestations de services BIC", `${fr(C.tauxServicesBic)} %`, euros(C.plafondCaServices)],
              ["Libéral non réglementé (hors Cipav)", `${fr(C.tauxBncNonReglemente)} %`, euros(C.plafondCaServices)],
              ["Libéral relevant de la Cipav", `${fr(C.tauxBncCipav)} %`, euros(C.plafondCaServices)],
              ["Meublé de tourisme classé", `${fr(C.tauxMeubleTourismeClasse)} %`, euros(C.plafondCaServices)],
            ]}
          />
          <p>
            Le versement forfaitaire ne comprend pas la contribution à la formation professionnelle. Pour un chiffre d'affaires nul, aucune cotisation n'est due : c'est aussi la raison pour laquelle aucun droit n'est acquis sur la période. Les taux peuvent être réduits la première année dans le cadre de l'aide à la création ou à la reprise d'entreprise (Acre), dont les conditions et le montant ont été réformés par la loi de financement de la sécurité sociale pour 2026 : les droits retraite acquis sont alors calculés différemment, à vérifier sur la fiche officielle (F11677 sur Service-public), le taux et le montant d'exonération 2026 n'étant pas repris ici.
          </p>

          <h2 id="trimestres">Comment sont validés les trimestres ?</h2>
          <Reponse>
            Le trimestre ne se calcule pas sur le chiffre d'affaires brut. Selon Service-public, la part des cotisations affectée à la retraite de base est ramenée à un revenu cotisé ({fr(C.tauxCotisationRetraiteBase, 2)} %), puis divisé par {C.heuresSmicTrimestre} Smic horaires, soit {euros(C.revenuTrimestre)} en {C.annee}. Le résultat est arrondi à l'entier inférieur, dans la limite de {C.trimestresMaxAn} par an.
          </Reponse>
          <p>
            Le Smic horaire de référence est de {fr(C.smicHoraire, 2)} € au 1er janvier {C.annee}. Pour la vente, les prestations de services BIC et la location de meublé, la part du forfait affectée à la retraite de base est de {fr(C.repartitionBase, 2)} % ; elle est différente pour d'autres catégories (meublé de tourisme classé, libéraux), pour lesquelles il faut se reporter à la fiche officielle. Le tableau ci-dessous est calculé par nos soins à partir de ces paramètres : Service-public ne le publie pas pour ces catégories. Pour les libéraux non réglementés, le taux de répartition n'a pas été repris, donc aucun seuil n'est affiché. À partir de ces paramètres, voici l'ordre de grandeur du chiffre d'affaires annuel nécessaire (calcul indicatif, en supposant un chiffre d'affaires déclaré régulièrement et des cotisations payées) :
          </p>
          <Tableau
            legende={`Chiffre d'affaires annuel indicatif pour valider des trimestres en ${C.annee} (calcul à partir des paramètres officiels)`}
            colonnes={["Trimestres", "Vente (" + fr(C.tauxVente) + " %)", "Prestations BIC (" + fr(C.tauxServicesBic) + " %)"]}
            lignes={[1, 2, 3, 4].map((n) => [
              `${n}`,
              `environ ${euros(caPourTrimestres(n, C.tauxVente))}`,
              `environ ${euros(caPourTrimestres(n, C.tauxServicesBic))}`,
            ])}
          />
          <p>
            <strong>Exemple illustratif</strong> (hypothèses : {euros(ca)} de chiffre d'affaires sur l'année {C.annee}, cotisations payées, hors Acre) : en vente, le forfait est d'environ {euros(vente.forfait)} et le revenu cotisé de {euros(vente.revenuCotise)}, soit {vente.trimestres} trimestres et {vente.points} points de retraite complémentaire ; en prestations de services BIC, le forfait est d'environ {euros(services.forfait)} et le revenu cotisé de {euros(services.revenuCotise)}, soit {services.trimestres} trimestres et {services.points} points. À chiffre d'affaires égal, la catégorie d'activité change donc nettement les droits. Pour son propre cas, le simulateur officiel de l'Urssaf et de l'Assurance retraite donne le résultat exact ; notre <LienInd slug="simulateur-retraite-independant" /> propose un ordre de grandeur de l'écart de retraite.
          </p>
          <p>
            La retraite complémentaire s'acquiert en points : la part du forfait qui lui est affectée ({fr(C.repartitionComplementaire, 2)} % pour ces catégories) est divisée par la valeur d'acquisition du point ({fr(C.valeurAcquisitionPointRci, 3)} € en {C.annee}), arrondie à l'entier inférieur.
          </p>

          <h2 id="circulaire">Que change la circulaire Cnav d'avril 2026 ?</h2>
          <Reponse>
            La circulaire Cnav n° 2026-12 du 7 avril 2026 précise comment l'Assurance retraite détermine les droits à la retraite des micro-entrepreneurs à compter du 1er janvier 2026. Elle intègre le taux de 25,6 % des prestations de services BNC (24,6 % en 2025) et la réforme de l'Acre de la loi de financement pour 2026.
          </Reponse>
          <p>
            Selon son résumé, elle actualise la méthode de calcul décrite plus haut (forfait global, part affectée à la retraite de base et complémentaire, revenu cotisé, trimestres, points) pour tenir compte du décret du 8 septembre 2025 sur les taux et du décret du 6 février 2026 sur l'Acre. Elle ne crée pas un nouveau droit à pension : elle fixe les paramètres appliqués aux années concernées. Elle vise les micro-entrepreneurs relevant de l'Assurance retraite (artisans, commerçants, libéraux non réglementés) et non ceux de la Cipav.
          </p>

          <h2 id="pension">Quelle pension attendre ?</h2>
          <Reponse>
            Aucun montant ne se déduit du seul statut. À taux plein, la pension de base est égale à {C.tauxPleinPension} % du revenu annuel moyen des {C.meilleuresAnnees} meilleures années, calculé sur le revenu cotisé reconstitué, donc inférieur au chiffre d'affaires. Repère : la pension brute moyenne des anciens artisans et commerçants était de {euros(C.pensionMoyenneArtisansCommercants)} par mois fin {C.anneePension} (Insee).
          </Reponse>
          <p>
            Ce repère est à manier avec précaution : l'Insee et la Drees mesurent une pension totale brute de droit direct, tous régimes confondus, pour les retraités présents fin {C.anneePension}, soit {euros(C.pensionMoyenneNonSalaries)} en moyenne pour l'ensemble des non-salariés ; les micro-entrepreneurs y sont inclus mais ne sont pas isolés, et ces retraités ont cotisé avant la généralisation du micro-social. Les générations actuelles ne peuvent pas s'y comparer directement. Pour la méthode d'estimation, voir <LienInd slug="pension-moyenne-taux-remplacement-independants" /> et <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">estimer sa pension et le taux de remplacement</Link>.
          </p>
          <p>
            Côté durée : pour les générations nées à partir de 1966, {C.trimestresTauxPlein1966} trimestres sont requis pour le taux plein, et le taux plein est automatique à {C.ageTauxPleinAutomatique} ans quel que soit le nombre de trimestres ; l'âge légal est de {C.ageLegal1969} ans à partir de la génération 1969 (Service-public). Les âges sont ceux de Service-public (F14043) : la génération 1968 relève de 63 ans et 9 mois. Valider peu de trimestres expose à une décote en cas de départ avant {C.ageTauxPleinAutomatique} ans. Voir <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ et la durée d'assurance</Link>.
          </p>

          <h2 id="liberal">Et un micro-entrepreneur libéral ou à la Cipav ?</h2>
          <Reponse>
            Cela dépend de l'activité. Un libéral non réglementé (consultant, formateur, développeur) relève de l'Assurance retraite et cotise à {fr(C.tauxBncNonReglemente)} % du chiffre d'affaires en {C.annee}. Un libéral réglementé affilié à la Cipav (architecte, psychologue, ostéopathe…) cotise à {fr(C.tauxBncCipav)} % et acquiert ses droits selon les règles propres de cette caisse.
          </Reponse>
          <p>
            Pour un micro-entrepreneur à la Cipav, seul le taux de cotisation est repris ici ; le calcul des droits se lit auprès de la caisse. Les règles de la Cipav, ses points et son calcul de trimestres sont détaillés dans l'espace Professions libérales : voir <LienPL slug="consultants-freelances-retraite-cipav" />. La première vérification est l'affiliation indiquée sur l'attestation d'inscription.
          </p>

          <h2 id="rachat">Peut-on racheter des trimestres ?</h2>
          <Reponse>
            L'Assurance retraite propose aux assurés relevant ou ayant relevé du régime des travailleurs indépendants un rachat dit « Madelin », portant sur les {C.rachatAnnees} dernières années dont les cotisations sont définitivement régularisées. Il suppose notamment d'être à jour de ses cotisations et de racheter tous les trimestres manquants d'une année. Le coût dépend des revenus et de l'âge.
          </Reponse>
          <p>
            Les trimestres rachetés sont des trimestres cotisés ; le service en ligne de simulation est gratuit et la demande se fait auprès de la caisse régionale. La page de l'Assurance retraite ne cite pas explicitement les micro-entrepreneurs : leur éligibilité et le coût réel se confirment auprès de la caisse. Le détail du dispositif est dans <LienInd slug="rachat-trimestres-independants" /> et le coût pour les assurés en général dans <Link to="/guide/combien-coute-rachat-trimestres-retraite">notre guide sur le rachat de trimestres</Link>.
          </p>

          <h2 id="cumul">Peut-on rester en micro après la retraite ?</h2>
          <Reponse>
            Oui, mais la pension peut être réduite. Selon Service-public, pour une retraite prise à partir du 1er janvier {C.cumulAnnee}, le revenu de la micro-entreprise est déduit de la pension avant l'âge légal. Ensuite, jusqu'à {C.ageTauxPleinAutomatique} ans, {C.cumulReductionPct} % du chiffre d'affaires au-delà de {euros(C.cumulSeuil)} (année {C.cumulAnnee}) est retiré. Le cumul est intégral à {C.ageTauxPleinAutomatique} ans.
          </Reponse>
          <p>
            Pour une retraite prise avant cette date, d'autres règles s'appliquent, avec un cumul total sans plafond sous trois conditions (carrière complète ou âge du taux plein, liquidation de tous les droits, cessation du lien avec l'ancien employeur). Dans tous les cas, tous les droits doivent être liquidés et la reprise d'activité doit être déclarée à la Cnav. Les règles évoluent : voir la fiche officielle et <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">notre guide du cumul emploi-retraite</Link>.
          </p>

          <h2 id="epargne">Quelles pistes d'épargne pour compléter ?</h2>
          <Reponse>
            Selon la situation, trois familles existent : le plan d'épargne retraite (versements déductibles dans la limite d'un plafond, capital bloqué jusqu'à la retraite sauf cas de déblocage), l'assurance-vie (disponible à tout moment, fiscalité propre) et l'immobilier. Aucune ne garantit un résultat : frais, fiscalité et, selon le support, risque de perte en capital.
          </Reponse>
          <Tableau
            legende="Pistes d'épargne retraite pour un micro-entrepreneur : intérêt et contreparties"
            colonnes={["Solution", "Intérêt", "Contreparties"]}
            lignes={[
              ["PER", "Versements déductibles du revenu imposable dans la limite d'un plafond", "Épargne bloquée jusqu'à la retraite (hors déblocage anticipé), fiscalité à la sortie, frais, risque de perte en capital sur les unités de compte"],
              ["Assurance-vie", "Épargne disponible, transmission, fiscalité spécifique", "Pas de déduction à l'entrée, frais, risque de perte en capital sur les unités de compte"],
              ["Immobilier locatif", "Revenus potentiels à la retraite", "Capital concentré, vacance locative, liquidité faible, endettement possible"],
            ]}
          />
          <p>
            Le plafond de déduction d'un versement sur un PER se calcule à partir des revenus professionnels : {PER_PLAFOND.tauxRevenusActivite} % des revenus d'activité nets de frais de l'année précédente, dans la limite de {PER_PLAFOND.multiplePassMaximum} PASS, avec un plancher de {PER_PLAFOND.tauxPlancherPass} % du PASS (administration fiscale, mise à jour {PER_PLAFOND.maj}). Les contrats Madelin ne sont plus commercialisés depuis le 1er octobre 2020 ; les contrats existants peuvent être transférés vers un PER. La comparaison des produits et la déduction pour un indépendant sont traitées dans <LienInd slug="per-madelin-tns-independants" />. Voir aussi <Link to="/guide/per-vs-assurance-vie-retraite">le comparatif PER et assurance-vie</Link>.
          </p>

          <ARetenir
            points={[
              `En micro, les droits se calculent sur le forfait payé, pas directement sur le chiffre d'affaires : au plus ${C.trimestresMaxAn} trimestres par an.`,
              "À chiffre d'affaires égal, la catégorie d'activité modifie le nombre de trimestres et de points.",
              "Un chiffre d'affaires faible peut valider peu de trimestres et peu de points : le relevé de carrière donne la situation réelle.",
              "Le cumul d'une micro-entreprise avec une pension dépend de l'âge et de la date de liquidation.",
              "Le PER, l'assurance-vie et l'immobilier comportent chacun des contreparties à examiner selon la situation.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public — Régime de retraite du micro-entrepreneur (F23369, vérifiée le 14 octobre 2026)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F23369" },
              { label: "Service-public — Régime micro-social (F37353, vérifiée le 21 février 2026)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F37353" },
              { label: "Service-public — Retraité et micro-entrepreneur : règles de cumul (F36611, vérifiée le 9 novembre 2026)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F36611" },
              { label: "Assurance retraite — Circulaire Cnav 2026-12 du 7 avril 2026", url: "https://legislation.lassuranceretraite.fr/Pdf/circulaire_cnav_2026_12_07042026.pdf" },
              { label: "Assurance retraite — Simuler le coût d'un rachat de trimestres Madelin", url: "https://www.lassuranceretraite.fr/portail-info/hors-menu/annexe/services-en-ligne/rachat-madelin-ti.html" },
              { label: "Service-public — À partir de quel âge partir en retraite (F14043, vérifiée le 14 août 2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14043" },
              { label: "Insee — Pensions de retraite des non-salariés (Emplois et revenus des indépendants, mai 2025)", url: "https://www.insee.fr/fr/statistiques/8376559" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={[
              "regime-ssi-base-complementaire-independants",
              "pension-moyenne-taux-remplacement-independants",
              "rachat-trimestres-independants",
              "per-madelin-tns-independants",
              "comparatif-statuts-retraite-independants",
              "simulateur-retraite-independant",
            ]}
            autres={[
              ["/independants", "Retraite des indépendants"],
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de micro-entrepreneur." />
    </>
  );
}
