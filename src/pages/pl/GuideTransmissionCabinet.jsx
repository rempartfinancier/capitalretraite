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
        sub="Combien vaut votre cabinet, combien l'impôt vous laissera, quand vous y prendre et que faire de l'argent."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Vendre son cabinet ou sa patientèle peut apporter un capital au moment du départ, à condition de trouver un repreneur : ne bâtissez pas votre retraite sur cette seule vente. La plus-value est en principe imposable ; selon impots.gouv.fr (fiches modifiées en octobre 2026), plusieurs exonérations existent sous conditions, dont une pour départ à la retraite, à condition d'avoir exercé au moins {ans} ans.
          </EnBref>
          <Sommaire
            items={[
              ["valeur", "Que vaut un cabinet ou une patientèle ?"],
              ["plus-value", "Comment la plus-value de cession est-elle imposée ?"],
              ["retraite", "Quelle exonération pour un départ à la retraite ?"],
              ["calendrier", "Quand préparer la cession ?"],
              ["produit", "Que faire de l'argent de la vente ?"],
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
            Ce qu'un repreneur accepte de payer. Une évaluation donne un point de départ, à partir des recettes, de la rentabilité, de l'emplacement, du matériel et de la fidélité de la clientèle ; la négociation fait le reste. Sans repreneur, la valeur peut être très faible, voire nulle : c'est ce qu'il faut vérifier en premier.
          </Reponse>
          <p>
            Les méthodes d'évaluation varient selon la profession : référence à un pourcentage des recettes ou des honoraires, ou à un multiple du bénéfice. Il n'existe pas de barème unique, ni de fourchette officielle par profession : méfiez-vous des chiffres tout faits et demandez une évaluation à un professionnel. Un cabinet se vend mieux quand il ne repose pas sur vos seules épaules. Cela se prépare des années à l'avance, par exemple avec un associé ou un collaborateur.
          </p>
          <p>
            Pour les professions réglementées, le contrat doit respecter la déontologie de la profession et, selon le cas, l'Ordre ou l'organisme de tutelle peut en connaître. Si vous êtes <LienPL slug="pharmaciens-retraite-cavp">pharmacien</LienPL> ou <LienPL slug="veterinaires-retraite-carpv">vétérinaire</LienPL>, lisez aussi le guide de votre profession.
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
            Selon l'administration fiscale, ces dispositifs peuvent se cumuler lorsque le cédant remplit les conditions de chacun, avec des exceptions : l'article 238 quindecies serait exclusif de l'article 151 septies. Vérifiez ce point avec votre expert-comptable avant de signer. Attention aussi à l'immobilier, exclu de plusieurs de ces régimes, et aux prélèvements sociaux, qui restent parfois dus même quand l'impôt sur le revenu est exonéré. Pour le reste (taux d'imposition des plus-values à long terme, prélèvements sociaux, cotisations éventuelles, durée qui sépare court et long terme), demandez un chiffrage complet à la date de la vente : ces règles peuvent changer à chaque loi de finances.
          </p>
          <p>
            Si vous exercez dans une société à l'impôt sur les sociétés, vous vendez des titres et d'autres règles s'appliquent. Voir <LienPL slug="societe-exercice-selarl-sasu-retraite" />.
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
            Vous devez réellement prendre votre retraite, à une date qui dépend des conditions de votre caisse (âge, trimestres) : voir <LienPL slug="cotisations-retraite-liberaux-regimes" />. Si vous comptez reprendre une activité ensuite, lisez <LienPL slug="cumul-emploi-retraite-liberal" /> et interrogez l'administration fiscale avant de signer.
          </p>

          <h2 id="calendrier">Quand préparer la cession de son cabinet ?</h2>
          <Reponse>
            Plusieurs années avant votre départ. Il faut le temps de faire évaluer l'activité, de préparer la structure, de trouver un repreneur et de l'accompagner. Il faut ensuite caler la date de la vente sur celle de votre retraite, puisque l'exonération impose un délai de {r.delaiMois} mois entre les deux.
          </Reponse>
          <ul>
            <li><strong>Plusieurs années avant :</strong> faire un point sur ses droits à la retraite, l'évaluation de l'activité et les conditions d'exonération applicables.</li>
            <li><strong>Un à deux ans avant :</strong> chercher un repreneur ou un associé, organiser la présentation de la clientèle et la période de transition.</li>
            <li><strong>Autour de la cession :</strong> contrat, déclarations, date de liquidation de la retraite, dans la fenêtre de {r.delaiMois} mois.</li>
            <li><strong>Après :</strong> placer l'argent, organiser ses revenus en attendant la pension, cumuler si on le souhaite.</li>
          </ul>

          <h2 id="produit">Que faire de l'argent de la vente ?</h2>
          <Reponse>
            La somme arrive en une fois et doit durer plusieurs décennies. Gardez d'abord une réserve disponible, impôt de la vente compris, puis répartissez le reste, par exemple entre assurance-vie et épargne retraite. Ne placez pas tout le même jour sur les mêmes supports : chacun a ses frais, sa fiscalité et ses risques, dont la perte en capital.
          </Reponse>
          <p>
            Pour comparer les placements, voir <LienPL slug="assurance-vie-scpi-lmnp-liberaux" />. Lisez aussi nos pages sur l'<Link to="/strategies/assurance-vie-retraite">assurance-vie pour la retraite</Link>, ses <Link to="/guide/risques-assurance-vie">risques</Link>, et la <Link to="/strategies/decumulation">décumulation</Link>, c'est-à-dire la façon de puiser dans son épargne sans l'épuiser trop vite. Demandez-vous avant la vente de quels revenus vous aurez besoin et quel risque vous acceptez.
          </p>
          <p>
            Si vous voulez préparer la vente et la retraite en même temps, voyez notre <LienPL slug="offre-preparation-cession-cabinet">accompagnement à la préparation de la cession</LienPL>.
          </p>

          <h2 id="limites">La cession d'un cabinet peut-elle remplacer la retraite ?</h2>
          <Reponse>
            Rarement à elle seule. Le prix est incertain, versé en une fois, et la fiscalité peut en réduire le montant disponible, alors qu'une retraite est un revenu régulier sur de longues années. Voyez cet argent comme un complément à la pension de votre caisse, et une bonne surprise si le prix est élevé.
          </Reponse>
          <p>
            Continuez donc à épargner pendant votre activité, sans compter sur une vente future. Pour savoir combien il vous manquera, utilisez <Link to="/simulateur-retraite">le simulateur retraite</Link> et lisez <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />. Tous nos guides pour les libéraux sont sur la page <Link to="/professions-liberales">professions libérales</Link>.
          </p>

          <ARetenir
            points={[
              "Un cabinet vaut ce qu'un repreneur accepte de payer, et parfois rien.",
              `Les exonérations de plus-value exigent chacune des conditions précises, dont ${ans} ans d'activité ; celle du départ à la retraite impose un délai de ${r.delaiMois} mois entre cession et retraite.`,
              "Les prélèvements sociaux peuvent rester dus malgré l'exonération d'impôt ; faire chiffrer sa situation par un expert-comptable.",
              "L'argent de la vente complète la retraite : épargnez aussi à côté.",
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
