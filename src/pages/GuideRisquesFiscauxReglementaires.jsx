import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  ARetenir,
  Definition,
  EnBref,
  FaqSection,
  LiensConnexes,
  PourQui,
  Reponse,
  Sommaire,
  Sources,
  Tableau,
} from "../components/Contenu.jsx";
import { FISCALITE, V7_PROTEGER as V7, euros, pct } from "../components/hypotheses.js";
import { FAQ } from "../lib/proteger-faq/fiscal.js";

// ---- Paramètres et calculs (aucun chiffre en dur : tout vient de hypotheses.js) ----
const PS_AV = FISCALITE.prelevementsSociaux.assuranceVie;
const PS_AUTRES = FISCALITE.prelevementsSociaux.per;
const ECART_PS = Math.round((PS_AUTRES - PS_AV) * 10) / 10;
const { encoursAv: ENCOURS, rachatDemande: RACHAT } = V7.exempleBlocage;
const PART_RACHAT = (RACHAT / ENCOURS) * 100;
const RESTE = ENCOURS - RACHAT;

const sources = [
  V7.sources.spAv,
  V7.sources.spAvRachat,
  V7.sources.impotsRevenusMobiliers,
  V7.sources.assembleePlf,
  V7.sources.legifrance,
  V7.sources.fgapAccueil,
];

