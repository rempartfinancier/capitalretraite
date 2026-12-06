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
        sub="Une caisse propre à la profession, trois régimes (base, complémentaire, prévoyance) et une fin d'activité qui passe par le mandat : les repères pour préparer sa retraite."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            L'agent général d'assurance relève de la CAVAMAC, qui gère son régime de base (RBL), son régime complémentaire (RCO) et sa prévoyance invalidité-décès (RID). Selon la caisse, {nb(s.agentsCotisants)} agents étaient cotisants en {s.exercice} et le revenu déclaré moyen de {s.anneeRevenu} atteignait {euros(s.revenuMoyenDeclare)}. Aucune pension moyenne n'étant publiée dans les pages consultées, le relevé de carrière reste la référence.
          </EnBref>
          <Sommaire
            items={[
              ["caisse", "Quelle caisse de retraite pour un agent général d'assurance ?"],
              ["cotisations", "Quelles cotisations en 2026 ?"],
              ["pension", "Comment la pension est-elle calculée et à quel âge partir ?"],
              ["mandat", "Que devient l'agence à la fin du mandat ?"],
              ["ecart", "Comment compléter sa retraite et à quoi faire attention ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Mandat d'agent général">
            contrat par lequel une compagnie d'assurance confie à un agent la présentation et la gestion de ses contrats. L'agent exerce en son nom, mais n'est pas propriétaire de la clientèle comme le serait un titulaire de cabinet : cela pèse sur la fin d'activité.
          </Definition>

          <h2 id="caisse">Quelle caisse de retraite pour un agent général d'assurance ?</h2>
          <Reponse>
            La CAVAMAC, caisse des agents généraux et des mandataires non salariés de l'assurance et de la capitalisation. Elle gère le régime de base RBL, le régime complémentaire RCO et la prévoyance RID. Contrairement à d'autres libéraux, l'agent ne passe donc pas par la CNAVPL pour sa retraite de base.
          </Reponse>
          <p>
            Cette organisation distingue la profession des autres caisses de l'espace, où le régime de base est commun. Pour situer la CAVAMAC parmi elles : <LienPL slug="comparatif-caisses-retraite-liberaux" />. Le principe des trois étages (base, complémentaire, prévoyance) est détaillé dans <LienPL slug="cotisations-retraite-liberaux-regimes" />. La caisse compte {nb(s.allocatairesDroitsPropres)} allocataires de droits propres fin {s.exercice} (CAVAMAC).
          </p>

          <h2 id="cotisations">Quelles cotisations en 2026 ?</h2>
          <Reponse>
            Selon la CAVAMAC, le RBL est cotisé à {fr(C.rbl.taux1)} % jusqu'à 1 PASS puis {fr(C.rbl.taux2)} % jusqu'à {C.rbl.multiplePassMax} PASS. Le RCO ressort à {fr(C.rco.tauxEffectif)} % des commissions et le RID à {fr(C.rid.tauxEffectif)} %. Ces taux sont fixés chaque année et peuvent évoluer.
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
            Les cotisations RCO et RID sont calculées sur les commissions et rémunérations brutes de l'année précédente ; la première année, l'assiette retenue correspond au PASS ({euros(C.pass2026)} en {C.annee}), proratisé selon le mois de nomination. La CAVAMAC appelle un acompte en début d'année, puis le solde à l'automne, auprès des compagnies mandantes. Pour le RBL, la caisse a également modifié le mode de détermination de l'assiette à partir de la régularisation 2026 : le montant exact pour votre situation figure sur l'appel de cotisations.
          </p>
          <p>
            <strong>Exemple illustratif</strong> (hypothèse : {euros(C.exempleCommissions)} de commissions annuelles, taux {C.annee}) : la cotisation RCO représenterait environ {euros(rcoExemple)} et la cotisation RID environ {euros(ridExemple)}. Ce calcul ne tient pas compte du RBL, qui suit une assiette distincte, et n'est ni une projection ni une promesse. Un revenu élevé ne garantit pas une retraite à due proportion : l'effort d'épargne se juge sur l'ensemble des droits.
          </p>

          <h2 id="pension">Comment la pension est-elle calculée et à quel âge partir ?</h2>
          <Reponse>
            Dans les deux régimes, la pension égale la valeur du point multipliée par les points acquis. Le taux plein du RCO est acquis à {C.rco.ageTauxPlein} ans ; pour le RBL, l'âge dépend de la génération et des trimestres. L'âge moyen de départ est de {s.ageMoyenDepart} (CAVAMAC, {s.exercice}).
          </Reponse>
          <p>
            Le RBL permet jusqu'à {C.rbl.pointsMax} points par an en 2026 ({C.rbl.pointsT1} sur la première tranche et {C.rbl.pointsT2} sur la seconde). Un départ avant le taux plein entraîne une minoration de {fr(C.rbl.minorationParTrimestre)} % par trimestre manquant pour le RBL, plafonnée à 25 % ; le RCO applique depuis 2024 une minoration de même taux par trimestre manquant jusqu'à {C.rco.ageTauxPlein} ans, définitive. À l'inverse, travailler après {C.rco.ageTauxPlein} ans majore les points du RCO de {C.rco.majorationParAnPct} % par année pleine, dans la limite de {C.rco.majorationMaxPct} % à {C.rco.ageMajorationMax} ans. Des départs anticipés existent pour carrière longue ou invalidité, selon des tableaux publiés par la caisse.
          </p>
          <p>
            Nous n'avons trouvé, dans les pages consultées, ni pension moyenne ni taux de remplacement publiés par la CAVAMAC : aucun ordre de grandeur n'est donc avancé, plutôt qu'un chiffre non sourcé. Pour comparer les logiques entre professions : <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />. L'âge et la décote du régime général sont expliqués dans notre <Link to="/guide/surcote-decote-retraite">guide sur la surcote et la décote</Link>. Le cumul emploi-retraite est possible selon les règles de la caisse, à confirmer auprès d'elle.
          </p>

          <h2 id="mandat">Que devient l'agence à la fin du mandat ?</h2>
          <Reponse>
            L'agence repose sur un mandat de la ou des compagnies : la fin d'activité dépend de ce contrat et des règles de la compagnie, par exemple une indemnité de fin de mandat ou la présentation d'un successeur. Le montant et le traitement fiscal varient selon les cas ; aucune valeur type n'est avancée ici.
          </Reponse>
          <p>
            À la différence d'un cabinet ou d'une officine, la clientèle n'est pas librement cessible : l'agent doit anticiper cette étape plusieurs années avant son départ, avec son conseil et sa compagnie, car les conditions d'obtention et d'imposition d'une indemnité sont précises et peuvent changer. L'indemnité ne remplace pas une épargne retraite : son montant n'est pas garanti. Les enjeux d'une cession de patientèle sont présentés dans <LienPL slug="transmission-cabinet-patientele-retraite" />. Si l'agence est exercée dans une société, voir <LienPL slug="societe-exercice-selarl-sasu-retraite" /> pour les effets sur la rémunération et les cotisations.
          </p>

          <h2 id="ecart">Comment compléter sa retraite et à quoi faire attention ?</h2>
          <Reponse>
            Selon la situation, un plan d'épargne retraite individuel peut compléter la pension, ses versements pouvant être déductibles dans certaines limites. D'autres enveloppes existent, comme l'assurance-vie. Chaque solution a des contreparties : capital bloqué jusqu'à la retraite sauf cas de déblocage légaux, fiscalité à la sortie, frais et risque de perte en capital.
          </Reponse>
          <p>
            Voir <LienPL slug="per-madelin-liberaux" /> pour les plafonds et la fiscalité du PER. Des revenus variables d'une année sur l'autre, liés aux commissions, appellent un effort d'épargne modulable plutôt qu'un montant fixe irréaliste. Le <Link to="/simulateur-retraite">simulateur retraite</Link> donne un ordre de grandeur pédagogique, et le <Link to="/bilan-retraite">bilan retraite</Link> permet de faire le point sur l'ensemble de ses droits. Les autres professions de l'espace sont présentées dans le <Link to="/professions-liberales">hub des professions libérales</Link>.
          </p>

          <ARetenir
            points={[
              "La CAVAMAC gère le régime de base RBL, le complémentaire RCO et la prévoyance RID : l'agent ne relève pas de la CNAVPL pour sa base.",
              `En ${C.annee}, le RBL est cotisé à ${fr(C.rbl.taux1)} % puis ${fr(C.rbl.taux2)} %, le RCO à ${fr(C.rco.tauxEffectif)} % des commissions et le RID à ${fr(C.rid.tauxEffectif)} %.`,
              "Aucune pension moyenne n'est publiée dans les pages consultées : le relevé de carrière donne les droits réels.",
              "La fin d'activité dépend du mandat et de la compagnie : se préparer plusieurs années à l'avance, sans compter sur un montant garanti.",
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
