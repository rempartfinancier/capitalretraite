import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { AGIRC_ARRCO as AA, FISCALITE, PER_PLAFOND, euros, pct } from "../../components/hypotheses.js";
import { IND_S04 as G, IND_S05 as S, IND_S13 as C } from "../../components/hypotheses-ind.js";
import meta from "./GuideSalaireDividendes.meta.js";

const nb = (n) => n.toLocaleString("fr-FR");

// Calcul illustratif des droits annuels pour une rémunération brute annuelle donnée (carrière complète supposée).
function droits(salaire) {
  const pass = PER_PLAFOND.pass2026;
  const trimestres = Math.min(S.maxTrimestresAn, Math.floor(salaire / S.revenuTrimestre));
  const base = Math.round((Math.min(salaire, pass) * AA.tauxPleinRetraiteDeBase) / 100);
  const points = (salaire * AA.tauxCalculPointsT1) / 100 / AA.valeurAchatPoint2026;
  const rente = Math.round(points * C.exempleAnnees * AA.valeurServicePoint);
  return { trimestres, base, points: Math.round(points), rente };
}

export default function GuideSalaireDividendes() {
  const seuilAn = S.revenuTrimestre * S.maxTrimestresAn;
  const scenarios = [
    { nom: "Pas de rémunération (dividendes seuls)", salaire: 0 },
    { nom: "Rémunération au seuil de quatre trimestres", salaire: seuilAn },
    { nom: "Rémunération de l'exemple", salaire: C.exempleSalaireBrutAnnuel },
  ].map((s) => ({ ...s, ...droits(s.salaire) }));
  const pfu = Math.round((C.exempleDividende * C.pfuTotalPct) / 100);
  const pfuIr = Math.round((C.exempleDividende * FISCALITE.pfuIR) / 100);
  const pfuPs = Math.round((C.exempleDividende * C.pfuPsPct) / 100);

  return (
    <>
      <EnTeteInd
        h1={meta.h1}
        sub="Salaire et dividendes ne créent pas les mêmes droits : ce que chacun change pour les trimestres et la pension d'un dirigeant de SASU, d'EURL ou de SARL."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Se payer en dividendes peut coûter cher à la retraite. Un président de SASU (assimilé salarié) valide trimestres et points sur son salaire : sans salaire, aucun droit pour l'année. Un gérant majoritaire (TNS) cotise sur sa rémunération et sur la fraction des dividendes dépassant {G.seuilDividendesPct} % du capital social (Service-public, fiche F38152, décembre 2026). Si vous privilégiez les dividendes, prévoyez une épargne à côté pour compenser.
          </EnBref>
          <Sommaire
            items={[
              ["dividendes-retraite", "Les dividendes comptent-ils pour la retraite ?"],
              ["assimile", "Président de SASU : que change le salaire ?"],
              ["tns", "Gérant majoritaire : que change le dividende ?"],
              ["trimestres", "Peut-on valider des trimestres avec peu de salaire ?"],
              ["illustration", "Combien de droits selon le salaire ?"],
              ["fiscalite", "Quelles différences fiscales entre salaire et dividendes ?"],
              ["protection", "Quels effets sur la protection sociale et l'épargne ?"],
              ["statut", "SASU ou EURL : quel statut génère le plus de droits ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Dividende"> Part des bénéfices de la société distribuée aux associés ; c'est un revenu de capitaux mobiliers, non déductible du résultat de la société, qui ne constitue pas en lui-même une rémunération d'activité.
          </Definition>

          <h2 id="dividendes-retraite">Les dividendes comptent-ils pour la retraite du dirigeant ?</h2>
          <Reponse>
            Cela dépend du statut. Un président de SASU, assimilé salarié, valide trimestres et points sur sa rémunération, pas sur ses dividendes. Un gérant majoritaire TNS cotise sur la fraction des dividendes dépassant 10 % du capital social détenu, avec sa rémunération. La retraite suit donc les cotisations versées, quel que soit votre revenu total.
          </Reponse>
          <p>
            Avec le même revenu net, deux dirigeants peuvent donc avoir des retraites très différentes. Ils ne paient pas non plus les mêmes cotisations ni le même impôt : faites chiffrer votre répartition par votre expert-comptable, retraite comprise. Le <Link to="/simulateur-retraite">simulateur retraite</Link> donne une première estimation, le <Link to="/bilan-retraite">bilan retraite</Link> permet d'en parler, et tous nos guides sont sur la page <Link to="/independants">retraite des indépendants</Link>. Pour les règles de chaque statut, voir <LienInd slug="dirigeant-assimile-salarie-retraite" /> et <LienInd slug="gerant-majoritaire-retraite-tns" />.
          </p>

          <h2 id="assimile">Président de SASU : que change le salaire pour la retraite ?</h2>
          <Reponse>
            Le président rémunéré de SASU ou de SAS est assimilé salarié : il cotise au régime général et à l'Agirc-Arrco sur son salaire (justice.fr ; Service-public, fiche F36215). Plus la rémunération est élevée, plus il valide de droits, dans la limite de quatre trimestres par an. Sans rémunération, il ne cotise pas à la retraite.
          </Reponse>
          <p>
            Les cotisations sociales sont calculées sur les salaires, indemnités et avantages en nature, non sur les dividendes, qui relèvent des revenus de capitaux mobiliers (justice.fr, fiche « SASU, cotisations sociales », mise à jour le 21 février 2026). Les fiches ne le disent pas en une phrase explicite ; l'Urssaf peut vous le confirmer. Le salaire coûte aussi à la société, qui paie la part patronale en plus. En principe, le président de SASU n'a pas d'assurance chômage : voir <LienInd slug="dirigeant-assimile-salarie-retraite" />.
          </p>

          <h2 id="tns">Gérant majoritaire : que change le dividende pour les cotisations ?</h2>
          <Reponse>
            Pour un gérant majoritaire de SARL ou d'EURL à l'impôt sur les sociétés, l'assiette des cotisations comprend la rémunération et la fraction des dividendes qui dépasse 10 % du capital social détenu. Un abattement forfaitaire de 26 % est ensuite appliqué. Ces cotisations financent notamment la retraite de base et la retraite complémentaire.
          </Reponse>
          <p>
            Le seuil de {G.seuilDividendesPct} % s'apprécie sur le capital social détenu par le dirigeant (Service-public, fiche F38152, vérifiée le 1er décembre 2026). La fiche ne détaille pas le traitement des primes d'émission ou des comptes courants d'associé : si vous êtes concerné, interrogez l'Urssaf ou votre expert-comptable. Les dividendes sous le seuil échappent aux cotisations, mais ne vous donnent aucun droit à la retraite. Pour les taux de la retraite de base ({pct(G.tauxBase)} jusqu'à {euros(G.pass2026)} de revenu, revenus 2025) et de la retraite complémentaire, voir <LienInd slug="gerant-majoritaire-retraite-tns" />.
          </p>

          <h2 id="trimestres">Peut-on valider des trimestres avec peu de salaire ?</h2>
          <Reponse>
            Oui : selon Info Retraite, 1 803 € de rémunération brute valident un trimestre en 2026, dans la limite de quatre par an, soit 7 212 € pour l'année. Valider les trimestres ne dit rien du montant de la pension, qui dépend aussi du salaire moyen retenu et des points Agirc-Arrco acquis.
          </Reponse>
          <p>
            Le seuil de {euros(S.revenuTrimestre)} est celui de 2026 ; il est revalorisé chaque année. Un trimestre validé compte pour la durée d'assurance et pour l'âge du taux plein, mais la pension reste proportionnelle aux salaires déclarés. Vous pouvez donc avoir tous vos trimestres et une toute petite retraite : c'est le piège du salaire minimal.
          </p>

          <h2 id="illustration">Combien de droits à la retraite pour un président de SASU, selon son salaire ?</h2>
          <Reponse>
            Prenons un président de SASU sur 40 ans de carrière. Sans salaire, il n'a aucun droit ; au seuil de quatre trimestres, environ 3 600 € de pension de base par an ; avec 30 000 € bruts annuels, environ 15 000 €. Ce sont des calculs simplifiés, avant prélèvements, à refaire avec votre vraie carrière.
          </Reponse>
          <Tableau
            colonnes={["Hypothèse de rémunération brute annuelle", "Trimestres validés par an", "Pension de base annuelle estimée", "Points Agirc-Arrco par an", "Rente complémentaire annuelle estimée"]}
            lignes={scenarios.map((s) => [
              `${s.nom} (${euros(s.salaire)})`,
              nb(s.trimestres),
              euros(s.base),
              nb(s.points),
              euros(s.rente),
            ])}
            legende={`Hypothèses : président de SASU assimilé salarié ; rémunération identique chaque année pendant ${C.exempleAnnees} ans ; carrière complète au taux plein de ${AA.tauxPleinRetraiteDeBase} % ; seuil de ${euros(S.revenuTrimestre)} par trimestre en 2026 (Info Retraite) ; points calculés au taux de ${pct(AA.tauxCalculPointsT1)} avec une valeur d'achat de ${AA.valeurAchatPoint2026.toLocaleString("fr-FR")} € (2026) et une valeur de service supposée constante de ${AA.valeurServicePoint.toLocaleString("fr-FR")} € ; pension de base simplifiée (50 % du salaire annuel moyen plafonné à ${euros(PER_PLAFOND.pass2026)}) ; ni décote, ni surcote, ni autre ressource. Sources : Info Retraite, Agirc-Arrco, Service-public. Consultées en décembre 2026.`}
          />
          <p>
            Le tableau ne montre que l'effet du salaire sur la retraite. Pour décider, il faut y ajouter les cotisations, l'impôt et ce dont vous avez besoin pour vivre. Ne descendez pas sous le seuil des quatre trimestres sans avoir une bonne raison de le faire. Pour comparer ces montants aux pensions réellement versées, voir <LienInd slug="pension-moyenne-taux-remplacement-independants" />.
          </p>

          <h2 id="fiscalite">Quelles différences fiscales entre salaire et dividendes ?</h2>
          <Reponse>
            Le salaire est déductible du résultat de la société s'il correspond à un travail effectif et n'est pas excessif ; le dividende ne l'est pas. Par défaut, le dividende subit le prélèvement forfaitaire unique de 31,4 % depuis 2026, avec option possible pour le barème progressif et un abattement de 40 %. Le salaire supporte les cotisations sociales.
          </Reponse>
          <p>
            Sur un dividende de {euros(C.exempleDividende)} (hypothèse), le prélèvement forfaitaire unique de {pct(C.pfuTotalPct)} représente {euros(pfu)}, dont {euros(pfuIr)} d'impôt sur le revenu ({pct(FISCALITE.pfuIR)}) et {euros(pfuPs)} de prélèvements sociaux ({pct(C.pfuPsPct)}) (Service-public, fiches F33816 et F36215). L'option pour le barème progressif se coche sur la déclaration de revenus (case 2OP) et s'applique à l'ensemble des revenus de capitaux mobiliers et plus-values mobilières de l'année. Le bénéfice distribué a déjà supporté l'impôt sur les sociétés : taux normal de {pct(C.isTauxNormalPct)}, ou {pct(C.isTauxReduitPct)} jusqu'à {euros(C.isPlafondReduit)} de bénéfice pour les sociétés qui remplissent les conditions du taux réduit, notamment de chiffre d'affaires et de détention du capital (Service-public, fiche F23575, vérifiée le 17 février 2026). Pour comparer vraiment, additionnez donc l'impôt sur les sociétés et le prélèvement sur les dividendes, puis mettez-les en face des cotisations et de l'impôt sur un salaire.
          </p>

          <h2 id="protection">Quels effets sur la protection sociale et l'épargne retraite ?</h2>
          <Reponse>
            Vos cotisations financent aussi vos autres droits : pour un TNS, la fiche F38152 cite maladie, vieillesse, invalidité-décès et allocations familiales. Côté épargne, le plafond de déduction d'un PER se calcule sur les revenus d'activité : un dividende ne l'augmente pas, alors qu'un salaire le fait.
          </Reponse>
          <p>
            Le plafond de déduction d'un PER individuel vaut 10 % des revenus d'activité de l'année précédente (retenus dans la limite de {PER_PLAFOND.multiplePassMaximum} PASS), avec un plancher de {pct(PER_PLAFOND.tauxPlancherPass)} du PASS ; voir le guide <Link to="/guide/plafond-per-versement-avant-31-decembre-2026">plafond PER</Link> et, pour les TNS, <LienInd slug="deduction-fiscale-retraite-independants" />. Avec un petit salaire, vous pourrez donc déduire peu, sauf plancher. L'argent versé sur un PER est bloqué jusqu'à la retraite sauf cas de déblocage anticipé, imposé à la sortie, et il peut perdre de la valeur selon les supports. Si des trimestres vous manquent déjà, voir <Link to="/guide/combien-coute-rachat-trimestres-retraite">combien coûte le rachat de trimestres</Link>.
          </p>

          <h2 id="statut">SASU ou EURL : quel statut génère le plus de droits à la retraite ?</h2>
          <Reponse>
            Cela dépend surtout de ce que vous cotisez. Le président de SASU relève du régime général et de l'Agirc-Arrco ; le gérant majoritaire d'EURL relève du régime des indépendants. Pour les comparer, regardez les droits obtenus pour un même coût total, cotisations comprises, et non pour un même salaire net.
          </Reponse>
          <p>
            Le <LienInd slug="comparatif-statuts-retraite-independants">comparatif des statuts</LienInd> met côte à côte les droits d'un TNS, d'un assimilé salarié et d'un micro-entrepreneur. Et si vous comptez sur la vente de votre société pour financer votre retraite, lisez d'abord <LienInd slug="cession-entreprise-fonds-de-commerce-retraite" />.
          </p>

          <ARetenir
            points={[
              "Un salaire ouvre des droits (trimestres, points) pour un assimilé salarié ; un dividende n'en ouvre pas. Pour un TNS, seule la fraction au-delà de 10 % du capital entre dans l'assiette.",
              "En 2026, 1 803 € valident un trimestre : valider les trimestres ne garantit pas une pension suffisante.",
              "Salaire et dividendes n'ont pas le même traitement fiscal et social : le salaire est déductible, le dividende non ; le dividende supporte par défaut 31,4 % de prélèvement forfaitaire unique.",
              "Faites chiffrer votre répartition par votre expert-comptable, retraite comprise, et épargnez à côté si vous vous payez surtout en dividendes.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public — fiche F38152, protection sociale du dirigeant de société (vérifiée le 1er décembre 2026)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F38152" },
              { label: "Service-public — fiche F33816, régime fiscal des rémunérations des dirigeants", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F33816" },
              { label: "Service-public — fiche F36215, SASU", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F36215" },
              { label: "Service-public — fiche F23575, impôt sur les sociétés", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F23575" },
              { label: "justice.fr — SASU : cotisations sociales (mise à jour le 21 février 2026)", url: "https://www.justice.fr/fiche/cotisations-sociales-societe-actions-simplifiee-unipersonnelle-sasu-faut-savoir" },
              { label: "Info Retraite — validation des trimestres en 2026", url: "https://www.info-retraite.fr/portail-info/fiches/age-de-depart" },
              { label: "Agirc-Arrco — fiche « Le mandataire social » (janvier 2019)", url: "https://www.agirc-arrco.fr/storage/2024/06/FAQ_AA_Mandataire_social.pdf" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={[
              "dirigeant-assimile-salarie-retraite",
              "gerant-majoritaire-retraite-tns",
              "deduction-fiscale-retraite-independants",
              "pension-moyenne-taux-remplacement-independants",
              "comparatif-statuts-retraite-independants",
              "cession-entreprise-fonds-de-commerce-retraite",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer les droits retraite de votre rémunération de dirigeant." />
    </>
  );
}
