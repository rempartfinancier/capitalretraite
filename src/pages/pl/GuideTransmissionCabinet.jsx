import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S18 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideTransmissionCabinet.meta.js";

export default function GuideTransmissionCabinet() {
  const { septies: s, quindecies: q, retraite: r, dureeActiviteAns: ans } = C;

  return (
    <>
      <EnTetePL
        h1={meta.h1}
        sub="Valeur d'une patientèle, plus-value, exonérations liées au départ à la retraite, calendrier et placement du produit : ce que la cession peut apporter à la retraite d'un libéral, et ce qu'elle ne garantit pas."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            La cession d'un cabinet ou d'une patientèle peut apporter un capital au moment du départ, mais sa valeur n'est pas acquise : elle dépend d'un repreneur. La plus-value est en principe imposable ; selon impots.gouv.fr (fiches modifiées en octobre 2026), plusieurs exonérations existent sous conditions, dont une pour départ à la retraite, à condition d'avoir exercé au moins {ans} ans.
          </EnBref>
          <Sommaire
            items={[
              ["valeur", "Que vaut un cabinet ou une patientèle ?"],
              ["plus-value", "Comment la plus-value de cession est-elle imposée ?"],
              ["retraite", "Quelle exonération pour un départ à la retraite ?"],
              ["calendrier", "Quand préparer la cession ?"],
              ["produit", "Que faire du produit de la cession ?"],
              ["limites", "La cession peut-elle remplacer la retraite ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Cession de patientèle ou de clientèle">
            Contrat par lequel un professionnel libéral transmet à un confrère, contre un prix, le droit de présenter son successeur à sa patientèle ou à sa clientèle ; le client reste libre de choisir son praticien ou son conseil.
          </Definition>

          <h2 id="valeur">Que vaut un cabinet ou une patientèle ?</h2>
          <Reponse>
            La valeur d'un cabinet n'est pas un chiffre connu d'avance : elle résulte d'une évaluation puis d'une négociation avec un repreneur. Selon l'activité, elle repose sur les recettes, la rentabilité, la localisation, le matériel et la fidélité de la clientèle. Sans repreneur, elle peut être très faible, voire nulle.
          </Reponse>
          <p>
            Les méthodes d'évaluation varient selon la profession : référence à un pourcentage des recettes ou des honoraires, ou à un multiple du bénéfice. Aucun barème unique ne s'applique, aucune source officielle ne fournit de fourchette par profession, et ce guide ne donne volontairement aucune valeur type : seul un professionnel de l'évaluation peut en proposer une pour une situation donnée. Le fonds est aussi plus facile à transmettre lorsque l'activité ne repose pas sur la seule personne du cédant, ce qui se prépare des années avant.
          </p>
          <p>
            Pour les professions réglementées, le contrat doit respecter la déontologie de la profession et, selon le cas, l'Ordre ou l'organisme de tutelle peut en connaître. Les situations d'un pharmacien (<LienPL slug="pharmaciens-retraite-cavp" />) ou d'un vétérinaire (<LienPL slug="veterinaires-retraite-carpv" />) comportent des particularités propres.
          </p>

          <h2 id="plus-value">Comment la plus-value de cession est-elle imposée ?</h2>
          <Reponse>
            La plus-value réalisée en cédant l'actif d'une activité libérale relève des plus-values professionnelles. Elle est en principe imposable, mais trois dispositifs peuvent l'exonérer, partiellement ou totalement, selon les recettes, la valeur de l'activité ou le départ à la retraite. Ils exigent chacun des conditions précises, dont cinq ans d'activité.
          </Reponse>
          <Tableau
            colonnes={["Dispositif (CGI)", "Critère principal", "Seuils en vigueur"]}
            lignes={[
              ["Art. 151 septies", "Recettes annuelles moyennes des 2 années civiles précédentes (BNC)", `Exonération totale jusqu'à ${euros(s.totalRecettes)} HT, partielle jusqu'à ${euros(s.partielRecettes)} HT`],
              ["Art. 238 quindecies", "Valeur de l'activité transmise, hors immobilier", `Exonération totale jusqu'à ${euros(q.totalPrix)}, partielle jusqu'à ${euros(q.partielPrix)}`],
              ["Art. 151 septies A", "Cession à titre onéreux et départ à la retraite du cédant", `Cessation des fonctions et retraite dans les ${r.delaiMois} mois avant ou après la cession`],
            ]}
            legende="Principaux dispositifs d'exonération des plus-values professionnelles d'un libéral (impots.gouv.fr, fiches modifiées en octobre 2026 ; BOFiP ; Légifrance)."
          />
          <p>
            Selon l'administration fiscale, ces dispositifs peuvent se cumuler lorsque le cédant remplit les conditions de chacun, avec des exceptions : l'article 238 quindecies serait exclusif de l'article 151 septies. Cette articulation se reconfirme dans le BOFiP en vigueur ou auprès d'un expert-comptable avant toute décision. Les plus-values portant sur l'immobilier sont exclues de plusieurs de ces régimes. Les prélèvements sociaux ne suivent pas toujours l'exonération d'impôt sur le revenu. Le guide ne chiffre volontairement ni le taux d'imposition des plus-values à long terme, ni celui des prélèvements sociaux, ni les cotisations sociales éventuelles sur la plus-value, ni la durée séparant plus-value à court et à long terme : ces paramètres se lisent sur impots.gouv.fr à la date de la cession. Les règles précises, les taux applicables et le calcul sur une situation réelle relèvent d'un expert-comptable ou de l'administration fiscale ; elles peuvent changer à chaque loi de finances.
          </p>
          <p>
            Si l'activité est exercée en société à l'impôt sur les sociétés, la logique est différente : la cession des titres relève d'autres règles. Voir <LienPL slug="societe-exercice-selarl-sasu-retraite" />.
          </p>

          <h2 id="retraite">Quelle exonération pour un départ à la retraite ?</h2>
          <Reponse>
            Selon l'administration fiscale, l'article 151 septies A exonère la plus-value d'une cession à titre onéreux si le cédant a exercé au moins {ans} ans, cesse toute fonction et fait valoir ses droits à la retraite dans les {r.delaiMois} mois avant ou après la cession. Le cessionnaire ne doit pas être contrôlé à plus de {r.droitsVotePlafondPct} % par le cédant.
          </Reponse>
          <ul>
            <li>
              <strong>Délai :</strong> les deux événements (cession, départ en retraite) doivent intervenir à moins de {r.delaiMois} mois l'un de l'autre, de date à date, selon le BOFiP.
            </li>
            <li>
              <strong>Contrôle du cessionnaire :</strong> le cédant ne doit pas détenir plus de {r.droitsVotePlafondPct} % des droits de vote ou des bénéfices de l'entreprise cessionnaire, à la cession et pendant les {r.nonRemiseEnCauseAns} ans qui suivent, sous peine de remise en cause de l'exonération.
            </li>
            <li>
              <strong>Activité après la cession :</strong> le cédant doit cesser ses fonctions de direction et son activité salariée dans l'entreprise cédée ; le BOFiP admet qu'il continue une activité non salariée, comme le conseil.
            </li>
            <li>
              <strong>Prélèvements sociaux :</strong> selon le BOFiP, ils restent dus sur les plus-values à long terme exonérées.
            </li>
          </ul>
          <p>
            Le départ à la retraite doit être une réalité : sa date dépend des conditions de la caisse (âge, trimestres) décrites dans <LienPL slug="cotisations-retraite-liberaux-regimes" />. Reprendre ensuite une activité n'est pas interdit dans tous les cas, mais doit être vérifié avec <LienPL slug="cumul-emploi-retraite-liberal" /> et avec l'administration fiscale avant de signer.
          </p>

          <h2 id="calendrier">Quand préparer la cession de son cabinet ?</h2>
          <Reponse>
            Il est prudent de commencer plusieurs années avant le départ envisagé. Ce délai permet de faire évaluer l'activité, de préparer la structure, de chercher et d'accompagner un repreneur, puis de caler la date de cession avec celle du départ en retraite, puisque l'exonération impose un délai de {r.delaiMois} mois entre les deux.
          </Reponse>
          <ul>
            <li><strong>Plusieurs années avant :</strong> faire un point sur ses droits à la retraite, l'évaluation de l'activité et les conditions d'exonération applicables.</li>
            <li><strong>Un à deux ans avant :</strong> chercher un repreneur ou un associé, organiser la présentation de la clientèle et la période de transition.</li>
            <li><strong>Autour de la cession :</strong> contrat, déclarations, date de liquidation de la retraite, dans la fenêtre de {r.delaiMois} mois.</li>
            <li><strong>Après :</strong> placement du produit, gestion du revenu de transition, éventuel cumul.</li>
          </ul>

          <h2 id="produit">Que faire du produit de la cession ?</h2>
          <Reponse>
            Le produit de la cession arrive en une fois et doit financer des revenus sur plusieurs décennies. Selon la situation, il peut alimenter une épargne de précaution, des enveloppes comme l'assurance-vie ou l'épargne retraite. Chaque support a des frais, une fiscalité de sortie, des risques dont la perte en capital, et une liquidité différente.
          </Reponse>
          <p>
            Le rôle de chaque enveloppe est détaillé dans <LienPL slug="assurance-vie-scpi-lmnp-liberaux" />. L'<Link to="/strategies/assurance-vie-retraite">assurance-vie pour la retraite</Link>, ses <Link to="/guide/risques-assurance-vie">risques</Link> et la <Link to="/strategies/decumulation">décumulation</Link> sont décrits sur le site. Dans tous les cas, l'horizon, le besoin de revenus et la tolérance au risque se définissent avant le choix des supports, pas après la vente.
          </p>
          <p>
            Pour préparer la cession avec une vision d'ensemble des droits à la retraite et de l'épargne, un <LienPL slug="offre-preparation-cession-cabinet">accompagnement à la préparation de la cession</LienPL> est décrit dans une page dédiée.
          </p>

          <h2 id="limites">La cession d'un cabinet peut-elle remplacer la retraite ?</h2>
          <Reponse>
            Rarement à elle seule. Le prix est incertain, versé en une fois, et la fiscalité peut en réduire le montant disponible, alors qu'une retraite est un revenu régulier sur de longues années. Selon la situation, le produit de la cession complète la pension des caisses ; il ne garantit pas un revenu de remplacement.
          </Reponse>
          <p>
            Pour retrouver l'ensemble des repères de l'espace, consultez le <Link to="/professions-liberales">hub des professions libérales</Link> ; pour situer l'écart entre pension et revenu d'activité, voir <Link to="/simulateur-retraite">le simulateur retraite</Link> et les repères de <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />. Il reste utile de construire une épargne retraite pendant l'activité, plutôt que de compter sur une vente future.
          </p>

          <ARetenir
            points={[
              "La valeur d'un cabinet dépend d'un repreneur : elle n'est ni acquise ni garantie.",
              `Les exonérations de plus-value exigent chacune des conditions précises, dont ${ans} ans d'activité ; celle du départ à la retraite impose un délai de ${r.delaiMois} mois entre cession et retraite.`,
              "Les prélèvements sociaux peuvent rester dus malgré l'exonération d'impôt ; faire chiffrer sa situation par un expert-comptable.",
              "Le produit de cession complète la retraite, il ne la remplace pas.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "impots.gouv.fr — Je cesse mon activité, ai-je droit à une exonération en cas de plus-value professionnelle ?", url: "https://www.impots.gouv.fr/professionnel/questions/ai-je-droit-une-exoneration-en-cas-de-plus-value" },
              { label: "impots.gouv.fr — Exonération des plus-values réservées aux petites entreprises", url: "https://www.impots.gouv.fr/professionnel/questions/comment-beneficier-de-lexoneration-des-plus-values-reservees-aux-petites" },
              { label: "BOFiP — BOI-BIC-PVMV-40-20-20 : exonération en cas de départ à la retraite du cédant", url: "https://bofip.impots.gouv.fr/bofip/6209-PGP.html/identifiant=BOI-BIC-PVMV-40-20-20-30-20250723" },
              { label: "Légifrance — Code général des impôts, article 151 septies", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000036591469" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "societe-exercice-selarl-sasu-retraite",
              "cumul-emploi-retraite-liberal",
              "assurance-vie-scpi-lmnp-liberaux",
              "offre-preparation-cession-cabinet",
              "pharmaciens-retraite-cavp",
              "veterinaires-retraite-carpv",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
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
