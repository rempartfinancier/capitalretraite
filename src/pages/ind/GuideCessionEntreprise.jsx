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
        sub="Si vous comptez sur la vente de votre affaire pour financer votre retraite, ce guide explique l'impôt sur la plus-value, les exonérations, les dates à respecter et ce que la vente ne remplace pas."
/>
      <section className="section">
        <div className="container prose">
          <EnBref>
            Vendre son entreprise ou son fonds de commerce peut apporter un capital au moment du départ, mais il faut un repreneur, et cette vente ne crée aucun droit à pension. La plus-value est en principe imposable. Des exonérations existent sous conditions, notamment selon les recettes de l'entreprise ou en cas de départ à la retraite après au moins {C.dureeActiviteAns} ans d'activité (impots.gouv.fr, fiches modifiées le 27 octobre 2026). Vérifiez les dates et les conditions avant de signer.
          </EnBref>
          <Sommaire
            items={[
              ["capital", "Peut-on compter sur la vente pour sa retraite ?"],
["plus-value", "L'impôt sur la plus-value"],
["petites", "L'exonération des petites entreprises"],
["retraite", "L'exonération pour départ à la retraite"],
["parts", "Vendre les parts de sa société"],
["pension", "La pension après la vente"],
["calendrier", "Le calendrier d'une cession"],
["produit", "Placer le produit de la vente"],
["repreneur", "Si aucun repreneur ne se présente"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Plus-value professionnelle de cession">
            différence entre le prix de vente d'un élément d'actif professionnel (fonds de commerce, clientèle, matériel) et sa valeur dans les comptes de l'entreprise ; elle est imposée selon des règles propres, avec des exonérations possibles sous conditions.
          </Definition>

          <h2 id="capital">Peut-on compter sur la vente pour sa retraite ?</h2>
<Reponse>
En partie seulement. Le prix dépend d'un repreneur, de l'activité et du marché, et personne ne peut le garantir. Il est versé une fois, imposé selon des règles propres, et n'ouvre aucun droit à pension. L'argent doit ensuite être placé, avec les risques et les délais de revente de chaque placement.
</Reponse>
<p>
Nous ne donnons pas de fourchette de prix : la valeur d'un fonds ou d'une entreprise varie fortement selon le secteur, l'emplacement, la rentabilité et la conjoncture. Demandez une évaluation à votre expert-comptable ou à un évaluateur. La retraite obligatoire, elle, dépend du statut : voir le guide du <LienInd slug="commercants-retraite-ssi">commerçant</LienInd> et celui du <LienInd slug="gerant-majoritaire-retraite-tns">gérant majoritaire</LienInd>.
          </p>

          <h2 id="plus-value">L'impôt sur la plus-value</h2>
<Reponse>
Quand un entrepreneur individuel vend, son gain est une plus-value professionnelle : impôt sur le revenu, plus prélèvements sociaux. Le régime dépend notamment de la durée de détention des éléments cédés. Plusieurs exonérations, totales ou partielles, existent sous conditions. Demandez à votre expert-comptable laquelle s'applique avant de vendre.
</Reponse>
<p>
Tout part de ce que vous vendez. Une entreprise individuelle ou une société de personnes à l'impôt sur le revenu cède des éléments d'actif : le fonds de commerce, le matériel. Le dirigeant d'une société à l'impôt sur les sociétés cède ses parts ou ses actions, et relève d'un autre régime.
</p>
<p>
La direction générale des finances publiques publie les conditions de chaque dispositif (impots.gouv.fr, BOFiP). Seule compte la version en vigueur à la date de la cession, et il en va de même pour les taux d'impôt et de prélèvements sociaux, qui changent avec les lois de finances et que nous ne chiffrons pas ici. L'acheteur d'un fonds de commerce paie de son côté des droits d'enregistrement. Le vendeur a aussi des déclarations à déposer : faites-en la liste avec votre expert-comptable.
</p>

          <h2 id="petites">L'exonération des petites entreprises</h2>
<Reponse>
Avec des recettes annuelles d'au plus {euros(m.total)} (vente de marchandises) ou {euros(s.total)} (autres activités non agricoles, BNC), la plus-value est exonérée, à condition d'exercer à titre professionnel depuis {C.dureeActiviteAns} ans. Jusqu'à {euros(m.partiel)} et {euros(s.partiel)}, l'exonération est partielle (CGI, article 151 septies).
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
            On retient la moyenne des recettes hors taxes des exercices clos pendant les deux années civiles précédant la clôture de l'exercice de la cession. Les entreprises soumises à l'impôt sur les sociétés sont exclues.
</p>
<p>
Si vos recettes dépassent ces seuils, un autre dispositif (CGI, art. 238 quindecies) peut s'appliquer selon la valeur de l'activité transmise : exonération totale jusqu'à {euros(q.totalPrix)}, partielle jusqu'à {euros(q.partielPrix)}, hors immobilier (valeurs reprises de notre guide sur la cession d'un cabinet libéral, à confirmer sur la fiche officielle à la date de l'opération ; voir <Link to="/professions-liberales/transmission-cabinet-patientele-retraite">la cession d'un cabinet libéral</Link> pour le détail de ses conditions).
          </p>

          <h2 id="retraite">L'exonération pour départ à la retraite</h2>
<Reponse>
L'article 151 septies A du CGI exonère les plus-values d'une entreprise individuelle vendue à l'occasion du départ à la retraite. Il faut avoir exercé au moins {C.dureeActiviteAns} ans, cesser toute fonction et faire valoir ses droits dans les {C.delaiRetraiteAns} ans avant ou après la cession. Les prélèvements sociaux restent dus (impots.gouv.fr).
</Reponse>
<p>
Il y a d'autres conditions : l'entreprise cédée doit être une petite ou moyenne entreprise (les critères de taille se lisent au BOFiP, non reproduits ici), et le cédant ne doit pas détenir plus de {C.detentionMaxCessionnairePct} % des droits de l'entreprise qui reprend. L'exonération porte sur les plus-values à court ou long terme, à l'exclusion des plus-values immobilières. Comme il faut réellement faire valoir ses droits, votre âge légal et votre durée d'assurance fixent la fenêtre de vente : voir <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ, les trimestres et la durée d'assurance</Link>.
          </p>

          <h2 id="parts">Vendre les parts de sa société</h2>
<Reponse>
Le dirigeant d'une société à l'impôt sur les sociétés qui vend tous ses titres pour partir à la retraite peut, sous conditions, bénéficier d'un abattement fixe de {euros(C.abattementDirigeant)} sur le gain soumis à l'impôt sur le revenu (CGI, art. 150-0 D ter). Les prélèvements sociaux restent dus sur le gain avant abattement.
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
            Travaillez ce régime avec un expert-comptable ou un avocat fiscaliste : l'abattement est majoré dans certains cas, le BOFiP détaille les conditions et un formulaire dédié est à remplir. La façon dont vous vous êtes rémunéré avant la vente compte aussi, cette fois pour votre pension : voir <LienInd slug="salaire-dividendes-retraite-dirigeant" />.
          </p>

          <h2 id="pension">La pension après la vente</h2>
<Reponse>
La vente ne change rien aux droits déjà acquis et n'en crée pas de nouveaux. En arrêtant l'activité, vous arrêtez de cotiser, donc de valider des trimestres. La pension n'est pas versée automatiquement : il faut la demander. Vérifiez votre relevé de carrière avant la cession, tant qu'il reste possible de travailler quelques trimestres de plus.
</Reponse>
          <p>
            Vous pouvez reprendre une activité après la cession tout en percevant votre pension, dans le cadre du cumul emploi-retraite : voir <LienInd slug="cumul-emploi-retraite-independant" /> et le guide général <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">cumul emploi-retraite : comment ça marche</Link>. Les exonérations liées au départ à la retraite exigent toutefois de cesser toute fonction dans l'entreprise cédée.
          </p>

          <h2 id="calendrier">Le calendrier d'une cession</h2>
<Reponse>
Commencez plusieurs années à l'avance. Il faut {C.dureeActiviteAns} ans d'activité pour plusieurs exonérations, et {C.delaiRetraiteAns} ans au plus peuvent séparer la vente du départ à la retraite, dans un sens ou dans l'autre. Un expert-comptable et un avocat vous aideront à caler ces dates. Le prix et l'acquéreur, eux, restent incertains.
</Reponse>
          <Tableau
            colonnes={["Étape", "Point de contrôle"]}
            lignes={[
              ["Plusieurs années avant", "relevé de carrière, trimestres manquants, âge de départ possible ; première évaluation par un professionnel"],
              ["Un à deux ans avant", "préparation de l'entreprise (comptes à jour, documents, contrats) ; recherche d'un repreneur ; choix entre vente d'actifs et vente de parts"],
              ["À la signature", `fenêtre de ${C.delaiRetraiteAns} ans autour de la date de départ à la retraite ; conditions d'exonération applicables à la date de cession`],
              ["Après la cession", "demande de pension, déclaration de la plus-value, placement du produit ; reprise éventuelle d'une activité (cumul)"],
            ]}
            legende="Calendrier indicatif."
          />

          <h2 id="produit">Placer le produit de la vente</h2>
<Reponse>
Commencez par l'usage : de quel revenu avez-vous besoin, à partir de quand, et quelle baisse pouvez-vous supporter ? Assurance-vie, PER, SCPI et immobilier ont chacun leur défaut, qu'il s'agisse d'une perte en capital possible, du blocage de l'argent, des frais ou de l'impôt à la sortie. Aucun n'est garanti.
</Reponse>
<p>
Nous comparons les placements, leurs risques et leur fiscalité dans <LienInd slug="assurance-vie-scpi-lmnp-independants" />, et le guide <Link to="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</Link> compare ces deux contrats. Pour calculer la part de vos dépenses que le produit de la vente devra couvrir, voir <LienInd slug="offre-preparation-cession-entreprise" />.
          </p>

          <h2 id="repreneur">Si aucun repreneur ne se présente</h2>
<Reponse>
Il vous reste alors la pension et l'épargne déjà constituée. C'est la raison de ne pas faire de la vente votre unique source de revenus à la retraite. Mettez de l'argent de côté pendant l'activité, en acceptant les risques propres à ce placement, et considérez le prix de vente comme un supplément.
</Reponse>
<ARetenir
titre="Avant de signer"
            points={[
              "Identifiez ce que vous vendez : le fonds ou les parts de la société. Le régime fiscal n'est pas le même.",
`Vérifiez vos ${C.dureeActiviteAns} ans d'activité et la fenêtre de ${C.delaiRetraiteAns} ans autour du départ à la retraite.`,
"Prévoyez les prélèvements sociaux : ils restent dus même en cas d'exonération pour départ à la retraite.",
"Faites valider le montage par un expert-comptable.",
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
