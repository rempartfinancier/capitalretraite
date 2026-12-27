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
        sub="Qui peut racheter, à quel prix, et dans quels cas cela vaut la peine : les règles de votre caisse, avec un exemple chiffré."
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
            Il faut avoir entre {C.ageMin} et {C.ageMaxExclu} ans et ne pas avoir liquidé sa pension de base. Le plafond est de {C.trimestresMax} trimestres, tous motifs confondus. La Cipav et service-public.fr le confirment ; pour une autre caisse, vérifiez-le dans sa documentation. Dans tous les cas, demandez un devis à votre caisse avant de décider quoi que ce soit.
          </Reponse>
          <p>
            Décidez-vous donc avant votre départ : une fois la pension de base demandée, il est trop tard (pour la suite, voir <LienPL slug="cumul-emploi-retraite-liberal" />). Les caisses libérales (Cipav, CARMF, CNBF, CAVP et les autres) traitent chacune leurs dossiers, à leur façon. La règle de départ est la même : le versement pour la retraite de l'article L. 351-14-1 du code de la sécurité sociale.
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
            Selon service-public.gouv.fr (fiche sur le régime général, dont le dispositif sert de référence), les trimestres ainsi rachetés ne comptent pas pour l'éligibilité à la retraite anticipée carrières longues ; demandez à votre caisse si elle applique la même règle. Pour comparer votre pension à votre revenu, voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.
          </p>

          <h2 id="cout">Combien coûte un trimestre racheté en 2026 ?</h2>
          <Reponse>
            Le coût dépend de l'âge, de l'option choisie et du revenu moyen. Dans le barème de référence 2026 de la Cnav, un trimestre « taux seul » va de {euros(seulA)} à {ageA} ans à {euros(seulB)} à {ageB} ans (revenu moyen inférieur à {euros(C.seuilRevenuBas)}). Ce sont des repères : seul le devis de votre caisse vous donnera votre prix.
