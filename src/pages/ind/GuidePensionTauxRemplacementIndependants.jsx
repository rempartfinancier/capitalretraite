import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { IND_S18 as C } from "../../components/hypotheses-ind.js";
import meta from "./GuidePensionTauxRemplacementIndependants.meta.js";

const nb = (n) => Math.round(n).toLocaleString("fr-FR");
const dec1 = (n) => n.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

// Exemple illustratif : valeurs dérivées des paramètres officiels 2026 et de l'hypothèse de revenu affichée dans la page.
const annees = C.exempleTrimestres / 4;
const ram = Math.min(C.exempleRevenuAnnuel, C.plafondRam);
const baseMois = (ram * (C.tauxPlein / 100) * (C.exempleTrimestres / C.dureeRequise)) / 12;
const pointsAn = (C.exempleRevenuAnnuel * (C.tauxRci1 / 100)) / C.valeurAchatPointRci;
const rciMois = (pointsAn * annees * C.valeurServicePointRci) / 12;
const totalMois = baseMois + rciMois;
const ratioPct = (totalMois / (C.exempleRevenuAnnuel / 12)) * 100;

export default function GuidePensionTauxRemplacementIndependants() {
  return (
    <>
      <EnTeteInd
        h1={meta.h1 || meta.title}
        sub="Ce que touchent en moyenne les anciens artisans et commerçants, ce que les chiffres officiels disent (et ne disent pas) du taux de remplacement, et comment estimer sa propre pension."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Fin 2020, les anciens artisans et commerçants percevaient en moyenne {nb(C.artisCommMoyenne2020)} € brut par mois, tous régimes confondus (INSEE, d'après la DREES), contre {nb(C.ensembleRetraites2020)} € pour l'ensemble des retraités. Aucun taux de remplacement officiel n'est publié pour ces statuts : le COR (juin 2026) n'a pas de cas type d'indépendant non libéral. Une moyenne n'est donc qu'un repère, pas une estimation personnelle.
          </EnBref>
          <Sommaire
            items={[
              ["moyenne", "Quelle est la pension moyenne d'un artisan ou d'un commerçant ?"],
              ["evolution", "Ces montants évoluent-ils d'une génération à l'autre ?"],
              ["micro", "Et pour un micro-entrepreneur ?"],
              ["taux", "Quel est le taux de remplacement d'un indépendant ?"],
              ["limites", "Pourquoi une moyenne est-elle un mauvais repère ?"],
              ["estimer", "Comment estimer sa propre pension ?"],
              ["ecart", "Que faire d'un écart entre pension et revenu ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Taux de remplacement">
            Rapport entre la pension de retraite perçue et le dernier revenu d'activité, le plus souvent exprimé en net : un taux de remplacement de 70 % signifie que la pension représente 70 % de ce dernier revenu.
          </Definition>

          <h2 id="moyenne">Quelle est la pension moyenne d'un artisan ou d'un commerçant ?</h2>
          <Reponse>
            Fin {2020}, les anciens artisans et commerçants percevaient en moyenne {nb(C.artisCommMoyenne2020)} € brut par mois, tous régimes confondus, avec une médiane de {nb(C.artisCommMediane2020)} € (INSEE, d'après la DREES). Ces chiffres datent de 2020 et mélangent carrières complètes et courtes : ils n'indiquent pas la pension d'un futur retraité.
          </Reponse>
          <p>
            Le tableau ci-dessous reprend la dernière publication officielle détaillée par régime principal de carrière. La pension est celle de droit direct, tous régimes confondus, majoration pour trois enfants incluse, avant prélèvements sociaux.
          </p>
          <Tableau
            legende="Pension brute mensuelle de droit direct, fin 2020, selon le régime principal de carrière (INSEE, Insee Références, édition 2025, d'après DREES EIR 2020)"
            colonnes={["Régime principal de carrière", "Moyenne", "Un quart perçoit moins de…", "Un quart perçoit plus de…"]}
            lignes={[
              [`Artisans et commerçants (${nb(C.artisCommEffectifs2020)} retraités)`, `${nb(C.artisCommMoyenne2020)} €`, `${nb(C.artisCommQ1)} €`, `${nb(C.artisCommQ3)} €`],
              ...C.tableauInsee2020.map(([l, m, q1, q3]) => [l.replace(" (artisans-commerçants)", ""), `${nb(m)} €`, `${nb(q1)} €`, `${nb(q3)} €`]),
            ]}
          />
          <p>
            La publication la plus récente de la DREES (édition 2026, données fin 2024) ne distingue plus les artisans et commerçants : depuis 2020, ils sont rattachés au régime général. Aucune donnée plus récente par statut n'a été trouvée à la date de rédaction (décembre 2026) ; elle se cherchera à la prochaine édition. Pour les retraités dont le régime principal est le régime général (ex-indépendants inclus), la pension brute moyenne de droit direct était de {nb(C.regimeGeneral2024)} € par mois fin 2024, contre {nb(C.ensembleRetraites2024)} € pour l'ensemble des retraités. Ce chiffre mêle salariés du privé et anciens indépendants : il ne s'agit pas d'une moyenne propre aux indépendants.
          </p>

          <h2 id="evolution">Ces montants évoluent-ils d'une génération à l'autre ?</h2>
          <Reponse>
            Pour les retraités dont le régime principal était la Sécurité sociale des indépendants, la pension brute moyenne mesurée en 2020 s'établit entre {nb(C.ssiGeneration1936)} € (génération 1936) et {nb(C.ssiGeneration1946)} € (génération 1946), et à {nb(C.ssiGeneration1953)} € pour la génération 1953 (DREES, édition 2026). L'évolution est modeste et ne se lit pas comme une tendance fixe.
          </Reponse>
          <Tableau
            legende="Pension brute mensuelle moyenne de droit direct mesurée en 2020, régime principal SSI, selon la génération (DREES, Les retraités et les retraites, édition 2026)"
            colonnes={["Génération", "Pension brute moyenne"]}
            lignes={[
              ["1936", `${nb(C.ssiGeneration1936)} €`],
              ["1942", `${nb(C.ssiGeneration1942)} €`],
              ["1946", `${nb(C.ssiGeneration1946)} €`],
              ["1950", `${nb(C.ssiGeneration1950)} €`],
              ["1953", `${nb(C.ssiGeneration1953)} €`],
            ]}
          />
          <p>
            Ces générations sont déjà parties à la retraite. Les assurés nés à partir de 1966 devront valider {C.dureeRequise} trimestres pour le taux plein (<LienInd slug="regime-ssi-base-complementaire-independants" />) ; leurs pensions dépendront de règles et de revenus différents, et aucune projection officielle par statut n'est disponible.
          </p>

          <h2 id="micro">Et pour un micro-entrepreneur ?</h2>
          <Reponse>
            Les publications de l'INSEE, de la DREES et du COR consultées le 6 décembre 2026 n'isolent pas les micro-entrepreneurs : aucun montant moyen officiel n'est donc cité ici. Leurs droits dépendent du chiffre d'affaires déclaré, converti en revenu cotisé, et du nombre de trimestres validés; les pensions peuvent donc être très variables.
          </Reponse>
          <p>
            Les règles propres à ce statut (taux du régime micro-social, validation des trimestres, cumul avec une pension) sont détaillées dans <LienInd slug="micro-entrepreneurs-retraite" />. Pour comparer les statuts à situation donnée, voir <LienInd slug="comparatif-statuts-retraite-independants" />.
          </p>

          <h2 id="taux">Quel est le taux de remplacement d'un indépendant ?</h2>
          <Reponse>
            Aucun taux officiel n'existe pour un artisan, un commerçant ou un micro-entrepreneur : le COR, dans son rapport de juin 2026, ne retient aucun cas type de ces statuts. Les cas types voisins donnent des repères de lecture, de {dec1(C.corCadreAgeLegal)} % pour un cadre du privé à {dec1(C.corAgriculteurAgeLegal)} % pour un exploitant agricole.
          </Reponse>
          <Tableau
            legende="Taux de remplacement net pour des cas types du COR, génération 1964, départ à l'âge d'ouverture des droits (COR, rapport annuel de juin 2026, tableau 3.3)"
            colonnes={["Cas type du COR", "Taux de remplacement net"]}
            lignes={[
              ["Cadre du secteur privé (cas type n° 1)", `${dec1(C.corCadreAgeLegal)} %`],
              ["Non-cadre du secteur privé (cas type n° 2)", `${dec1(C.corNonCadreAgeLegal)} %`],
              ["Exploitant agricole (cas type n° 12)", `${dec1(C.corAgriculteurAgeLegal)} %`],
              ["Médecin (cas type n° 13), départ à 62 ans", `${dec1(C.corMedecinAgeLegal)} %`],
              ["Médecin (cas type n° 13), départ au taux plein à 66,75 ans", `${dec1(C.corMedecinTauxPlein)} %`],
            ]}
          />
          <p>
            Aucune statistique officielle de taux de remplacement n'est donc reprise pour ces statuts. Ces taux sont des projections sur carrière type, avec les hypothèses du scénario de référence du COR ; ils ne sont ni représentatifs d'un statut ni garantis. Le COR le rappelle lui-même : les cas types ne peuvent pas être considérés comme représentatifs de l'ensemble des assurés d'une même catégorie. Deux constats utiles : le taux de remplacement est en général d'autant plus élevé que le revenu est faible, et il augmente quand le départ est reporté. Un indépendant dont le revenu dépasse le plafond de la retraite de base (le PASS) voit mécaniquement son taux de remplacement diminuer.
          </p>

          <h2 id="limites">Pourquoi une moyenne est-elle un mauvais repère ?</h2>
          <Reponse>
            Une pension moyenne agrège des carrières complètes et courtes, des revenus très différents et des polypensionnés. Les chiffres disponibles sont en brut, anciens (2020 pour les artisans et commerçants) et parfois tous régimes confondus. Ils renseignent sur une population passée, pas sur la pension d'un assuré qui part dans dix ou vingt ans.
          </Reponse>
          <ul>
            <li>
              <strong>Dispersion forte.</strong> Parmi les anciens artisans et commerçants, un quart touchait moins de {nb(C.artisCommQ1)} € et un quart plus de {nb(C.artisCommQ3)} € fin 2020 (INSEE).
            </li>
            <li>
              <strong>Écart femmes/hommes.</strong> {nb(C.artisCommFemmes2020)} € en moyenne pour les femmes, contre {nb(C.artisCommHommes2020)} € pour les hommes, soit un écart de {C.ecartFemmesPct} % (INSEE).
            </li>
            <li>
              <strong>Carrières complètes ou non.</strong> Fin 2024, parmi les retraités du régime général à titre principal, la pension moyenne passe de {nb(C.regimeGeneral2024)} € (tous) à {nb(C.regimeGeneralCarriereComplete2024)} € (carrières complètes) selon la DREES. La durée validée pèse directement sur le montant.
            </li>
            <li>
              <strong>Brut ou net, tous régimes ou un seul.</strong> Les chiffres brut, net, de droit direct, tous régimes ou d'un seul régime ne sont pas comparables entre eux.
            </li>
          </ul>

          <h2 id="estimer">Comment estimer sa propre pension ?</h2>
          <Reponse>
            La source la plus fiable est le relevé de carrière et l'estimation indicative globale de l'Assurance retraite (sur lassuranceretraite.fr), qui reprennent les droits réellement acquis. Pour un ordre de grandeur, on peut additionner la retraite de base (revenu annuel moyen × 50 % × trimestres validés / {C.dureeRequise}) et la complémentaire RCI (points × {C.valeurServicePointRci.toLocaleString("fr-FR")} €).
          </Reponse>
          <p>
            Pour la retraite de base, le revenu annuel moyen est calculé sur les {25} meilleures années et plafonné au PASS ({nb(C.plafondRam)} € en 2026) ; le taux plein est de {C.tauxPlein} % (Service-public, fiches F33841 et F33535). La retraite complémentaire RCI fonctionne en points : une cotisation achète des points à la valeur d'achat de l'année ({C.valeurAchatPointRci.toLocaleString("fr-FR", { minimumFractionDigits: 3 })} € en 2026), et la pension annuelle vaut le nombre de points multiplié par la valeur de service ({C.valeurServicePointRci.toLocaleString("fr-FR")} € par point au 1er janvier 2026).
          </p>
          <p>
            <strong>Exemple illustratif, à lire avec ses hypothèses :</strong> un revenu annuel moyen de {nb(C.exempleRevenuAnnuel)} € (en euros constants de 2026, identique chaque année), {C.exempleTrimestres} trimestres validés, un taux de cotisation RCI de {C.tauxRci1.toLocaleString("fr-FR")} % (tranche 1) et des valeurs du point de 2026 appliquées sur toute la carrière. Ce calcul simplifié ignore les revalorisations passées et futures, l'évolution des paramètres, les trimestres manquants et l'effet des prélèvements sociaux.
          </p>
          <Tableau
            legende="Exemple chiffré simplifié (pension brute mensuelle, euros constants de 2026) — illustration, pas une simulation ni une prévision"
            colonnes={["Élément", "Calcul", "Résultat"]}
            lignes={[
              ["Retraite de base", `${nb(ram)} € × ${C.tauxPlein} % × ${C.exempleTrimestres}/${C.dureeRequise} ÷ 12`, `≈ ${nb(baseMois)} € par mois`],
              ["Retraite complémentaire RCI", `${dec1(pointsAn)} points par an × ${annees} ans × ${C.valeurServicePointRci.toLocaleString("fr-FR")} € ÷ 12`, `≈ ${nb(rciMois)} € par mois`],
              ["Total brut", "base + RCI", `≈ ${nb(totalMois)} € par mois`],
              ["Rapport au revenu moyen", `${nb(totalMois)} € ÷ ${nb(C.exempleRevenuAnnuel / 12)} €`, `≈ ${nb(ratioPct)} %`],
            ]}
          />
          <p>
            Le dernier ratio compare une pension brute à un revenu moyen : il n'équivaut pas au taux de remplacement net défini par le COR. Un revenu variable, des trimestres manquants ou un revenu inférieur au seuil de validation d'un trimestre changent fortement le résultat. Pour les trimestres manquants, voir <LienInd slug="regime-ssi-base-complementaire-independants" /> et le guide sur <Link to="/guide/combien-coute-rachat-trimestres-retraite">le coût du rachat</Link>. Le <Link to="/simulateur-retraite">simulateur retraite</Link> et le guide <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">pour estimer sa pension</Link> donnent une méthode complète ; le <LienInd slug="simulateur-retraite-independant" /> est dédié à l'écart d'un indépendant.
          </p>

          <h2 id="ecart">Que faire d'un écart entre pension et revenu ?</h2>
          <Reponse>
            Selon la situation, plusieurs leviers existent : vérifier sa carrière et ses trimestres, reporter son départ, ou compléter par une épargne dédiée comme le PER. Chacun a ses contreparties : coût d'un rachat, épargne bloquée jusqu'à la retraite sauf cas de déblocage, fiscalité de sortie, frais, et risque de perte en capital selon les supports.
          </Reponse>
          <p>
            Le choix d'une enveloppe relève d'une analyse individuelle : voir <LienInd slug="per-madelin-tns-independants" /> pour le PER et le Madelin (fermé aux nouvelles souscriptions depuis le 1er octobre 2020) et <LienInd slug="comparatif-per-assurance-vie-scpi-independants" /> pour comparer les enveloppes. Un échange avec un conseiller permet de situer une situation précise : voir <LienInd slug="offre-bilan-retraite-independants" />. L'espace complet : <Link to="/independants">retraite des indépendants</Link>.
          </p>

          <ARetenir
            points={[
              `Fin 2020, les anciens artisans et commerçants percevaient ${nb(C.artisCommMoyenne2020)} € brut en moyenne par mois (médiane ${nb(C.artisCommMediane2020)} €), contre ${nb(C.ensembleRetraites2020)} € pour l'ensemble des retraités (INSEE).`,
              "Aucun taux de remplacement officiel n'est publié pour les artisans, commerçants et micro-entrepreneurs ; les cas types du COR ne sont que des repères.",
              "Une moyenne, ancienne et en brut, ne vaut pas estimation personnelle : le relevé de carrière de l'Assurance retraite reste la référence.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Insee — Pensions de retraite des non-salariés (Insee Références, Emploi et revenus des indépendants, édition 2025, fiche 1.11)", url: "https://www.insee.fr/fr/statistiques/8376559" },
              { label: "DREES — Les retraités et les retraites, édition 2026 (fiches 5 et 6)", url: "https://www.vie-publique.fr/files/rapport/pdf/305111.pdf" },
              { label: "COR — Rapport annuel de juin 2026, partie 3, chapitre 3 : équité intragénérationnelle (tableau 3.3)", url: "https://www.cor-retraites.fr/sites/default/files/2026-06/RA_Part3_Chap3.pdf" },
              { label: "Service-public — Retraite de l'artisan et du commerçant (fiche F33841)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F33841" },
              { label: "Service-public — Régime de retraite de l'entrepreneur individuel (fiche F33535, vérifiée le 13 mai 2026)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F33535" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={[
              "regime-ssi-base-complementaire-independants",
              "comparatif-statuts-retraite-independants",
              "per-madelin-tns-independants",
              "comparatif-per-assurance-vie-scpi-independants",
              "offre-bilan-retraite-independants",
              "simulateur-retraite-independant",
            ]}
            autres={[
              ["/independants", "Retraite des indépendants"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension"],
              ["/guide/combien-coute-rachat-trimestres-retraite", "Le coût du rachat de trimestres"],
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
