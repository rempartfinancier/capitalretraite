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
        sub="Relevé de carrière, estimation, rachat, épargne, cession, cumul, demande : dans quel ordre s'y prendre, et vers quel guide se tourner à chaque étape. Un repère de méthode, pas un conseil personnalisé."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Préparer sa retraite d'indépendant tient en quelques étapes : vérifier sa carrière dès 45 ans, estimer sa pension, mesurer l'écart avec ses revenus actuels, décider d'un éventuel rachat de trimestres ou d'une épargne, anticiper une cession puis déposer la demande {C.delaiDemandeMois} mois avant le départ. L'ordre et l'ampleur dépendent du statut, de la carrière et de la génération. Sources : Assurance retraite et info-retraite.fr, décembre 2026.
          </EnBref>
          <Sommaire
            items={[
              ["quand", "Quand commencer à préparer sa retraite d'indépendant ?"],
              ["45", "À 45 ans : que vérifier en premier ?"],
              ["50", "À 50 ans : comment chiffrer l'écart avec ses revenus ?"],
              ["55", "De 55 à 60 ans : rachat, épargne et cession, dans quel ordre ?"],
              ["60", "De 60 à 64 ans : comment demander sa retraite ?"],
              ["65", "À 65 ans et après : taux plein, décote et cumul ?"],
              ["tableau", "Le calendrier en un tableau"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Calendrier de préparation">
            Suite d'étapes datées par l'âge (vérifier, estimer, combler, épargner, céder, demander) qui permet à un indépendant d'arriver à la retraite en connaissant ses droits et en ayant laissé le temps à chaque décision. Ce n'est pas un calendrier légal : seuls les âges et délais publiés par les caisses sont des règles.
          </Definition>

          <h2 id="quand">Quand commencer à préparer sa retraite d'indépendant ?</h2>
          <Reponse>
            Le plus tôt possible pour vérifier, et vers 45 ans pour décider. Le relevé de situation individuelle est envoyé tous les {C.periodiciteReleveAns} ans à partir de {C.ageDebutReleve} ans, et le compte retraite permet d'estimer sa future pension dès {C.ageEstimationEnLigne} ans (info-retraite.fr, âges à confirmer). À 45 ans, il reste assez d'années pour agir.
          </Reponse>
          <p>
            Pour un indépendant, plusieurs raisons plaident pour un calendrier explicite. Les revenus varient d'une année sur l'autre, ce qui rend le nombre de trimestres et la pension moins prévisibles. Le régime de base est calculé sur les {IND_S07.meilleuresAnnees} meilleures années, et la retraite complémentaire fonctionne par points : voir <LienInd slug="regime-ssi-base-complementaire-independants" />. Enfin, un artisan, un commerçant, un micro-entrepreneur, un gérant majoritaire ou un président de SASU n'ont pas les mêmes droits : le calendrier ci-dessous est un cadre commun, à adapter à son statut.
          </p>

          <h2 id="45">À 45 ans : que vérifier en premier ?</h2>
          <Reponse>
            La carrière, avant toute décision. Il s'agit de télécharger son relevé de carrière, de repérer les années incomplètes ou manquantes, puis de demander la mise à jour d'une période oubliée ou erronée dans l'espace personnel de l'Assurance retraite. Une estimation en ligne sur le compte retraite donne ensuite un premier ordre de grandeur de la pension.
          </Reponse>
          <p>
            Le relevé de carrière est le point de départ de toutes les étapes suivantes : il indique, année par année, les trimestres validés et les revenus retenus. Certaines périodes (service militaire, périodes à l'étranger) ne figurent pas toujours sur le relevé et s'ajoutent lors de la demande de retraite (Assurance retraite). La méthode de lecture et de correction est détaillée dans le guide <Link to="/guide/verifier-releve-de-carriere-retraite">Vérifier son relevé de carrière</Link> ; pour une carrière à reconstituer, voir <Link to="/guide/reconstitution-de-carriere-demande-justificatifs">Reconstitution de carrière</Link>.
          </p>
          <p>
            Pour un micro-entrepreneur, la validation des trimestres suit le chiffre d'affaires déclaré : voir <LienInd slug="micro-entrepreneurs-retraite" />. Un conjoint collaborateur dispose d'un parcours distinct : voir <LienInd slug="conjoint-collaborateur-retraite" />.
          </p>

          <h2 id="50">À 50 ans : comment chiffrer l'écart avec ses revenus ?</h2>
          <Reponse>
            On compare la pension estimée aux revenus actuels pour mesurer un taux de remplacement. Les montants moyens publiés par la DREES et l'Insee servent de repères, mais ne remplacent pas l'estimation de sa propre carrière. Plus l'écart est grand, plus un complément se prépare tôt, sans garantie de résultat : il dépend des versements, des frais et des marchés.
          </Reponse>
          <p>
            Le taux de remplacement rapporte la pension au dernier revenu : il varie fortement selon la carrière, le statut et le niveau de revenu. Les chiffres de la DREES, de l'Insee et du COR, avec leurs limites, sont réunis dans <LienInd slug="pension-moyenne-taux-remplacement-independants" />. Le <Link to="/simulateur-retraite">simulateur de retraite</Link> donne un ordre de grandeur à partir d'hypothèses affichées, et le guide <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">Estimer sa pension</Link> explique la méthode. Pour un tour d'horizon de cette décennie, voir aussi <Link to="/guide/preparer-sa-retraite-a-50-ans">Préparer sa retraite à 50 ans</Link>.
          </p>

          <h2 id="55">De 55 à 60 ans : rachat, épargne et cession, dans quel ordre ?</h2>
          <Reponse>
            Selon la situation, on traite d'abord ce qui est déterminé par la caisse (rachat de trimestres), puis ce qui relève de l'épargne (PER, assurance-vie, immobilier), et enfin l'éventuelle cession de l'entreprise, qui demande plusieurs années d'avance. Chaque choix a ses frais, ses risques et sa fiscalité ; aucun n'est adapté à tous les indépendants.
          </Reponse>
          <Tableau
            legende="Trois leviers de la période 55-60 ans, avec leur contrepartie (sans classement ; hypothèses et règles dans les guides détaillés)"
            colonnes={["Levier", "Ce qu'il peut apporter", "Contreparties à connaître", "Guide détaillé"]}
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
            Le rachat se décide en premier parce qu'il se chiffre précisément auprès de la caisse et que son coût augmente avec l'âge. L'épargne se construit sur la durée : un versement tardif laisse peu de temps pour lisser les marchés, ce qui amène à regarder aussi l'horizon et le niveau de risque. Pour comparer les enveloppes, voir la page <Link to="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge et la tranche d'imposition</Link>. La cession, enfin, s'anticipe : les dispositifs d'exonération exigent de cesser ses fonctions et de faire valoir ses droits à la retraite dans une fenêtre de {IND_S11.delaiRetraiteAns} ans autour de la vente (impots.gouv.fr).
          </p>

          <h2 id="60">De 60 à 64 ans : comment demander sa retraite ?</h2>
          <Reponse>
            La retraite n'est pas versée automatiquement : il faut la demander {C.delaiDemandeMois} mois avant la date de départ souhaitée, en ligne, pour tous les régimes de base et complémentaires. Elle prend effet au plus tôt le premier jour du mois qui suit la réception de la demande. Âge légal et durée requise dépendent de la génération.
          </Reponse>
          <p>
            Le délai de {C.delaiDemandeMois} mois est celui qu'indique l'Assurance retraite pour sa propre page de demande ; il peut différer selon le régime ou la situation, et se confirme au moment de la démarche.
          </p>
          <Tableau
            legende="Âge légal de départ selon la génération, pensions prenant effet à partir du 1er septembre 2026 (Cnav, circulaire 2026-07)"
            colonnes={["Génération", "Âge légal", "Durée d'assurance requise (trimestres)"]}
            lignes={IND_S01.ages.map(([g, a, t]) => [g, a, String(t)])}
          />
          <p>
            Cette période sert à vérifier une dernière fois le relevé, à arrêter la date de départ en tenant compte du taux plein, puis à déposer la demande dans le délai. La procédure, les pièces et le calendrier d'une demande complète sont décrits dans <Link to="/guide/demande-de-retraite-demarches-calendrier">Demander sa retraite : démarches et calendrier</Link>. Si un départ anticipé est envisagé, le guide <Link to="/guide/retraite-anticipee-carriere-longue-conditions">Retraite anticipée pour carrière longue</Link> en fixe les conditions.
          </p>

          <h2 id="65">À 65 ans et après : taux plein, décote et cumul ?</h2>
          <Reponse>
            Le taux plein est acquis automatiquement à {IND_S07.ageTauxPleinAuto} ans. Avant, il faut la durée requise ({IND_S07.dureeRequise} trimestres pour les générations nées à partir de 1966), sinon une décote de {fr(IND_S07.decotePctParTrimestre, 2)} % par trimestre manquant s'applique, dans la limite de {IND_S07.decoteMaxTrimestres} trimestres. Un cumul avec une activité reste possible, sous conditions.
          </Reponse>
          <p>
            Pour les retraites prenant effet à compter du {IND_S12.dateReforme}, entre l'âge légal et {IND_S12.age67} ans, la pension est réduite de {IND_S12.reductionPct} % du dépassement d'un seuil annuel de {euros(IND_S12.seuil2027)} de revenus d'activité et de remplacement (Assurance retraite et Service-public, décembre 2026, sous réserve des textes réglementaires d'application). Le choix de continuer à travailler change donc le calendrier : voir <LienInd slug="cumul-emploi-retraite-independant" />. Les réformes en cours et leurs dates sont suivies dans <LienInd slug="actualites-reformes-retraite-independants" />.
          </p>
          <p>
            Le départ lui-même ne clôt pas la préparation : l'ordre de retrait de l'épargne, la fiscalité de sortie et la protection du conjoint se préparent avant la liquidation. Pour la protection du conjoint, voir <LienInd slug="protection-conjoint-independant" />.
          </p>

          <h2 id="tableau">Le calendrier en un tableau</h2>
          <Reponse>
            En résumé : vérifier la carrière dès 45 ans, estimer et chiffrer l'écart vers 50 ans, traiter rachat, épargne et cession entre 55 et 60 ans, demander la retraite {C.delaiDemandeMois} mois avant le départ, puis ajuster entre l'âge légal et {IND_S07.ageTauxPleinAuto} ans selon les trimestres et le cumul. Les âges sont des repères, pas des obligations.
          </Reponse>
          <Tableau
            legende="Calendrier indicatif de préparation de la retraite d'un indépendant (les âges des étapes sont des repères de méthode)"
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
            Ce calendrier est un cadre de méthode. Selon le statut (TNS, dirigeant assimilé salarié, micro-entrepreneur) et la carrière, certaines étapes sont inutiles et d'autres s'ajoutent. Un échange avec un conseiller permet de les situer ; le <Link to="/bilan-retraite">bilan retraite</Link> en est le cadre, décrit pour les indépendants dans <LienInd slug="offre-bilan-retraite-independants" />.
          </p>

          <ARetenir
            points={[
              `Le relevé de situation individuelle est envoyé tous les ${C.periodiciteReleveAns} ans à partir de ${C.ageDebutReleve} ans ; l'estimation en ligne est accessible dès ${C.ageEstimationEnLigne} ans.`,
              "Commencer par la carrière : un relevé vérifié conditionne le rachat, l'épargne et la date de départ.",
              `La demande de retraite se dépose ${C.delaiDemandeMois} mois avant la date de départ souhaitée ; elle n'est pas automatique.`,
              `Le taux plein est automatique à ${IND_S07.ageTauxPleinAuto} ans ; avant, la durée requise ou une décote s'applique selon la génération.`,
              "Rachat, épargne, cession et cumul ont chacun des contreparties : le bon ordre dépend de la situation, sans promesse de résultat.",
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
