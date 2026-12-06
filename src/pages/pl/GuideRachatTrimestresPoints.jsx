import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LienPL, LiensPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S02, PL_S17 as C } from "../../components/hypotheses-pl.js";
import { Link } from "react-router-dom";
import meta from "./GuideRachatTrimestresPoints.meta.js";

const pct = (n) => n.toLocaleString("fr-FR", { maximumFractionDigits: 2 }) + " %";
const [ageA, seulA] = C.bareme[0];
const [ageB, seulB] = C.bareme[3];

// Exemple illustratif : décote évitée par un rachat de trimestres « seuls »
const E = C.exemple;
const ligneExemple = C.bareme.find(([a]) => a === E.age);
const coutTotal = ligneExemple[1] * E.trimestres;
const gainAnnuel = (E.pensionBaseAnnuelle * C.decoteParTrimestrePct * E.trimestres) / 100;
const anneesRecup = Math.round(coutTotal / gainAnnuel);

export default function GuideRachatTrimestresPoints() {
  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="Dans une caisse libérale, le rachat de trimestres ou de points peut améliorer une pension de base ou complémentaire. Voici les conditions, le coût et les limites, sans conseil individualisé."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un libéral peut racheter jusqu'à {C.trimestresMax} trimestres (années d'études et années incomplètes), entre {C.ageMin} et {C.ageMaxExclu} ans, tant que sa pension de base n'est pas liquidée. Le prix dépend de l'âge, de l'option et du revenu : de {euros(seulA)} à {ageA} ans à {euros(seulB)} à {ageB} ans pour un trimestre « taux seul » dans le barème de référence 2026 (revenu moyen inférieur à {euros(C.seuilRevenuBas)}). Chaque caisse établit son devis.
          </EnBref>
          <Sommaire
            items={[
              ["qui", "Qui peut racheter des trimestres dans une caisse libérale ?"],
              ["quoi", "Quels trimestres peut-on racheter ?"],
              ["cout", "Combien coûte un trimestre racheté en 2026 ?"],
              ["deduction", "Le rachat est-il déductible ?"],
              ["points", "Peut-on aussi racheter des points ?"],
              ["rentabilite", "Un rachat de trimestres est-il rentable ?"],
              ["per", "Rachat de trimestres ou PER : comment comparer ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Rachat de trimestres">
            Versement à sa caisse de retraite, sur devis, pour faire compter dans la retraite de base des trimestres manquants (années d'études supérieures ou années civiles validées par moins de quatre trimestres), afin de réduire la minoration de la pension ou d'atteindre plus tôt la durée requise.
          </Definition>

          <h2 id="qui">Qui peut racheter des trimestres dans une caisse libérale ?</h2>
          <Reponse>
            Il faut avoir entre {C.ageMin} et {C.ageMaxExclu} ans et ne pas avoir liquidé sa pension de base. Le plafond est de {C.trimestresMax} trimestres, tous motifs confondus, selon la Cipav. Chaque caisse émet son devis. Le plafond de 12 trimestres est confirmé par la Cipav et service-public.fr ; pour les autres caisses, il se vérifie dans leur documentation.
          </Reponse>
          <p>
            Le rachat suppose donc d'être encore en activité, et il se décide avant le départ : une fois la pension de base demandée, il n'est plus ouvert (voir aussi <LienPL slug="cumul-emploi-retraite-liberal" /> pour les règles applicables après la liquidation). Les caisses libérales (Cipav, CARMF, CNBF, CAVP et les autres) gèrent chacune leur dossier ; la mécanique générale est celle du versement pour la retraite de l'article L. 351-14-1 du code de la sécurité sociale, avec des modalités propres à chaque caisse.
          </p>

          <h2 id="quoi">Quels trimestres peut-on racheter ?</h2>
          <Reponse>
            Deux motifs existent : les années d'études supérieures ayant donné lieu à un diplôme, et les années civiles incomplètes, affiliées à la caisse mais validées par moins de quatre trimestres. Pour les études, la caisse libérale doit en général être le premier régime cotisé après le diplôme, avec au moins un trimestre validé.
          </Reponse>
          <ul>
            <li><strong>Années d'études :</strong> diplôme d'un établissement d'enseignement supérieur (l'admission en grande école ou en classe préparatoire suffit), ou diplôme étranger équivalent dans certains cas.</li>
            <li><strong>Années incomplètes :</strong> années d'affiliation au régime libéral n'ayant pas permis d'acquérir quatre trimestres, par exemple en début ou en fin de carrière.</li>
            <li><strong>Jeunes actifs :</strong> pour les études, un abattement s'applique si la demande est faite dans les {C.jeunesActifsDelaiAnnees} ans suivant la fin des études, ou au plus tard le 31 décembre de l'année des {C.jeunesActifsAgeLimite} ans, pour {C.jeunesActifsTrimestresMax} trimestres au plus (à déduire des {C.trimestresMax}), selon la Cipav.</li>
          </ul>
          <p>
            Selon service-public.gouv.fr (fiche sur le régime général, dont le dispositif sert de référence), les trimestres ainsi rachetés ne comptent pas pour l'éligibilité à la retraite anticipée carrières longues ; l'application de cette règle dans chaque caisse libérale est à confirmer auprès d'elle. Pour le détail de la durée d'assurance requise et du taux plein selon la génération, voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.
          </p>

          <h2 id="cout">Combien coûte un trimestre racheté en 2026 ?</h2>
          <Reponse>
            Le coût dépend de l'âge, de l'option choisie et du revenu moyen. Dans le barème de référence 2026 de la Cnav, un trimestre « taux seul » va de {euros(seulA)} à {ageA} ans à {euros(seulB)} à {ageB} ans (revenu moyen inférieur à {euros(C.seuilRevenuBas)}). Le devis de la caisse libérale fait foi.
          </Reponse>
          <p>
            Deux options existent : « taux seul » (les trimestres rachetés réduisent la minoration) et « taux et durée d'assurance » (ils comptent aussi dans la durée, ce qui coûte plus cher). Le barème de référence ci-dessous est celui de la Cnav (circulaire 2026-04 du 5 février 2026, barème de 2013 inchangé, seules les tranches de revenus évoluant avec le plafond de la Sécurité sociale de {euros(C.pass2026)}). Il s'applique au régime général et aux indépendants relevant de la Sécurité sociale ; les caisses libérales calculent leur propre devis selon des critères voisins (âge, option, revenus des trois dernières années). La Cipav évoque un barème annuel défini par arrêté, et les montants de sa fiche 2024 ne coïncident pas avec ce tableau : il ne donne donc pas le prix Cipav, mais un ordre de grandeur. Le barème appliqué se demande directement à la caisse.
          </p>
          <Tableau
            legende={`Coût d'un trimestre, barème de référence Cnav 2026, revenu moyen annuel inférieur à ${euros(C.seuilRevenuBas)}`}
            colonnes={["Âge à la demande", "Option « taux seul »", "Option « taux et durée »"]}
            lignes={C.bareme.map(([a, s, d]) => [`${a} ans`, euros(s), euros(d)])}
          />
          <p>
            Le montant total est le coût d'un trimestre multiplié par le nombre de trimestres rachetés. Pour comprendre ce qui détermine le prix et le simuler, voir notre guide <Link to="/guide/combien-coute-rachat-trimestres-retraite">Combien coûte le rachat de trimestres pour la retraite ?</Link>
          </p>

          <h2 id="deduction">Le rachat est-il déductible ?</h2>
          <Reponse>
            Selon la doctrine fiscale (BOFIP), les rachats d'années d'études ou d'années incomplètes dans le régime de base des libéraux sont déductibles du bénéfice non commercial sans plafond, sur le fondement de l'article 154 bis du CGI. L'effet net dépend de la tranche marginale d'imposition et du régime d'imposition : à confirmer avec son comptable.
          </Reponse>
          <p>
            La déduction diminue l'impôt de l'année du versement ; elle ne réduit pas le coût dans la même proportion pour tous. Elle n'a pas d'objet si le professionnel relève du régime micro-BNC, où les cotisations ne se déduisent pas réellement. Pour un exercice en société (par exemple une SELARL à l'IS), le traitement dépend du statut du dirigeant et se détermine avec l'expert-comptable. Elle ne rend pas, à elle seule, l'opération rentable (voir plus bas), et les règles de plafond de <LienPL slug="per-madelin-liberaux" /> sont distinctes. Les règles générales de déduction sont détaillées dans <LienPL slug="cotisations-retraite-liberaux-regimes" />.
          </p>

          <h2 id="points">Peut-on aussi racheter des points ?</h2>
          <Reponse>
            Cela dépend de la caisse. La Cipav propose un rachat de trimestres et de points, qui réduit la minoration et augmente aussi les points acquis, donc la pension ; il coûte plus cher et on ne peut pas acheter seulement des points. Les autres caisses, dont la CARPIMKO, ont leurs règles : consulter leur page officielle.
          </Reponse>
          <p>
            Le régime complémentaire des libéraux fonctionne généralement en points, achetés par cotisation. Certaines caisses prévoient des possibilités de rachat ou de régularisation spécifiques (années d'études, périodes de faible cotisation), avec des conditions d'âge et de calcul qui leur sont propres. Pour un architecte ou un consultant relevant de la Cipav, voir <LienPL slug="architectes-retraite-cipav" />. Le devis, personnalisé, est remis après étude du dossier : la Cipav demande une réponse dans les {C.devisReponseJours} jours. Les modalités détaillées du rachat de points se lisent dans la fiche Cipav la plus récente ; celle citée en source date de 2024.
          </p>

          <h2 id="rentabilite">Un rachat de trimestres est-il rentable ?</h2>
          <Reponse>
            La rentabilité dépend du gain réel obtenu (minoration évitée ou taux plein atteint plus tôt), de l'âge, de l'espérance de vie et de l'effet fiscal. Un rachat « taux seul » efface {pct(C.decoteParTrimestrePct)} de pension par trimestre manquant : un gain modeste face à un prix de plusieurs milliers d'euros.
          </Reponse>
          <p>
            Exemple purement illustratif, hors fiscalité : à {E.age} ans, racheter {E.trimestres} trimestres « taux seul » coûte {E.trimestres} × {euros(ligneExemple[1])} = {euros(coutTotal)} dans le barème de référence. Si la minoration évitée porte sur une pension de base de {euros(E.pensionBaseAnnuelle)} par an (hypothèse), elle représente {pct(C.decoteParTrimestrePct * E.trimestres)} de cette pension, soit {euros(gainAnnuel)} par an. Le coût est ainsi récupéré en environ {anneesRecup} ans de retraite (estimation à fin 2026 fondée sur ces hypothèses), avant tout effet fiscal, sans garantie sur la durée de perception de la pension. Ce calcul ne constitue ni une projection ni un conseil : il montre seulement l'ordre de grandeur à mettre en regard d'un devis réel. L'option « taux et durée » peut avoir un intérêt différent lorsqu'il s'agit d'atteindre le taux plein plus tôt.
          </p>
          <p>
            Avant tout rachat, on peut estimer sa pension avec le <Link to="/simulateur-retraite">simulateur retraite</Link> et son relevé de carrière, puis demander un devis à sa caisse sans engagement.
          </p>

          <h2 id="per">Rachat de trimestres ou PER : comment comparer ?</h2>
          <Reponse>
            Les deux outils n'ont pas le même objet. Le rachat améliore un droit à pension existant, sans exposition aux marchés mais sans capital transmissible. Le PER constitue une épargne dont la valeur varie, avec risque de perte en capital et fiscalité de sortie. Aucun n'est « meilleur » en soi.
          </Reponse>
          <Tableau
            colonnes={["Critère", "Rachat de trimestres ou de points", "PER"]}
            lignes={[
              ["Nature", "Droit supplémentaire à pension, versé par la caisse", "Épargne individuelle, capital ou rente"],
              ["Risque", "Pas de risque de marché ; gain limité et connu seulement après liquidation", "Valeur variable, perte en capital possible selon les supports"],
              ["Déduction à l'entrée", "Selon la doctrine fiscale, sans plafond pour le rachat de régime de base", "Dans la limite du plafond de déduction du PER"],
              ["Disponibilité", "Aucune : le versement est définitif", "Bloqué jusqu'à la retraite, sauf cas de déblocage anticipé"],
              ["Transmission", "Pas de capital transmissible", "Capital transmissible selon le contrat et la fiscalité applicable"],
              ["Fiscalité à la sortie", "Pension imposée comme une retraite", "Capital et rente imposés selon les règles du PER"],
            ]}
          />
          <p>
            Le PER est détaillé dans <LienPL slug="per-madelin-liberaux" /> (le Madelin est fermé aux nouvelles souscriptions depuis le {PL_S02.dateFermetureMadelin}) ; une vue d'ensemble des solutions d'épargne d'un libéral figure dans <LienPL slug="comparatif-per-assurance-vie-scpi-liberaux" />. Pour un arbitrage chiffré général, voir <Link to="/guide/rachat-de-trimestres-ou-per-que-choisir">Rachat de trimestres ou PER : que choisir ?</Link>
          </p>

          <ARetenir
            points={[
              `Maximum ${C.trimestresMax} trimestres, tous motifs confondus, entre ${C.ageMin} et ${C.ageMaxExclu} ans, avant la liquidation de la pension de base.`,
              "Le prix dépend de l'âge, de l'option (taux seul ou taux et durée) et du revenu : le devis de la caisse libérale fait foi.",
              "Le rachat est un versement définitif sans capital transmissible ; son intérêt se mesure par rapport à la minoration réellement évitée.",
              "Rachat et PER répondent à des objectifs différents : ils se comparent, ils ne se remplacent pas.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Cnav, circulaire 2026-04 du 5 février 2026 — Versement pour la retraite : coût au 1er janvier 2026", url: "https://legislation.lassuranceretraite.fr/Pdf/circulaire_cnav_2026_04_05022026.pdf" },
              { label: "Cipav — Fiche pratique « Racheter des trimestres pour la retraite » (2024)", url: "https://www.lacipav.fr/sites/default/files/2024-04/Racheter%20des%20trimestres%20pour%20la%20retraite%20-%20Fiche%20pratique%202024_0.pdf" },
              { label: "Service-Public.gouv.fr — Rachat de trimestres, fiche F32743 (vérifiée le 1er janvier 2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F32743" },
              { label: "BOFIP — BOI-BNC-BASE-40-60-50-20 : déduction des cotisations sociales des bénéfices non commerciaux", url: "https://bofip.impots.gouv.fr/bofip/4627-PGP.html" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "cotisations-retraite-liberaux-regimes",
              "pension-moyenne-taux-remplacement-liberaux",
              "comparatif-per-assurance-vie-scpi-liberaux",
              "per-madelin-liberaux",
              "cumul-emploi-retraite-liberal",
              "architectes-retraite-cipav",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/combien-coute-rachat-trimestres-retraite", "Combien coûte le rachat de trimestres ?"],
              ["/guide/rachat-de-trimestres-ou-per-que-choisir", "Rachat de trimestres ou PER : que choisir ?"],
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
