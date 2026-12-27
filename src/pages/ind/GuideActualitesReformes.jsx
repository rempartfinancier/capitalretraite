import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { euros } from "../../components/hypotheses.js";
import { IND_S12 as CUMUL, IND_S17 as C } from "../../components/hypotheses-ind.js";
import meta from "./GuideActualitesReformes.meta.js";

export default function GuideActualitesReformes() {
  return (
    <>
      <EnTeteInd
        h1={meta.h1 || meta.title}
        sub="Les textes votés ou publiés qui touchent la retraite des indépendants, avec leur date et leur entrée en vigueur. Nous révisons la page à chaque loi de financement de la sécurité sociale."
/>
      <section className="section">
        <div className="container prose">
          <EnBref>
            Trois textes comptent en 2026-2027. La réforme de l'assiette sociale s'applique depuis avril 2026, avec un abattement forfaitaire de {C.abattementAssiettePct} %. La {C.loiLfss} fixe l'âge légal à {C.ageLegalNes1969} ans à partir de la génération 1969 et change le cumul emploi-retraite au 1er janvier 2027. La circulaire Cnav 2026-12 précise les droits des micro-entrepreneurs. Sources officielles consultées le {C.dateConsultation}.
          </EnBref>
          <Sommaire
            items={[
              ["assiette", "Avril 2026 : la réforme de l'assiette sociale"],
["micro", "Micro-entrepreneurs : la circulaire Cnav 2026-12"],
["lfss", "Septembre 2026 : l'âge de départ après la LFSS 2026"],
["cumul", "Janvier 2027 : le nouveau cumul emploi-retraite"],
["acre", "Janvier 2026 : l'Acre recentrée"],
["pas-vote", "Ce qui n'est pas voté"],
["agir", "Que faire de ces changements ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Assiette sociale">
            Base de revenu sur laquelle sont calculées les cotisations sociales et la CSG-CRDS d'un travailleur indépendant ; depuis avril 2026, elle est unique et reçoit un abattement forfaitaire de {C.abattementAssiettePct} %.
          </Definition>

          <Tableau
            legende={`Les textes et leur date d'effet (sources consultées le ${C.dateConsultation})`}
            colonnes={["Sujet", "Texte", "Statut", "Date d'effet"]}
            lignes={[
              ["Assiette sociale des indépendants", `${C.decretAssiette} ; Service-public, ${C.dateAssiette}`, "En vigueur", "Avril 2026 (cotisations définitives 2025, puis suivantes)"],
              ["Droits retraite des micro-entrepreneurs", C.circulaireMicro, "En vigueur", "1er janvier 2026"],
              ["Âge légal et durée d'assurance", `${C.loiLfss} (LFSS 2026)`, "Voté, publié le " + C.dateJoLfss, `Pensions à compter du ${C.dateEffetAgeLegal}`],
              ["Cumul emploi-retraite", `${C.loiLfss} (LFSS 2026)`, "Voté, publié", `Première pension de base à compter du ${CUMUL.dateReforme}`],
              ["Acre", `${C.loiLfss} ; ${C.decretAcre}`, "En vigueur", "1er janvier 2026"],
            ]}
          />

          <h2 id="assiette">Avril 2026 : la réforme de l'assiette sociale</h2>
<Reponse>
Hors micro-entrepreneurs, vos cotisations ne se calculent plus sur un revenu diminué des cotisations sociales. On retire à la place un abattement forfaitaire de {C.abattementAssiettePct} %, et la même base sert aux cotisations et à la CSG-CRDS. La part contributive augmente. La réforme s'applique depuis avril 2026 (Service-public, {C.dateAssiette}).
</Reponse>
<p>
Avant la réforme, l'assiette était le revenu professionnel net de charges et de cotisations sociales. La nouvelle base vaut pour les cotisations définitives 2025, calculées sur les revenus réels 2025 déclarés au printemps 2026, puis pour celles de 2026 et des années suivantes ({C.decretAssiette}). Artisans, commerçants et professions libérales sont concernés. La réforme n'a pas pour objet d'augmenter le niveau global des prélèvements (Bpifrance Création, 5 janvier 2026).
</p>
<p>
Côté retraite, vous cotisez davantage pour vos droits et moins au titre de la CSG-CRDS. Selon Service-public, les droits individuels s'en trouvent améliorés, mais la page officielle ne dit pas de combien : l'effet varie selon le revenu et la carrière. Le calcul de la base et de la complémentaire est expliqué dans <LienInd slug="regime-ssi-base-complementaire-independants" />.
          </p>

          <h2 id="micro">Micro-entrepreneurs : la circulaire Cnav 2026-12</h2>
<Reponse>
La réforme de l'assiette ne concerne pas les micro-entrepreneurs, qui continuent de cotiser sur le chiffre d'affaires déclaré. Pour leurs droits à la retraite à compter du 1er janvier 2026, le texte à connaître est la circulaire Cnav 2026-12 du 7 avril 2026, mise à jour avec le nouveau taux d'exonération de l'Acre.
</Reponse>
<p>
Elle explique comment le chiffre d'affaires se traduit en trimestres et en points, et adapte les taux de cotisation des bénéficiaires de l'Acre au {C.decretAcre}. Pour le détail des trimestres et des points attribués, reportez-vous à la circulaire, citée en bas de page. Pour la pension attendue selon le statut, voir <LienInd slug="pension-moyenne-taux-remplacement-independants" /> et <LienInd slug="comparatif-statuts-retraite-independants" />.
          </p>

          <h2 id="lfss">Septembre 2026 : l'âge de départ après la LFSS 2026</h2>
<Reponse>
La LFSS 2026 ({C.loiLfss}) suspend le calendrier de la réforme de 2023. L'âge légal de {C.ageLegalNes1969} ans vise désormais les assurés nés à partir du 1er janvier 1969, et non plus de 1968, pour les pensions à compter du {C.dateEffetAgeLegal}. Salariés et indépendants ont le même âge légal.
</Reponse>
<p>
Pour les générations 1966 à 1968, faites confirmer l'âge du tableau sur la fiche Service-public F14043 ou auprès de votre caisse avant de fixer une date : nous l'avons repris de synthèses publiées, et seul le texte de la loi n° 2025-1403 du 30 décembre 2025, sur Légifrance, fait foi.
</p>
          <Tableau
            legende="Âge légal selon la génération, avant et après la LFSS 2026 (Bpifrance Création, synthèse de la LFSS 2026, janvier 2026) ; à rapprocher de la fiche Service-public F14043 et du texte de la loi sur Légifrance"
            colonnes={["Génération", "Âge légal avant la LFSS 2026", "Âge légal après la LFSS 2026"]}
            lignes={C.agesLegaux}
          />
          <p>
            La durée d'assurance requise pour le taux plein reste de {C.dureeRequise} trimestres pour les générations nées à partir de 1966. Le taux plein est acquis automatiquement à 67 ans. Pour le détail du calcul des trimestres, voir <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">âge de départ, trimestres et durée d'assurance</Link>.
          </p>

          <h2 id="cumul">Janvier 2027 : le nouveau cumul emploi-retraite</h2>
<Reponse>
Les nouvelles règles visent les assurés dont la première pension de base est perçue à compter du {CUMUL.dateReforme}. Avant l'âge légal, la pension est réduite à hauteur des revenus. Entre l'âge légal et 67 ans, elle baisse de {CUMUL.reductionPct} % du dépassement d'un seuil. À partir de 67 ans, le cumul est total.
</Reponse>
<p>
Ce seuil, fixé par décret, est de {euros(CUMUL.seuil2027)} par an de revenus d'activité (décrets du 3 novembre 2026, repris dans notre guide dédié ; le texte officiel prévaut en cas d'écart). Certains revenus de remplacement, comme les indemnités journalières, entrent désormais en compte (Bpifrance Création, synthèse de la LFSS 2026). Jusqu'à cette date, les règles actuelles (cumul intégral ou plafonné) continuent de s'appliquer ; en cas de dépassement du plafond, la complémentaire est suspendue pour la même durée que la base (Assurance retraite, 2 novembre 2026). Si vous comptez garder une activité après votre départ, la date de votre première pension change donc la règle applicable : voir <LienInd slug="cumul-emploi-retraite-independant" /> et notre guide général <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">cumul emploi-retraite : comment ça marche</Link>.
          </p>

          <h2 id="acre">Janvier 2026 : l'Acre recentrée</h2>
<Reponse>
Depuis le 1er janvier 2026, l'Acre est réservée à certains publics et il faut en faire la demande. Hors micro-entreprise, l'exonération plafonne à {C.acreExonerationMaxPct} % des cotisations tant que l'assiette ne dépasse pas {C.acreSeuilAssiettePctPass} % du plafond de la Sécurité sociale, puis décroît jusqu'à zéro à ce plafond (Bpifrance Création).
</Reponse>
          <p>
            Pour les micro-entrepreneurs, le taux d'exonération a été fixé par le {C.decretAcre} et la {C.circulaireMicro} en tire les conséquences sur la détermination des droits à la retraite (Cnav, 7 avril 2026). Le plafond annuel de la Sécurité sociale 2026 est de {euros(CUMUL.pass2026)}.
          </p>

          <h2 id="pas-vote">Ce qui n'est pas voté</h2>
<Reponse>
Des plafonds de déduction pour 2027, des hypothèses de réforme et des propositions parlementaires circulent sans texte publié. Nous les laissons de côté tant que rien ne figure au Journal officiel. À l'inverse, le rachat de trimestres Madelin « TI » est bien en vigueur, mais ne résulte pas d'une réforme récente.
</Reponse>
<p>
Ce rachat permet de valider les quatre trimestres d'une année civile ; la demande porte sur les {C.rachatAnneesRetro} dernières années dont les cotisations sont définitivement régularisées auprès de l'Urssaf, et le coût dépend de la moyenne des revenus et de l'âge (Assurance retraite, page mise à jour le 2 novembre 2026). Pour les contrats Madelin, fermés aux nouvelles souscriptions depuis le 1er octobre 2020, voir <LienInd slug="per-madelin-tns-independants" />. La loi de financement de la sécurité sociale pour 2027 n'est pas encore intégrée ; nous réviserons la page dès sa publication.
          </p>

          <h2 id="agir">Que faire de ces changements ?</h2>
<Reponse>
Commencez par votre année de naissance, qui fixe l'âge légal, puis par votre statut : la réforme de l'assiette ne touche pas les micro-entrepreneurs. Consultez ensuite votre relevé de carrière sur info-retraite.fr, repérez les trimestres manquants et comparez la pension estimée au revenu que vous souhaitez percevoir.
</Reponse>
<p>
Ces mesures modifient surtout l'âge de départ, le cumul et le coût des cotisations. Nous ne chiffrons pas leur effet sur la pension, faute de donnée officielle. Vous pouvez tester votre cas dans notre <Link to="/simulateur-retraite">simulateur retraite</Link>, dont les hypothèses sont affichées, ou en parler lors d'un <Link to="/bilan-retraite">bilan retraite</Link>. À lire aussi : <LienInd slug="calendrier-preparation-retraite-independant" /> pour les échéances, et <Link to="/guide/verifier-releve-de-carriere-retraite">vérifier son relevé de carrière</Link>.
          </p>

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
