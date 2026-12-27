import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { euros, pct, PER_PLAFOND, RETRAITE_PROGRESSIVE_CUMUL } from "../../components/hypotheses.js";
import { PL_S11 } from "../../components/hypotheses-pl.js";
import { IND_S01, IND_S02 as C } from "../../components/hypotheses-ind.js";
import meta from "./GuideCommercants.meta.js";

const nb = (n) => n.toLocaleString("fr-FR");

export default function GuideCommercants() {
  const pass = PER_PLAFOND.pass2026;
  const cotisationExemple = Math.round((C.exempleRevenu * C.tauxBaseJusquaPass) / 100);
  const baseExemple = Math.round((C.exempleRevenu * C.tauxPleinBase) / 100);
  const rciCotisationAn = (C.exempleRevenu * C.tauxRciTranche1) / 100;
  const pointsAn = rciCotisationAn / C.valeurAchatPointRci;
  const rciRenteAn = Math.round(pointsAn * C.exempleAnnees * C.valeurServicePointRci);
  const plancherPer = Math.round(pass / 10);

  return (
    <>
      <EnTeteInd
        h1={meta.h1}
        sub="Votre pension se calcule sur le revenu de votre activité, et le fonds de commerce n'y entre pas. Ce guide détaille vos cotisations 2026, le calcul de la pension, puis ce que la vente du fonds et l'épargne peuvent ajouter."
/>
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un commerçant cotise auprès de l'Urssaf et reçoit sa pension, base et complémentaire, de l'Assurance retraite. En 2026, il verse {pct(C.tauxBaseJusquaPass)} de son revenu pour la base et {pct(C.tauxRciTranche1)} pour la complémentaire, sur la tranche jusqu'à {euros(C.seuilRciTranche1)}. La pension de base ne dépasse pas {pct(C.tauxPleinBase)} du revenu moyen des {C.nbAnneesRam} meilleures années . Elle reste donc inférieure au revenu d'activité, d'où l'intérêt d'épargner tôt en dehors du commerce.
          </EnBref>
          <Sommaire
            items={[
              ["qui-gere", "Vos interlocuteurs : Urssaf et Assurance retraite"],
["cotisations", "Les cotisations retraite d'un commerçant en 2026"],
["trimestres", "Valider quatre trimestres, même une petite année"],
["pension-base", "Le calcul de la pension de base"],
["complementaire", "La retraite complémentaire par points (RCI)"],
["age", "L'âge de départ et la durée d'assurance"],
["niveau", "Combien touchent les anciens commerçants"],
["conjoint", "Le conjoint qui travaille au magasin"],
["cession", "Vendre son fonds de commerce"],
["epargne", "Épargner en dehors du commerce"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Commerçant (régime des travailleurs indépendants)">
            personne qui exerce une activité commerciale en nom propre, sans être salariée, et dont la retraite est gérée par le régime général au titre des travailleurs indépendants, avec une retraite de base et une retraite complémentaire obligatoire.
          </Definition>

          <h2 id="qui-gere">Vos interlocuteurs : Urssaf et Assurance retraite</h2>
<Reponse>
L'Urssaf encaisse vos cotisations ; l'Assurance retraite (Cnav, par les Carsat) calcule et verse la base comme la complémentaire. Artisans et commerçants relèvent en effet du régime général depuis le 1er janvier 2020. Si une page vous renvoie encore à la Sécurité sociale des indépendants pour la retraite, elle est périmée.
</Reponse>
          <p>
            Source : DREES, « Les retraités et les retraites », édition 2026, et circulaires de l'Assurance retraite. Nous parlons ici du commerçant en nom propre. Si vous êtes micro-entrepreneur ou si vous exploitez votre commerce en société, d'autres règles s'appliquent : voir le <LienInd slug="comparatif-statuts-retraite-independants">comparatif des statuts</LienInd> et le guide du <LienInd slug="regime-ssi-base-complementaire-independants">régime de retraite des indépendants</LienInd>.
          </p>

          <h2 id="cotisations">Les cotisations retraite d'un commerçant en 2026</h2>
<Reponse>
Pour la retraite de base, 17,87 % du revenu jusqu'à un plafond de la Sécurité sociale, puis 0,72 % au-delà. Pour la complémentaire, 8,1 % jusqu'à 44 286 €, puis 9,1 % jusqu'à quatre plafonds. Ces taux viennent de Service-public et portent sur le revenu de l'activité, jamais sur le chiffre d'affaires de la boutique.
</Reponse>
<p>
Les taux sont révisés régulièrement et d'anciens chiffres (17,75 %, par exemple) circulent encore : recoupez-les sur la page Urssaf des taux et barèmes de l'année.
</p>
          <Tableau
            colonnes={["Cotisation (2026)", "Taux", "Assiette"]}
            lignes={[
              ["Retraite de base", pct(C.tauxBaseJusquaPass), `Revenu jusqu'à 1 PASS (${euros(pass)})`],
              ["Retraite de base", pct(C.tauxBaseAuDela), `Revenu au-delà de ${euros(pass)}`],
              ["Retraite complémentaire (RCI)", pct(C.tauxRciTranche1), `Revenu jusqu'à ${euros(C.seuilRciTranche1)}`],
              ["Retraite complémentaire (RCI)", pct(C.tauxRciTranche2), `De ${euros(C.seuilRciTranche1)} à 4 PASS`],
              ["Cotisation minimale de base", euros(C.cotisationBaseMinimale), "Quel que soit le revenu"],
            ]}
            legende="Sources : Service-public, fiche F33841 (vérifiée le 13 mai 2026) ; circulaire Cnav 2025-31 pour le seuil du RCI. Consultées en décembre 2026."
          />
          <p>
            La base de calcul a changé en avril 2026, pour les cotisations définitives de 2025 et celles des années suivantes. On part désormais du revenu avant déduction des cotisations, avec un abattement forfaitaire de {pct(C.abattementAssiette)} (Service-public, actualité A18879 du 20 avril 2026). Les micro-entrepreneurs ne sont pas concernés : voir <LienInd slug="comparatif-statuts-retraite-independants" />.
          </p>

          <h2 id="trimestres">Valider quatre trimestres, même une petite année</h2>
<Reponse>
C'est le montant de votre cotisation de base qui valide les trimestres. En 2026, il faut 322 € pour un trimestre, 644 € pour deux, 967 € pour trois et 1 289 € pour quatre (circulaire Cnav 2025-33). Une année de travaux ou de faible activité peut donc vous coûter un trimestre.
</Reponse>
<p>
La cotisation minimale de base ({euros(C.cotisationBaseMinimale)}) vous assure trois trimestres, même avec un revenu très faible. Pour le quatrième, il faut dépasser ce minimum. Ces montants correspondent au seuil de revenu de {euros(IND_S01.revenuTrimestre)} par trimestre cotisé (150 heures de Smic) présenté dans le <LienInd slug="comparatif-statuts-retraite-independants">comparatif des statuts</LienInd>.
</p>
          <Tableau
            colonnes={["Trimestres validés", "Cotisation de base annuelle minimale (2026)"]}
            lignes={C.cotisationTrimestres.map(([t, m]) => [String(t), euros(m)])}
            legende="Source : circulaire Cnav 2025-33 du 23 décembre 2025. Consultée en décembre 2026."
          />
          <p>
            S'il vous manque des trimestres, vous pouvez envisager un rachat : le guide <Link to="/guide/combien-coute-rachat-trimestres-retraite">combien coûte le rachat de trimestres</Link> en décrit le coût et les limites.
          </p>

          <h2 id="pension-base">Le calcul de la pension de base</h2>
<Reponse>
On prend la moyenne de vos 25 meilleures années de revenu, chacune retenue dans la limite du plafond de la Sécurité sociale. On applique 50 % au taux plein, puis on multiplie par le rapport entre vos trimestres et la durée requise. Une décote ou une surcote de 1,25 % par trimestre peut s'ajouter.
</Reponse>
<p>
Prenons un revenu annuel moyen de {euros(C.exempleRevenu)} sur les meilleures années et une durée d'assurance complète. Au taux plein de {pct(C.tauxPleinBase)}, la pension de base atteint environ {euros(baseExemple)} par an avant prélèvements sociaux (estimation à décembre 2026). Pour connaître votre propre montant, partez de votre relevé de carrière et du simulateur officiel de l'Assurance retraite. Le guide <LienInd slug="pension-moyenne-taux-remplacement-independants" /> met ces chiffres en regard des pensions versées.
</p>

          <h2 id="complementaire">La retraite complémentaire par points (RCI)</h2>
<Reponse>
Chaque année, vos cotisations achètent des points. Au départ, votre complémentaire est égale au nombre de points multiplié par la valeur de service. Au 1er janvier 2026, un point s'achète 21,726 € et rapporte 1,347 € de pension par an, selon la circulaire Cnav 2025-31. Ces deux valeurs sont révisées chaque année.
</Reponse>
<p>
Reprenons le même commerçant, en supposant les valeurs du point constantes. Une cotisation de {pct(C.tauxRciTranche1)} sur {euros(C.exempleRevenu)} représente {euros(Math.round(rciCotisationAn))} par an, soit environ {nb(Math.round(pointsAn))} points ; sur {C.exempleAnnees} ans, cela ouvrirait une retraite complémentaire d'environ {euros(rciRenteAn)} par an. Un départ avant le taux plein peut réduire ce montant.
          </p>
          <p>
            Avec les {euros(cotisationExemple)} de cotisation de base dus sur ce même revenu, il verse donc au total, pour sa retraite, de l'ordre de {euros(cotisationExemple + Math.round(rciCotisationAn))} par an.
          </p>

          <h2 id="age">L'âge de départ et la durée d'assurance</h2>
<Reponse>
Vous pouvez partir entre 62 ans et 9 mois (génération 1964) et 64 ans (à partir de 1969), selon votre année de naissance. Pour toucher le taux plein, il faut aussi 170 à 172 trimestres selon la génération, faute de quoi une décote s'applique. À 67 ans, le taux plein est automatique.
</Reponse>
          <Tableau
            colonnes={["Génération", "Âge légal de départ"]}
            lignes={RETRAITE_PROGRESSIVE_CUMUL.ageLegalParGeneration.map((g) => [g.generation, g.age])}
            legende="Source : service-public.gouv.fr (fiche F14043). Consultée en décembre 2026."
          />
          <Tableau
            colonnes={["Génération", "Durée d'assurance requise pour le taux plein"]}
            lignes={C.dureeAssurance.map(([g, t]) => [g, `${t} trimestres`])}
            legende="Retraites prenant effet à compter du 1er septembre 2026. Source : circulaire Cnav 2026-07 du 5 mars 2026, loi de financement de la sécurité sociale pour 2026."
          />
          <p>
            Si vous gardez votre commerce ou reprenez une activité une fois à la retraite, voyez d'abord les règles du <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">cumul emploi-retraite</Link>.
          </p>

          <h2 id="niveau">Combien touchent les anciens commerçants</h2>
<Reponse>
Fin 2020, les anciens artisans et commerçants touchaient en moyenne 1 230 € brut par mois de pension de droit direct, tous régimes confondus, contre 1 540 € pour l'ensemble des retraités (Insee). Le chiffre est ancien et mélange des carrières très différentes, longues et courtes, bien et mal rémunérées.
</Reponse>
<p>
Il n'existe pas de moyenne plus récente propre aux commerçants : la donnée Insee de {C.pensionMoyenneInseeAnnee} n'est pas actualisée et la DREES (édition 2026) ne les isole pas. Elle indique seulement {euros(C.pensionMoyenneDreesTous)} brut par mois de droit direct pour l'ensemble des retraités résidant en France fin 2024. Pour estimer votre pension à vous, utilisez le <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">guide d'estimation de la pension</Link> et le <Link to="/simulateur-retraite">simulateur retraite</Link>.
          </p>

          <h2 id="conjoint">Le conjoint qui travaille au magasin</h2>
<Reponse>
Il a le choix entre trois statuts : conjoint collaborateur, conjoint salarié ou conjoint associé. Chacun ouvre des droits à retraite différents. Décidez-en tôt, car ce sont ces années de travail qui formeront la pension personnelle du conjoint, distincte de la vôtre. Le statut choisi se vérifie auprès de l'Urssaf.
</Reponse>
<p>
Le guide <LienInd slug="conjoint-collaborateur-retraite" /> détaille les conditions de chaque statut, leur durée éventuelle et les droits qu'ils donnent. L'Assurance retraite peut vous confirmer les trimestres déjà acquis.
</p>

          <h2 id="cession">Vendre son fonds de commerce</h2>
<Reponse>
La vente du fonds peut apporter un capital, mais elle ne donne aucun droit à pension. Il faut trouver un repreneur, s'entendre sur un prix, puis payer l'impôt selon des règles propres, à voir avec un expert-comptable. Ce qui reste doit encore être placé, avec des risques et une liquidité variables.
</Reponse>
<p>
Le prix d'un fonds varie fortement selon l'activité, l'emplacement et la conjoncture : aucune moyenne ne vous dira ce que vaut le vôtre. Les exonérations possibles et le calendrier de la vente sont expliqués dans <LienInd slug="cession-entreprise-fonds-de-commerce-retraite" />.
</p>

          <h2 id="epargne">Épargner en dehors du commerce</h2>
<Reponse>
Trois possibilités : le PER, l'assurance-vie et l'immobilier. Le PER réduit l'impôt mais bloque l'argent, et la sortie est imposée. L'assurance-vie reste disponible, avec un risque de perte sur les unités de compte. L'immobilier a ses frais et sa fiscalité. Le Madelin, lui, n'est plus commercialisé depuis le 1er octobre 2020.
</Reponse>
          <p>
            Pour un travailleur non salarié, le plafond de déduction d'un versement sur un PER est de {pct(PER_PLAFOND.tauxRevenusActivite)} du bénéfice imposable retenu dans la limite de 8 PASS, auquel s'ajoutent 15 % de la fraction comprise entre 1 et 8 PASS, avec un minimum de 10 % du PASS, soit {euros(plancherPer)} pour un PASS de {euros(pass)} (CGI, art. 154 bis ; BOFiP BOI-IR-BASE-20-50-20). La déduction diminue l'impôt d'aujourd'hui, mais les sommes seront imposées à la sortie et restent bloquées jusqu'à la retraite, sauf cas de déblocage anticipé. Si la trésorerie du commerce risque d'en avoir besoin, ne les y mettez pas.
</p>
<p>
Vous avez encore un Madelin ? Vous pouvez le transférer vers un PER, avec des frais plafonnés à {PL_S11.fraisTransfertMadelinMaxPct} % si le contrat a moins de {PL_S11.anneesFraisTransfertMadelin} ans : voir <LienInd slug="per-madelin-tns-independants" />.
          </p>
          <p>
            Pour l'assurance-vie et l'immobilier (SCPI, location meublée), dont la valeur peut baisser, voir nos guides <Link to="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</Link> et <Link to="/guide/scpi-ou-lmnp-pour-completer-sa-retraite">SCPI ou LMNP pour compléter sa retraite</Link>.
          </p>

          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public — fiche F33841, retraite d'un travailleur indépendant", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F33841" },
              { label: "Service-public — actualité A18879, réforme de l'assiette sociale 2026", url: "https://entreprendre.service-public.gouv.fr/actualites/A18879" },
              { label: "Service-public — fiche F34982, plan d'épargne retraite (PER) et fin du Madelin", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" },
              { label: "Service-public — fiche F14043, âge légal de départ", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14043" },
              { label: "Assurance retraite — circulaire Cnav 2025-31 (valeurs du point RCI)", url: "https://legislation.lassuranceretraite.fr/Pdf/circulaire_cnav_2025_31_22122025.pdf" },
              { label: "Assurance retraite — circulaire Cnav 2025-33 (validation des trimestres)", url: "https://legislation.lassuranceretraite.fr/Pdf/circulaire_cnav_2025_33_23122025.pdf" },
              { label: "Assurance retraite — circulaire Cnav 2026-07 (durée et âge de départ)", url: "https://legislation.lassuranceretraite.fr/Pdf/circulaire_cnav_2026_07_05032026.pdf" },
              { label: "DREES — Les retraités et les retraites, édition 2026", url: "https://drees.solidarites-sante.gouv.fr/publications-communique-de-presse/panoramas-de-la-drees/les-retraites-et-les-retraites-edition-2026" },
              { label: "Insee — pensions de retraite des non-salariés (fiche 1.11)", url: "https://www.insee.fr/fr/statistiques/fichier/8376559/ERI2025-F11.pdf" },
              { label: "BOFiP — BOI-IR-BASE-20-50-20, déduction des versements d'épargne retraite", url: "https://bofip.impots.gouv.fr/bofip/1124-PGP.html/identifiant=BOI-IR-BASE-20-50-20-20260810" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={[
              "regime-ssi-base-complementaire-independants",
              "pension-moyenne-taux-remplacement-independants",
              "per-madelin-tns-independants",
              "cession-entreprise-fonds-de-commerce-retraite",
              "conjoint-collaborateur-retraite",
              "comparatif-statuts-retraite-independants",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/retraite-independants-per-ou-madelin", "Retraite des indépendants : PER ou Madelin ?"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de commerçant." />
    </>
  );
}
