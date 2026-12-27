import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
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
        sub="Vous cotisez sur votre chiffre d'affaires, et c'est lui qui détermine vos trimestres et vos points. Combien faut-il encaisser en 2026, et pour quelle retraite ?"
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Pour valider {C.trimestresMaxAn} trimestres en {C.annee}, il faut encaisser environ {euros(caPourTrimestres(4, C.tauxVente))} dans la vente et environ {euros(caPourTrimestres(4, C.tauxServicesBic))} en prestations de services BIC. Vos cotisations sont un pourcentage du chiffre d'affaires ({fr(C.tauxVente)} %, {fr(C.tauxServicesBic)} % ou {fr(C.tauxBncNonReglemente)} % selon l'activité) et vos droits se calculent sur ce que vous avez payé. Une petite activité ouvre donc une petite retraite.
          </EnBref>
          <Sommaire
            items={[
              ["regime", "Un indépendant qui cotise sur son chiffre d'affaires"],
              ["cotisations", "Taux et plafonds 2026 par activité"],
              ["trimestres", "Le chiffre d'affaires à atteindre pour chaque trimestre"],
              ["circulaire", "La circulaire Cnav d'avril 2026"],
              ["pension", "Quelle pension après des années en micro ?"],
              ["liberal", "Activité libérale : Assurance retraite ou Cipav"],
              ["rachat", "Racheter les trimestres manquants"],
              ["cumul", "Garder sa micro-entreprise à la retraite"],
              ["epargne", "Mettre de côté en plus"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Micro-entrepreneur">
            Entrepreneur individuel soumis au régime micro-social et au régime micro-fiscal : ses cotisations sociales sont un pourcentage de son chiffre d'affaires encaissé, sans déduction de charges. On dit encore souvent « auto-entrepreneur ».
          </Definition>

          <h2 id="regime">Un indépendant qui cotise sur son chiffre d'affaires</h2>
          <Reponse>
            Artisan, commerçant ou libéral non réglementé, vous dépendez de la même caisse que les autres indépendants : l'Assurance retraite. La différence est dans le calcul. Vous ne déclarez pas de revenu net, vous payez un forfait sur votre chiffre d'affaires, et la caisse reconstitue vos droits à partir de ce que vous avez réellement versé.
          </Reponse>
          <p>
            Un gérant majoritaire cotise sur son revenu professionnel, un président de SASU, assimilé salarié, sur sa rémunération. Si vous hésitez à changer de statut, le <LienInd slug="comparatif-statuts-retraite-independants">comparatif des statuts</LienInd> montre les droits que chacun ouvre. Les règles communes à la base et à la complémentaire sont dans <LienInd slug="regime-ssi-base-complementaire-independants" />.
          </p>

          <h2 id="cotisations">Taux et plafonds 2026 par activité</h2>
          <Reponse>
            Vous versez {fr(C.tauxVente)} % de votre chiffre d'affaires si vous vendez des marchandises, {fr(C.tauxServicesBic)} % pour des prestations de services BIC et {fr(C.tauxBncNonReglemente)} % en libéral non réglementé hors Cipav (Service-public, 2026). Ce forfait couvre notamment la maladie, les allocations familiales, l'invalidité-décès et vos deux retraites, de base et complémentaire.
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
            La contribution à la formation professionnelle s'ajoute à ce forfait. Une période sans chiffre d'affaires ne coûte rien, mais elle ne rapporte aucun droit non plus.
            </p>
            <p>
              La première année, l'aide à la création ou à la reprise d'entreprise (Acre) peut réduire vos taux. Les droits à la retraite se calculent alors différemment. Ses conditions et son montant ont été réformés par la loi de financement de la sécurité sociale pour 2026 ; nous ne les reprenons pas ici, consultez la fiche officielle (F11677 sur Service-public).
          </p>

          <h2 id="trimestres">Le chiffre d'affaires à atteindre pour chaque trimestre</h2>
          <Reponse>
            L'administration prend la part de vos cotisations qui va à la retraite de base, la divise par {fr(C.tauxCotisationRetraiteBase, 2)} % pour obtenir un revenu cotisé, puis compte un trimestre par tranche de {euros(C.revenuTrimestre)} ({C.heuresSmicTrimestre} heures de Smic en {C.annee}). Le résultat est arrondi à l'entier inférieur, avec un maximum de {C.trimestresMaxAn} par an.
          </Reponse>
          <p>
            Nous avons calculé le chiffre d'affaires annuel correspondant, car Service-public ne publie pas ce tableau pour ces catégories. Il suppose un chiffre d'affaires déclaré régulièrement et des cotisations payées, avec un Smic horaire de {fr(C.smicHoraire, 2)} € au 1er janvier {C.annee}. Pour la vente, les prestations de services BIC et la location de meublé, {fr(C.repartitionBase, 2)} % du forfait vont à la retraite de base. Cette part est différente pour les meublés de tourisme classés et les libéraux : reportez-vous à la fiche officielle, nous n'affichons pas de seuil pour eux.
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
            <strong>Exemple avec {euros(ca)} de chiffre d'affaires en {C.annee}</strong> (cotisations payées, hors Acre). Un vendeur verse un forfait d'environ {euros(vente.forfait)}, ce qui donne {euros(vente.revenuCotise)} de revenu cotisé : il valide {vente.trimestres} trimestres et {vente.points} points de retraite complémentaire. Un prestataire de services BIC verse environ {euros(services.forfait)}, pour un revenu cotisé de {euros(services.revenuCotise)}, et obtient {services.trimestres} trimestres et {services.points} points. Même chiffre d'affaires, droits très différents. Le simulateur officiel de l'Urssaf et de l'Assurance retraite donne le résultat exact pour vous ; notre <LienInd slug="simulateur-retraite-independant">simulateur de retraite des indépendants</LienInd> estime l'écart entre votre pension et votre revenu.
          </p>
          <p>
            Les points de complémentaire se calculent de la même façon : {fr(C.repartitionComplementaire, 2)} % du forfait pour ces catégories, divisés par le prix du point ({fr(C.valeurAcquisitionPointRci, 3)} € en {C.annee}), arrondis à l'entier inférieur.
          </p>

          <h2 id="circulaire">La circulaire Cnav d'avril 2026</h2>
          <Reponse>
            La circulaire Cnav n° 2026-12 du 7 avril 2026 fixe la façon dont l'Assurance retraite calcule les droits des micro-entrepreneurs depuis le 1er janvier 2026. Elle tient compte du taux de 25,6 % des prestations de services BNC (24,6 % en 2025) et de la réforme de l'Acre votée avec la loi de financement pour 2026.
          </Reponse>
          <p>
            La méthode reste celle décrite plus haut : forfait, part affectée à chaque retraite, revenu cotisé, puis trimestres et points. La circulaire met à jour les paramètres après le décret du 8 septembre 2025 sur les taux et celui du 6 février 2026 sur l'Acre, sans créer de droit nouveau. Elle concerne les artisans, les commerçants et les libéraux non réglementés ; les micro-entrepreneurs de la Cipav n'entrent pas dans son champ.
          </p>

          <h2 id="pension">Quelle pension après des années en micro ?</h2>
          <Reponse>
            Au mieux {C.tauxPleinPension} % du revenu annuel moyen de vos {C.meilleuresAnnees} meilleures années pour la base, et ce revenu est celui que la caisse reconstitue, donc inférieur à votre chiffre d'affaires. Pour comparaison, les anciens artisans et commerçants touchaient en moyenne {euros(C.pensionMoyenneArtisansCommercants)} bruts par mois fin {C.anneePension} (Insee).
          </Reponse>
          <p>
            Cette moyenne vous renseigne peu sur votre propre retraite. Elle porte sur la pension brute de droit direct, tous régimes confondus, de personnes déjà retraitées fin {C.anneePension} et qui ont cotisé avant la généralisation du micro-social. Les micro-entrepreneurs y figurent sans être isolés. Pour l'ensemble des non-salariés, la moyenne est de {euros(C.pensionMoyenneNonSalaries)}. Mieux vaut partir de vos propres chiffres : voyez <LienInd slug="pension-moyenne-taux-remplacement-independants" /> et <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">estimer sa pension et le taux de remplacement</Link>.
          </p>
          <p>
            La durée compte autant que le montant. À partir de la génération 1966, il faut {C.trimestresTauxPlein1966} trimestres pour le taux plein, et il manque vite des trimestres quand le chiffre d'affaires n'en valide qu'un ou deux par an. Partir avant {C.ageTauxPleinAutomatique} ans expose alors à une décote ; à {C.ageTauxPleinAutomatique} ans, le taux plein est automatique. L'âge légal est de {C.ageLegal1969} ans à partir de la génération 1969, et de 63 ans et 9 mois pour la génération 1968 (Service-public, F14043). Voir <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ et la durée d'assurance</Link>.
          </p>

          <h2 id="liberal">Activité libérale : Assurance retraite ou Cipav</h2>
          <Reponse>
            C'est le métier qui décide. Consultant, formateur ou développeur, vous êtes libéral non réglementé : Assurance retraite, avec un taux de {fr(C.tauxBncNonReglemente)} % du chiffre d'affaires en {C.annee}. Architecte, psychologue ou ostéopathe, vous dépendez de la Cipav, au taux de {fr(C.tauxBncCipav)} %, et cette caisse calcule les droits selon ses propres règles.
          </Reponse>
          <p>
            Vérifiez d'abord la caisse indiquée sur votre attestation d'inscription. Si c'est la Cipav, les seuils de cette page ne valent pas pour vous : ses points et ses trimestres sont expliqués dans <LienPL slug="consultants-freelances-retraite-cipav" />.
          </p>

          <h2 id="rachat">Racheter les trimestres manquants</h2>
          <Reponse>
            Un rachat dit « Madelin » permet aux assurés qui relèvent ou ont relevé du régime des indépendants de compléter leurs {C.rachatAnnees} dernières années, une fois les cotisations définitivement régularisées. Il faut être à jour de ses cotisations et racheter tous les trimestres manquants d'une même année. Le prix dépend des revenus et de l'âge.
          </Reponse>
          <p>
            Ces trimestres comptent comme des trimestres cotisés. L'Assurance retraite ne cite pas explicitement les micro-entrepreneurs sur sa page : avant de faire vos calculs, demandez à votre caisse régionale si vous y avez droit et à quel prix. La simulation en ligne est gratuite. Le dispositif est détaillé dans <LienInd slug="rachat-trimestres-independants" />, et le coût pour l'ensemble des assurés dans <Link to="/guide/combien-coute-rachat-trimestres-retraite">notre guide sur le rachat de trimestres</Link>.
          </p>

          <h2 id="cumul">Garder sa micro-entreprise à la retraite</h2>
          <Reponse>
            C'est permis, avec une pension parfois réduite. Pour une retraite prise à partir du 1er janvier {C.cumulAnnee}, le revenu de la micro-entreprise est déduit de la pension avant l'âge légal. Ensuite, jusqu'à {C.ageTauxPleinAutomatique} ans, on retire {C.cumulReductionPct} % du chiffre d'affaires au-delà de {euros(C.cumulSeuil)}. À {C.ageTauxPleinAutomatique} ans, le cumul est intégral (Service-public).
          </Reponse>
          <p>
            Si vous prenez votre retraite avant cette date, le cumul est sans plafond à trois conditions : carrière complète ou âge du taux plein, tous les droits liquidés, lien rompu avec l'ancien employeur. Dans tous les cas, il faut liquider tous ses droits et déclarer la reprise d'activité à la Cnav. Voir <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">notre guide du cumul emploi-retraite</Link>.
          </p>

          <h2 id="epargne">Mettre de côté en plus</h2>
          <Reponse>
            Avec des recettes irrégulières, la disponibilité de l'argent compte autant que l'avantage fiscal. L'assurance-vie se retire à tout moment. Le PER fait baisser l'impôt, dans la limite d'un plafond, mais bloque l'épargne jusqu'à la retraite, sauf cas de déblocage. L'immobilier demande un capital ou un crédit et se revend lentement.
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
            Sur un PER, vous pouvez déduire jusqu'à {PER_PLAFOND.tauxRevenusActivite} % de vos revenus d'activité nets de frais de l'année précédente, retenus dans la limite de {PER_PLAFOND.multiplePassMaximum} PASS, avec un plancher de {PER_PLAFOND.tauxPlancherPass} % du PASS (administration fiscale, mise à jour {PER_PLAFOND.maj}). La déduction n'a d'intérêt que si vous payez de l'impôt sur le revenu. Les contrats Madelin ne se vendent plus depuis le 1er octobre 2020 ; ceux qui existent peuvent être transférés vers un PER. Pour aller plus loin : <LienInd slug="per-madelin-tns-independants" /> et <Link to="/guide/per-vs-assurance-vie-retraite">le comparatif PER et assurance-vie</Link>.
          </p>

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
