import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  FISCALITE,
  IMMO,
  V3_REG_LOCATIFS,
  euros,
  pct,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const L = V3_REG_LOCATIFS;
const F = IMMO.scpiFiscalite;
const M = IMMO.lmnp;
const loyers = L.loyersBrutsAnnuelsExemple;
const [tmiBasse, tmiHaute] = L.tmiScenarios;
const psFoncier = FISCALITE.prelevementsSociaux.immobilier; // 17,2 %
const psMeuble = M.psMeuble; // 18,6 % (LFSS 2026 ; service-public F2329)
const abattMicroFoncier = F.microFoncierAbattement; // 30 %
const plafondMicroFoncier = F.microFoncierPlafond; // 15 000 €
const abattMicroBic = M.microBicLongueDureeAbattement; // 50 %
const plafondMicroBic = M.microBicLongueDuree; // 77 700 € (revenus 2025)
const plafondMicroBic2026 = L.microBicLongueDureeRevenus2026; // 83 600 € (revenus 2026)
const seuilLmp = M.seuilRecettesLmp; // 23 000 €

// Arrondi au centime pour éviter les artefacts de virgule flottante.
const r2 = (n) => Math.round(n * 100) / 100;
const part = (base, taux) => r2((base * taux) / 100);
const eur = (n) =>
  Number.isInteger(r2(n))
    ? euros(n)
    : new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: "EUR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(r2(n));

// ---- Exemple : mêmes loyers, deux régimes, deux TMI ----
const scenario = (abattement, ps, tmi) => {
  const base = r2(loyers - part(loyers, abattement));
  const impot = part(base, tmi);
  const prelevements = part(base, ps);
  const total = r2(impot + prelevements);
  return {
    base,
    impot,
    prelevements,
    total,
    pctLoyers: r2((total / loyers) * 100),
    net: r2(loyers - total),
  };
};
const foncierBas = scenario(abattMicroFoncier, psFoncier, tmiBasse);
const foncierHaut = scenario(abattMicroFoncier, psFoncier, tmiHaute);
const meubleBas = scenario(abattMicroBic, psMeuble, tmiBasse);
const meubleHaut = scenario(abattMicroBic, psMeuble, tmiHaute);
const ecartTmiFoncier = r2(foncierHaut.total - foncierBas.total);

const sources = [
  {
    label:
      "Service-Public.gouv.fr — Impôt sur le revenu : revenus locatifs (location non meublée). Fiche F1991 : revenus fonciers, micro-foncier, régime réel",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1991",
  },
  {
    label:
      "Service-Public.gouv.fr — Impôt sur le revenu : revenus d'une location meublée. Fiche F32744 : micro-BIC, régime réel, loueur meublé professionnel ou non professionnel",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F32744",
  },
  {
    label:
      "Service-Public.gouv.fr — Prélèvements sociaux (CSG, CRDS...) sur les revenus du patrimoine et de placements. Fiche F2329",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329",
  },
  {
    label:
      "Service-Public.gouv.fr — Cumul emploi-retraite du salarié. Fiche F13243, vérifiée le 12 novembre 2026 : seuls les revenus d'activité sont concernés",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F13243",
  },
  {
    label:
      "impots.gouv.fr — Particulier : déclaration des revenus fonciers et des locations meublées",
    url: "https://www.impots.gouv.fr",
  },
  {
    label:
      "BOFiP-Impôts — Doctrine fiscale : revenus fonciers (BOI-RFPI) et bénéfices industriels et commerciaux (BOI-BIC)",
    url: "https://bofip.impots.gouv.fr",
  },
  {
    label:
      "L'Assurance retraite — cumul de la pension avec d'autres revenus",
    url: "https://www.lassuranceretraite.fr",
  },
];

export default function GuideRevenusLocatifsRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Immobilier et retraite</span>
          <h1>Revenus locatifs et retraite : cumul, impôts et cotisations</h1>
          <p className="sub">
            Votre pension ne baissera pas à cause de vos loyers. Votre impôt, lui, peut augmenter :
            nous l'avons calculé en location nue et en meublé. Mis à jour en{" "}
            {L.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> un particulier peut cumuler sa pension de retraite et des
              loyers sans limite, car ce ne sont pas des revenus d'activité. Il ne paie pas de
              cotisation retraite dessus, mais il doit l'impôt sur le revenu et les prélèvements
              sociaux ({pct(psFoncier)} sur les revenus fonciers). Les loyers peuvent aussi vous faire
              changer de tranche et augmentent votre revenu fiscal de référence, dont dépendent
              plusieurs taux et aides. Le loueur meublé
              professionnel et le meublé de tourisme au-delà de {euros(seuilLmp)} de recettes
              relèvent d'un régime social distinct.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#cumul">Peut-on cumuler pension de retraite et loyers ?</a></li>
              <li><a href="#cotisations">Paie-t-on des cotisations retraite sur les loyers ?</a></li>
              <li><a href="#impots">Comment les loyers sont-ils imposés ?</a></li>
              <li><a href="#exemple">Exemple chiffré : mêmes loyers, quatre résultats</a></li>
              <li><a href="#tmi">Quel effet sur la tranche d'imposition et sur le revenu fiscal de référence ?</a></li>
              <li><a href="#aides">Et sur les aides sous condition de ressources ?</a></li>
              <li><a href="#lmp">Que change le statut de loueur meublé professionnel ?</a></li>
              <li><a href="#scpi">Et si les revenus viennent de parts de SCPI ?</a></li>
              <li><a href="#etapes">Comment déclarer ses loyers, étape par étape ?</a></li>
              <li><a href="#pieges">Quels pièges éviter ?</a></li>
              <li><a href="#quand">Quel régime choisir ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Avant d'acheter pour louer</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Marc et Annie, un couple fictif de 64 et 62 ans, louent un petit appartement, et Marc vient
            de prendre sa retraite. Une collègue leur a dit que les loyers risquaient d'être
            « écrêtés », un voisin qu'ils allaient cotiser dessus. Les deux se trompent, mais il
            reste à savoir combien l'impôt leur prendra.
          </p>
          <p>
            Nous ne parlons ici que d'impôts et de cotisations. Si vous vous demandez s'il faut
            garder ou acheter un bien, lisez{" "}
            <a href="/guide/immobilier-a-la-retraite-revenus-transmission">immobilier à la retraite : revenus et transmission</a>.
            Si vous voulez cumuler votre pension avec un salaire, voyez{" "}
            <a href="/guide/cumul-emploi-retraite-comment-ca-marche">le cumul emploi-retraite</a>.
          </p>

          <h2 id="cumul">Peut-on cumuler pension de retraite et loyers ?</h2>
          <p>
            Oui, sans aucune limite. Les règles de cumul emploi-retraite (plafond, écrêtement,
            délais) ne concernent que les revenus d'activité professionnelle. Pour un particulier qui
            loue un logement en gérant son propre patrimoine, les loyers sont des revenus du
            patrimoine : ils n'ont aucun effet sur le versement de la pension elle-même
            (service-public.gouv.fr, F13243, pour la définition du cumul emploi-retraite).
          </p>
          <p>
            En location nue ou en location meublée non professionnelle, votre pension est donc versée
            en entier, quel que soit le montant des loyers. Seul le loueur meublé professionnel est
            dans une situation différente : il exerce une activité économique, ce qui peut changer
            son régime social (voir plus bas).
          </p>

          <h2 id="cotisations">Paie-t-on des cotisations retraite sur les loyers ?</h2>
          <p>
            Non, pour un particulier. Les loyers fonciers et les revenus d'une location meublée non
            professionnelle ne donnent lieu à aucune cotisation de retraite, et n'ouvrent donc
            aucun droit à pension. Vous payez en revanche des prélèvements sociaux, qui
            financent la protection sociale sans améliorer votre retraite.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Type de revenu locatif</th>
                  <th>Prélèvements sociaux</th>
                  <th>Cotisations retraite</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Location nue (revenus fonciers)</td>
                  <td>{pct(psFoncier)}</td>
                  <td>Aucune</td>
                </tr>
                <tr>
                  <td>Location meublée non professionnelle (LMNP)</td>
                  <td>{pct(psMeuble)} depuis la loi de financement de la sécurité sociale pour 2026</td>
                  <td>Aucune, sauf meublé de tourisme au-delà de {euros(seuilLmp)} de recettes (cotisations sociales dues)</td>
                </tr>
                <tr>
                  <td>Loueur meublé professionnel (LMP)</td>
                  <td>Cotisations sociales d'indépendant (Urssaf) au lieu des prélèvements sociaux du patrimoine</td>
                  <td>Comprises dans les cotisations ; l'effet sur les droits à pension dépend de la caisse concernée et se confirme auprès d'elle</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Les taux ont changé en 2026 pour plusieurs revenus du capital. D'après les sources que nous
            avons retenues, les revenus fonciers sont restés à {pct(psFoncier)}, alors que la location
            meublée non professionnelle est passée à {pct(psMeuble)} (service-public.gouv.fr, fiche
            F2329).
          </p>

          <h2 id="impots">Comment les loyers sont-ils imposés ?</h2>
          <p>
            Ils s'ajoutent à vos autres revenus et suivent le barème progressif de l'impôt sur le
            revenu. Avant cela, vous déduisez soit un abattement forfaitaire (régime micro), soit vos
            charges réelles (régime réel).
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Régime</th>
                  <th>Plafond de loyers</th>
                  <th>Abattement forfaitaire</th>
                  <th>Pour qui ?</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Micro-foncier (location nue)</td>
                  <td>{euros(plafondMicroFoncier)} par an</td>
                  <td>{pct(abattMicroFoncier)}</td>
                  <td>Loyers modestes et peu de charges</td>
                </tr>
                <tr>
                  <td>Régime réel foncier (location nue)</td>
                  <td>Aucun</td>
                  <td>Charges réelles déduites</td>
                  <td>Charges élevées, travaux, intérêts d'emprunt</td>
                </tr>
                <tr>
                  <td>Micro-BIC (meublé, longue durée)</td>
                  <td>{euros(plafondMicroBic)} de recettes (revenus 2025), {euros(plafondMicroBic2026)} (revenus 2026)</td>
                  <td>{pct(abattMicroBic)}</td>
                  <td>Meublé avec peu de charges réelles</td>
                </tr>
                <tr>
                  <td>Régime réel BIC (meublé)</td>
                  <td>Aucun</td>
                  <td>Charges et amortissements déduits</td>
                  <td>Meublé avec amortissement important</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Vérifiez ces plafonds et ces abattements pour l'année de vos revenus : ils sont réajustés
            régulièrement, et celui du micro-BIC a changé plusieurs fois. Pour choisir entre location
            nue et meublée, lisez notre comparaison{" "}
            <a href="/guide/lmnp-ou-locatif-nu">LMNP ou location nue</a>. Si vous comptez revendre un
            meublé, voyez aussi ce que change{" "}
            <a href="/guide/lmnp-reforme-amortissement-plus-value">la réforme du LMNP</a>.
          </p>

          <h2 id="exemple">Exemple chiffré : mêmes loyers, quatre résultats</h2>
          <div className="note">
            <p>
              Hypothèses : pensions de{" "}
              {euros(L.pensionAnnuelleExemple)} par an et loyers bruts de {euros(loyers)} par an.
              Aucune charge n'est déduite hors abattement forfaitaire. Nous faisons le calcul pour
              deux tranches, {pct(tmiBasse)} et {pct(tmiHaute)} : prenez celle de votre foyer.
            </p>
          </div>
          <p>
            Le tableau applique le micro-foncier ({pct(abattMicroFoncier)} d'abattement, prélèvements
            sociaux à {pct(psFoncier)}) et le micro-BIC ({pct(abattMicroBic)} d'abattement, prélèvements
            sociaux à {pct(psMeuble)}).
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Sur {euros(loyers)} de loyers bruts</th>
                  <th>Micro-foncier, tranche {pct(tmiBasse)}</th>
                  <th>Micro-foncier, tranche {pct(tmiHaute)}</th>
                  <th>Micro-BIC, tranche {pct(tmiBasse)}</th>
                  <th>Micro-BIC, tranche {pct(tmiHaute)}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Revenu imposable après abattement</td>
                  <td>{eur(foncierBas.base)}</td>
                  <td>{eur(foncierHaut.base)}</td>
                  <td>{eur(meubleBas.base)}</td>
                  <td>{eur(meubleHaut.base)}</td>
                </tr>
                <tr>
                  <td>Impôt sur le revenu</td>
                  <td>{eur(foncierBas.impot)}</td>
                  <td>{eur(foncierHaut.impot)}</td>
                  <td>{eur(meubleBas.impot)}</td>
                  <td>{eur(meubleHaut.impot)}</td>
                </tr>
                <tr>
                  <td>Prélèvements sociaux</td>
                  <td>{eur(foncierBas.prelevements)}</td>
                  <td>{eur(foncierHaut.prelevements)}</td>
                  <td>{eur(meubleBas.prelevements)}</td>
                  <td>{eur(meubleHaut.prelevements)}</td>
                </tr>
                <tr>
                  <td>Total impôt et prélèvements</td>
                  <td>{eur(foncierBas.total)}</td>
                  <td>{eur(foncierHaut.total)}</td>
                  <td>{eur(meubleBas.total)}</td>
                  <td>{eur(meubleHaut.total)}</td>
                </tr>
                <tr>
                  <td>En % des loyers bruts</td>
                  <td>{pct(foncierBas.pctLoyers)}</td>
                  <td>{pct(foncierHaut.pctLoyers)}</td>
                  <td>{pct(meubleBas.pctLoyers)}</td>
                  <td>{pct(meubleHaut.pctLoyers)}</td>
                </tr>
                <tr>
                  <td>Reste avant charges réelles</td>
                  <td>{eur(foncierBas.net)}</td>
                  <td>{eur(foncierHaut.net)}</td>
                  <td>{eur(meubleBas.net)}</td>
                  <td>{eur(meubleHaut.net)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Votre tranche pèse davantage que le régime. En micro-foncier, passer
            de {pct(tmiBasse)} à {pct(tmiHaute)} ajoute {eur(ecartTmiFoncier)}{" "}
            d'impôt sur les mêmes loyers. Le micro-BIC coûte moins cher parce que son abattement est
            plus élevé.
          </p>
          <p>
            Ce qui reste dans la dernière ligne n'est pas encore votre bénéfice. Il faut en retirer
            les charges, la taxe foncière, les travaux et les mois sans locataire, puis l'impôt sur
            la plus-value si vous revendez.
          </p>

          <h2 id="tmi">Quel effet sur la tranche d'imposition et sur le revenu fiscal de référence ?</h2>
          <p>
            Les loyers imposables s'ajoutent à vos pensions. Ils peuvent vous faire passer dans la
            tranche supérieure, et ils augmentent d'autant votre revenu fiscal de référence (RFR).
            Dans l'exemple, le RFR monte de {eur(foncierBas.base)} en
            micro-foncier et de {eur(meubleBas.base)} en micro-BIC, avant toute autre variation.
          </p>
          <p>
            Le taux de CSG prélevé sur votre pension dépend du RFR, tout comme certains seuils
            d'exonération ou d'aide. Avec un RFR plus élevé, votre pension nette peut donc baisser
            alors que la pension brute n'a pas changé. Les seuils exacts sont publiés chaque année :
            comparez-les, sur impots.gouv.fr, au RFR inscrit sur votre avis d'impôt. Pour savoir
            quelle pension vous toucherez, voir{" "}
            <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">notre guide sur l'estimation de la pension</a>.
          </p>

          <h2 id="aides">Et sur les aides sous condition de ressources ?</h2>
          <p>
            Les loyers comptent dans les ressources retenues pour plusieurs aides, notamment certaines
            aides de solidarité et la complémentaire santé solidaire. Chacune a ses propres règles. Si
            vous avez une petite retraite, quelques loyers peuvent suffire à vous faire franchir un
            seuil. Renseignez-vous auprès de l'organisme qui verse l'aide avant d'acheter un bien
            pour le louer.
          </p>

          <h2 id="lmp">Que change le statut de loueur meublé professionnel ?</h2>
          <p>
            Un loueur meublé est qualifié de professionnel (LMP) lorsque ses recettes annuelles
            dépassent {euros(seuilLmp)} et excèdent les autres revenus du foyer imposés comme
            traitements et salaires (pensions de retraite comprises), bénéfices industriels et
            commerciaux, agricoles ou non commerciaux ; l'inscription au registre du commerce n'est
            plus exigée depuis 2020. Ce statut
            peut entraîner l'affiliation à la sécurité sociale des indépendants et le paiement de
            cotisations sociales sur les bénéfices, au lieu des seuls prélèvements sociaux du
            patrimoine. Les règles se compliquent encore quand on est déjà retraité, notamment à cause
            du cumul emploi-retraite.
          </p>
          <div className="note">
            <p>
              Nous ne détaillons pas ici les cotisations d'un retraité loueur meublé professionnel, ni
              leur effet sur sa pension. Avant d'envisager ce statut pendant la retraite,
              demandez une confirmation écrite à l'administration fiscale et à votre caisse de
              retraite, puis faites-vous accompagner par un professionnel.
            </p>
          </div>
          <p>
            Pour les risques propres au meublé, voir{" "}
            <a href="/guide/lmnp-risques">les risques du LMNP</a>.
          </p>

          <h2 id="scpi">Et si les revenus viennent de parts de SCPI ?</h2>
          <p>
            Les parts de SCPI détenues en direct produisent des revenus fonciers. Ils sont imposés
            comme des loyers, avec les mêmes prélèvements sociaux ({pct(psFoncier)}), et sans
            cotisation retraite. Une partie des revenus peut aussi venir de placements de
            trésorerie, imposés différemment. Dans une assurance-vie ou un PER, c'est la fiscalité du
            contrat qui s'applique : voir <a href="/guide/scpi-fiscalite-revenus-plus-values">la fiscalité des revenus de SCPI</a>{" "}
            et <a href="/guide/scpi-assurance-vie-ou-per">SCPI, assurance-vie ou PER</a>. Les parts
            de SCPI comportent un risque de perte en capital, et les revenus distribués ne sont pas
            garantis.
          </p>

          <h2 id="etapes">Comment déclarer ses loyers, étape par étape ?</h2>
          <ol>
            <li>
              <strong>Totaliser les loyers encaissés dans l'année</strong>, par bien, charges
              récupérées comprises.
            </li>
            <li>
              <strong>Vérifier l'éligibilité au micro</strong> : plafond de loyers ({euros(plafondMicroFoncier)}{" "}
              en micro-foncier selon nos sources) et nature de la location.
            </li>
            <li>
              <strong>Comparer micro et réel</strong> si les charges (travaux, intérêts, taxe
              foncière) dépassent l'abattement.
            </li>
            <li>
              <strong>Reporter les montants</strong> dans les rubriques correspondantes de la
              déclaration de revenus (revenus fonciers ou revenus des locations meublées).
            </li>
            <li>
              <strong>Contrôler l'avis d'impôt</strong> : prélèvements sociaux, RFR, taux de CSG de
              la pension.
            </li>
            <li>
              <strong>Conserver les justificatifs</strong> (baux, quittances, factures) pendant le
              délai de contrôle.
            </li>
          </ol>

          <h2 id="pieges">Quels pièges éviter ?</h2>
          <ul>
            <li>
              <strong>Croire qu'il y a un plafond de cumul.</strong> Celui du cumul emploi-retraite ne
              vise que les revenus d'activité, et non les loyers d'un particulier.
            </li>
            <li>
              <strong>Oublier les prélèvements sociaux</strong>, dus même si l'impôt sur le revenu
              est nul.
            </li>
            <li>
              <strong>Ignorer l'effet sur le RFR</strong> et donc sur la CSG de la pension et les
              seuils d'aide.
            </li>
            <li>
              <strong>Choisir le micro par habitude</strong> alors que des charges réelles
              importantes pourraient justifier le réel.
            </li>
            <li>
              <strong>Basculer en LMP sans le savoir</strong> en dépassant les seuils de recettes.
            </li>
            <li>
              <strong>Compter les loyers comme une retraite garantie.</strong> Un départ de locataire, un
              impayé ou des travaux peuvent vous en priver pendant plusieurs mois.
            </li>
          </ul>

          <h2 id="quand">Quel régime choisir ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Option</th>
                  <th>Ça vaut le coup quand…</th>
                  <th>À éviter quand…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Micro-foncier</td>
                  <td>Loyers sous le plafond et peu de charges réelles</td>
                  <td>Travaux importants ou intérêts d'emprunt supérieurs à l'abattement</td>
                </tr>
                <tr>
                  <td>Régime réel</td>
                  <td>Charges déductibles supérieures à l'abattement forfaitaire</td>
                  <td>Peu de charges et peu de temps pour la comptabilité</td>
                </tr>
                <tr>
                  <td>Meublé (micro-BIC)</td>
                  <td>Loyers sous le plafond et abattement plus favorable que les charges réelles</td>
                  <td>Statut LMP probable, ou aides sociales proches d'un seuil</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Peut-on cumuler retraite et revenu locatif ?</h3>
          <p>
            Oui, sans limite. Les loyers d'un particulier ne sont pas des revenus d'activité : ils ne
            déclenchent ni plafond ni écrêtement de la pension.
          </p>

          <h3>Paie-t-on des cotisations retraite sur les revenus locatifs ?</h3>
          <p>
            Non pour un particulier : les loyers supportent des prélèvements sociaux, mais pas de
            cotisation retraite. Le loueur meublé professionnel, lui, relève des cotisations
            d'indépendant ; faites confirmer votre cas par l'Urssaf.
          </p>

          <h3>Les loyers font-ils baisser la pension de retraite ?</h3>
          <p>
            Non, la pension est versée en entier. Les loyers peuvent en revanche augmenter l'impôt
            et le revenu fiscal de référence, donc le taux de CSG de la pension et certains seuils
            d'aide.
          </p>

          <h3>Les revenus locatifs sont-ils soumis aux prélèvements sociaux de {pct(psFoncier)} ?</h3>
          <p>
            Les revenus fonciers, oui d'après nos sources de novembre 2026. Les revenus de location
            meublée non professionnelle supportent {pct(psMeuble)} depuis la LFSS 2026.
          </p>

          <h3>Les loyers peuvent-ils compléter une épargne retraite en capital ?</h3>
          <p>
            Oui. Ils apportent un revenu régulier mais non garanti, qu'une épargne plus disponible aide
            à compenser en cas de vacance ou de travaux. Voir{" "}
            <a href="/retraite-par-capitalisation">la retraite par capitalisation</a>, et le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> pour estimer ce qu'il vous
            faudra.
          </p>

          <h3>Faut-il déclarer ses loyers à la retraite ?</h3>
          <p>
            Oui, comme avant la retraite : les loyers se déclarent chaque année avec les autres
            revenus, en micro ou au réel selon les cas.
          </p>

          <h3>Les revenus locatifs sont-ils pris en compte pour les aides ?</h3>
          <p>
            Oui, dans la plupart des dispositifs soumis à condition de ressources. Les règles
            varient : renseignez-vous auprès de l'organisme concerné avant d'acheter pour louer.
          </p>

          <h3>Micro-foncier ou régime réel à la retraite ?</h3>
          <p>
            Le micro est plus simple. Le réel devient plus avantageux si vos charges dépassent
            l'abattement, ce qui peut changer d'une année à l'autre. Voir aussi{" "}
            <a href="/guide/cinq-erreurs-investissement-locatif-retraite">cinq erreurs à éviter en investissement locatif</a>.
          </p>

          <h3>Que devient le statut en cas de loueur meublé professionnel à la retraite ?</h3>
          <p>
            Il peut entraîner des cotisations sociales spécifiques, et les règles du cumul avec une
            pension sont complexes. Demandez une réponse écrite à l'administration fiscale et à votre
            caisse de retraite.
          </p>

          <h2 id="synthese">Avant d'acheter pour louer</h2>
          <p>
            Dans notre exemple, l'impôt et les prélèvements sociaux prennent
            de {pct(meubleBas.pctLoyers)} à {pct(foncierHaut.pctLoyers)}{" "}
            des loyers bruts, avant toute charge réelle. Refaites ce calcul avec la tranche que vous
            aurez à la retraite, en location nue puis en meublé, et vérifiez si le RFR obtenu change
            votre taux de CSG ou vos aides.
          </p>
          <p>
            Pour choisir entre les différentes façons d'investir dans la pierre, voir{" "}
            <a href="/guide/immobilier-et-retraite-guide-complet">notre guide complet immobilier et retraite</a>{" "}
            et <a href="/strategies/immobilier-retraite">notre page sur l'immobilier pour la
            retraite</a>. Nous pouvons aussi regarder vos chiffres ensemble lors d'un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>, avant toute décision
            d'achat.
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/retraite-par-capitalisation">La retraite par capitalisation</a></li>
            <li><a href="/simulateur-retraite">Simulateur de retraite</a></li>
            <li>Selon votre métier : <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a>, <a href="/professions-liberales">professions libérales</a></li>
            <li><a href="/guide/immobilier-a-la-retraite-revenus-transmission">Immobilier à la retraite : revenus et transmission</a></li>
            <li><a href="/guide/cumul-emploi-retraite-comment-ca-marche">Cumul emploi-retraite : comment ça marche</a></li>
            <li><a href="/guide/lmnp-ou-locatif-nu">LMNP ou location nue ?</a></li>
            <li><a href="/guide/scpi-ou-lmnp-pour-completer-sa-retraite">SCPI ou LMNP pour compléter sa retraite</a></li>
            <li><a href="/guide/comment-choisir-une-scpi-checklist">Comment choisir une SCPI : check-list</a></li>
          </ul>

          <h2 id="sources">Sources officielles</h2>
          <p>Sources consultées en novembre 2026 :</p>
          <ul>
            {sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé. Les taux,
              plafonds et abattements cités sont ceux retenus en novembre 2026 et peuvent évoluer.
              Le cas chiffré est fictif. Un
              investissement immobilier ou en SCPI présente un risque de perte en capital, une
              liquidité limitée et des revenus non garantis ; les performances passées ne préjugent
              pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Combien vous restera-t-il de vos loyers à la retraite ? Calculons-le." />
    </>
  );
}
