import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S11 } from "../../components/hypotheses-pl.js";
import { IND_S01, IND_S07, IND_S10, IND_S11, IND_S12, IND_S16 as C } from "../../components/hypotheses-ind.js";
import meta from "./GuideCalendrierPreparation.meta.js";

const fr = (n, d = 0) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

export default function GuideCalendrierPreparation() {
  return (
    <>
      <EnTeteInd
        h1={meta.h1 || meta.title}
        sub="Relevé de carrière, estimation, rachat, épargne, cession, cumul, demande : dans quel ordre s'y prendre, et le guide à lire à chaque étape."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Vérifiez votre carrière dès 45 ans, estimez votre pension et comparez-la à vos revenus. Entre 55 et 60 ans, décidez d'un éventuel rachat de trimestres, renforcez votre épargne et préparez la vente de l'entreprise. Déposez enfin votre demande {C.delaiDemandeMois} mois avant le départ. Sources : Assurance retraite et info-retraite.fr, décembre 2026.
          </EnBref>
          <Sommaire
            items={[
              ["quand", "Quand commencer à préparer sa retraite d'indépendant ?"],
              ["45", "Que vérifier à 45 ans ?"],
              ["50", "Combien vous manquera-t-il ? Le calcul à 50 ans"],
              ["55", "De 55 à 60 ans : rachat, épargne et cession, dans quel ordre ?"],
              ["60", "De 60 à 64 ans : comment demander sa retraite ?"],
              ["65", "À 65 ans et après : taux plein, décote et cumul ?"],
              ["tableau", "Le calendrier en un tableau"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Calendrier de préparation">
            Liste d'étapes à suivre selon son âge pour arriver à la retraite en connaissant ses droits. Les âges sont des repères ; seuls les âges et délais publiés par les caisses sont des règles.
          </Definition>

          <h2 id="quand">Quand commencer à préparer sa retraite d'indépendant ?</h2>
          <Reponse>
            Le plus tôt possible pour vérifier, et vers 45 ans pour décider. Le relevé de situation individuelle est envoyé tous les {C.periodiciteReleveAns} ans à partir de {C.ageDebutReleve} ans, et le compte retraite permet d'estimer sa future pension dès {C.ageEstimationEnLigne} ans (info-retraite.fr). À 45 ans, il reste assez d'années pour agir.
          </Reponse>
          <p>
            Un indépendant a plus de raisons qu'un salarié de s'y prendre tôt. Ses revenus varient d'une année sur l'autre, donc ses trimestres et sa pension aussi. Le régime de base est calculé sur les {IND_S07.meilleuresAnnees} meilleures années, et la retraite complémentaire fonctionne par points : voir <LienInd slug="regime-ssi-base-complementaire-independants" />. Enfin, un artisan, un commerçant, un micro-entrepreneur, un gérant majoritaire ou un président de SASU n'ont pas les mêmes droits : adaptez ce calendrier à votre statut.
          </p>

          <h2 id="45">Que vérifier à 45 ans ?</h2>
          <Reponse>
            Votre carrière. Téléchargez votre relevé, repérez les années incomplètes ou manquantes, puis demandez la correction des erreurs et des oublis dans votre espace personnel de l'Assurance retraite. Faites ensuite une estimation en ligne sur votre compte retraite : elle vous donnera une première idée de votre pension.
          </Reponse>
          <p>
            Le relevé indique, année par année, les trimestres validés et les revenus retenus. Le service militaire et les périodes à l'étranger n'y figurent pas toujours : ils s'ajoutent lors de la demande de retraite (Assurance retraite). Pour apprendre à le lire et à le corriger, voir le guide <Link to="/guide/verifier-releve-de-carriere-retraite">Vérifier son relevé de carrière</Link> ; pour une carrière à reconstituer, voir <Link to="/guide/reconstitution-de-carriere-demande-justificatifs">Reconstitution de carrière</Link>.
          </p>
          <p>
            Pour un micro-entrepreneur, la validation des trimestres suit le chiffre d'affaires déclaré : voir <LienInd slug="micro-entrepreneurs-retraite" />. Un conjoint collaborateur a ses propres règles : voir <LienInd slug="conjoint-collaborateur-retraite" />.
          </p>

          <h2 id="50">Combien vous manquera-t-il ? Le calcul à 50 ans</h2>
          <Reponse>
            Comparez votre pension estimée à vos revenus actuels : c'est le taux de remplacement. Partez de votre propre carrière, car les moyennes de la DREES et de l'Insee ne vous diront pas ce que vous toucherez. Plus l'écart est grand, plus il faut épargner tôt, en sachant que le résultat dépend des frais et des marchés.
          </Reponse>
          <p>
            Ce taux varie fortement selon la carrière, le statut et le revenu : les chiffres de la DREES, de l'Insee et du COR sont réunis dans <LienInd slug="pension-moyenne-taux-remplacement-independants" />. Le <Link to="/simulateur-retraite">simulateur de retraite</Link> vous donne une première estimation, et le guide <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">Estimer sa pension</Link> explique la méthode. Voir aussi <Link to="/guide/preparer-sa-retraite-a-50-ans">Préparer sa retraite à 50 ans</Link>.
          </p>

          <h2 id="55">De 55 à 60 ans : rachat, épargne et cession, dans quel ordre ?</h2>
          <Reponse>
            Commencez par le rachat de trimestres : la caisse vous en donne le prix exact, et il augmente avec l'âge. Décidez ensuite de votre épargne (PER, assurance-vie, immobilier). La vente de l'entreprise se prépare en parallèle, plusieurs années à l'avance, car les conditions fiscales sont strictes.
          </Reponse>
          <Tableau
            legende="Trois décisions à prendre entre 55 et 60 ans"
            colonnes={["Décision", "Ce qu'elle peut apporter", "Ce qu'il faut savoir", "Guide détaillé"]}
            lignes={[
              [
                "Rachat de trimestres",
                `Des trimestres cotisés si des trimestres manquent pour le taux plein ou la durée ; demande sur les ${IND_S10.anneesRachetables} dernières années régularisées`,
                "Coût croissant avec l'âge à la demande ; aucun capital récupérable ; inutile si le taux plein est déjà acquis",
                <LienInd key="r" slug="rachat-trimestres-independants" />,
              ],
              [
                "Épargne retraite (PER, assurance-vie, SCPI, LMNP)",
                "Un capital ou un revenu complémentaire, variable selon les versements, les frais et les marchés",
                `Perte en capital possible, blocage jusqu'à la retraite pour le PER, fiscalité de sortie ; le Madelin est fermé aux nouvelles souscriptions depuis le ${PL_S11.dateFermetureMadelin}`,
                <LienInd key="p" slug="per-madelin-tns-independants" />,
              ],
              [
                "Cession de l'entreprise ou du fonds",
                "Un capital de cession, éventuellement exonéré de plus-value si les conditions fiscales sont réunies",
                `Conditions strictes (ex. ${IND_S11.dureeActiviteAns} ans d'activité, départ à la retraite dans les ${IND_S11.delaiRetraiteAns} ans de la cession), prix incertain, délai de vente`,
                <LienInd key="c" slug="cession-entreprise-fonds-de-commerce-retraite" />,
              ],
            ]}
          />
          <p>
            Si vous épargnez tard, vous aurez peu de temps pour vous remettre d'une baisse des marchés : réduisez le risque sur l'argent dont vous aurez besoin dès votre départ. Pour choisir entre les deux principaux placements, voir <Link to="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge et la tranche d'imposition</Link>. Pour la vente, retenez surtout le délai : pour être exonéré, il faut cesser ses fonctions et faire valoir ses droits à la retraite dans une fenêtre de {IND_S11.delaiRetraiteAns} ans autour de la vente (impots.gouv.fr).
          </p>

          <h2 id="60">De 60 à 64 ans : comment demander sa retraite ?</h2>
          <Reponse>
            La retraite n'est pas versée automatiquement : il faut la demander {C.delaiDemandeMois} mois avant la date de départ souhaitée, en ligne, pour tous les régimes de base et complémentaires. Elle prend effet au plus tôt le premier jour du mois qui suit la réception de la demande. Âge légal et durée requise dépendent de la génération.
          </Reponse>
          <p>
            Ce délai de {C.delaiDemandeMois} mois est celui de l'Assurance retraite. Si vous avez cotisé à d'autres régimes, vérifiez le leur.
          </p>
          <Tableau
            legende="Âge légal de départ selon la génération, pensions prenant effet à partir du 1er septembre 2026 (Cnav, circulaire 2026-07)"
            colonnes={["Génération", "Âge légal", "Durée d'assurance requise (trimestres)"]}
            lignes={IND_S01.ages.map(([g, a, t]) => [g, a, String(t)])}
          />
          <p>
            Vérifiez une dernière fois votre relevé, choisissez votre date de départ en regardant quand vous aurez le taux plein, puis déposez la demande. Les pièces à fournir et le calendrier sont dans <Link to="/guide/demande-de-retraite-demarches-calendrier">Demander sa retraite : démarches et calendrier</Link>. Si vous avez commencé à travailler jeune, vous pouvez peut-être partir plus tôt : voir <Link to="/guide/retraite-anticipee-carriere-longue-conditions">Retraite anticipée pour carrière longue</Link>.
          </p>

          <h2 id="65">À 65 ans et après : taux plein, décote et cumul ?</h2>
          <Reponse>
            Le taux plein est acquis automatiquement à {IND_S07.ageTauxPleinAuto} ans. Avant, il faut la durée requise ({IND_S07.dureeRequise} trimestres pour les générations nées à partir de 1966), sinon une décote de {fr(IND_S07.decotePctParTrimestre, 2)} % par trimestre manquant s'applique, dans la limite de {IND_S07.decoteMaxTrimestres} trimestres. Un cumul avec une activité reste possible, sous conditions.
          </Reponse>
          <p>
            Pour les retraites prenant effet à compter du {IND_S12.dateReforme}, entre l'âge légal et {IND_S12.age67} ans, la pension est réduite de {IND_S12.reductionPct} % du dépassement d'un seuil annuel de {euros(IND_S12.seuil2027)} de revenus d'activité et de remplacement (Assurance retraite et Service-public, décembre 2026, sous réserve des textes réglementaires d'application). Si vous voulez continuer à travailler, tenez-en compte pour choisir votre date : voir <LienInd slug="cumul-emploi-retraite-independant" />. Les réformes en cours et leurs dates sont suivies dans <LienInd slug="actualites-reformes-retraite-independants" />.
          </p>
          <p>
            Décidez aussi, avant de partir, dans quel ordre vous puiserez dans votre épargne, et vérifiez ce que toucherait votre conjoint si vous disparaissiez : voir <LienInd slug="protection-conjoint-independant" />.
          </p>

          <h2 id="tableau">Le calendrier en un tableau</h2>
          <Reponse>
            En résumé : vérifier la carrière dès 45 ans, estimer et chiffrer l'écart vers 50 ans, traiter rachat, épargne et cession entre 55 et 60 ans, demander la retraite {C.delaiDemandeMois} mois avant le départ, puis ajuster entre l'âge légal et {IND_S07.ageTauxPleinAuto} ans selon vos trimestres et une éventuelle activité.
          </Reponse>
          <Tableau
            legende="Calendrier de préparation de la retraite d'un indépendant (les âges sont des repères)"
            colonnes={["Âge repère", "Étape", "Guide détaillé"]}
            lignes={[
              [`${C.ageDebutReleve} à 45 ans`, "Relevé de situation individuelle, première lecture de carrière", <LienInd key="a" slug="regime-ssi-base-complementaire-independants" />],
              ["45 ans", "Estimation en ligne, correction des périodes manquantes", <LienInd key="b" slug="pension-moyenne-taux-remplacement-independants" />],
              ["50 ans", "Taux de remplacement, écart à combler", <LienInd key="c" slug="pension-moyenne-taux-remplacement-independants" />],
              ["55 ans", "Rachat de trimestres si nécessaire", <LienInd key="d" slug="rachat-trimestres-independants" />],
              ["55 à 60 ans", "Épargne retraite, déduction, plan de cession", <LienInd key="e" slug="per-madelin-tns-independants" />],
              ["60 à 64 ans", `Demande de retraite ${C.delaiDemandeMois} mois avant le départ`, <Link key="f" to="/guide/demande-de-retraite-demarches-calendrier">Démarches et calendrier</Link>],
              [`64 à ${IND_S07.ageTauxPleinAuto} ans`, "Trimestres, décote, surcote, cumul emploi-retraite", <LienInd key="g" slug="cumul-emploi-retraite-independant" />],
            ]}
          />
          <p>
            Vous avez dépassé 45 ans ? Reprenez au début : même à 58 ans, le relevé de carrière passe avant le reste. Pour en parler avec un conseiller, prenez rendez-vous pour un <Link to="/bilan-retraite">bilan retraite</Link> ; son contenu pour les indépendants est décrit ici : <LienInd slug="offre-bilan-retraite-independants" />.
          </p>

          <ARetenir
            points={[
              `Le relevé de situation individuelle est envoyé tous les ${C.periodiciteReleveAns} ans à partir de ${C.ageDebutReleve} ans ; l'estimation en ligne est accessible dès ${C.ageEstimationEnLigne} ans.`,
              "Commencez par vérifier votre relevé de carrière : le rachat, l'épargne et la date de départ en dépendent.",
              `La demande de retraite se dépose ${C.delaiDemandeMois} mois avant la date de départ souhaitée ; elle n'est pas automatique.`,
              `Le taux plein est automatique à ${IND_S07.ageTauxPleinAuto} ans ; avant, la durée requise ou une décote s'applique selon la génération.`,
              "Entre 55 et 60 ans, décidez d'abord du rachat de trimestres, puis de l'épargne, et préparez la vente en parallèle.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Info-retraite.fr — compte retraite, relevé et estimation", url: "https://www.info-retraite.fr/" },
              { label: "Assurance retraite — Demander ma retraite", url: "https://www.lassuranceretraite.fr/portail-info/home/actif/age-depart/demande-retraite.html" },
              { label: "Assurance retraite — Les démarches pour la retraite", url: "https://www.lassuranceretraite.fr/portail-info/home/actif/age-depart/demarches-retraite.html" },
              { label: "Service-public — Âge légal de départ à la retraite (fiche F14043)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14043" },
              { label: "Service-public — Retraite des artisans et commerçants (fiche F33841)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F33841" },
              { label: "Cnav — circulaire 2026-07 (âge légal et durée requise ; recherche à effectuer sur le site de la législation)", url: "https://www.legislation.lassuranceretraite.fr/" },
              { label: "impots.gouv.fr — fiches sur la cession d'entreprise individuelle pour départ à la retraite (recherche sur le site)", url: "https://www.impots.gouv.fr/" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={[
              "regime-ssi-base-complementaire-independants",
              "pension-moyenne-taux-remplacement-independants",
              "rachat-trimestres-independants",
              "per-madelin-tns-independants",
              "cession-entreprise-fonds-de-commerce-retraite",
              "offre-bilan-retraite-independants",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/preparer-sa-retraite-a-50-ans", "Préparer sa retraite à 50 ans"],
              ["/guide/demande-de-retraite-demarches-calendrier", "Demander sa retraite : démarches et calendrier"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite d'indépendant." />
    </>
  );
}
