import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import meta from "./OffrePreparationCessionEntreprise.meta.js";

const etapes = [
  {
    titre: "Votre patrimoine, avec et sans l'entreprise",
    texte:
      "Épargne, contrats, immobilier, structure de l'entreprise, droits dans les régimes de base et complémentaire selon votre statut : nous mettons tout à plat. On voit alors ce que la vente doit financer, et ce qu'elle n'a pas besoin de financer.",
  },
  {
    titre: "Le calendrier",
    texte:
      "Vendre, demander sa pension, continuer un peu : l'ordre compte. Nous étudions avec vous les enchaînements possibles entre la fin d'activité, la liquidation des pensions et une éventuelle poursuite d'activité, d'après les règles officielles de vos régimes.",
  },
  {
    titre: "Le revenu visé et les scénarios de vente",
    texte:
      "Nous chiffrons le revenu souhaité et l'écart avec la pension attendue, hypothèses affichées et modifiables. Puis nous faisons varier la vente : un repreneur à la date prévue, une vente plus tardive, un prix en baisse, aucun repreneur. Nous ne fixons aucun prix.",
  },
  {
    titre: "Le placement de l'argent de la vente",
    texte:
      "Assurance-vie, PER, SCPI, immobilier : si vous percevez un produit de cession, nous décrivons chaque solution, son impôt à la sortie, ses contreparties et la facilité à récupérer l'argent. Pas de classement unique ni de rendement promis.",
  },
  {
    titre: "Vos revenus après l'entreprise",
    texte:
      "Pension, retraits d'épargne et, le cas échéant, cumul emploi-retraite prennent le relais de vos revenus d'activité. Nous cherchons avec vous par quelle source commencer.",
  },
];

const livrables = [
  "Un état écrit de votre patrimoine et de vos droits, avec les hypothèses retenues.",
  "Un calendrier qui compare plusieurs dates de cession et de départ, et le revenu obtenu dans chaque scénario, avec leurs limites.",
  "Une présentation écrite des placements possibles si la vente vous rapporte un capital, avantages et contreparties compris.",
  "Un plan d'actions dans l'ordre, à suivre avec nous ou non.",
];

