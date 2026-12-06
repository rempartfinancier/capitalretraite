import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { euros } from "../../components/hypotheses.js";
import { IND_S12 as CUMUL, IND_S17 as C } from "../../components/hypotheses-ind.js";
import meta from "./GuideActualitesReformes.meta.js";

export default function GuideActualitesReformes() {
  return (
    <>
      <EnTeteInd
        h1={meta.h1 || meta.title}
        sub="Ce qui a été voté ou publié et qui touche la retraite des indépendants, avec le texte, la date et le statut de chaque mesure. Page révisée à chaque loi de financement de la sécurité sociale."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Trois textes structurent l'actualité 2026-2027 : la réforme de l'assiette sociale, appliquée depuis avril 2026 (abattement forfaitaire de {C.abattementAssiettePct} %), la {C.loiLfss} (âge légal fixé à {C.ageLegalNes1969} ans pour la génération 1969 et suivantes, nouveau cumul emploi-retraite au 1er janvier 2027) et la circulaire Cnav 2026-12 pour les micro-entrepreneurs. Sources officielles consultées le {C.dateConsultation}.
          </EnBref>
          <Sommaire
            items={[
              ["assiette", "Que change la réforme de l'assiette sociale 2026 ?"],
              ["micro", "Et pour les micro-entrepreneurs ?"],
              ["lfss", "Que prévoit la LFSS 2026 pour l'âge de départ ?"],
              ["cumul", "Comment le cumul emploi-retraite change-t-il en 2027 ?"],
              ["acre", "Que devient l'Acre depuis 2026 ?"],
              ["pas-vote", "Quelles mesures ne sont pas des réformes votées ?"],
              ["agir", "Que faire concrètement de ces changements ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Assiette sociale">
            Base de revenu sur laquelle sont calculées les cotisations sociales et la CSG-CRDS d'un travailleur indépendant ; depuis avril 2026, elle est unique et reçoit un abattement forfaitaire de {C.abattementAssiettePct} %.
          </Definition>

          <Tableau
            legende={`Tableau de bord des textes à suivre (sources consultées le ${C.dateConsultation})`}
            colonnes={["Sujet", "Texte", "Statut", "Date d'effet"]}
            lignes={[
              ["Assiette sociale des indépendants", `${C.decretAssiette} ; Service-public, ${C.dateAssiette}`, "En vigueur", "Avril 2026 (cotisations définitives 2025, puis suivantes)"],
              ["Droits retraite des micro-entrepreneurs", C.circulaireMicro, "En vigueur", "1er janvier 2026"],
              ["Âge légal et durée d'assurance", `${C.loiLfss} (LFSS 2026)`, "Voté, publié le " + C.dateJoLfss, `Pensions à compter du ${C.dateEffetAgeLegal}`],
              ["Cumul emploi-retraite", `${C.loiLfss} (LFSS 2026)`, "Voté, publié", `Première pension de base à compter du ${CUMUL.dateReforme}`],
              ["Acre", `${C.loiLfss} ; ${C.decretAcre}`, "En vigueur", "1er janvier 2026"],
            ]}
          />

          <h2 id="assiette">Que change la réforme de l'assiette sociale 2026 ?</h2>
          <Reponse>
            Pour les travailleurs indépendants hors micro-entrepreneurs, la base de calcul des cotisations ne déduit plus les cotisations sociales du revenu : un abattement forfaitaire de {C.abattementAssiettePct} % s'applique à la place, et la base est la même pour les cotisations et la CSG-CRDS. La part contributive augmente. Application à compter d'avril 2026 (Service-public, {C.dateAssiette}).
          </Reponse>
          <p>
            Avant la réforme, l'assiette était le revenu professionnel net de charges et de cotisations sociales. Elle s'applique aux cotisations définitives 2025, calculées sur les revenus réels 2025 déclarés au printemps 2026, puis à celles de 2026 et des années suivantes ({C.decretAssiette}). Les artisans, commerçants et professions libérales sont concernés ; la réforme n'a pas pour objet d'augmenter le niveau global des prélèvements (Bpifrance Création, 5 janvier 2026).
          </p>
          <p>
            Effet sur la retraite : la part des cotisations contributives augmente tandis que celle de la CSG-CRDS diminue, ce qui améliore les droits individuels selon Service-public. La page officielle ne chiffre pas l'effet sur la pension ; il varie selon le revenu et la carrière. Le fonctionnement de la base et de la complémentaire est détaillé dans <LienInd slug="regime-ssi-base-complementaire-independants" />.
          </p>

          <h2 id="micro">Et pour les micro-entrepreneurs ?</h2>
          <Reponse>
            Les micro-entrepreneurs ne sont pas concernés par la réforme de l'assiette : leurs cotisations restent calculées sur le chiffre d'affaires déclaré. Leurs droits à la retraite à compter du 1er janvier 2026 sont fixés par la circulaire Cnav 2026-12 du 7 avril 2026, mise à jour pour tenir compte du nouveau taux d'exonération de l'Acre.
          </Reponse>
          <p>
            Cette circulaire, datée du 7 avril 2026, précise comment le chiffre d'affaires se traduit en trimestres et en points, et adapte les taux de cotisations des micro-entrepreneurs bénéficiaires de l'Acre au {C.decretAcre}. Le détail des trimestres et des points attribués se lit dans la circulaire elle-même, que nous ne reprenons pas ici. Pour la pension attendue selon le statut, voir <LienInd slug="pension-moyenne-taux-remplacement-independants" /> et <LienInd slug="comparatif-statuts-retraite-independants" />.
          </p>

          <h2 id="lfss">Que prévoit la LFSS 2026 pour l'âge de départ ?</h2>
          <Reponse>
            La LFSS 2026 ({C.loiLfss}) suspend le calendrier de la réforme de 2023 : l'âge légal est de {C.ageLegalNes1969} ans pour les assurés nés à partir du 1er janvier 1969, et non plus de 1968, pour les pensions à compter du {C.dateEffetAgeLegal}. Il est le même pour les salariés.
          </Reponse>
          <p>
            Ces informations sont issues de synthèses publiées ; seul le texte de la loi n° 2025-1403 du 30 décembre 2025, consultable sur Légifrance, fait foi. Les âges des générations 1966 à 1968 du tableau ci-dessous sont à confirmer sur la fiche Service-public F14043 ou auprès de votre caisse avant toute décision de départ.
          </p>
          <Tableau
            legende="Âge légal selon la génération, avant et après la LFSS 2026 (Bpifrance Création, synthèse de la LFSS 2026, janvier 2026) ; à rapprocher de la fiche Service-public F14043 et du texte de la loi sur Légifrance"
            colonnes={["Génération", "Âge légal avant la LFSS 2026", "Âge légal après la LFSS 2026"]}
            lignes={C.agesLegaux}
          />
          <p>
            La durée d'assurance requise pour le taux plein reste de {C.dureeRequise} trimestres pour les générations nées à partir de 1966. Le taux plein est acquis automatiquement à 67 ans. Pour le détail du calcul des trimestres, voir <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">âge de départ, trimestres et durée d'assurance</Link>.
          </p>

          <h2 id="cumul">Comment le cumul emploi-retraite change-t-il en 2027 ?</h2>
          <Reponse>
            Pour les assurés dont la première pension de base est perçue à compter du {CUMUL.dateReforme}, la LFSS 2026 refond le cumul : avant l'âge légal, la pension est réduite à hauteur des revenus ; entre l'âge légal et 67 ans, de {CUMUL.reductionPct} % du dépassement d'un seuil ; à partir de 67 ans, le cumul est total.
          </Reponse>
          <p>
            Le seuil est fixé par décret ; il est de {euros(CUMUL.seuil2027)} par an de revenus d'activité (décrets du 3 novembre 2026, repris dans notre guide dédié ; le texte officiel prévaut en cas d'écart). Certains revenus de remplacement, comme les indemnités journalières, entrent désormais en compte (Bpifrance Création, synthèse de la LFSS 2026). Jusqu'à cette date, les règles actuelles (cumul intégral ou plafonné) continuent de s'appliquer ; en cas de dépassement du plafond, la complémentaire est suspendue pour la même durée que la base (Assurance retraite, 2 novembre 2026). Le détail figure dans <LienInd slug="cumul-emploi-retraite-independant" />, et dans notre guide général <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">cumul emploi-retraite : comment ça marche</Link>.
          </p>

          <h2 id="acre">Que devient l'Acre depuis 2026 ?</h2>
          <Reponse>
            Depuis le 1er janvier 2026, l'Acre est recentrée sur certains publics. Pour les indépendants hors micro-entrepreneurs, l'exonération ne peut plus dépasser {C.acreExonerationMaxPct} % des cotisations lorsque l'assiette est au plus égale à {C.acreSeuilAssiettePctPass} % du plafond de la Sécurité sociale, puis décroît jusqu'à zéro à ce plafond ; la demande devient obligatoire (Bpifrance Création).
          </Reponse>
          <p>
            Pour les micro-entrepreneurs, le taux d'exonération a été fixé par le {C.decretAcre} et la {C.circulaireMicro} en tire les conséquences sur la détermination des droits à la retraite (Cnav, 7 avril 2026). Le plafond annuel de la Sécurité sociale 2026 est de {euros(CUMUL.pass2026)}.
          </p>

          <h2 id="pas-vote">Quelles mesures ne sont pas des réformes votées ?</h2>
          <Reponse>
            Certaines informations qui circulent ne reposent pas sur un texte publié : projections de plafonds de déduction pour 2027, hypothèses de réforme ou propositions parlementaires. Cette page ne retient que les mesures votées ou publiées au Journal officiel, et le rachat de trimestres Madelin « TI », dispositif en vigueur qui ne résulte pas d'une réforme récente.
          </Reponse>
          <p>
            Le rachat Madelin « TI » permet de valider les quatre trimestres d'une année civile ; la demande porte sur les {C.rachatAnneesRetro} dernières années dont les cotisations sont définitivement régularisées auprès de l'Urssaf, et le coût dépend de la moyenne des revenus et de l'âge (Assurance retraite, page mise à jour le 2 novembre 2026). Pour les contrats Madelin, fermés aux nouvelles souscriptions depuis le 1er octobre 2020, voir <LienInd slug="per-madelin-tns-independants" />. La loi de financement de la sécurité sociale pour 2027 n'est pas intégrée à ce stade : la page sera révisée dès sa publication.
          </p>

          <h2 id="agir">Que faire concrètement de ces changements ?</h2>
          <Reponse>
            Les changements dépendent du statut, de la génération et du revenu : aucune règle ne vaut pour tous. Les repères utiles sont le relevé de carrière, l'estimation officielle de la pension et un calendrier de préparation. Selon la situation, un échange avec un professionnel permet de mesurer l'écart entre la pension attendue et le revenu visé.
          </Reponse>
          <p>
            En pratique : consultez votre relevé de carrière sur info-retraite.fr, repérez les années ou trimestres manquants, puis comparez la pension estimée au revenu que vous souhaitez percevoir. Les mesures ci-dessus modifient surtout l'âge de départ, le cumul et le coût des cotisations ; leur effet sur votre pension n'est pas chiffré ici, faute de donnée officielle. Les hypothèses retenues sont affichées dans notre <Link to="/simulateur-retraite">simulateur retraite</Link>, et un <Link to="/bilan-retraite">bilan retraite</Link> permet d'examiner votre situation. Voir aussi : <LienInd slug="calendrier-preparation-retraite-independant" /> pour les échéances, et <Link to="/guide/verifier-releve-de-carriere-retraite">vérifier son relevé de carrière</Link>.
          </p>

          <ARetenir
            points={[
              "Assiette sociale : abattement de 26 % et base unique depuis avril 2026, hors micro-entrepreneurs (Service-public, 20 avril 2026).",
              "LFSS 2026 : âge légal de 64 ans à partir de la génération 1969 ; cumul emploi-retraite refondu pour les premières pensions à compter du 1er janvier 2027.",
              "Seules les mesures votées ou publiées sont retenues ; les projections de plafonds 2027 ne sont pas sourcées officiellement.",
              "Les effets sur la pension varient selon le statut, le revenu et la carrière : pas de conclusion générale.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public Entreprendre — Réforme de l'assiette sociale et du barème des cotisations (20 avril 2026)", url: "https://entreprendre.service-public.gouv.fr/actualites/A18879" },
              { label: "Assurance retraite — Circulaire Cnav 2026-12 du 7 avril 2026 (micro-entrepreneurs)", url: "https://legislation.lassuranceretraite.fr/Pdf/circulaire_cnav_2026_12_07042026.pdf" },
              { label: "Bpifrance Création — Synthèse de la LFSS 2026 (loi n° 2025-1403 du 30 décembre 2025)", url: "https://bpifrance-creation.fr/encyclopedie/syntheses-legislatives-reglementaires/loi-financement-securite-sociale/synthese-loi-4" },
              { label: "Bpifrance Création — Travailleurs indépendants : ce qui change en 2026 (5 janvier 2026)", url: "https://bpifrance-creation.fr/entrepreneur/actualites/travailleurs-independants-ce-qui-change-2026" },
              { label: "Assurance retraite — Cumul emploi-retraite des travailleurs indépendants (mise à jour le 2 novembre 2026)", url: "https://www.lassuranceretraite.fr/portail-info/hors-menu/actualites-nationales/retraite/2025/travailleurs-independants-le-cum.html" },
              { label: "Assurance retraite — Rachat Madelin « TI »", url: "https://www.lassuranceretraite.fr/portail-info/hors-menu/annexe/services-en-ligne/rachat-madelin-ti.html" },
            ]}
            consultees="6 décembre 2026"
          />
          <LiensInd
            slugs={[
              "regime-ssi-base-complementaire-independants",
              "pension-moyenne-taux-remplacement-independants",
              "cumul-emploi-retraite-independant",
              "per-madelin-tns-independants",
              "calendrier-preparation-retraite-independant",
              "comparatif-statuts-retraite-independants",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/age-de-depart-retraite-trimestres-duree-assurance", "Âge de départ, trimestres et durée d'assurance"],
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
