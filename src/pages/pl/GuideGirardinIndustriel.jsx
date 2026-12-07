import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { PL_S34 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideGirardinIndustriel.meta.js";

export default function GuideGirardinIndustriel() {
  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="Une réduction d'impôt outre-mer risquée et illiquide : ce qu'elle est, à qui elle peut s'adresser et pourquoi elle ne prépare pas la retraite."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Le Girardin industriel (article {C.articleDispositif} du CGI) est un dispositif de réduction d'impôt qui repose sur un investissement productif outre-mer. Le capital apporté peut être perdu en totalité, l'avantage fiscal n'est pas garanti et l'argent est immobilisé. C'est un produit de défiscalisation, non une solution de retraite. Cette page est informative : elle ne constitue pas un conseil personnalisé.
          </EnBref>
          <Sommaire
            items={[
              ["principe", "Comment fonctionne le Girardin industriel ?"],
              ["public", "Qui peut y souscrire et pour quel profil ?"],
              ["risques", "Quels sont les risques ?"],
              ["statut", "Un statut réglementé est-il compatible ?"],
              ["retraite", "Pourquoi n'est-ce pas une solution de retraite ?"],
              ["conseil", "Comment aborder la souscription ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Girardin industriel">
            nom courant du dispositif de réduction d'impôt sur le revenu prévu à l'article {C.articleDispositif} du CGI pour certains investissements productifs réalisés outre-mer, le plus souvent par l'intermédiaire d'une société qui acquiert du matériel donné en location à un exploitant local.
          </Definition>

          <h2 id="principe">Comment fonctionne le Girardin industriel ?</h2>
          <Reponse>
            L'investisseur apporte des fonds à une société qui acquiert du matériel professionnel, loué à une entreprise exploitante outre-mer. En contrepartie, il peut bénéficier d'une réduction d'impôt sur le revenu si les conditions du dispositif sont respectées. Le capital n'est pas conçu pour être restitué : l'opération relève de la fiscalité, non de l'épargne.
          </Reponse>
          <p>
            Le mécanisme est porté par un opérateur (le monteur), qui sélectionne les exploitants et structure l'opération. L'économie d'impôt dépend du respect de nombreuses conditions, dont certaines relèvent de l'exploitant et échappent à l'investisseur. Aucun taux d'avantage n'est présenté ici : les chiffres que l'on trouve dans les plaquettes commerciales sont des objectifs, et non des résultats acquis.
          </p>

          <h2 id="public">Qui peut y souscrire et pour quel profil ?</h2>
          <Reponse>
            Tout contribuable fiscalement domicilié en France et imposé à l'impôt sur le revenu peut en principe y souscrire. Le dispositif n'a de sens que pour un foyer fortement imposé, capable d'accepter la perte totale du capital et dont la situation a été étudiée avec un conseil, sous réserve de la compatibilité de son statut.
          </Reponse>
          <p>
            Pour un professionnel libéral à forte tranche marginale d'imposition, l'attrait vient de l'impôt à réduire. Il faut pourtant d'abord s'assurer que la retraite est préparée par d'autres moyens : <LienPL slug="deduction-fiscale-retraite-liberaux" /> et <LienPL slug="per-madelin-liberaux" /> présentent les outils d'épargne dédiés. Un foyer dont les revenus sont irréguliers, comme c'est fréquent en libéral, doit en outre vérifier qu'il disposera bien d'un impôt suffisant à réduire.
          </p>

          <h2 id="risques">Quels sont les risques ?</h2>
          <Reponse>
            Les principaux risques sont la perte totale du capital, la remise en cause de la réduction d'impôt par l'administration, la défaillance de l'exploitant ou de l'opérateur, l'effet du plafonnement global des avantages fiscaux et l'absence de liquidité. Ils peuvent se cumuler et aucun rendement n'est garanti.
          </Reponse>
          <ul>
            <li><strong>Perte totale du capital.</strong> Elle fait partie de la construction même du produit et doit être acceptée dès la signature.</li>
            <li><strong>Requalification et reprise fiscale.</strong> Si une condition n'est pas remplie, l'administration peut remettre en cause l'avantage et réclamer l'impôt, avec intérêts de retard et, selon les cas, majorations.</li>
            <li><strong>Défaillance de l'exploitant ou du monteur.</strong> Une cessation d'activité ou une faute dans le montage peut compromettre l'opération, sans que l'investisseur puisse agir sur sa conduite.</li>
            <li><strong>Plafonnement des niches fiscales.</strong> Les avantages obtenus peuvent être limités par le plafonnement global (article {C.articlePlafonnement} du CGI) et par des règles propres à l'outre-mer. Les montants applicables se vérifient sur impots.gouv.fr, et ne sont pas repris ici.</li>
            <li><strong>Liquidité nulle.</strong> Pas de rachat possible en cours d'opération ; l'argent engagé doit être durablement disponible.</li>
          </ul>
          <p>
            Dans le cas d'un montage en société en nom collectif, s'ajoute la responsabilité indéfinie et solidaire des associés, détaillée dans <LienPL slug="interdictions-investissement-profession-reglementee" />.
          </p>

          <h2 id="statut">Un statut réglementé est-il compatible ?</h2>
          <Reponse>
            Pas nécessairement. Selon la forme de la société qui porte l'opération, l'investisseur peut acquérir la qualité de commerçant, ce que la déontologie de certaines professions réglementées ne permet pas. La compatibilité se vérifie auprès de l'ordre concerné avant toute signature, indépendamment de l'intérêt fiscal.
          </Reponse>
          <p>
            Le détail, profession par profession, figure dans <LienPL slug="interdictions-investissement-profession-reglementee" />. Les produits comme le PER, l'assurance-vie ou la SCPI ne posent généralement pas cette difficulté, ce que présente <LienPL slug="assurance-vie-scpi-lmnp-liberaux" />. Le contraste est utile pour comparer.
          </p>

          <h2 id="retraite">Pourquoi n'est-ce pas une solution de retraite ?</h2>
          <Reponse>
            Parce qu'il ne constitue pas une épargne : le capital n'est pas restitué, aucun revenu complémentaire n'en découle et l'avantage fiscal, ponctuel, dépend de conditions externes. Une solution de retraite doit au contraire conserver le capital, ou en assurer une restitution encadrée, sous forme de rente ou de capital, à l'âge visé.
          </Reponse>
          <p>
            Le PER, l'assurance-vie ou l'immobilier de rendement ont chacun des contreparties (blocage, fiscalité, frais, risque de perte), mais restent des supports d'épargne. Pour les situer, voir <LienPL slug="comparatif-per-assurance-vie-scpi-liberaux" />. Pour mesurer son écart de retraite avant toute défiscalisation, le <Link to="/simulateur-retraite">simulateur retraite</Link> donne un ordre de grandeur pédagogique.
          </p>

          <h2 id="conseil">Comment aborder la souscription ?</h2>
          <Reponse>
            Par un conseil personnalisé, délivré par un professionnel habilité, qui analyse la situation fiscale, patrimoniale et professionnelle de l'investisseur, le montage, l'opérateur et la compatibilité du statut. La souscription ne devrait jamais résulter d'une lecture de page d'information, y compris de celle-ci.
          </Reponse>
          <p>
            Avant tout engagement, il est prudent de faire le point sur l'ensemble de sa situation : le <Link to="/bilan-retraite">bilan retraite</Link> propose un cadre pour cela, et <LienPL slug="offre-bilan-retraite-professions-liberales" /> détaille la démarche. Un échange avec un conseiller reste nécessaire pour toute opération de défiscalisation.
          </p>

          <ARetenir
            points={[
              "Le Girardin industriel est un produit de réduction d'impôt outre-mer, non une épargne ni une solution de retraite.",
              "Le capital peut être perdu en totalité et aucun avantage fiscal ni rendement n'est garanti.",
              "Les risques incluent la reprise fiscale, la défaillance de l'exploitant, le plafonnement des niches et l'absence de liquidité.",
              "Certains statuts réglementés peuvent être incompatibles avec la structure retenue : à vérifier avec son ordre avant de signer.",
              "La souscription passe par un conseil personnalisé.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Légifrance — Code général des impôts, article 199 undecies B", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000041524650" },
              { label: "BOFiP — Réduction d'impôt pour investissements réalisés en outre-mer", url: "https://bofip.impots.gouv.fr/bofip/1410-PGP.html/identifiant%3DBOI-BIC-RICI-20-10-10-20-20260819" },
              { label: "BOFiP — Plafonnement global des avantages fiscaux", url: "https://bofip.impots.gouv.fr/bofip/8748-PGP" },
              { label: "Economie.gouv.fr — Le plafonnement global des avantages fiscaux", url: "https://www.economie.gouv.fr/particuliers/impots-et-fiscalite/gerer-mon-impot-sur-le-revenu/le-plafonnement-global-des-avantages-fiscaux-comment-ca-marche" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "interdictions-investissement-profession-reglementee",
              "deduction-fiscale-retraite-liberaux",
              "per-madelin-liberaux",
              "comparatif-per-assurance-vie-scpi-liberaux",
              "assurance-vie-scpi-lmnp-liberaux",
              "offre-bilan-retraite-professions-liberales",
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
