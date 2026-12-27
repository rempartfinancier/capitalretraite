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
        sub="Vous versez une somme que vous ne reverrez pas, en échange d'une réduction d'impôt qui n'est pas garantie. Le fonctionnement, les risques et les professions qui doivent interroger leur ordre avant de signer."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            le Girardin industriel (article {C.articleDispositif} du CGI) donne droit à une réduction d'impôt sur le revenu contre un investissement productif outre-mer. Le capital apporté peut être perdu en totalité, l'avantage fiscal n'est pas garanti et l'argent est immobilisé. C'est un produit de défiscalisation, qui ne prépare pas la retraite. Cette page est informative : elle ne constitue pas un conseil personnalisé.
          </EnBref>
          <Sommaire
            items={[
              ["principe", "Où va l'argent versé ?"],
              ["public", "À qui le Girardin industriel peut-il convenir ?"],
              ["risques", "Que peut-on perdre ?"],
              ["statut", "Les professions réglementées peuvent-elles souscrire ?"],
              ["retraite", "Pourquoi n'est-ce pas une solution de retraite ?"],
              ["conseil", "Que vérifier avant de signer ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Girardin industriel">
            nom courant du dispositif de réduction d'impôt sur le revenu prévu à l'article {C.articleDispositif} du CGI pour certains investissements productifs réalisés outre-mer, le plus souvent par l'intermédiaire d'une société qui acquiert du matériel donné en location à un exploitant local.
          </Definition>

          <h2 id="principe">Où va l'argent versé ?</h2>
          <Reponse>
            À une société qui achète du matériel professionnel et le loue à une entreprise installée outre-mer. En échange, l'investisseur peut obtenir une réduction d'impôt sur le revenu, si toutes les conditions du dispositif sont respectées. L'opération n'est pas conçue pour lui rendre son capital : son gain éventuel vient de l'impôt économisé.
          </Reponse>
          <p>
            Un opérateur, le monteur, choisit les exploitants et organise l'opération. L'économie d'impôt tient à de nombreuses conditions, dont certaines dépendent de l'exploitant : vous n'avez aucune prise dessus. Les plaquettes commerciales affichent des taux d'avantage. Nous n'en reprenons aucun, car ce sont des objectifs que l'opération peut manquer.
          </p>

          <h2 id="public">À qui le Girardin industriel peut-il convenir ?</h2>
          <Reponse>
            À un foyer fortement imposé, qui peut perdre toute la somme sans changer de vie et qui a fait étudier son dossier par un conseil. En principe, tout contribuable domicilié fiscalement en France et imposé sur le revenu peut souscrire, à condition que son statut professionnel le permette.
          </Reponse>
          <p>
            Un libéral à forte tranche marginale d'imposition y voit d'abord l'impôt en moins. Avant d'y penser, assurez-vous que votre retraite est financée autrement : <LienPL slug="deduction-fiscale-retraite-liberaux" /> et <LienPL slug="per-madelin-liberaux" /> présentent des solutions qui réduisent aussi l'impôt, en gardant une épargne à votre nom. Attention également si vos revenus varient beaucoup : après une année moyenne, votre impôt pourrait être trop faible pour utiliser toute la réduction.
          </p>

          <h2 id="risques">Que peut-on perdre ?</h2>
          <Reponse>
            La somme versée, et la réduction d'impôt avec elle. Le capital peut disparaître en totalité, l'administration peut remettre en cause l'avantage, l'exploitant ou le monteur peut faire défaut, et le plafonnement des niches fiscales peut réduire le gain. Ces risques se cumulent, et l'argent ne peut pas être retiré en cours de route.
          </Reponse>
          <ul>
            <li><strong>Perte totale du capital.</strong> Le produit est construit ainsi : il faut l'accepter dès la signature.</li>
            <li><strong>Requalification et reprise fiscale.</strong> Si une condition n'est pas remplie, l'administration peut remettre en cause l'avantage et réclamer l'impôt, avec intérêts de retard et, selon les cas, majorations.</li>
            <li><strong>Défaillance de l'exploitant ou du monteur.</strong> Si l'entreprise locataire ferme ou si le montage contient une faute, l'opération peut échouer, sans que vous puissiez intervenir.</li>
            <li><strong>Plafonnement des niches fiscales.</strong> Le plafonnement global (article {C.articlePlafonnement} du CGI) et des règles propres à l'outre-mer peuvent limiter l'avantage. Les montants à jour sont sur impots.gouv.fr.</li>
            <li><strong>Liquidité nulle.</strong> Aucun rachat n'est possible en cours d'opération. N'engagez qu'une somme dont vous n'aurez pas besoin.</li>
          </ul>
          <p>
            Si le montage passe par une société en nom collectif, vous pouvez perdre plus que votre mise : les associés y sont responsables des dettes de façon indéfinie et solidaire. Voir <LienPL slug="interdictions-investissement-profession-reglementee" />.
          </p>

          <h2 id="statut">Les professions réglementées peuvent-elles souscrire ?</h2>
          <Reponse>
            Pas toujours. Selon la société qui porte l'opération, l'investisseur peut devenir commerçant au sens de la loi, ce que la déontologie de certaines professions réglementées ne permet pas. Interrogez votre ordre avant de signer, même si l'opération est intéressante fiscalement : l'économie d'impôt ne règle pas un problème disciplinaire.
          </Reponse>
          <p>
            Nous avons détaillé les règles profession par profession dans <LienPL slug="interdictions-investissement-profession-reglementee" />. Le PER, l'assurance-vie et la SCPI ne posent généralement pas ce problème : voir <LienPL slug="assurance-vie-scpi-lmnp-liberaux" />.
          </p>

          <h2 id="retraite">Pourquoi n'est-ce pas une solution de retraite ?</h2>
          <Reponse>
            Parce qu'il ne reste rien à dépenser à 65 ans. Le capital n'est pas restitué, l'opération ne verse aucun revenu, et l'avantage fiscal ne joue qu'une fois, sous conditions. Un placement de retraite doit au contraire vous rendre un capital ou vous verser une rente à l'âge prévu, même s'il comporte un risque.
          </Reponse>
          <p>
            Le PER, l'assurance-vie et l'immobilier locatif ont leurs défauts : blocage, impôt, frais, risque de perte. Mais ce que vous y mettez reste à vous. Nous les comparons dans <LienPL slug="comparatif-per-assurance-vie-scpi-liberaux" />. Avant toute défiscalisation, calculez ce qu'il vous manquera à la retraite avec le <Link to="/simulateur-retraite">simulateur retraite</Link>.
          </p>

          <h2 id="conseil">Que vérifier avant de signer ?</h2>
          <Reponse>
            Votre impôt, votre patrimoine et votre statut professionnel d'un côté ; le montage, l'exploitant et l'opérateur de l'autre. Cet examen revient à un professionnel habilité, dans le cadre d'un conseil personnalisé. Ne souscrivez jamais après la seule lecture d'une page d'information, y compris celle-ci, ni sous la pression de la fin d'année.
          </Reponse>
          <p>
            Commencez par la retraite elle-même. Le <Link to="/bilan-retraite">bilan retraite</Link> fait le point sur vos droits et votre épargne, et <LienPL slug="offre-bilan-retraite-professions-liberales" /> en présente les étapes. S'il vous reste ensuite de l'impôt à réduire et une somme que vous acceptez de perdre, la question du Girardin peut se poser avec un conseiller.
          </p>

          <ARetenir
            titre="Quatre raisons de renoncer"
            points={[
              "Votre retraite n'est pas encore financée.",
              "Vous pourriez avoir besoin de cette somme un jour.",
              "Vos revenus varient trop pour être sûr d'avoir assez d'impôt à réduire.",
              "Votre ordre professionnel n'a pas confirmé que le montage est compatible avec votre statut.",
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