</Reponse>
          <p>
            Deux options existent : « taux seul » (les trimestres rachetés réduisent la minoration) et « taux et durée d'assurance » (ils comptent aussi dans la durée, ce qui coûte plus cher). Le barème de référence ci-dessous est celui de la Cnav (circulaire 2026-04 du 5 février 2026, barème de 2013 inchangé, seules les tranches de revenus évoluant avec le plafond de la Sécurité sociale de {euros(C.pass2026)}). Il s'applique au régime général et aux indépendants relevant de la Sécurité sociale ; les caisses libérales calculent leur propre devis selon des critères voisins (âge, option, revenus des trois dernières années). La Cipav évoque un barème annuel défini par arrêté, et les montants de sa fiche 2024 ne coïncident pas avec ce tableau : prenez-le comme un ordre de grandeur et demandez son barème à votre caisse.
          </p>
          <Tableau
            legende={`Coût d'un trimestre, barème de référence Cnav 2026, revenu moyen annuel inférieur à ${euros(C.seuilRevenuBas)}`}
            colonnes={["Âge à la demande", "Option « taux seul »", "Option « taux et durée »"]}
            lignes={C.bareme.map(([a, s, d]) => [`${a} ans`, euros(s), euros(d)])}
          />
          <p>
            Le montant total est le coût d'un trimestre multiplié par le nombre de trimestres rachetés. Pour comprendre d'où vient le prix, voir notre guide <Link to="/guide/combien-coute-rachat-trimestres-retraite">Combien coûte le rachat de trimestres pour la retraite ?</Link>
          </p>

          <h2 id="deduction">Le rachat est-il déductible ?</h2>
          <Reponse>
            Selon la doctrine fiscale (BOFIP), les rachats d'années d'études ou d'années incomplètes dans le régime de base des libéraux sont déductibles du bénéfice non commercial sans plafond, sur le fondement de l'article 154 bis du CGI. L'effet net dépend de la tranche marginale d'imposition et du régime d'imposition : à confirmer avec son comptable.
          </Reponse>
          <p>
            Plus votre tranche d'imposition est élevée, plus la déduction allège le prix. En micro-BNC, elle ne sert à rien : les cotisations ne s'y déduisent pas réellement. En société (par exemple une SELARL à l'IS), le traitement dépend du statut du dirigeant : voyez avec votre expert-comptable. Un rachat trop cher reste trop cher, même déduit (voir plus bas). Ne confondez pas ces règles avec le plafond du PER, expliqué dans <LienPL slug="per-madelin-liberaux" />. Pour les cotisations en général, voir <LienPL slug="cotisations-retraite-liberaux-regimes" />.
          </p>

          <h2 id="points">Peut-on aussi racheter des points ?</h2>
          <Reponse>
            Cela dépend de la caisse. La Cipav propose un rachat de trimestres et de points, qui réduit la minoration et augmente aussi les points acquis, donc la pension ; il coûte plus cher et on ne peut pas acheter seulement des points. Les autres caisses, dont la CARPIMKO, ont leurs propres règles, à lire sur leur site.
          </Reponse>
          <p>
            Le régime complémentaire des libéraux fonctionne généralement en points, achetés par cotisation. Certaines caisses prévoient des possibilités de rachat ou de régularisation spécifiques (années d'études, périodes de faible cotisation), avec des conditions d'âge et de calcul qui leur sont propres. Pour un architecte ou un consultant relevant de la Cipav, voir <LienPL slug="architectes-retraite-cipav" />. Une fois le devis reçu, ne traînez pas : la Cipav demande une réponse dans les {C.devisReponseJours} jours. Pour les modalités du rachat de points, cherchez sa fiche la plus récente ; celle citée en source date de 2024.
          </p>

          <h2 id="rentabilite">Un rachat de trimestres est-il rentable ?</h2>
          <Reponse>
            Rarement si vous ne regardez que la pension de base : un rachat « taux seul » efface {pct(C.decoteParTrimestrePct)} de pension par trimestre manquant, un gain modeste face à un prix de plusieurs milliers d'euros. Il devient intéressant s'il vous permet d'atteindre le taux plein plus tôt, si votre tranche d'imposition est élevée ou si vous vivez longtemps.
          </Reponse>
          <p>
            Exemple fictif, avant impôt : à {E.age} ans, racheter {E.trimestres} trimestres « taux seul » coûte {E.trimestres} × {euros(ligneExemple[1])} = {euros(coutTotal)} dans le barème de référence. Si la minoration évitée porte sur une pension de base de {euros(E.pensionBaseAnnuelle)} par an (hypothèse), elle représente {pct(C.decoteParTrimestrePct * E.trimestres)} de cette pension, soit {euros(gainAnnuel)} par an. Il faut donc environ {anneesRecup} ans de retraite pour récupérer la mise, avant tout effet fiscal. C'est long. Ce calcul ne constitue ni une projection ni un conseil : refaites-le avec votre devis et votre pension estimée. L'option « taux et durée » peut donner un autre résultat si elle vous fait atteindre le taux plein plus tôt.
          </p>
          <p>
            Avant de racheter, estimez votre pension avec le <Link to="/simulateur-retraite">simulateur retraite</Link> et votre relevé de carrière, puis demandez un devis à votre caisse : il n'engage à rien.
          </p>

          <h2 id="per">Rachat de trimestres ou PER : comment comparer ?</h2>
          <Reponse>
            Le rachat augmente votre pension à vie, sans dépendre des marchés, mais vos héritiers n'en toucheront rien. Le PER vous laisse un capital, transmissible, dont la valeur varie et peut baisser, et que l'impôt attend à la sortie. S'il vous manque peu de trimestres pour le taux plein, étudiez d'abord le rachat ; sinon, regardez le PER.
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
            Pour le PER, voir <LienPL slug="per-madelin-liberaux" /> (le Madelin est fermé aux nouvelles souscriptions depuis le {PL_S02.dateFermetureMadelin}) ; pour les autres placements, <LienPL slug="comparatif-per-assurance-vie-scpi-liberaux" />. Un exemple chiffré vous attend dans <Link to="/guide/rachat-de-trimestres-ou-per-que-choisir">Rachat de trimestres ou PER : que choisir ?</Link>
          </p>

          <ARetenir
            points={[
              `Maximum ${C.trimestresMax} trimestres, tous motifs confondus, entre ${C.ageMin} et ${C.ageMaxExclu} ans, avant la liquidation de la pension de base.`,
              "Le prix dépend de l'âge, de l'option (taux seul ou taux et durée) et du revenu : demandez un devis à votre caisse.",
"Le versement est définitif et ne se transmet pas ; comparez son prix à la minoration qu'il vous évite vraiment.",
"Le rachat augmente une pension à vie, le PER constitue un capital : regardez d'abord s'il vous manque des trimestres.",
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