export default function GuideRisquesFiscauxReglementaires() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Protéger son épargne</span>
          <h1>Nouvelle taxe, blocage de l'assurance-vie : ce qui peut changer, ce qui protège</h1>
          <p className="sub">
            Prélèvements sociaux 2026, projet de loi de finances 2027, limitation temporaire des
            rachats d'assurance-vie (loi Sapin 2) : ce qui s'applique déjà et ce qui reste un
            projet. Mis à jour le {V7.maj}.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            en 2026, les prélèvements sociaux sont passés à {pct(PS_AUTRES)} sur la plupart des revenus du
            capital, tandis que les gains d'assurance-vie restent à {pct(PS_AV)}. Pour la suite, {V7.plf2027Statut}.
            Une loi de 2016 permet aussi de limiter temporairement les rachats d'assurance-vie en cas de menace
            grave pour la stabilité financière. À notre connaissance, elle n'a pas été utilisée. Rien ne justifie donc
            de vider un contrat dans l'urgence.
          </EnBref>

          <p>
            « Taxe sur l'épargne », « blocage de l'assurance-vie » : si vous avez une assurance-vie ou un PER, ces titres
            inquiètent, et ils mélangent souvent des lois votées, des projets et des rumeurs. Nous les séparons ici, avec
            les sources à consulter. Vous trouverez nos autres pages sur le sujet dans{" "}
            <a href="/proteger-son-epargne">protéger son épargne</a> et dans{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a>. Pour la fiscalité
            détaillée, voir le guide sur la{" "}
            <a href="/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea">fiscalité de la retraite par capitalisation</a>.
          </p>

          <Sommaire
            items={[
              ["taxe", "Y aura-t-il une nouvelle taxe sur l'épargne ?"],
              ["regles", "Une loi peut-elle changer les règles d'une épargne déjà constituée ?"],
              ["blocage", "Peut-on bloquer l'assurance-vie ?"],
              ["conditions", "Qui peut décider, dans quelles conditions, avec quelles mesures ?"],
              ["exemple", `Un exemple chiffré : une demande de rachat de ${euros(RACHAT)}`],
              ["confusion", "Blocage de l'assurance-vie, blocage d'un fonds ou d'une SCPI : quelle différence ?"],
              ["anteriorite", "L'antériorité fiscale protège-t-elle les anciens contrats ?"],
              ["protege", "Qu'est-ce qui protège l'épargnant des changements de règles ?"],
              ["reagir", "Comment réagir à une annonce de réforme ?"],
              ["tableau", "Ce qui est en vigueur, ce qui reste un projet"],
              ["pour-qui", "Pour qui ces sujets comptent le plus"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Que faire dès maintenant ?"],
            ]}
          />

          <h2 id="taxe">Y aura-t-il une nouvelle taxe sur l'épargne ?</h2>
          <Reponse>
            Personne ne peut l'affirmer. La fiscalité se décide chaque année dans la loi de finances et la loi de
            financement de la sécurité sociale. La dernière hausse connue date de 2026 : les prélèvements sociaux ont été
            portés à {pct(PS_AUTRES)} sur la plupart des revenus du capital, l'assurance-vie restant à {pct(PS_AV)}.
          </Reponse>
          <p>
            <strong>Ce qui est acquis.</strong> Selon la loi de financement de la sécurité sociale pour 2026 (article 12),
            le taux global des prélèvements sociaux est passé de {pct(PS_AV)} à {pct(PS_AUTRES)} pour la plupart des revenus du
            capital. Selon les sources consultées en décembre 2026, les gains d'assurance-vie ne sont pas concernés et restent
            à {pct(PS_AV)}, soit {String(ECART_PS).replace(".", ",")} point de moins. Le périmètre exact varie selon les produits : vérifiez les
            vôtres sur la page{" "}
            <a href={V7.sources.impotsRevenusMobiliers.url} target="_blank" rel="noopener noreferrer">impots.gouv.fr sur les revenus mobiliers</a>.
          </p>
          {/* À VÉRIFIER : périmètre PS 18,6 % / 17,2 % (assurance-vie à 17,2 % selon presse spécialisée et Service-Public ; economie.gouv.fr affiche 18,6 % pour la plupart des placements). Périmètre du PER divergent : ne pas affirmer. À confirmer sur impots.gouv.fr avant publication. */}
          <p>
            <strong>Ce qui est en discussion.</strong> {V7.plf2027Statut.charAt(0).toUpperCase() + V7.plf2027Statut.slice(1)}. Le
            projet initial comporte, selon la presse spécialisée, un article relatif aux conditions du régime fiscal de
            certains contrats d'assurance-vie. Le texte évolue au fil du débat et peut ne pas être adopté. Seul le dossier législatif, publié sur le site de
            l'Assemblée nationale et du Sénat, fait foi.
          </p>
          {/* À VÉRIFIER : PLF 2027 art. 6 décrit par la presse spécialisée seulement (statut au 5 déc. 2026, vote du Sénat annoncé le 9 déc. 2026). Aucune source AN/Sénat lue. */}

          <h2 id="regles">Une loi peut-elle changer les règles d'une épargne déjà constituée ?</h2>
          <Reponse>
            En principe oui, pour l'avenir. Une loi de finances peut modifier le taux, l'assiette ou les conditions
            d'un avantage, y compris pour des contrats existants. Le contrôle du Conseil constitutionnel pose des
            limites, sans figer les règles. Ne comptez donc sur aucun avantage fiscal à vie.
          </Reponse>
          <p>
            Une nouvelle règle s'applique souvent aux revenus perçus à partir d'une certaine date, ce qui peut toucher des
            contrats déjà ouverts. Le législateur prévoit aussi parfois un régime transitoire ou des dispositions plus
            favorables pour les contrats anciens. Cela change d'une loi à l'autre : à chaque réforme, il faut relire le
            texte. Le guide sur <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">les risques de la capitalisation</a> place
            ce « risque de règles » parmi les sept risques à connaître.
          </p>
          {/* À VÉRIFIER : protections juridiques (non-rétroactivité, contrôle du Conseil constitutionnel) non sourcées dans cette session ; rester général, ne citer aucune décision. */}

          <h2 id="blocage">Peut-on bloquer l'assurance-vie ?</h2>
          <Reponse>
            Oui, temporairement et dans un cadre précis. La loi Sapin 2 du 9 décembre 2016 autorise le Haut Conseil de
            stabilité financière à limiter temporairement certaines opérations, dont le paiement des rachats, en cas de menace
            grave pour la stabilité financière. À notre connaissance, aucune décision de ce type n'a été prise depuis 2016.
          </Reponse>
          {/* À VÉRIFIER : « jamais utilisé » issu d'une source secondaire (8 nov. 2026), aucune source officielle HCSF/Banque de France ; numéro d'article retiré du texte (art. 49 de la loi n° 2016-1691 selon plusieurs sources secondaires ; « art. 21 bis » était la numérotation du projet) ; à confirmer sur Légifrance avant de le citer. */}
          <Definition terme="HCSF">
            Haut Conseil de stabilité financière : instance présidée par le ministre de l'Économie, qui réunit notamment la
            Banque de France, l'ACPR et l'AMF. Il surveille les risques pour la stabilité financière.
          </Definition>
          <p>
            Ce dispositif est prévu par le Code monétaire et financier (article L. 631-2-1). Il a été créé pour donner
            aux autorités un outil de prévention en cas de crise grave, par exemple pour éviter des retraits massifs et
            simultanés qui fragiliseraient les assureurs. C'est un outil de dernier recours.
          </p>

          <h2 id="conditions">Qui peut décider, dans quelles conditions, avec quelles mesures ?</h2>
          <Reponse>
            Le HCSF décide, sur proposition du gouverneur de la Banque de France et après avis de l'ACPR, s'il constate une
            menace grave et caractérisée pour la stabilité financière ou pour une partie significative des organismes d'assurance. La
            mesure est limitée dans le temps, renouvelable, publiée et contestable devant le Conseil d'État.
          </Reponse>
          <Tableau
            legende="Le dispositif de limitation temporaire (CMF, art. L. 631-2-1), en bref"
            colonnes={["Point", "Ce que prévoit le texte, à grands traits"]}
            lignes={[
              ["Qui décide", "Le HCSF, sur proposition du gouverneur de la Banque de France, après avis de l'ACPR"],
              ["Condition", "Menace grave et caractérisée pour un ensemble ou un sous-ensemble significatif d'organismes d'assurance, ou pour la stabilité du système financier"],
              ["Mesures possibles", "Limiter ou suspendre certaines opérations : versements, arbitrages, avances, paiement des valeurs de rachat (pour tout ou partie du portefeuille), distribution de dividendes"],
              ["Durée", "Durée limitée et renouvelable tant que les conditions sont réunies ; la durée exacte figure dans le texte de loi (Légifrance)"],
              ["Garde-fous", "Décision publiée, recours possible devant le Conseil d'État, obligation de tenir compte des intérêts des assurés"],
            ]}
          />
          {/* À VÉRIFIER : durée exacte (3 mois renouvelables / rachats limités à 6 mois consécutifs selon une source juridique secondaire ; autres sites divergents) : trancher sur Légifrance L. 631-2-1 avant d'écrire un chiffre. Mesures et garde-fous : source secondaire (cabinet d'avocats, nov. 2026). */}
          <p>
            Les mesures peuvent viser tout ou partie des contrats, et une partie seulement des opérations. Le texte ne les
            détaille pas pour chaque contrat : tout dépendrait de la décision alors prise et de sa motivation. La loi en
            fait une mesure d'exception, proportionnée et contrôlée.
          </p>

          <h2 id="exemple">Un exemple chiffré : que changerait une limitation temporaire pour une demande de rachat de {euros(RACHAT)} ?</h2>
          <Reponse>
            Pour un contrat de {euros(ENCOURS)} avec une demande de rachat de {euros(RACHAT)}, soit {pct(PART_RACHAT)} de
            l'encours, une limitation temporaire pourrait retarder tout ou partie du paiement. Le contrat ne serait pas supprimé :
            son solde de {euros(RESTE)} resterait investi et continuerait de varier avec les supports.
          </Reponse>
          <p>
            L'exemple est fictif. Le tableau compare trois décisions possibles pour ce contrat de {euros(ENCOURS)} et cette
            demande de {euros(RACHAT)}. Le texte ne dit pas laquelle serait retenue.
          </p>
          <Tableau
            legende={`Effet possible d'une mesure sur une demande de ${euros(RACHAT)} (contrat de ${euros(ENCOURS)})`}
            colonnes={["Hypothèse de décision", "Effet sur la demande", "Ce qui reste investi"]}
            lignes={[
              ["Aucune mesure", `${euros(RACHAT)} versés dans les délais habituels du contrat`, `${euros(RESTE)}`],
              ["Paiement différé jusqu'à la fin de la mesure", `${euros(RACHAT)} versés plus tard`, `${euros(ENCOURS)} jusqu'à la levée de la mesure`],
              ["Paiement partiel pendant la mesure", `Une partie de ${euros(RACHAT)} versée, le reste plus tard`, "Le solde du contrat, selon ce qui a été payé"],
            ]}
          />
          <p>
            Une telle mesure retarderait l'accès à votre argent, sans le supprimer. Pendant ce temps, la valeur des unités de
            compte continuerait d'évoluer, à la hausse ou à la baisse. Si vous aviez besoin d'une somme précise, vous
            devriez donc attendre et, sur les unités de compte, accepter une variation de valeur.
            Pour cette raison, gardez une réserve disponible hors assurance-vie si vous avez une dépense prévue, comme
            le détaille la{" "}
            <a href="/guide/mon-epargne-est-elle-protegee-checklist">check-list de l'épargne protégée</a>.
          </p>

          <h2 id="confusion">Blocage de l'assurance-vie, blocage d'un fonds ou d'une SCPI : quelle différence ?</h2>
          <Reponse>
            Le blocage de la loi Sapin 2 est une décision des autorités pour des raisons de stabilité financière. Pour un fonds,
            une SCPI ou un OPCI, c'est la société de gestion qui limite les retraits, en appliquant les règles prévues par
            chaque placement. Les causes et les effets diffèrent.
          </Reponse>
          <p>
            Pour une SCPI, par exemple, des parts peuvent rester difficiles à vendre si les demandes de retrait
            excèdent les souscriptions. Cela peut arriver sans crise financière générale, et la loi Sapin 2 n'y est pour rien.
            Pour en savoir plus, voir le guide sur{" "}
            <a href="/guide/scpi-preparer-sa-retraite">les SCPI pour préparer sa retraite</a>. Une assurance-vie qui contient
            des parts de SCPI en unités de compte cumule deux niveaux de règles : celles du contrat et celles du support.
          </p>

          <h2 id="anteriorite">L'antériorité fiscale protège-t-elle les anciens contrats ?</h2>
          <Reponse>
            Pour certains contrats anciens, des règles fiscales particulières continuent de s'appliquer, selon la date
            d'ouverture du contrat ou celle des versements. C'est ce qu'on appelle l'antériorité. Elle ne
            concerne pas tous les contrats, ne vaut que dans les limites fixées par la loi et peut évoluer.
          </Reponse>
          <p>
            Ainsi, des primes versées avant le 27 septembre 2017 relèvent d'un régime distinct de celui des primes
            plus récentes, après huit ans de contrat. Les dates charnières varient selon la nature du contrat et
            l'ancienneté. Elles figurent sur{" "}
            <a href={V7.sources.spAvRachat.url} target="_blank" rel="noopener noreferrer">Service-Public</a>, sur les
            documents du contrat et auprès de l'assureur. Avant de changer ou de clôturer un contrat ancien,
            vérifiez si ces règles s'y appliquent. Le guide{" "}
            <a href="/guide/assurance-vie-apres-8-ans-fiscalite-et-rente">assurance-vie après 8 ans : fiscalité et rente</a> et
            celui sur <a href="/guide/rachat-partiel-assurance-vie-imposition">l'imposition d'un rachat partiel</a> détaillent le
            calcul.
          </p>
          {/* À VÉRIFIER : antériorité fiscale : seule la date du 27 sept. 2017 est confirmée en primaire (partiellement) ; dates 1983/1990/1997 non revérifiées : ne pas les écrire, renvoyer à Service-Public. */}

          <h2 id="protege">Qu'est-ce qui protège l'épargnant des changements de règles ?</h2>
          <Reponse>
            La loi est votée par le Parlement, les projets sont publiés avant le vote, le Conseil constitutionnel peut être
            amené à les contrôler et le législateur peut prévoir un régime transitoire. Rien de cela ne fige les règles.
            De votre côté, répartir l'épargne entre plusieurs placements limite l'effet d'un seul changement.
          </Reponse>
          <p>
            Avec une assurance-vie, un PER, un PEA et des comptes bancaires, une seule règle ne pèse pas sur tout votre
            patrimoine. Le
            guide <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a> et celui sur{" "}
            <a href="/guide/pea-ou-assurance-vie">PEA ou assurance-vie</a> comparent ces placements. Cette répartition a un coût
            (frais, complexité) et ne protège pas de tout.
          </p>

          <h2 id="reagir">Comment réagir à une annonce de réforme ?</h2>
          <Reponse>
            Attendez le vote : les projets sont souvent amendés ou abandonnés. En attendant, suivez les textes officiels et
            relisez vos contrats. Une décision prise dans l'urgence peut coûter plus cher que la mesure redoutée. Si un
            contrat important est concerné, un professionnel peut vous aider à examiner vos options.
          </Reponse>
          <ul>
            <li>Cherchez si la mesure est votée, en projet ou simplement évoquée.</li>
            <li>Consultez la source officielle (dossier législatif, Légifrance, Service-Public, impots.gouv.fr).</li>
            <li>Calculez ce qu'elle changerait pour vous, en euros.</li>
            <li>Avant un rachat ou un transfert, chiffrez son coût fiscal et vérifiez qu'il ne vous fait pas perdre une antériorité.</li>
            <li>Faites le point à tête reposée, par exemple une fois par an.</li>
          </ul>

          <h2 id="tableau">Ce qui est en vigueur, ce qui reste un projet</h2>
          <Reponse>
            Les prélèvements sociaux à {pct(PS_AUTRES)} sur la plupart des revenus du capital et à {pct(PS_AV)}{" "}
            sur l'assurance-vie s'appliquent déjà, comme le dispositif de limitation temporaire de la loi Sapin 2. Les
            mesures du projet de loi de finances pour 2027 n'étaient pas définitivement adoptées à la date de rédaction.
          </Reponse>
          <Tableau
            colonnes={["Sujet", "Statut au " + V7.maj, "Où vérifier"]}
            lignes={[
              ["Prélèvements sociaux à " + pct(PS_AUTRES) + " (hors assurance-vie)", "En vigueur depuis 2026", "impots.gouv.fr, Service-Public"],
              ["Prélèvements sociaux à " + pct(PS_AV) + " sur les gains d'assurance-vie", "En vigueur, selon les sources consultées", "Service-Public, impots.gouv.fr"],
              ["Limitation temporaire des rachats (loi Sapin 2)", "Prévue par la loi ; à notre connaissance, jamais appliquée", "Code monétaire et financier, Légifrance"],
              ["Mesures sur l'assurance-vie du projet de loi de finances pour 2027", "Projet : volet recettes non adopté", "Site de l'Assemblée nationale et du Sénat"],
              ["Antériorité fiscale de certains contrats", "En vigueur, selon dates et conditions", "Service-Public, contrat"],
            ]}
          />
          <ARetenir
            points={[
              `En 2026, les prélèvements sociaux sont à ${pct(PS_AUTRES)} sur la plupart des revenus du capital ; ils restent à ${pct(PS_AV)} sur l'assurance-vie, selon les sources consultées.`,
              `${V7.plf2027Statut.charAt(0).toUpperCase() + V7.plf2027Statut.slice(1)}.`,
              "La loi Sapin 2 prévoit une limitation temporaire et encadrée des rachats, décidée par le HCSF ; à notre connaissance, jamais appliquée.",
              "Un tel blocage retarderait le paiement, sans supprimer le contrat. Il diffère des limitations de retrait d'une SCPI.",
              "Aucun avantage fiscal n'est figé : fiez-vous aux textes votés avant de décider.",
            ]}
          />

          <h2 id="pour-qui">Pour qui ces sujets comptent-ils le plus ?</h2>
          <p>
            Un changement de règles pèse surtout sur ceux qui comptent sur un avantage précis ou qui doivent pouvoir retirer
            leur argent tout de suite. Les autres peuvent se contenter de suivre l'actualité.
          </p>
          <PourQui
            pour={[
              "Votre projet repose sur un avantage fiscal précis, par exemple le régime d'un contrat ancien.",
              "La plus grande partie de votre patrimoine financier est en assurance-vie et vous pourriez avoir besoin d'une somme à une date donnée.",
              "Vous envisagez de racheter ou de transférer un contrat à cause d'une annonce.",
            ]}
            pasPour={[
              "Votre projet ne dépend d'aucune règle fiscale particulière et vous avez une réserve disponible.",
              "Vous cherchez une certitude sur l'avenir : aucune règle n'est garantie à long terme.",
              "Vous voulez agir tout de suite après avoir lu un titre de presse : attendez le texte.",
            ]}
          />

          <FaqSection items={FAQ} />

          <h2 id="synthese">Que faire dès maintenant ?</h2>
          <p>
            Sur trente ans d'épargne, les règles ont tout le temps de changer. Notez la date d'ouverture de chacun de vos
            contrats et celle de vos versements, évitez de tout placer au même endroit et gardez une réserve disponible.
            Vous limiterez ainsi les effets d'une réforme ou d'un blocage, sans pouvoir les écarter tout à fait.
          </p>
          <p>
            Pour poursuivre, voir le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>, les{" "}
            <a href="/guide/inconvenients-retraite-par-capitalisation">inconvénients de la capitalisation</a> et le guide sur{" "}
            <a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">la répartition sur plusieurs contrats</a>. Vous pouvez
            aussi en discuter lors du <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>,
            ou tester vos hypothèses dans le <a href="/simulateur-retraite">simulateur de retraite</a>. Nous avons aussi des guides par métier : <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/proteger-son-epargne", "Protéger son épargne : tous nos guides"],
              ["/guide/garantie-assurance-vie-fgap-faillite-assureur", "Assurance-vie : que se passe-t-il si l'assureur fait faillite ?"],
              ["/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea", "Fiscalité de la retraite par capitalisation"],
              ["/guide/assurance-vie-apres-8-ans-fiscalite-et-rente", "Assurance-vie après 8 ans : fiscalité et rente"],
              ["/guide/rachat-partiel-assurance-vie-imposition", "Rachat partiel d'assurance-vie : imposition"],
              ["/guide/risques-assurance-vie", "Les risques de l'assurance-vie"],
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/mon-epargne-est-elle-protegee-checklist", "Mon épargne est-elle protégée ? La check-list en 12 points"],
              ["/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition", "Diversifier son épargne : combien de contrats, quelle répartition ?"],
              ["/guide/securiser-son-capital-avant-la-retraite-glissement-progressif", "Sécuriser son capital avant la retraite : le glissement progressif"],
            ]}
          />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de votre
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont fictifs. Tout placement comporte un risque, notamment de
              perte en capital. Les règles citées sont celles connues au {V7.maj} et susceptibles d'évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Un doute sur l'un de vos contrats ? Parlons-en." />
    </>
  );
}
