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
        sub="Notaire, avocat, médecin, chirurgien-dentiste, expert-comptable : ce que la déontologie peut restreindre, et ce qui reste neutre."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Le statut d'une profession réglementée ne limite pas l'épargne personnelle, mais peut restreindre les montages qui font de l'investisseur un commerçant ou un acteur commercial. Le point de vigilance principal est la forme juridique de la structure qui porte un produit, en particulier la société en nom collectif. Cette page est informative : elle ne remplace ni l'avis de votre ordre professionnel, ni un conseil juridique.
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
            Certains produits d'investissement, notamment parmi ceux qui sont présentés comme des solutions de défiscalisation, sont portés par des sociétés de cette forme. Le risque n'est alors pas seulement financier : la responsabilité d'un associé n'est pas limitée à son apport, et l'incompatibilité éventuelle avec le statut professionnel peut exposer à un manquement déontologique. Cette page ne recommande aucun de ces produits : elle décrit une grille de vérification. Une société à responsabilité limitée, une société par actions ou une société civile n'ont pas cet effet automatique, mais leurs statuts, le rôle de l'associé (simple porteur de parts ou dirigeant) et la nature de l'activité sont à examiner au cas par cas.
          </p>

          <h2 id="professions">Que restreint le statut selon les professions ?</h2>
          <Reponse>
            Cela dépend des textes de chaque profession : incompatibilité avec l'activité commerciale pour les avocats et les officiers ministériels, principe de non-commercialité pour les médecins et les dentistes, indépendance pour les experts-comptables. Aucune de ces règles n'interdit en soi d'épargner, mais chacune se vérifie auprès de son ordre.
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
            Pour les avocats, la portée précise de l'article 111 a évolué au fil des réformes et la lecture des exceptions est délicate : nous ne la détaillons pas ici et renvoyons au barreau. Pour les notaires et les experts-comptables, nous restons volontairement qualitatifs : les textes sont nombreux et leur application dépend de la situation de chacun. Les retraites de ces professions sont décrites dans les guides sur les <LienPL slug="notaires-officiers-ministeriels-retraite" />, les <LienPL slug="avocats-retraite-cnbf" /> et les <LienPL slug="medecins-retraite-carmf" />. Le cadre des sociétés d'exercice (SELARL, SASU) est traité dans <LienPL slug="societe-exercice-selarl-sasu-retraite" />.
          </p>

          <h2 id="neutres">Pourquoi PER, assurance-vie et SCPI ne posent-ils pas ce problème ?</h2>
          <Reponse>
            Parce qu'en les détenant, on ne devient ni commerçant ni associé d'une société commerciale : le PER et l'assurance-vie sont des contrats d'épargne, et les parts de SCPI sont des parts de sociétés civiles. Ils restent soumis à leurs propres contreparties : blocage, fiscalité, frais, perte en capital.
          </Reponse>
          <p>
            Cette neutralité statutaire est une propriété juridique, pas un label de qualité. Le PER est bloqué jusqu'à la retraite, sauf cas de déblocage anticipé prévus par la loi, et la fiscalité à la sortie dépend de la manière dont les versements ont été déduits. L'assurance-vie et les SCPI comportent des frais, une liquidité parfois limitée et un risque de perte en capital selon les supports ; les revenus d'une SCPI sont imposés, et les performances passées ne préjugent pas des performances futures. Pour les plafonds et la fiscalité, voir <LienPL slug="per-madelin-liberaux" />, <LienPL slug="assurance-vie-scpi-lmnp-liberaux" /> et le <LienPL slug="comparatif-per-assurance-vie-scpi-liberaux" />. Le choix entre ces enveloppes dépend de la situation personnelle : il fait l'objet d'un bilan individualisé, pas d'une règle générale.
          </p>

          <h2 id="verifier">Comment vérifier un produit avant de signer ?</h2>
          <Reponse>
            Identifier la forme juridique de la structure qui porte le produit, lire la documentation réglementaire, puis interroger son ordre ou sa chambre professionnelle avant de signer. Légal sur le plan fiscal ne signifie pas conforme à la déontologie : les deux contrôles sont distincts.
          </Reponse>
          <ul>
            <li>Repérer la forme juridique du véhicule (société en nom collectif, société par actions, société civile) et le rôle qu'on y tient.</li>
            <li>Distinguer la détention passive de parts de toute fonction de direction ou de gestion.</li>
            <li>Demander par écrit l'avis de son ordre ou de sa chambre en cas de doute.</li>
            <li>Mesurer les contreparties du produit lui-même : frais, durée de blocage, risque de perte en capital, fiscalité.</li>
          </ul>
          <p>
            Pour situer l'ensemble de ses droits et de ses besoins, le <Link to="/bilan-retraite">bilan retraite</Link> propose un point individualisé ; le <Link to="/simulateur-retraite">simulateur retraite</Link> donne un ordre de grandeur pédagogique, et le <LienPL slug="simulateur-retraite-liberal" /> est adapté aux libéraux. L'accompagnement proposé est présenté dans <LienPL slug="offre-bilan-retraite-professions-liberales" />. Les autres sujets de l'espace sont réunis dans le <Link to="/professions-liberales">hub des professions libérales</Link>.
          </p>

          <ARetenir
            points={[
              "Le statut ne limite pas l'épargne privée, mais peut restreindre les montages qui confèrent la qualité de commerçant.",
              "Les associés d'une société en nom collectif sont commerçants et répondent indéfiniment et solidairement des dettes sociales.",
              "La légalité fiscale d'un produit et sa conformité à la déontologie sont deux contrôles distincts.",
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
