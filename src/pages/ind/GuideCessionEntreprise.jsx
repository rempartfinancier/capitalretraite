import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S18 } from "../../components/hypotheses-pl.js";
import { IND_S11 as C } from "../../components/hypotheses-ind.js";
import meta from "./GuideCessionEntreprise.meta.js";

export default function GuideCessionEntreprise() {
  const m = C.septiesMarchandises;
  const s = C.septiesServices;
  const q = PL_S18.quindecies;

  return (
    <>
      <EnTeteInd
        h1={meta.h1}
        sub="Plus-value, exonérations sous conditions, effet sur les droits à pension, calendrier et placement du produit : ce que la cession peut apporter à la retraite d'un indépendant, et ce qu'elle ne garantit pas."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            La vente d'une entreprise ou d'un fonds de commerce peut apporter un capital au moment du départ, mais son montant dépend d'un repreneur et ne crée aucun droit à pension. Selon impots.gouv.fr (fiches modifiées le 27 octobre 2026), la plus-value est en principe imposable ; des exonérations existent sous conditions, notamment selon les recettes de l'entreprise et pour un départ à la retraite après au moins {C.dureeActiviteAns} ans d'activité. Les dates et les conditions se vérifient avant de signer.
          </EnBref>
          <Sommaire
            items={[
              ["capital", "La vente de l'entreprise peut-elle financer la retraite ?"],
              ["plus-value", "Comment la plus-value de cession est-elle imposée ?"],
              ["petites", "Quand la plus-value est-elle exonérée selon la taille de l'entreprise ?"],
              ["retraite", "Quelle exonération pour un départ à la retraite ?"],
              ["parts", "Et si l'on vend les parts de sa société ?"],
              ["pension", "Que devient la pension après la cession ?"],
              ["calendrier", "Quand préparer la cession ?"],
              ["produit", "Que faire du produit de la cession ?"],
              ["repreneur", "Et si aucun repreneur ne se présente ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Plus-value professionnelle de cession">
            différence entre le prix de vente d'un élément d'actif professionnel (fonds de commerce, clientèle, matériel) et sa valeur dans les comptes de l'entreprise ; elle est imposée selon des règles propres, avec des exonérations possibles sous conditions.
          </Definition>

          <h2 id="capital">La vente de l'entreprise peut-elle financer la retraite ?</h2>
          <Reponse>
            Elle peut apporter un capital, mais elle ne remplace pas la retraite. Le prix dépend d'un repreneur, de l'activité et du marché ; il est versé une fois, imposé selon des règles propres, et ne crée aucun droit à pension. Il doit ensuite être placé, avec des risques et une liquidité variables. Aucun prix n'est garanti.
          </Reponse>
          <p>
            Ce guide ne propose aucune estimation de valeur : le prix d'un fonds ou d'une entreprise varie fortement selon le secteur, l'emplacement, la rentabilité et la conjoncture, et seul un évaluateur ou un expert-comptable peut en proposer une pour une situation donnée. Selon le statut, la retraite se prépare différemment : voir le guide du <LienInd slug="commercants-retraite-ssi" /> et celui du <LienInd slug="gerant-majoritaire-retraite-tns" />.
          </p>

          <h2 id="plus-value">Comment la plus-value de cession est-elle imposée ?</h2>
          <Reponse>
            Pour une entreprise individuelle, la plus-value de cession est une plus-value professionnelle, imposée à l'impôt sur le revenu, auquel s'ajoutent les prélèvements sociaux. Le régime dépend notamment de la durée de détention des éléments cédés. Plusieurs exonérations, totales ou partielles, existent sous conditions : leur applicabilité se vérifie avec un expert-comptable avant la cession.
          </Reponse>
          <p>
            Le traitement diffère selon la forme de l'entreprise : une entreprise individuelle ou une société de personnes à l'impôt sur le revenu vend des éléments d'actif (fonds de commerce, matériel) ; le dirigeant d'une société à l'impôt sur les sociétés vend ses parts ou actions, avec un régime distinct. Les conditions de chaque dispositif sont publiées par la direction générale des finances publiques (impots.gouv.fr, BOFiP) et peuvent évoluer : seule la version en vigueur à la date de la cession compte. Les taux d'impôt sur le revenu et de prélèvements sociaux applicables à la plus-value ne sont pas chiffrés ici : ils évoluent avec les lois de finances et se vérifient à la date de la cession. L'acheteur d'un fonds de commerce acquitte par ailleurs des droits d'enregistrement, dont le barème n'est pas détaillé ici ; le vendeur a aussi des obligations déclaratives, à faire préciser par son expert-comptable.
          </p>

          <h2 id="petites">Quand la plus-value est-elle exonérée selon la taille de l'entreprise ?</h2>
          <Reponse>
            L'article 151 septies du CGI exonère la plus-value si l'activité est exercée à titre professionnel depuis {C.dureeActiviteAns} ans et si les recettes annuelles restent sous {euros(m.total)} (vente de marchandises) ou {euros(s.total)} (autres activités non agricoles, BNC). L'exonération est partielle jusqu'à {euros(m.partiel)} et {euros(s.partiel)}.
          </Reponse>
          <Tableau
            colonnes={["Type d'activité", "Exonération totale (recettes HT ≤)", "Exonération partielle (recettes HT entre)"]}
            lignes={[
              ["Vente de marchandises, fournitures, denrées, fourniture du logement", euros(m.total), `${euros(m.total)} et ${euros(m.partiel)}`],
              ["Autres activités non agricoles et bénéfices non commerciaux", euros(s.total), `${euros(s.total)} et ${euros(s.partiel)}`],
            ]}
            legende="Source : impots.gouv.fr, fiche « exonération des plus-values réservée aux petites entreprises » (modifiée le 27 octobre 2026), CGI art. 151 septies."
          />
          <p>
            Les recettes retenues sont la moyenne des recettes hors taxes des exercices clos pendant les deux années civiles précédant la clôture de l'exercice de la cession. Les entreprises soumises à l'impôt sur les sociétés sont exclues. Un autre dispositif (CGI, art. 238 quindecies) peut s'appliquer selon la valeur de l'activité transmise : exonération totale jusqu'à {euros(q.totalPrix)}, partielle jusqu'à {euros(q.partielPrix)}, hors immobilier (valeurs reprises de notre guide sur la cession d'un cabinet libéral, à confirmer sur la fiche officielle à la date de l'opération ; voir <Link to="/professions-liberales/transmission-cabinet-patientele-retraite">la cession d'un cabinet libéral</Link> pour le détail de ses conditions).
          </p>

          <h2 id="retraite">Quelle exonération pour un départ à la retraite ?</h2>
          <Reponse>
            Selon impots.gouv.fr, l'article 151 septies A du CGI exonère les plus-values d'une entreprise individuelle cédée à l'occasion du départ à la retraite, si l'activité a été exercée au moins {C.dureeActiviteAns} ans, si le cédant cesse toute fonction et fait valoir ses droits à la retraite dans les {C.delaiRetraiteAns} ans avant ou après la cession. Les prélèvements sociaux restent dus.
          </Reponse>
          <p>
            Autres conditions publiées : l'entreprise cédée doit être une petite ou moyenne entreprise (les critères de taille se lisent au BOFiP, non reproduits ici), et le cédant ne doit pas détenir plus de {C.detentionMaxCessionnairePct} % des droits de l'entreprise qui reprend. L'exonération porte sur les plus-values à court ou long terme, à l'exclusion des plus-values immobilières. Elle suppose de faire réellement valoir ses droits à la retraite : l'âge légal et la durée d'assurance déterminent la date de départ, voir <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ, les trimestres et la durée d'assurance</Link>.
          </p>

          <h2 id="parts">Et si l'on vend les parts de sa société ?</h2>
          <Reponse>
            Le dirigeant d'une société à l'impôt sur les sociétés qui cède ses titres pour partir à la retraite peut, sous conditions, bénéficier d'un abattement fixe de {euros(C.abattementDirigeant)} sur le gain imposable à l'impôt sur le revenu (CGI, art. 150-0 D ter). Les prélèvements sociaux restent dus sur le gain avant abattement, et la cession doit être totale.
          </Reponse>
          <Tableau
            colonnes={["Condition (société et cédant)", "Valeur publiée par impots.gouv.fr"]}
            lignes={[
              ["Société cédée", `PME au sens européen (moins de ${C.pmeSalaries} salariés), activité opérationnelle exercée depuis 5 ans`],
              ["Fonctions de direction", `${C.anneesDirection} ans de façon continue avant la cession`],
              ["Détention", `au moins ${C.detentionMinDirigeantPct} % des droits de vote ou des bénéfices pendant ${C.anneesDirection} ans ; titres détenus depuis au moins ${C.anneesDetentionTitres} an`],
              ["Opération", "cession de la totalité des titres détenus"],
              ["Retraite", `cessation de toute fonction et départ à la retraite dans les ${C.delaiRetraiteAns} ans avant ou après la cession`],
            ]}
            legende={`Source : impots.gouv.fr, fiche « Dirigeant d'une société soumise à l'IS, je cède mes parts pour partir à la retraite » (modifiée le 27 octobre 2026) ; cessions jusqu'au 31 décembre ${C.anneeFinDispositifDirigeant}.`}
          />
          <p>
            Ce régime est technique (montants majorés dans certains cas, conditions détaillées au BOFiP, formulaire dédié) : il se travaille avec un expert-comptable ou un avocat fiscaliste. La rémunération du dirigeant avant la vente joue aussi sur ses droits : voir <LienInd slug="salaire-dividendes-retraite-dirigeant" />.
          </p>

          <h2 id="pension">Que devient la pension après la cession ?</h2>
          <Reponse>
            La cession n'ouvre aucun droit à pension : la retraite dépend des cotisations versées et des trimestres validés pendant l'activité. Arrêter l'activité met fin aux cotisations et donc à la validation de nouveaux trimestres. La pension n'est pas versée automatiquement : il faut en faire la demande. Un relevé de carrière vérifié avant la cession situe les trimestres manquants.
          </Reponse>
          <p>
            Un indépendant peut reprendre une activité après la cession tout en percevant sa pension, dans le cadre du cumul emploi-retraite : voir <LienInd slug="cumul-emploi-retraite-independant" /> et le guide général <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">cumul emploi-retraite : comment ça marche</Link>. Les exonérations liées au départ à la retraite exigent toutefois de cesser toute fonction dans l'entreprise cédée.
          </p>

          <h2 id="calendrier">Quand préparer la cession ?</h2>
          <Reponse>
            Tôt, car plusieurs dispositifs imposent des durées et des fenêtres de dates : {C.dureeActiviteAns} ans d'activité, et {C.delaiRetraiteAns} ans avant ou après la cession pour le départ à la retraite. Un calendrier sert à repérer ces échéances, pas à garantir un prix ni un acquéreur. Il se construit avec un expert-comptable et un avocat, selon la situation.
          </Reponse>
          <Tableau
            colonnes={["Étape", "Point de contrôle"]}
            lignes={[
              ["Plusieurs années avant", "relevé de carrière, trimestres manquants, âge de départ possible ; première évaluation par un professionnel"],
              ["Un à deux ans avant", "préparation de l'entreprise (comptes à jour, documents, contrats) ; recherche d'un repreneur ; choix entre vente d'actifs et vente de parts"],
              ["À la signature", `fenêtre de ${C.delaiRetraiteAns} ans autour de la date de départ à la retraite ; conditions d'exonération applicables à la date de cession`],
              ["Après la cession", "demande de pension, déclaration de la plus-value, placement du produit ; reprise éventuelle d'une activité (cumul)"],
            ]}
            legende="Calendrier indicatif, sans valeur de promesse."
          />

          <h2 id="produit">Que faire du produit de la cession ?</h2>
          <Reponse>
            Le produit est un capital unique, à replacer selon l'horizon, la tolérance au risque et le besoin de revenus. Assurance-vie, PER, SCPI ou immobilier ont chacun des contreparties : perte en capital possible, blocage, frais, fiscalité de sortie. Aucun placement n'est garanti, et les performances passées ne préjugent pas des performances futures.
          </Reponse>
          <p>
            Les placements possibles, leurs risques et leur fiscalité sont présentés dans <LienInd slug="assurance-vie-scpi-lmnp-independants" />, et le guide <Link to="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</Link> compare les enveloppes. Pour situer le produit de la cession par rapport au besoin de revenu à la retraite, un échange personnalisé permet d'examiner la situation, voir <LienInd slug="offre-preparation-cession-entreprise" />.
          </p>

          <h2 id="repreneur">Et si aucun repreneur ne se présente ?</h2>
          <Reponse>
            Le capital attendu n'est alors pas encaissé : la retraite repose sur la pension et sur l'épargne déjà constituée. Cette incertitude plaide pour ne pas faire de la cession l'unique source de revenus à la retraite, et pour constituer en parallèle un complément individuel, avec ses risques propres, plutôt que de compter sur un prix de vente.
          </Reponse>

          <ARetenir
            points={[
              "La vente d'une entreprise ou d'un fonds peut apporter un capital, mais elle ne crée aucun droit à pension et son montant n'est pas garanti.",
              `Les exonérations dépendent du statut, des recettes, de ${C.dureeActiviteAns} ans d'activité et, pour le départ à la retraite, d'une fenêtre de ${C.delaiRetraiteAns} ans autour de la cession.`,
              "Les prélèvements sociaux restent dus même en cas d'exonération pour départ à la retraite.",
              "Cession d'actifs et cession de parts relèvent de régimes différents : à faire valider par un expert-comptable avant de signer.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "impots.gouv.fr — Je cède mon entreprise individuelle pour partir à la retraite (CGI, art. 151 septies A)", url: "https://www.impots.gouv.fr/professionnel/questions/je-cede-mon-entreprise-individuelle-pour-partir-en-retraite-devrai-je-payer" },
              { label: "impots.gouv.fr — Exonération des plus-values réservée aux petites entreprises (CGI, art. 151 septies)", url: "https://www.impots.gouv.fr/professionnel/questions/comment-beneficier-de-lexoneration-des-plus-values-reservees-aux-petites" },
              { label: "impots.gouv.fr — Dirigeant d'une société à l'IS : cession de parts pour partir à la retraite (CGI, art. 150-0 D ter)", url: "https://www.impots.gouv.fr/professionnel/questions/dirigeant-de-societe-je-cede-mes-parts-pour-partir-en-retraite-puis-je" },
              { label: "BOFiP — BOI-BIC-PVMV-40-20-20, exonération pour départ à la retraite", url: "https://bofip.impots.gouv.fr/bofip/6209-PGP" },
              { label: "BOFiP — BOI-RPPM-PVBMI-20-40-20, abattement fixe du dirigeant", url: "https://bofip.impots.gouv.fr/bofip/11408-PGP" },
              { label: "Service-public — fiche F33841, retraite d'un travailleur indépendant", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F33841" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={[
              "salaire-dividendes-retraite-dirigeant",
              "cumul-emploi-retraite-independant",
              "assurance-vie-scpi-lmnp-independants",
              "offre-preparation-cession-entreprise",
              "commercants-retraite-ssi",
              "gerant-majoritaire-retraite-tns",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/professions-liberales/transmission-cabinet-patientele-retraite", "Transmission d'un cabinet libéral et retraite"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite avant une cession." />
    </>
  );
}
