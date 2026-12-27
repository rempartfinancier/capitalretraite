import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S31 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideAgentsGenerauxAssurance.meta.js";

const fr = (n, d = 2) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const nb = (n) => n.toLocaleString("fr-FR");

export default function GuideAgentsGenerauxAssurance() {
  const s = C.stats;
  const rcoExemple = (C.exempleCommissions * C.rco.tauxEffectif) / 100;
  const ridExemple = (C.exempleCommissions * C.rid.tauxEffectif) / 100;

  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="L'agent général cotise à la CAVAMAC sur ses commissions et exerce sous mandat d'une compagnie. Sa retraite dépend des deux : ce qu'il a cotisé, et ce que prévoit la fin du mandat."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            la CAVAMAC gère les trois régimes de l'agent général d'assurance : la base (RBL), la complémentaire (RCO) et la prévoyance invalidité-décès (RID). Elle comptait {nb(s.agentsCotisants)} agents cotisants en {s.exercice}, pour un revenu déclaré moyen de {euros(s.revenuMoyenDeclare)} en {s.anneeRevenu}. Nous n'avons pas trouvé de pension moyenne dans ses pages : seul votre relevé de carrière vous donnera un montant.
          </EnBref>
          <Sommaire
            items={[
              ["caisse", "RBL, RCO, RID : que gère la CAVAMAC ?"],
              ["cotisations", "Combien prélève-t-on sur les commissions en 2026 ?"],
              ["pension", "Comment la pension se calcule-t-elle, et quand partir ?"],
              ["mandat", "Que touche-t-on à la fin du mandat ?"],
              ["ecart", "Comment épargner avec des commissions variables ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Mandat d'agent général">
            contrat par lequel une compagnie d'assurance confie à un agent la présentation et la gestion de ses contrats. L'agent travaille à son compte, mais la clientèle ne lui appartient pas comme elle appartiendrait au titulaire d'un cabinet.
          </Definition>

          <h2 id="caisse">RBL, RCO, RID : que gère la CAVAMAC ?</h2>
          <Reponse>
            Trois régimes : la retraite de base (RBL), la complémentaire (RCO) et la prévoyance (RID). La CAVAMAC est la caisse des agents généraux et des mandataires non salariés de l'assurance et de la capitalisation. Contrairement à d'autres libéraux, l'agent ne passe donc pas par la CNAVPL pour sa retraite de base.
          </Reponse>
          <p>
            Fin {s.exercice}, la caisse versait une pension à {nb(s.allocatairesDroitsPropres)} allocataires de droits propres : elle compte donc plus de retraités que de cotisants. Le <LienPL slug="comparatif-caisses-retraite-liberaux">comparatif des caisses de retraite des libéraux</LienPL> la situe parmi les autres. Si les mots base, complémentaire et prévoyance ne vous sont pas familiers, commencez par <LienPL slug="cotisations-retraite-liberaux-regimes" />.
          </p>

          <h2 id="cotisations">Combien prélève-t-on sur les commissions en 2026 ?</h2>
          <Reponse>
            {fr(C.rco.tauxEffectif)} % pour la complémentaire (RCO) et {fr(C.rid.tauxEffectif)} % pour la prévoyance (RID), selon la CAVAMAC. La retraite de base (RBL) se calcule à part, sur le revenu : {fr(C.rbl.taux1)} % jusqu'à 1 PASS, puis {fr(C.rbl.taux2)} % jusqu'à {C.rbl.multiplePassMax} PASS. Ces taux sont révisés chaque année.
          </Reponse>
          <Tableau
            colonnes={["Régime", "Assiette", "Taux 2026"]}
            lignes={[
              ["RBL, tranche 1", `Revenu jusqu'à 1 PASS (${euros(C.pass2026)})`, `${fr(C.rbl.taux1)} %`],
              ["RBL, tranche 2", `Revenu de 1 à ${C.rbl.multiplePassMax} PASS`, `${fr(C.rbl.taux2)} %`],
              ["RCO", `Commissions de l'année précédente, plafonnées à ${euros(C.rco.plafondAssiette)}`, `${fr(C.rco.tauxEffectif)} % (${fr(C.rco.tauxBase)} % appelés à ${fr(C.rco.tauxAppel, 1)} %)`],
              ["RID", "Commissions de l'année précédente", `${fr(C.rid.tauxEffectif)} %`],
            ]}
            legende="Cotisations CAVAMAC 2026. Source : CAVAMAC, pages cotisations RBL et taux RCO-RID."
          />
          <p>
            Le RCO et le RID portent sur les commissions et rémunérations brutes de l'année précédente. Une bonne année se paie donc l'année suivante : mettez de côté la part correspondante. La première année, l'assiette est égale au PASS ({euros(C.pass2026)} en {C.annee}), proratisé selon le mois de nomination.
          </p>
          <p>
            Ces deux cotisations sont appelées auprès des compagnies mandantes, avec un acompte en début d'année et le solde à l'automne. Pour le RBL, la caisse a changé la façon de déterminer l'assiette à partir de la régularisation 2026 ; votre appel de cotisations indique le montant exact.
          </p>
          <p>
            <strong>Exemple :</strong> avec {euros(C.exempleCommissions)} de commissions annuelles et les taux {C.annee}, la cotisation RCO serait d'environ {euros(rcoExemple)} et la cotisation RID d'environ {euros(ridExemple)}, sans compter le RBL. Au-delà de {euros(C.rco.plafondAssiette)} de commissions, le RCO n'augmente plus. À la base, les points sont eux aussi plafonnés : plus vos revenus sont élevés, plus la part que vous devrez financer vous-même augmente.
          </p>

          <h2 id="pension">Comment la pension se calcule-t-elle, et quand partir ?</h2>
          <Reponse>
            On multiplie les points acquis par la valeur du point, dans chacun des deux régimes. Le RCO est à taux plein à {C.rco.ageTauxPlein} ans. Pour le RBL, l'âge dépend de votre génération et de vos trimestres. En {s.exercice}, les agents sont partis en moyenne à {s.ageMoyenDepart}, selon la CAVAMAC.
          </Reponse>
          <p>
            Au RBL, on acquiert au plus {C.rbl.pointsMax} points par an en 2026 : {C.rbl.pointsT1} sur la première tranche et {C.rbl.pointsT2} sur la seconde. Partir avant le taux plein coûte {fr(C.rbl.minorationParTrimestre)} % par trimestre manquant, avec un plafond de 25 %. Depuis 2024, le RCO applique le même taux par trimestre manquant jusqu'à {C.rco.ageTauxPlein} ans, et cette minoration est définitive.
          </p>
          <p>
            Partir à l'âge moyen, c'est donc souvent accepter une complémentaire réduite. À l'inverse, chaque année pleine travaillée après {C.rco.ageTauxPlein} ans majore les points du RCO de {C.rco.majorationParAnPct} %, dans la limite de {C.rco.majorationMaxPct} % à {C.rco.ageMajorationMax} ans. La carrière longue ou l'invalidité permettent de partir plus tôt, selon des tableaux publiés par la caisse.
          </p>
          <p>
            Les pages de la CAVAMAC ne donnent ni pension moyenne ni taux de remplacement. Pour comparer avec d'autres professions, voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />. L'âge et la décote du régime général sont expliqués dans notre <Link to="/guide/surcote-decote-retraite">guide sur la surcote et la décote</Link>. Vous pouvez aussi cumuler pension et activité, selon des règles à demander à la caisse.
          </p>

          <h2 id="mandat">Que touche-t-on à la fin du mandat ?</h2>
          <Reponse>
            Cela dépend du contrat signé avec la compagnie. Il peut prévoir une indemnité de fin de mandat, ou la possibilité de présenter un successeur. Le montant et l'impôt varient d'un cas à l'autre, et nous ne donnons pas de valeur type : relisez d'abord votre mandat et les règles de votre compagnie.
          </Reponse>
          <p>
            L'agent ne vend pas librement sa clientèle, contrairement au titulaire d'un cabinet ou d'une officine. Les conditions pour obtenir l'indemnité, et pour être imposé favorablement, sont précises et peuvent changer. Abordez le sujet avec votre compagnie et votre conseil plusieurs années avant le départ. D'ici là, ne comptez pas l'indemnité dans votre épargne retraite, car son montant n'est pas garanti.
          </p>
          <p>
            Pour comparer avec un libéral qui cède sa patientèle : <LienPL slug="transmission-cabinet-patientele-retraite" />. Si votre agence est en société, <LienPL slug="societe-exercice-selarl-sasu-retraite" /> explique les effets sur la rémunération et les cotisations.
          </p>

          <h2 id="ecart">Comment épargner avec des commissions variables ?</h2>
          <Reponse>
            En adaptant le versement au résultat de l'année. Un PER individuel permet de déduire les versements dans certaines limites, mais bloque l'argent jusqu'à la retraite, sauf cas prévus par la loi. Une assurance-vie reste disponible, sans déduction. Les deux ont des frais, une fiscalité à la sortie et un risque de perte en capital.
          </Reponse>
          <p>
            Une mensualité modeste, complétée en fin d'année quand les commissions sont connues, se tient mieux qu'un montant fixe trop ambitieux. Vous vendez peut-être vous-même des PER et des assurances-vie : appliquez à votre propre contrat les questions d'un client exigeant, sur les frais d'entrée, les frais de gestion et le choix des supports.
          </p>
          <p>
            Les plafonds et la fiscalité du PER sont dans <LienPL slug="per-madelin-liberaux" />. Le <Link to="/simulateur-retraite">simulateur retraite</Link> aide à fixer un objectif, et le <Link to="/bilan-retraite">bilan retraite</Link> fait le point sur l'ensemble de vos droits. Les autres métiers sont dans l'espace <Link to="/professions-liberales">professions libérales</Link>.
          </p>

          <ARetenir
            points={[
              "RCO et RID se calculent sur les commissions de l'année précédente : après une très bonne année, prévoyez la cotisation suivante.",
              `Le RCO n'est à taux plein qu'à ${C.rco.ageTauxPlein} ans, et la minoration d'un départ anticipé est définitive.`,
              "L'indemnité de fin de mandat dépend de votre contrat et n'est pas garantie.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "CAVAMAC — Mes cotisations RBL", url: "https://www.cavamac.fr/je-suis-en-activite/mes-cotisations-rbl/" },
              { label: "CAVAMAC — Mes cotisations RCO et RID", url: "https://www.cavamac.fr/je-suis-en-activite/mes-cotisations-rco-et-rid/" },
              { label: "CAVAMAC — Taux de cotisations RCO-RID 2026", url: "https://www.cavamac.fr/documents/taux-et-assiette-des-cotisations-rco-rid/" },
              { label: "CAVAMAC — Conditions de départ", url: "https://www.cavamac.fr/je-pars-a-la-retraite/conditions-de-depart/" },
              { label: "CAVAMAC — Le calcul de ma pension", url: "https://www.cavamac.fr/je-pars-a-la-retraite/le-calcul-de-ma-pension/" },
              { label: "CAVAMAC — Statistiques", url: "https://www.cavamac.fr/chiffres-cles/statistiques/" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "comparatif-caisses-retraite-liberaux",
              "per-madelin-liberaux",
              "pension-moyenne-taux-remplacement-liberaux",
              "cotisations-retraite-liberaux-regimes",
              "transmission-cabinet-patientele-retraite",
              "societe-exercice-selarl-sasu-retraite",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/surcote-decote-retraite", "Surcote et décote"],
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
