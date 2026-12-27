import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { PL_S32 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideInterdictionsInvestissement.meta.js";

export default function GuideInterdictionsInvestissement() {
  const t = C.textes;
  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="Notaire, avocat, médecin, chirurgien-dentiste, expert-comptable : les placements à vérifier avant de signer, et ceux qui ne posent pas de problème."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Votre statut ne vous empêche pas d'épargner. Il peut en revanche vous interdire les montages qui font de vous un commerçant, à commencer par ceux portés par une société en nom collectif. Avant de signer, regardez donc la forme juridique de la structure. Cette page est informative : elle ne remplace ni l'avis de votre ordre professionnel, ni un conseil juridique.
          </EnBref>
          <Sommaire
            items={[
              ["snc", "Pourquoi la société en nom collectif pose-t-elle problème ?"],
              ["professions", "Que restreint le statut selon les professions ?"],
              ["neutres", "Pourquoi PER, assurance-vie et SCPI ne posent-ils pas ce problème ?"],
              ["verifier", "Comment vérifier un produit avant de signer ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Compérage">
            entente entre professionnels, ou avec un tiers, destinée à procurer un avantage au détriment du patient ou du client. Les codes de déontologie de santé l'interdisent ; la notion vise l'exercice professionnel, pas l'épargne privée.
          </Definition>

          <h2 id="snc">Pourquoi la société en nom collectif pose-t-elle problème ?</h2>
          <Reponse>
            Selon l'{t.snc}, les associés d'une société en nom collectif ont tous la qualité de commerçant et répondent indéfiniment et solidairement des dettes sociales. Cette qualité peut être incompatible avec le statut de certaines professions réglementées, quel que soit l'intérêt fiscal du produit.
          </Reponse>
          <p>
            Certains produits, notamment parmi ceux que l'on vend comme des solutions de défiscalisation, sont portés par des sociétés de cette forme. Vous y risquez plus que votre mise : un associé répond des dettes au-delà de son apport, et l'incompatibilité avec votre statut peut vous exposer à un manquement déontologique. Nous ne recommandons aucun de ces produits. Une société à responsabilité limitée, une société par actions ou une société civile n'ont pas cet effet automatique, mais lisez leurs statuts et regardez votre rôle exact : simple porteur de parts ou dirigeant, ce n'est pas la même chose.
          </p>

          <h2 id="professions">Que restreint le statut selon les professions ?</h2>
          <Reponse>
            Cela dépend des textes de chaque profession : incompatibilité avec l'activité commerciale pour les avocats et les officiers ministériels, principe de non-commercialité pour les médecins et les dentistes, indépendance pour les experts-comptables. Aucune de ces règles n'interdit d'épargner. En cas de doute sur un placement, votre ordre vous répondra.
          </Reponse>
          <Tableau
            colonnes={["Profession", "Principe", "Point de vigilance pour un placement"]}
            lignes={[
              ["Notaire, officier ministériel", "Statut d'officier public et ministériel, restrictions sur le commerce et la gestion de sociétés commerciales", "Montages impliquant la qualité de commerçant ou une fonction dirigeante dans une société commerciale"],
              ["Avocat", `Incompatibilités avec l'activité commerciale (${t.avocats}), avec des exceptions encadrées`, "Associé d'une société en nom collectif, mandat social, activité commerciale directe ou par personne interposée"],
              ["Médecin", `La médecine ne doit pas être pratiquée comme un commerce (${t.medecins})`, "Montages créant un lien d'intérêt avec des tiers ; compérage"],
              ["Chirurgien-dentiste", `La profession ne doit pas être pratiquée comme un commerce (${t.dentistes})`, "Même logique que pour les médecins"],
              ["Expert-comptable, commissaire aux comptes", "Indépendance, incompatibilités avec certaines activités", "Participations dans des clients ou des entités liées à la mission"],
            ]}
            legende="Synthèse non exhaustive. Sources : Légifrance, Conseil national de l'Ordre des médecins, Ordre national des chirurgiens-dentistes. Le texte applicable et l'avis de l'ordre font foi."
          />
          <p>
            Pour les avocats, l'article 111 a changé au fil des réformes et ses exceptions sont délicates à lire : interrogez votre barreau. Pour les notaires et les experts-comptables, les textes sont nombreux et leur application dépend de chaque situation ; là encore, posez la question à votre chambre ou à votre ordre. Côté retraite, voyez nos guides pour les <LienPL slug="notaires-officiers-ministeriels-retraite">notaires et officiers ministériels</LienPL>, les <LienPL slug="avocats-retraite-cnbf">avocats</LienPL> et les <LienPL slug="medecins-retraite-carmf">médecins</LienPL>. Si vous exercez en SELARL ou en SASU, lisez <LienPL slug="societe-exercice-selarl-sasu-retraite" />.
          </p>

          <h2 id="neutres">Pourquoi PER, assurance-vie et SCPI ne posent-ils pas ce problème ?</h2>
          <Reponse>
            Parce qu'en les détenant, on ne devient ni commerçant ni associé d'une société commerciale : le PER et l'assurance-vie sont des contrats d'épargne, et les parts de SCPI sont des parts de sociétés civiles. Ils restent soumis à leurs propres contreparties : blocage, fiscalité, frais, perte en capital.
          </Reponse>
          <p>
            Autorisé ne veut pas dire sans défaut. Le PER est bloqué jusqu'à la retraite, sauf cas de déblocage anticipé prévus par la loi, et l'impôt à la sortie dépend de la déduction prise à l'entrée. L'assurance-vie et les SCPI comportent des frais, une liquidité parfois limitée et un risque de perte en capital selon les supports ; les revenus d'une SCPI sont imposés, et les performances passées ne préjugent pas des performances futures. Pour les plafonds et la fiscalité, voir <LienPL slug="per-madelin-liberaux" />, <LienPL slug="assurance-vie-scpi-lmnp-liberaux" /> et le <LienPL slug="comparatif-per-assurance-vie-scpi-liberaux">comparatif PER, assurance-vie, SCPI et LMNP</LienPL>.
          </p>

          <h2 id="verifier">Comment vérifier un produit avant de signer ?</h2>
          <Reponse>
            Demandez d'abord quelle société porte le produit et sous quelle forme juridique. Lisez ensuite la documentation réglementaire, puis interrogez votre ordre ou votre chambre professionnelle avant de signer. Un montage peut être parfaitement légal pour le fisc et contraire à votre déontologie : le vendeur ne pensera pas toujours à vous le dire.
          </Reponse>
          <ul>
            <li>Repérer la forme juridique de la société (en nom collectif, par actions, civile) et le rôle qu'on y tient.</li>
            <li>Se contenter de détenir des parts, ou vérifier avant d'accepter une fonction de direction ou de gestion.</li>
            <li>Demander par écrit l'avis de son ordre ou de sa chambre en cas de doute.</li>
            <li>Regarder aussi le produit lui-même : frais, durée de blocage, risque de perte en capital, fiscalité.</li>
          </ul>
          <p>
            Pour faire le point sur vos droits, commencez par le <LienPL slug="simulateur-retraite-liberal">simulateur pour libéraux</LienPL> ou le <Link to="/simulateur-retraite">simulateur retraite</Link> général, puis, si vous voulez en parler, demandez un <Link to="/bilan-retraite">bilan retraite</Link>. Notre accompagnement est présenté dans <LienPL slug="offre-bilan-retraite-professions-liberales" />, et tous les guides par profession sur la page <Link to="/professions-liberales">professions libérales</Link>.
          </p>

          <ARetenir
            points={[
              "Votre statut ne limite pas votre épargne privée, mais il peut interdire les montages qui font de vous un commerçant.",
              "Les associés d'une société en nom collectif sont commerçants et répondent indéfiniment et solidairement des dettes sociales.",
              "Un produit légal pour le fisc peut être contraire à votre déontologie : vérifiez les deux.",
              "PER, assurance-vie et SCPI sont neutres au regard du statut de commerçant, mais gardent leurs contreparties : blocage, frais, fiscalité, perte en capital.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Légifrance — Code de commerce, article L221-1", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006222522" },
              { label: "Légifrance — Décret n° 91-1197 du 27 novembre 1991 organisant la profession d'avocat", url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000356568" },
              { label: "Conseil national de l'Ordre des médecins — Article R4127-19 du code de la santé publique", url: "https://www.conseil-national.medecin.fr/code-deontologie/devoirs-generaux-medecins-art-2-31/article-19-commerce-interdiction" },
              { label: "Ordre national des chirurgiens-dentistes — Code de déontologie", url: "https://ordre-chirurgiens-dentistes.fr" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "societe-exercice-selarl-sasu-retraite",
              "assurance-vie-scpi-lmnp-liberaux",
              "per-madelin-liberaux",
              "comparatif-per-assurance-vie-scpi-liberaux",
              "notaires-officiers-ministeriels-retraite",
              "avocats-retraite-cnbf",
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
