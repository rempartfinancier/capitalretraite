import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { SAL_S18 as C } from "../../components/hypotheses-sal.js";
import meta from "./GuidePensionTauxRemplacementSalaries.meta.js";

const nf = (n, d = 0) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const eur = (n) => `${nf(n)} €`;

export default function GuidePensionTauxRemplacementSalaries() {
  const ecartFH = Math.round(((C.pensionRegimeGeneralHommes - C.pensionRegimeGeneralFemmes) / C.pensionRegimeGeneralHommes) * 100);

  const r1 = `Fin ${C.anneeDonnees}, la DREES chiffre la pension brute moyenne de droit direct à ${eur(C.pensionTousRetraites)} par mois pour l'ensemble des retraités et à ${eur(C.pensionRegimeGeneral)} pour ceux relevant du régime général à titre principal. Ce sont des montants bruts, avant prélèvements, issus de carrières très variées.`;
  const r2 = `Le taux de remplacement rapporte la pension au revenu d'activité. Le COR le calcule en net : première pension nette rapportée au dernier salaire net d'activité. D'autres sources le calculent en brut, ou sur le revenu moyen de carrière. Un chiffre sans sa définition, son année et son profil de carrière ne se compare pas.`;
  const r3 = `Dans les cas types du COR (rapport de juin 2026, génération ${C.corGeneration}, départ à l'âge d'ouverture des droits), le taux de remplacement net est de ${nf(C.corNonCadre, 1)} % pour un non-cadre du privé et de ${nf(C.corCadre, 1)} % pour un cadre. Ce sont des cas types de carrière complète, pas des moyennes observées.`;
  const r4 = `La pension de base et une partie de la complémentaire s'appuient sur la part du salaire située sous le plafond de la sécurité sociale. Un cadre dont le salaire dépasse ce plafond voit donc la part supérieure ouvrir moins de droits, ce qui abaisse son taux rapporté au dernier salaire, sans que sa pension soit plus faible en euros.`;
  const r5 = `Selon la DREES, la pension brute moyenne du régime général est de ${eur(C.pensionRegimeGeneralFemmes)} par mois pour les femmes et de ${eur(C.pensionRegimeGeneralHommes)} pour les hommes (fin ${C.anneeDonnees}), soit un écart d'environ ${ecartFH} %. Il tient notamment à des carrières plus courtes, au temps partiel et à des salaires plus faibles.`;
  const r6 = `Les moyennes mélangent des carrières complètes et incomplètes, des générations, des régimes et des durées de retraite différents ; elles ne disent rien d'un parcours individuel. Elles servent de repère statistique, pas d'objectif. Seules les estimations officielles fondées sur la carrière réelle donnent une indication personnelle.`;

  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="Ce que disent les statistiques officielles de la pension d'un salarié du privé, comment lire un taux de remplacement et pourquoi une moyenne ne vaut pas estimation."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            fin {C.anneeDonnees}, la pension brute moyenne de droit direct est de {eur(C.pensionTousRetraites)} par mois tous régimes et de {eur(C.pensionRegimeGeneral)} au régime général (DREES, éd. 2026). Dans les cas types du COR (juin 2026), le taux de remplacement net atteint {nf(C.corNonCadre, 1)} % pour un non-cadre et {nf(C.corCadre, 1)} % pour un cadre de la génération {C.corGeneration}. Ces repères ne remplacent pas une estimation personnelle.
          </EnBref>
          <Sommaire
            items={[
              ["moyenne", "Quelle est la pension moyenne d'un salarié du privé ?"],
              ["taux", "Qu'est-ce que le taux de remplacement ?"],
              ["cadre", "Quel taux de remplacement pour un non-cadre et un cadre ?"],
              ["ecart-cadre", "Pourquoi le taux d'un cadre est-il plus faible ?"],
              ["femmes", "Quel écart entre les pensions des femmes et des hommes ?"],
              ["limites", "Quelles sont les limites des moyennes ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Taux de remplacement">
            rapport entre le montant de la pension de retraite et celui du revenu d'activité, qui se calcule en brut ou en net, au départ ou en cours de retraite, selon la source.
          </Definition>

          <h2 id="moyenne">Quelle est la pension moyenne d'un salarié du privé ?</h2>
          <Reponse>{r1}</Reponse>
          <Tableau
            colonnes={["Population (DREES, fin " + C.anneeDonnees + ")", "Pension brute moyenne de droit direct, par mois"]}
            lignes={[
              ["Ensemble des retraités, tous régimes", eur(C.pensionTousRetraites)],
              ["Régime général à titre principal", eur(C.pensionRegimeGeneral)],
              ["Régime général, carrière complète", eur(C.pensionRegimeGeneralCarriereComplete)],
              ["Ensemble des retraités, carrière complète", eur(C.pensionTousCarriereComplete)],
            ]}
            legende={`DREES, Les retraités et les retraites, éd. 2026 : pension brute de droit direct (hors réversion), arrondie, fin ${C.anneeDonnees}.`}
          />
          <p>
            La pension de droit direct est celle que le retraité a acquise par ses propres cotisations. Elle est brute : le montant versé est inférieur après CSG, CRDS et cotisation d'assurance maladie, avant l'impôt sur le revenu. Pour comprendre comment ces montants se construisent, voir <LienSal slug="regime-general-agirc-arrco-salaries" />.
          </p>

          <h2 id="taux">Qu'est-ce que le taux de remplacement et comment le lire ?</h2>
          <Reponse>{r2}</Reponse>
          <p>
            Trois précautions s'imposent. D'abord, le taux dépend du profil retenu (carrière complète ou non, salaire constant ou progressif). Ensuite, un taux en net n'est pas comparable à un taux en brut. Enfin, le taux au départ ne dit pas tout du niveau de vie : la fiscalité, la composition du foyer et le patrimoine jouent aussi. Pour la méthode de calcul pas à pas, consultez <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">estimer sa pension et son taux de remplacement</Link>.
          </p>

          <h2 id="cadre">Quel taux de remplacement pour un non-cadre et un cadre ?</h2>
          <Reponse>{r3}</Reponse>
          <Tableau
            colonnes={["Cas type COR (génération " + C.corGeneration + ")", "Taux de remplacement net"]}
            lignes={[
              ["Non-cadre du privé, départ à " + C.corAgeLegal, nf(C.corNonCadre, 1) + " %"],
              ["Cadre du privé, départ à " + C.corAgeLegal, nf(C.corCadre, 1) + " %"],
            ]}
            legende="COR, rapport annuel de juin 2026, tableau 3.3, scénario de référence. Cas types de carrière complète : ce ne sont ni des moyennes observées ni des projections personnelles."
          />
          <p>
            Les pensions moyennes distinguées par catégorie (cadre ou non-cadre) ne sont pas reprises ici, faute de fiche officielle confirmée à ce jour. Pour le détail de chaque situation, voir <LienSal slug="non-cadres-retraite-salaries-prive" /> et <LienSal slug="cadres-retraite-agirc-arrco-epargne" />. Les hypothèses du scénario de référence du COR peuvent être révisées d'un rapport à l'autre.
          </p>

          <h2 id="ecart-cadre">Pourquoi le taux de remplacement d'un cadre est-il plus faible ?</h2>
          <Reponse>{r4}</Reponse>
          <p>
            La retraite complémentaire Agirc-Arrco reprend une partie de cet écart, car elle est calculée aussi sur la tranche de salaire supérieure au plafond. Mais le taux global d'un cadre reste en général inférieur à celui d'un non-cadre dans les cas types du COR. Au-delà du plafond, l'écart entre le dernier salaire et la pension est précisément ce que l'épargne retraite, l'épargne salariale ou le patrimoine peuvent compléter, avec leurs contraintes propres : voir <LienSal slug="comparatif-per-assurance-vie-immobilier-salaries" />.
          </p>

          <h2 id="femmes">Quel écart entre les pensions des femmes et des hommes ?</h2>
          <Reponse>{r5}</Reponse>
          <p>
            Cet écart porte sur la pension de droit direct. Il peut se réduire lorsqu'on ajoute la pension de réversion, plus souvent perçue par les femmes, et lorsque l'on se limite aux carrières complètes. Les majorations pour enfants, les trimestres liés à la maternité ou à l'éducation des enfants et le temps partiel influent aussi sur le résultat individuel.
          </p>

          <h2 id="limites">Quelles sont les limites des pensions moyennes ?</h2>
          <Reponse>{r6}</Reponse>
          <ul>
            <li>
              <strong>Effet de génération :</strong> les retraités actuels n'ont pas connu les mêmes règles ni les mêmes carrières que les actifs de 40 ou 50 ans.
            </li>
            <li>
              <strong>Effet de carrière :</strong> une carrière incomplète, hachée ou à temps partiel réduit la pension, quel que soit le niveau de salaire.
            </li>
            <li>
              <strong>Effet de périmètre :</strong> brut ou net, droit direct ou avec réversion, un régime ou tous les régimes : les chiffres ne sont comparables qu'à périmètre égal.
            </li>
            <li>
              <strong>Effet de dispersion :</strong> une moyenne masque l'écart entre les petites et les grandes pensions.
            </li>
          </ul>
          <p>
            Pour passer de ces repères à votre situation, utilisez le relevé de carrière et l'estimation indicative globale sur <a href="https://www.info-retraite.fr" target="_blank" rel="noopener noreferrer">info-retraite.fr</a>, le <LienSal slug="simulateur-retraite-salarie" /> ou le <Link to="/simulateur-retraite">simulateur de retraite</Link>. Un échange peut aussi être l'occasion de situer l'écart éventuel avec l'<LienSal slug="offre-bilan-retraite-salaries" />.
          </p>

          <ARetenir
            points={[
              `Fin ${C.anneeDonnees}, la pension brute moyenne de droit direct est de ${eur(C.pensionTousRetraites)} par mois tous régimes et de ${eur(C.pensionRegimeGeneral)} au régime général (DREES).`,
              "Un taux de remplacement ne se lit qu'avec sa définition (brut ou net), son année et son profil de carrière.",
              "Les taux du COR sont des cas types de carrière complète : ils illustrent des règles, ils ne prédisent pas une pension.",
              "Une moyenne ne dit rien d'un parcours individuel : seul le relevé de carrière donne une estimation personnelle.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "DREES, Les retraités et les retraites (éd. 2026)", url: "https://drees.solidarites-sante.gouv.fr/publications-communique-de-presse/panoramas-de-la-drees/les-retraites-et-les-retraites" },
              { label: "Conseil d'orientation des retraites (COR), rapports annuels", url: "https://www.cor-retraites.fr" },
              { label: "Insee, publications sur les revenus et les pensions de retraite", url: "https://www.insee.fr" },
              { label: "info-retraite.fr : relevé de carrière et estimation indicative globale", url: "https://www.info-retraite.fr" },
              { label: "Service-public.gouv.fr : retraite du salarié du privé", url: "https://www.service-public.gouv.fr" },
            ]}
            consultees="décembre 2026"
          />
          <LiensSal
            slugs={[
              "regime-general-agirc-arrco-salaries",
              "cadres-retraite-agirc-arrco-epargne",
              "non-cadres-retraite-salaries-prive",
              "comparatif-per-assurance-vie-immobilier-salaries",
              "offre-bilan-retraite-salaries",
              "simulateur-retraite-salarie",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension de retraite"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de salarié." />
    </>
  );
}
