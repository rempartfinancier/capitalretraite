import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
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
        sub="Qui gère votre retraite, ce que vous cotisez, comment la pension de base et la complémentaire se calculent, et ce que l'épargne individuelle et la cession du fonds peuvent (ou non) apporter."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un commerçant relève du régime des travailleurs indépendants, intégré au régime général : la retraite de base et la complémentaire sont gérées par l'Assurance retraite, les cotisations étant collectées par l'Urssaf. En 2026, les taux sont de {pct(C.tauxBaseJusquaPass)} (base) et de {pct(C.tauxRciTranche1)} (complémentaire) sur la tranche de revenu jusqu'à {euros(C.seuilRciTranche1)}. La pension de base, au maximum de {pct(C.tauxPleinBase)} du revenu moyen des {C.nbAnneesRam} meilleures années, reste inférieure au revenu d'activité : un complément individuel peut se préparer tôt, avec ses propres risques et contreparties.
          </EnBref>
          <Sommaire
            items={[
              ["qui-gere", "Qui gère la retraite d'un commerçant ?"],
              ["cotisations", "Combien cotise un commerçant pour sa retraite en 2026 ?"],
              ["trimestres", "Comment un commerçant valide-t-il ses trimestres ?"],
              ["pension-base", "Comment se calcule la pension de base ?"],
              ["complementaire", "Comment fonctionne la retraite complémentaire (RCI) ?"],
              ["age", "À quel âge et avec quelle durée peut-on partir ?"],
              ["niveau", "Quel niveau de pension peut-on attendre ?"],
              ["conjoint", "Et le conjoint du commerçant ?"],
              ["cession", "La cession du fonds de commerce peut-elle financer la retraite ?"],
              ["epargne", "Quelles épargnes pour compléter sa retraite ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Commerçant (régime des travailleurs indépendants)">
            personne qui exerce une activité commerciale en nom propre, sans être salariée, et dont la retraite est gérée par le régime général au titre des travailleurs indépendants, avec une retraite de base et une retraite complémentaire obligatoire.
          </Definition>

          <h2 id="qui-gere">Qui gère la retraite d'un commerçant ?</h2>
          <Reponse>
            Depuis le 1er janvier 2020, les artisans et commerçants relèvent du régime général : l'Assurance retraite (Cnav, par les Carsat) gère leur retraite de base et leur retraite complémentaire. L'Urssaf collecte les cotisations. De nombreuses pages anciennes évoquent encore la Sécurité sociale des indépendants, qui n'est plus l'interlocuteur pour la retraite.
          </Reponse>
          <p>
            Source : DREES, « Les retraités et les retraites », édition 2026, et circulaires de l'Assurance retraite. Cet article traite du commerçant en nom propre ; le micro-entrepreneur a ses propres règles, et le dirigeant de société relève d'un autre statut : voir le <LienInd slug="comparatif-statuts-retraite-independants" /> et le <LienInd slug="regime-ssi-base-complementaire-independants" /> pour le détail commun à tous les indépendants.
          </p>

          <h2 id="cotisations">Combien cotise un commerçant pour sa retraite en 2026 ?</h2>
          <Reponse>
            Selon Service-public, un commerçant cotise 17,87 % de son revenu jusqu'à un plafond de la Sécurité sociale pour la retraite de base, et 0,72 % au-delà. La retraite complémentaire représente 8,1 % jusqu'à 44 286 € puis 9,1 % jusqu'à quatre plafonds. Les taux sont révisés régulièrement : vérifiez le barème de l'année.
          </Reponse>
          <p>
            Ces taux sont ceux de Service-public ; recoupez-les sur la page Urssaf des taux et barèmes, car d'anciens taux (par exemple 17,75 %) circulent encore sur des sites tiers.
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
            Depuis avril 2026, une réforme de l'assiette sociale s'applique aux cotisations définitives de 2025 et à celles des années suivantes : l'assiette est calculée sur le revenu avant déduction des cotisations, avec un abattement forfaitaire de {pct(C.abattementAssiette)} (Service-public, actualité A18879 du 20 avril 2026). Les micro-entrepreneurs sont hors de ce périmètre : voir <LienInd slug="comparatif-statuts-retraite-independants" />. Le revenu pris en compte est celui de l'activité, pas le chiffre d'affaires.
          </p>

          <h2 id="trimestres">Comment un commerçant valide-t-il ses trimestres ?</h2>
          <Reponse>
            Un commerçant valide un trimestre quand sa cotisation de retraite de base atteint un seuil annuel : en 2026, 322 € pour un trimestre, 644 € pour deux, 967 € pour trois et 1 289 € pour quatre, selon la circulaire Cnav 2025-33. Un faible revenu peut donc ne valider qu'une partie des quatre trimestres de l'année.
          </Reponse>
          <p>
            Ces seuils de cotisation correspondent au seuil de revenu de {euros(IND_S01.revenuTrimestre)} par trimestre cotisé (150 heures de Smic) présenté dans le <LienInd slug="comparatif-statuts-retraite-independants" />. La cotisation minimale de base ({euros(C.cotisationBaseMinimale)}) valide trois trimestres, même si le revenu est très faible.
          </p>
          <Tableau
            colonnes={["Trimestres validés", "Cotisation de base annuelle minimale (2026)"]}
            lignes={C.cotisationTrimestres.map(([t, m]) => [String(t), euros(m)])}
            legende="Source : circulaire Cnav 2025-33 du 23 décembre 2025. Consultée en décembre 2026."
          />
          <p>
            Si des trimestres manquent, le rachat peut être étudié : le guide <Link to="/guide/combien-coute-rachat-trimestres-retraite">combien coûte le rachat de trimestres</Link> en décrit le coût et les limites.
          </p>

          <h2 id="pension-base">Comment se calcule la pension de base ?</h2>
          <Reponse>
            La pension de base égale le revenu annuel moyen des 25 meilleures années, plafonné au plafond de la Sécurité sociale, multiplié par le taux de pension (50 % au taux plein) et par le rapport entre trimestres validés et durée requise. Une décote ou surcote de 1,25 % par trimestre peut s'appliquer.
          </Reponse>
          <p>
            Exemple illustratif (estimation à décembre 2026, hypothèses affichées) : un revenu annuel moyen de {euros(C.exempleRevenu)} sur les meilleures années et une durée d'assurance complète donnent, au taux plein de {pct(C.tauxPleinBase)}, une pension de base d'environ {euros(baseExemple)} par an avant prélèvements sociaux. Ce n'est ni une projection ni un cas réel : seuls le simulateur officiel de l'Assurance retraite et votre relevé de carrière donnent votre montant. Le <LienInd slug="pension-moyenne-taux-remplacement-independants" /> compare ces ordres de grandeur.
          </p>

          <h2 id="complementaire">Comment fonctionne la retraite complémentaire (RCI) ?</h2>
          <Reponse>
            La retraite complémentaire des indépendants fonctionne par points : les cotisations sont converties en points au prix d'achat, puis la pension est le nombre de points multiplié par la valeur de service. Au 1er janvier 2026, le point s'achète 21,726 € et se sert 1,347 € par an, selon la circulaire Cnav 2025-31.
          </Reponse>
          <p>
            Exemple illustratif, valeurs du point supposées constantes : une cotisation de {pct(C.tauxRciTranche1)} sur {euros(C.exempleRevenu)} représente {euros(Math.round(rciCotisationAn))} par an, soit environ {nb(Math.round(pointsAn))} points ; sur {C.exempleAnnees} ans, cela ouvrirait une retraite complémentaire d'environ {euros(rciRenteAn)} par an. Les valeurs du point évoluent chaque année et un départ avant le taux plein peut réduire la complémentaire : cet ordre de grandeur n'est pas une promesse.
          </p>
          <p>
            Pour un commerçant qui cotise {euros(cotisationExemple)} de retraite de base sur ce même revenu, l'effort total de cotisation retraite est donc de l'ordre de {euros(cotisationExemple + Math.round(rciCotisationAn))} par an.
          </p>

          <h2 id="age">À quel âge et avec quelle durée peut-on partir ?</h2>
          <Reponse>
            L'âge légal dépend de l'année de naissance : de 62 ans et 9 mois pour la génération 1964 à 64 ans à partir de 1969. Le taux plein exige aussi une durée d'assurance de 170 à 172 trimestres selon la génération, sinon une décote s'applique. À 67 ans, le taux plein est automatique.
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
            Si vous poursuivez une activité après la liquidation, les règles du cumul emploi-retraite s'appliquent : voir notre guide sur le <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">cumul emploi-retraite</Link>.
          </p>

          <h2 id="niveau">Quel niveau de pension peut-on attendre ?</h2>
          <Reponse>
            Les statistiques sont anciennes et de périmètre précis. L'Insee relevait fin 2020 une pension brute moyenne de droit direct de 1 230 € par mois pour les anciens artisans et commerçants, tous régimes confondus, contre 1 540 € pour l'ensemble des retraités. Ces moyennes masquent de fortes disparités selon la carrière.
          </Reponse>
          <p>
            Pour repère, la DREES (édition 2026) indique une pension brute moyenne de droit direct de {euros(C.pensionMoyenneDreesTous)} par mois pour l'ensemble des retraités résidant en France fin 2024. La moyenne des commerçants n'est pas isolée dans cette édition, et la donnée Insee de {C.pensionMoyenneInseeAnnee} n'est pas actualisée. Une moyenne n'est pas une prévision pour votre situation : voir le <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">guide d'estimation de la pension</Link> et le <Link to="/simulateur-retraite">simulateur retraite</Link>.
          </p>

          <h2 id="conjoint">Et le conjoint du commerçant ?</h2>
          <Reponse>
            Le conjoint qui travaille dans l'entreprise peut choisir entre trois statuts : conjoint collaborateur, conjoint salarié ou conjoint associé. Chaque statut ouvre des droits à retraite différents. Le choix du statut mérite d'être examiné tôt, car il détermine les droits propres du conjoint.
          </Reponse>
          <p>
            Les conditions de chaque statut, leur durée éventuelle et les droits associés sont détaillés dans le guide <LienInd slug="conjoint-collaborateur-retraite" />. Vérifiez-les auprès de l'Urssaf et de l'Assurance retraite.
          </p>

          <h2 id="cession">La cession du fonds de commerce peut-elle financer la retraite ?</h2>
          <Reponse>
            Elle peut apporter un capital, mais elle ne remplace pas la retraite. Le prix dépend d'un repreneur et du marché, il est imposé selon des règles propres et ne crée aucun droit à pension. Il doit ensuite être placé, avec des risques et une liquidité variables. Un expert-comptable valide la fiscalité de l'opération.
          </Reponse>
          <p>
            L'angle « préparer la cession pour sa retraite » est traité dans <LienInd slug="cession-entreprise-fonds-de-commerce-retraite" />. Aucun prix de fonds n'est avancé ici : il varie fortement selon l'activité, l'emplacement et la conjoncture.
          </p>

          <h2 id="epargne">Quelles épargnes pour compléter sa retraite ?</h2>
          <Reponse>
            Le Madelin n'est plus commercialisé depuis le 1er octobre 2020 : un commerçant qui souhaite épargner à titre individuel peut recourir au PER, à l'assurance-vie ou à l'immobilier. Chaque solution a ses contreparties : blocage et fiscalité de sortie pour le PER, risque de perte en capital en unités de compte, frais et fiscalité pour les autres.
          </Reponse>
          <p>
            Pour un travailleur non salarié, le plafond de déduction d'un versement sur un PER est de {pct(PER_PLAFOND.tauxRevenusActivite)} du bénéfice imposable retenu dans la limite de 8 PASS, auquel s'ajoutent 15 % de la fraction comprise entre 1 et 8 PASS, avec un minimum de 10 % du PASS, soit {euros(plancherPer)} pour un PASS de {euros(pass)} (CGI, art. 154 bis ; BOFiP BOI-IR-BASE-20-50-20). Les ouvertures de PER, les contrats Madelin existants (transfert possible, frais plafonnés à {PL_S11.fraisTransfertMadelinMaxPct} % si le contrat a moins de {PL_S11.anneesFraisTransfertMadelin} ans) et la déduction sont détaillés dans <LienInd slug="per-madelin-tns-independants" />. La déduction diminue l'impôt d'aujourd'hui mais les sommes sont imposées à la sortie, et l'épargne est bloquée jusqu'à la retraite sauf cas de déblocage anticipé.
          </p>
          <p>
            L'assurance-vie et l'immobilier (SCPI, location meublée) ont des règles distinctes : voir notre guide <Link to="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</Link> et <Link to="/guide/scpi-ou-lmnp-pour-completer-sa-retraite">SCPI ou LMNP pour compléter sa retraite</Link>. Les valeurs de ces placements fluctuent, les performances passées ne préjugent pas des performances futures, et l'adaptation à la situation de chacun demande un examen personnalisé.
          </p>

          <ARetenir
            points={[
              "Les commerçants relèvent du régime général : Assurance retraite pour la base et la complémentaire, Urssaf pour la collecte des cotisations.",
              "La pension de base ne dépasse pas 50 % du revenu moyen des 25 meilleures années, plafonné au PASS, au taux plein ; la complémentaire fonctionne par points.",
              "Le Madelin est fermé aux nouvelles souscriptions depuis le 1er octobre 2020 ; le PER est l'outil actuel, avec blocage et fiscalité de sortie.",
              "La cession du fonds est un capital incertain, pas un droit à pension : elle se prépare avec un expert-comptable.",
            ]}
          />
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