export default function OffrePreparationCessionEntreprise() {
  return (
    <>
      <EnTeteInd
        eyebrow="Indépendants"
        h1={meta.h1}
        sub="À quelle date vendre, à quelle date partir, et de quoi vivre ensuite : nous travaillons sur le côté financier de la cession, en complément de vos conseils juridique, fiscal et comptable."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            vous vendez votre entreprise ou votre fonds et vous partez à la retraite, mais pas forcément le même jour. Nous vous aidons à caler les dates, à placer un éventuel produit de cession et à organiser vos revenus ensuite. EXP Capital n'est pas conseil en cession d'entreprise : il n'évalue pas l'entreprise, ne promet aucun prix ni rendement, et ne remplace ni un conseil juridique ni un conseil fiscal.
          </EnBref>
          <Sommaire
            items={[
              ["pour-qui", "Qui peut faire appel à nous ?"],
              ["pourquoi", "Vendre ne suffit pas toujours à financer la retraite"],
              ["etapes", "Notre façon de procéder"],
              ["livrables", "Les documents que vous recevez"],
              ["perimetre", "Ce que nous ne prenons pas en charge"],
              ["professionnels", "Les autres professionnels à consulter"],
              ["remuneration", "Comment l'accompagnement est-il rémunéré ?"],
              ["risques", "Les risques de la vente et du placement"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Préparation financière de la cession d'une entreprise">
            étude de ce qu'une cession d'entreprise, de fonds de commerce ou de parts de société change au patrimoine et aux revenus de retraite de l'indépendant, sans évaluation de l'activité cédée ni intervention dans l'opération de cession elle-même.
          </Definition>

          <h2 id="pour-qui">Qui peut faire appel à nous ?</h2>
          <Reponse>
            Les artisans, commerçants, gérants majoritaires et dirigeants assimilés salariés qui comptent vendre leur entreprise, leur fonds de commerce ou leurs parts dans les années à venir. Mieux vaut commencer plusieurs années avant la vente. Personne ne peut garantir le prix que vous en tirerez, ni la valeur future de votre épargne.
          </Reponse>
          <p>
            Commencez par le guide sur <LienInd slug="cession-entreprise-fonds-de-commerce-retraite">la cession de son entreprise ou de son fonds de commerce pour sa retraite</LienInd> : il explique les mécanismes généraux et les règles de plus-value, que nous ne reprenons pas ici. Si vous dirigez une société, votre façon de vous payer change vos droits, et le guide <LienInd slug="salaire-dividendes-retraite-dirigeant">salaire ou dividendes</LienInd> montre comment. L'espace <Link to="/independants">retraite des indépendants</Link> regroupe les guides par statut. Les professions libérales réglementées ont une offre à part :{" "}
            <Link to="/professions-liberales/offre-preparation-cession-cabinet">préparer la cession de son cabinet</Link>.
          </p>

          <h2 id="pourquoi">Vendre ne suffit pas toujours à financer la retraite</h2>
          <Reponse>
            Vous touchez le prix en une fois, et il doit durer des années. Son montant n'est ni connu ni garanti à l'avance, il peut être imposé, et sans repreneur il n'y en a pas. Vos pensions et l'épargne que vous avez constituée à côté de l'entreprise restent donc le point de départ.
          </Reponse>
          <p>
            La page sur la <LienInd slug="pension-moyenne-taux-remplacement-independants">pension moyenne et le taux de remplacement des indépendants</LienInd> donne des repères pour ces pensions. Vous pensez garder une activité réduite après la vente ? Lisez le guide sur le <LienInd slug="cumul-emploi-retraite-independant">cumul emploi-retraite d'un indépendant</LienInd> avant de fixer une date.
          </p>

          <h2 id="etapes">Notre façon de procéder</h2>
          <Reponse>
            Le travail se fait en cinq étapes : le point sur votre patrimoine et vos droits, le calendrier de vente et de départ, le revenu visé confronté à plusieurs scénarios, le placement d'un éventuel produit de cession, et enfin vos revenus une fois l'entreprise vendue, cumul emploi-retraite compris s'il y a lieu.
          </Reponse>
        </div>
      </section>
      <section className="section section-ivoire">
        <div className="container">
          <div className="realites">
            {etapes.map((e, i) => (
              <div className="realite" key={e.titre}>
                <span className="num">{i + 1}</span>
                <h3>{e.titre}</h3>
                <p>{e.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <p>
            La page <LienInd slug="assurance-vie-scpi-lmnp-independants">assurance-vie, SCPI et LMNP pour les indépendants</LienInd> prépare bien l'étape 4. Et si vous n'avez pas encore décidé de vendre, le <LienInd slug="offre-bilan-retraite-independants">bilan retraite pour indépendants</LienInd> est un meilleur point de départ, car il couvre toute votre situation.
          </p>

          <h2 id="livrables">Les documents que vous recevez</h2>
          <Reponse>
            Quatre documents écrits : l'état de votre patrimoine et de vos droits, le calendrier comparé avec les revenus obtenus dans chaque scénario, la présentation des placements possibles et le plan d'actions. Les hypothèses y figurent toutes. Le contenu exact et la fréquence du suivi sont précisés par écrit avant tout engagement.
          </Reponse>
          <ul className="reassurance-list">
            {livrables.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>

          <h2 id="perimetre">Ce que nous ne prenons pas en charge</h2>
          <Reponse>
            EXP Capital n'est pas conseil en cession d'entreprise. Nous ne valorisons pas l'entreprise, nous ne promettons aucun prix de cession et nous ne donnons ni conseil juridique ni conseil fiscal personnalisé. Aucun rendement ni résultat n'est garanti. Le périmètre exact est confirmé par écrit avant tout engagement.
          </Reponse>
          <Tableau
            colonnes={["Inclus", "Non inclus"]}
            lignes={[
              ["Point sur le patrimoine et les droits à retraite", "Évaluation de l'entreprise, du fonds ou des parts, et promesse de prix de cession"],
              ["Calendrier de vente et de départ, sous l'angle financier", "Recherche d'un repreneur et négociation de la cession"],
              ["Placements possibles pour un éventuel produit, avec contreparties", "Rédaction de l'acte, conseil juridique ou notarial"],
              ["Revenus après la vente et cumul emploi-retraite", "Conseil fiscal personnalisé sur la plus-value (à demander à un expert-comptable ou un avocat fiscaliste)"],
              ["Explication des risques et des frais", "Garantie de rendement ou de résultat"],
            ]}
          />

          <h2 id="professionnels">Les autres professionnels à consulter</h2>
          <Reponse>
            Votre expert-comptable pour les comptes et la valorisation. Un avocat ou un notaire pour l'acte et la forme de la cession, un avocat fiscaliste pour la plus-value. Un intermédiaire spécialisé en transmission si vous cherchez un repreneur. EXP Capital intervient en complément.
          </Reponse>

          <h2 id="remuneration">Comment l'accompagnement est-il rémunéré ?</h2>
          <Reponse>
            Les modalités de rémunération sont décrites par écrit avant tout engagement. Ce site est édité par EXP Capital, mandataire d'intermédiaire d'assurance (ORIAS n° 25005915), dont l'accompagnement peut être rémunéré par des honoraires et/ou des commissions selon la mission : c'est un conflit d'intérêts potentiel que nous signalons.
          </Reponse>
          <p>
            Aucun tarif n'est publié sur cette page : il est communiqué par écrit avant tout engagement. Pour comprendre les modes de rémunération et leurs risques, voyez <Link to="/comment-nous-travaillons">notre méthode et notre cadre réglementaire</Link> et le guide{" "}
            <Link to="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">Combien coûte un conseiller en gestion de patrimoine ?</Link>
          </p>

          <h2 id="risques">Les risques de la vente et du placement</h2>
          <Reponse>
            Un acheteur peut se désister, tarder ou payer moins que vous l'espériez. Une fois l'argent placé, d'autres risques prennent le relais : perte partielle ou totale du capital selon les supports, inflation, placements dont on ne sort pas quand on veut, cumul des frais, changement des règles fiscales. Notre travail vous y prépare sans les supprimer.
          </Reponse>

          <ARetenir
            points={[
              "Décidez séparément de la date de vente et de la date de départ , les deux ne coïncident pas toujours.",
              "Prévoyez aussi le cas où l'entreprise ne se vend pas, ou moins cher que prévu.",
              "EXP Capital n'est pas conseil en cession d'entreprise : l'accompagnement est financier et patrimonial, sans valorisation ni conseil juridique ou fiscal.",
              "Rémunération, durée et conditions de fin de mission sont précisées par écrit avant tout engagement.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "ORIAS — registre des intermédiaires en assurance, banque et finance", url: "https://www.orias.fr" },
              { label: "Info Retraite — le portail officiel des régimes de retraite", url: "https://www.info-retraite.fr" },
              { label: "Impots.gouv.fr — professionnel : cession d'entreprise", url: "https://www.impots.gouv.fr" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={[
              "cession-entreprise-fonds-de-commerce-retraite",
              "salaire-dividendes-retraite-dirigeant",
              "assurance-vie-scpi-lmnp-independants",
              "cumul-emploi-retraite-independant",
              "offre-bilan-retraite-independants",
              "pension-moyenne-taux-remplacement-independants",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/accompagnement-retraite-capitalisation", "L'accompagnement retraite par capitalisation"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Vendre votre entreprise, puis partir : 15 minutes pour poser le calendrier." />
    </>
  );
}
